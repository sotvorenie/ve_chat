<script setup lang="ts">
import {LoaderCircle} from "lucide-vue-next";

defineProps<{
  size: number
}>()
</script>

<template>

  <LoaderCircle class="loading" :size="size"/>

</template>

<style scoped>
@keyframes loading {
  from {
    transform: rotate(0deg);
  }
  to {
    transform: rotate(360deg);
  }
}

.loading {
  animation: loading 1s infinite linear;
}
</style>