<script setup lang="ts">
import {inject, ref} from "vue";
import {Trash2} from "lucide-vue-next";

import type {Document} from "@/types/document.ts";

import {getErrMessage, isCanceledErr} from "@/api";
import {DocumentsService} from "@api/documents/DocumentsService.ts";

import {useAbortableRequest} from "@composables/useAbortableRequest.ts";

import Loading from "@components/ui/Loading.vue";
import Tooltip from "@components/ui/Tooltip.vue";

import useUserStore from "@store/useUserStore.ts";
const userStore = useUserStore();
import useMessageStore from "@store/useMessageStore.ts";
const messageStore = useMessageStore();
import useConfirmStore from "@store/useConfirmStore.ts";
const confirmStore = useConfirmStore();

const props = defineProps<{
  document: Document
}>()

const {nextSignal, isCurrent} = useAbortableRequest()

const isLoading = ref<boolean>(false)

const handleDelete = async () => {
  const confirm = await confirmStore.open({
    title: 'Удалить документ?',
    message: 'Документ будет удалён из базы данных и векторного хранилища.',
    confirmText: 'Удалить',
    cancelText: 'Отмена',
  })

  if (confirm) await deleteDocument()
}

const onDeleteDocument = inject<(id: number) => void>('onDeleteDocument')

const success = () => {
  onDeleteDocument?.(props.document.id)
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

  <Tooltip position="top" variant="light">
    <template #activator>
      <button v-if="userStore.user.role === 'ADMIN'"
              class="flex size-8 shrink-0 items-center justify-center rounded-lg text-light/40 transition hover:bg-rose-400/10 hover:text-rose-400"
              aria-label="Удалить документ"
              :disabled="isLoading"
              @click="handleDelete"
      >
        <Trash2 v-if="!isLoading" :size="16" />
        <Loading v-else :size="16"/>
      </button>
    </template>

    <template #default>Удалить документ</template>
  </Tooltip>

</template>