<script setup lang="ts">
import {ref} from "vue";
import {Download, Trash2} from "lucide-vue-next";

import type { Document } from '@/types/document.ts'

import {documentStyles} from "@constants/documents.ts";

import {getErrMessage, isCanceledErr} from "@/api";
import {DocumentsService} from "@api/documents/DocumentsService.ts";

import {useAbortableRequest} from "@composables/useAbortableRequest.ts";

import Tooltip from "@components/ui/Tooltip.vue";

import useUserStore from "@store/useUserStore.ts";
const userStore = useUserStore();
import useConfirmStore from "@store/useConfirmStore.ts";
const confirmStore = useConfirmStore();
import useMessageStore from "@store/useMessageStore.ts";
import Loading from "@components/ui/Loading.vue";
const messageStore = useMessageStore();

const props = defineProps<{
  document: Document
}>()

const emit = defineEmits<{
  delete: [id: number]
}>()

const {nextSignal, isCurrent} = useAbortableRequest()

const isLoading = ref<boolean>(false)

const formatSize = (size: number): string => {
  if (size < 1024) return `${size} Б`
  if (size < 1024 ** 2) return `${(size / 1024).toFixed(1)} КБ`
  return `${(size / 1024 ** 2).toFixed(1)} МБ`
}

const handleDelete = async () => {
  const confirm = await confirmStore.open({
    title: 'Удалить документ?',
    message: 'Документ будет удалён из базы данных и векторного хранилища.',
    confirmText: 'Удалить',
    cancelText: 'Отмена',
  })

  if (confirm) await deleteDocument()
}

const success = () => {
  emit('delete', props.document.id)
}

const deleteDocument = async () => {
  isLoading.value = true
  const signal = nextSignal()

  try {
    await DocumentsService.deleteDocument({
      id: props.document.id,
      signal,
    })

    success()
  } catch (err: unknown) {
    if (isCanceledErr(err)) return
    messageStore.show(getErrMessage(err))
  } finally {
    if (isCurrent(signal)) {
      isLoading.value = false
    }
  }
}
</script>

<template>

  <article class="group relative flex min-w-0 flex-col gap-4 overflow-hidden rounded-2xl border border-white/5 bg-dark-alt p-4 transition duration-300 hover:border-accent/30 hover:bg-dark-15 hover:shadow-xl">
    <div
        :class="[
                'pointer-events-none absolute -right-10 -top-10 size-24 rounded-full opacity-0 blur-3xl transition duration-500 group-hover:opacity-40',
                documentStyles[document.type].glowBg,
              ]"
    />

    <div class="relative flex items-start justify-between gap-3">
      <div
          :class="[
                  'flex size-14 shrink-0 items-center justify-center rounded-xl border transition duration-300 group-hover:scale-105',
                  documentStyles[document.type].bg,
                  documentStyles[document.type].border,
                  documentStyles[document.type].color,
                ]"
      >
        <Component :is="documentStyles[document.type].icon" :size="26" :stroke-width="1.8" />
      </div>

      <div class="flex items-center gap-1 opacity-60 transition duration-200 group-hover:opacity-100">
        <Tooltip position="left" variant="light">
          <template #activator>
            <a :href="document.url"
               class="flex size-8 shrink-0 items-center justify-center rounded-lg text-light/40 transition hover:bg-accent/10 hover:text-accent"
               title="Скачать документ"
               aria-label="Скачать документ"
               :download="`${document.name}.${document.type.toLowerCase()}`"
            >
              <Download :size="16" />
            </a>
          </template>

          <template #default>Скачать файл</template>
        </Tooltip>

        <Tooltip position="left" variant="light">
          <template #activator>
            <button v-if="userStore.user.role === 'ADMIN'"
                    class="flex size-8 shrink-0 items-center justify-center rounded-lg text-light/40 transition hover:bg-rose-400/10 hover:text-rose-400"
                    title="Удалить документ"
                    aria-label="Удалить документ"
                    :disabled="isLoading"
                    @click="handleDelete"
            >
              <Trash2 v-if="!isLoading" :size="16" />
              <Loading v-else :size="16"/>
            </button>
          </template>

          <template #default>Удалить файл</template>
        </Tooltip>
      </div>
    </div>

    <div class="relative mt-auto min-w-0">
      <h3 class="truncate text-sm font-medium text-light" :title="document.name">
        {{ document.name }}
      </h3>

      <div class="mt-1.5 flex items-center gap-2 text-xs text-light/40">
          <span
              :class="[
                'rounded-md px-1.5 py-0.5 text-[10px] font-semibold tracking-wide',
                documentStyles[document.type].bg,
                documentStyles[document.type].color,
              ]"
          >
            {{ documentStyles[document.type].label }}
          </span>
        <span class="size-1 rounded-full bg-light/20" />
        <span>{{ formatSize(document.size) }}</span>
      </div>
    </div>
  </article>

</template>