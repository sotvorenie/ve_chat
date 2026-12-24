<script setup lang="ts">
import { computed } from 'vue'

const props = withDefaults(
    defineProps<{
      value?: number | null
    }>(), {
      value: 0,
    }
)

const progress = computed(() => {
  if (props.value === null) return null

  return Math.min(100, Math.max(0, props.value))
})
</script>

<template>
  <div
      class="w-full h-2 overflow-hidden rounded-full bg-dark-5"
      role="progressbar"
      :aria-valuenow="progress ?? undefined"
      aria-valuemin="0"
      aria-valuemax="100"
  >
    <div
        class="h-full rounded-full bg-accent transition-[width] duration-300 ease-in-out"
        :class="progress === null && 'w-1/3 animate-progress-indeterminate'"
        :style="progress !== null ? { width: `${progress}%` } : undefined"
    />
  </div>
</template>

<style scoped>
.animate-progress-indeterminate {
  animation: progress-indeterminate 1.5s ease-in-out infinite;
}

@keyframes progress-indeterminate {
  0% {
    transform: translateX(-100%);
  }

  100% {
    transform: translateX(300%);
  }
}
</style>