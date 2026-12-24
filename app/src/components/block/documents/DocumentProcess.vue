<script setup lang="ts">
import {computed, onBeforeUnmount, onMounted} from "vue";

import Modal from "@components/ui/Modal.vue";
import Progress from "@components/ui/Progress.vue";

const props = defineProps<{
  uploadProgress: number | null
}>()

const isVisible = defineModel<boolean>('isVisible')

const progressText = computed(() => {
  return props.uploadProgress === null ? 'Загружаем файлы...' : 'Загрузка файлов'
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