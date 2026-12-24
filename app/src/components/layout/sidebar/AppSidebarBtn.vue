<script setup lang="ts">
defineProps<{
  isActive?: boolean
}>()
</script>

<template>

  <button
      :class="[
          'group flex items-center gap-3 rounded-lg px-3 py-2.5 text-left text-sm transition hover:bg-light/5 w-full',
          isActive && 'bg-light/5',
      ]"
  >
    <slot/>
  </button>

</template>