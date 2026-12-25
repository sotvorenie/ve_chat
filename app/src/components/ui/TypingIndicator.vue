<template>
  <div class="flex items-center gap-1.5">
        <span
            v-for="i in 3"
            :key="i"
            class="size-2 rounded-full bg-dark-5 animate-bounce-dot"
            :style="{ animationDelay: `${(i - 1) * 150}ms` }"
        />
  </div>
</template>

<style scoped>
@keyframes bounce-dot {
  0%, 60%, 100% {
    transform: translateY(0);
    opacity: 0.4;
  }

  30% {
    transform: translateY(-5px);
    opacity: 1;
  }
}

.animate-bounce-dot {
  animation: bounce-dot 1s infinite ease-in-out;
}
</style>