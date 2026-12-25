<script setup lang="ts">
import {computed, onBeforeUnmount, onMounted} from "vue";

import type {DocumentProcessing, DocumentStage} from "@/types/document.ts";

import Modal from "@components/ui/Modal.vue";
import Progress from "@components/ui/Progress.vue";

const props = defineProps<{
  uploadProgress: number | null
  documentProcessing: DocumentProcessing | null
}>()

const isVisible = defineModel<boolean>('isVisible')

const stageMessages: Record<DocumentStage, string> = {
  PARSING: 'Читаем содержимое документа..',
  CHUNKING: 'Разбиваем документ на фрагменты..',
  EMBEDDING: 'Анализируем содержимое документа..',
  SAVING: 'Сохраняем документ в базу знаний..',
}

const progressText = computed(() => {
  if (props.uploadProgress === null) return 'Загружаем файл...'
  if (!props.documentProcessing) return 'Ожидаем обработку документа...'
  if (props.documentProcessing?.status === 'FAILED') return 'Ошибка обработки документа'
  if (props.documentProcessing?.status === 'COMPLETED') return 'Документ успешно обработан!'

  const stage = props.documentProcessing?.stage

  return stage ? stageMessages[stage] : 'Обрабатываем документ...'
})

const preventReload = (event: BeforeUnloadEvent) => {
  if (!isVisible.value) return
  event.preventDefault()
}

onMounted(() => window.addEventListener('beforeunload', preventReload))
onBeforeUnmount(() => window.removeEventListener('beforeunload', preventReload))
</script>

<template>

  <Modal v-model="isVisible" :is-closable="false">
    <div class="flex flex-col">
      <div class="flex justify-between mb-2">
        <span>{{ progressText }}</span>

        <span v-if="uploadProgress !== null">{{ uploadProgress }}%</span>
      </div>

      <Progress :value="uploadProgress ?? 0" />
    </div>
  </Modal>

</template>