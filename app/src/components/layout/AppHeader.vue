<script setup lang="ts">
import {inject, type Ref} from "vue";
import {
  ChevronDown,
  PanelLeftClose, PanelLeftOpen,
  UserRound,
} from "lucide-vue-next";

const isMenuOpen = inject<Ref<boolean>>('isMenuOpen')
</script>

<template>

  <header class="flex h-[68px] shrink-0 items-center justify-between bg-dark-alt px-4 sm:px-6">
    <div class="flex items-center gap-3">
      <button
          class="flex size-9 items-center justify-center rounded-lg transition hover:bg-dark/5"
          @click="isMenuOpen = !isMenuOpen"
      >
        <PanelLeftClose v-if="isMenuOpen" :size="19" />
        <PanelLeftOpen v-else :size="19" />
      </button>

      <div class="flex items-center gap-2 text-sm font-medium">
        <span>veChat</span>
        <span>/</span>
        <span>Новый чат</span>
      </div>
    </div>

    <button class="flex items-center gap-2 rounded-xl border border-light/10 px-3 py-2 text-sm font-medium transition hover:bg-dark/5">
      <UserRound :size="16" />
      <span class="hidden sm:inline">Профиль</span>
      <ChevronDown :size="15" />
    </button>
  </header>

</template>