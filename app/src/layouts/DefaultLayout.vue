<script setup lang="ts">
import {computed, provide, ref} from "vue";
import {useRoute} from "vue-router";

import AppSidebar from "@/components/layout/sidebar/AppSidebar.vue";
import AppHeader from "@/components/layout/AppHeader.vue";

const route = useRoute()

const pageScroll = computed(() => route.meta.pageScroll ?? true)

const isMenuOpen = ref(true)
provide("isMenuOpen", isMenuOpen)
</script>

<template>
  <div
    :class="[
        'h-screen grid transition-[grid-template-columns] duration-300 ease-in-out',
        isMenuOpen ? 'md:grid-cols-[280px_1fr]' : 'md:grid-cols-[0px_1fr]',
    ]"
  >
    <AppSidebar/>

    <div class="relative flex flex-col h-screen">
      <AppHeader class="shrink-0" />

      <main
          :class="[
              'p-7 lg:p-8 flex-1 flex flex-col gap-4 w-full max-w-[900px] mx-auto',
              pageScroll ? 'overflow-y-auto scrollbar-thin' : 'overflow-hidden',
          ]"
      >
        <slot/>
      </main>
    </div>
  </div>
</template>