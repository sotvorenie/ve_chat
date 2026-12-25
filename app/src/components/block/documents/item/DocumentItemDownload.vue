<script setup lang="ts">
import { ref } from "vue"
import { Download } from "lucide-vue-next"

import type {Document} from "@/types/document.ts";

import {DocumentsService} from "@api/documents/DocumentsService.ts";

import {useAbortableRequest} from "@composables/useAbortableRequest.ts";

import Tooltip from "@components/ui/Tooltip.vue";

const props = defineProps<{
  document: Document
}>()

const {nextSignal, isCurrent} = useAbortableRequest()

const downloadProgress = ref<number | null>(null)
const isLoading = ref<boolean>(false)

const downloadDocument = async () => {
  if (isLoading.value) return

  isLoading.value = true
  downloadProgress.value = 0
  const signal = nextSignal()

  try {
    const response = await DocumentsService.downloadDocument({
      id: props.document.id,
      onProgress: (percent) => {
        downloadProgress.value = percent
      },
      signal,
    })

    const url = URL.createObjectURL(response)
    const link = document.createElement("a")

    link.href = url
    link.download = `${props.document.name}.${props.document.type.toLowerCase()}`
    link.click()

    setTimeout(() => URL.revokeObjectURL(url), 1000)
  } catch (err) {
  } finally {
    if (isCurrent(signal)) {
      isLoading.value = false
      downloadProgress.value = null
    }
  }
}
</script>

<template>

  <Tooltip position="top" variant="light">
    <template #activator>
      <button class="flex size-8 shrink-0 items-center justify-center rounded-lg text-light/40 transition hover:bg-accent/10 hover:text-accent"
              aria-label="Скачать документ"
              type="button"
              @click="downloadDocument"
      >
        <svg v-if="isLoading"
             class="size-5 -rotate-90"
             viewBox="0 0 24 24"
        >
          <circle
              cx="12"
              cy="12"
              r="9"
              fill="none"
              stroke="currentColor"
              stroke-width="2"
              class="opacity-20"
          />

          <circle
              cx="12"
              cy="12"
              r="9"
              fill="none"
              stroke="currentColor"
              stroke-width="2"
              stroke-linecap="round"
              stroke-dasharray="56.55"
              :stroke-dashoffset="56.55 * (1 - (downloadProgress ?? 0) / 100)"
              class="text-accent transition-[stroke-dashoffset] duration-150"
          />
        </svg>

        <Download v-else :size="16" />
      </button>
    </template>

    <template #default>Скачать файл</template>
  </Tooltip>

</template>