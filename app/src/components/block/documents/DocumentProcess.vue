<script setup lang="ts">
import { computed, onBeforeUnmount, onMounted } from "vue";

import type {DocumentProcessing, DocumentStage} from "@/types/document.ts";

import Modal from "@components/ui/Modal.vue";
import Progress from "@components/ui/Progress.vue";
import Loading from "@components/ui/Loading.vue";

const props = defineProps<{
  uploadProgress: number | null
  documentProcessing: DocumentProcessing | null
}>()

const isVisible = defineModel<boolean>("isVisible")

const stages: { id: DocumentStage; label: string }[] = [
  { id: "PARSING", label: "Чтение документа" },
  { id: "CHUNKING", label: "Разбиение на фрагменты" },
  { id: "EMBEDDING", label: "Создание эмбеддингов" },
  { id: "SAVING", label: "Сохранение в базу знаний" },
]

const isUploading = computed(() => props.uploadProgress !== null && !props.documentProcessing)
const isFailed = computed(() => props.documentProcessing?.status === "FAILED")

const currentStageIndex = computed(() => {
  return stages.findIndex(
      stage => stage.id === props.documentProcessing?.stage,
  )
})

const preventReload = (event: BeforeUnloadEvent) => {
  if (!isVisible.value) return
  event.preventDefault()
}

onMounted(() => window.addEventListener("beforeunload", preventReload))
onBeforeUnmount(() => window.removeEventListener("beforeunload", preventReload))
</script>

<template>
  <Modal v-model="isVisible" :is-closable="false">
    <div class="w-full max-w-md p-2">
      <div class="flex items-start gap-4 mb-7">
        <div
            :class="{
              'flex items-center justify-center w-12 h-12 rounded-2xl shrink-0 text-2xl': true,
              'bg-blue-500/10 text-blue-500': !isFailed,
              'bg-red-500/10 text-red-500': isFailed,
            }"
        >
          {{ isFailed ? '!' : '✦' }}
        </div>

        <div class="flex flex-col gap-1">
          <h3 class="text-lg font-semibold">
            {{isFailed ? 'Ошибка обработки' : 'Добавление в базу знаний' }}
          </h3>

          <p class="text-sm text-gray-500">
            {{isFailed ? 'Не удалось обработать документ' : 'Пожалуйста, не закрывайте окно' }}
          </p>
        </div>
      </div>

      <div v-if="isUploading" class="mb-7">
        <div class="flex justify-between items-center mb-3">
          <span class="text-sm font-medium">Загрузка файла</span>

          <span class="text-sm font-semibold text-blue-500">{{ uploadProgress }}%</span>
        </div>

        <Progress :value="uploadProgress ?? 0" />

        <p class="text-xs text-gray-500 mt-3">Передаём документ на сервер...</p>
      </div>

      <div v-else-if="!documentProcessing"
           class="flex items-center gap-3 p-4 rounded-xl bg-gray-500/5 mb-6"
      >
        <div class="w-5 h-5 rounded-full border-2 border-blue-500 border-t-transparent animate-spin"/>

        <span class="text-sm text-gray-500">Файл загружен. Ожидаем начала обработки...</span>
      </div>

      <div v-else class="flex flex-col mb-6">
        <div v-for="(stage, index) in stages"
             :key="stage.id"
             class="flex gap-4 relative min-h-14"
        >
          <div
              v-if="index !== stages.length - 1"
              :class="{
                  'absolute left-[15px] top-8 bottom-0 w-0.5': true,
                  'bg-emerald-500': index < currentStageIndex,
                  'bg-gray-200 dark:bg-gray-700': index >= currentStageIndex,
              }"
          />

          <div
              :class="{
                'relative z-10 flex items-center justify-center w-8 h-8 rounded-full shrink-0 transition-colors': true,
                'bg-emerald-500 text-white': index < currentStageIndex,
                'bg-dark-5 text-blue-500 ring-2 ring-light': index === currentStageIndex && !isFailed,
                'bg-gray-100 dark:bg-gray-800 text-gray-400': index > currentStageIndex,
                'bg-red-500/10 text-red-500': isFailed && index === currentStageIndex,
              }"
          >
            <span v-if="index < currentStageIndex">✓</span>

            <Loading v-else-if="index === currentStageIndex && !isFailed" class="text-light" :size="12"/>

            <span v-else class="text-xs font-medium">{{ index + 1 }}</span>
          </div>

          <div class="flex flex-col gap-1">
            <div
                :class="{
                  'text-sm font-medium': true,
                  'text-emerald-500': index < currentStageIndex,
                  'text-blue-500': index === currentStageIndex && !isFailed,
                  'text-gray-400': index > currentStageIndex,
                  'text-red-500': isFailed && index === currentStageIndex,
                }"
            >
              {{ stage.label }}
            </div>

            <div v-if="index === currentStageIndex && !isFailed"
                 class="text-xs text-gray-500"
            >Выполняется...</div>
          </div>
        </div>
      </div>

      <div v-if="isFailed"
           class="p-4 rounded-xl bg-red-500/5 border border-red-500/10"
      >
        <p class="text-sm font-medium text-red-500 mb-1">Не удалось обработать документ</p>

        <p class="text-xs text-gray-500 break-words">{{ documentProcessing?.error }}</p>
      </div>
    </div>
  </Modal>
</template>