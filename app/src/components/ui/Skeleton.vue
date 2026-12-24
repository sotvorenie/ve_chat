<script setup lang="ts">
withDefaults(defineProps<{
  width?: string
  height?: string
  radius?: string
}>(), {
  width: '100%',
  height: '16px',
  radius: '8px',
})
</script>

<template>
  <div
      class="skeleton"
      :style="{
      width,
      height,
      borderRadius: radius,
    }"
  />
</template>

<style scoped>
.skeleton {
  position: relative;
  flex-shrink: 0;
  overflow: hidden;
  background: var(--dark-alt);
  isolation: isolate;
}

.skeleton::after {
  content: '';
  position: absolute;
  inset: 0;
  transform: translateX(-100%);
  background: linear-gradient(
      100deg,
      transparent 20%,
      rgba(255, 255, 255, 0.045) 40%,
      rgba(255, 255, 255, 0.09) 50%,
      rgba(255, 255, 255, 0.045) 60%,
      transparent 80%
  );
  animation: shimmer 1.8s ease-in-out infinite;
}

@keyframes shimmer {
  100% {
    transform: translateX(100%);
  }
}

@media (prefers-reduced-motion: reduce) {
  .skeleton::after {
    animation: none;
  }
}
</style>