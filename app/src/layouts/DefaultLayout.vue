<script setup lang="ts">
import {ref} from "vue";

import AppSidebar from "@/components/layout/AppSidebar.vue";
import AppHeader from "@/components/layout/AppHeader.vue";

const isMenuOpen = ref(true)
</script>

<template>
  <div
    :class="[
        'h-screen grid transition-[grid-template-columns] duration-300 ease-in-out',
        isMenuOpen ? 'md:grid-cols-[280px_1fr]' : 'md:grid-cols-[0px_1fr]',
    ]"
  >
    <AppSidebar v-model:is-menu-open="isMenuOpen"/>

    <div class="relative flex flex-col grow overflow-y-auto scrollbar-thin">
      <AppHeader v-model:is-menu-open="isMenuOpen"/>

      <main class="p-7 lg:p-8 grow flex flex-col gap-4 w-full max-w-[900px] mx-auto">
        <RouterView/>
      </main>
    </div>
  </div>
</template>