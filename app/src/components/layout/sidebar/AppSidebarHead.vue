<script setup lang="ts">
import {inject, type Ref} from "vue";
import {Sparkles, X} from "lucide-vue-next";

const isMenuOpen = inject<Ref<boolean>>('isMenuOpen')
</script>

<template>

  <div class="flex h-[68px] items-center justify-between px-5">
    <RouterLink to="/" class="flex items-center gap-2.5">
      <div class="flex size-9 items-center justify-center rounded-xl bg-accent text-white">
        <Sparkles :size="19" />
      </div>

      <span class="text-xl font-semibold tracking-tight">
            ve<span class="text-accent">Chat</span>
        </span>
    </RouterLink>

    <button class="flex size-9 items-center justify-center rounded-lg transition hover:bg-dark/5 md:hidden"
            @click="isMenuOpen = false"
    >
      <X :size="19" />
    </button>
  </div>

</template>