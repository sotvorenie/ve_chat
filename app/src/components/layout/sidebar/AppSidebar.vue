<script setup lang="ts">
import {computed, inject, type Ref, ref} from "vue";
import {RouterLink} from "vue-router";
import {Plus, Settings, Files} from "lucide-vue-next";

import type {Chat} from "@/types/chat.ts";

import AppSidebarHelp from "@components/layout/sidebar/AppSidebarHelp.vue";
import AppSidebarBtn from "@components/layout/sidebar/AppSidebarBtn.vue";
import AppSidebarSearch from "@components/layout/sidebar/AppSidebarSearch.vue";
import AppSidebarHead from "@components/layout/sidebar/AppSidebarHead.vue";
import AppSidebarChats from "@components/layout/sidebar/AppSidebarChats.vue";
import AppSidebarUser from "@components/layout/sidebar/AppSidebarUser.vue";

import useUserStore from "@store/useUserStore.ts";
const userStore = useUserStore();

const isMenuOpen = inject<Ref<boolean>>('isMenuOpen')

const chats: Chat[] = [
  { id: 1, title: 'Обсуждение архитектуры проекта' },
  { id: 2, title: 'Документация по API' },
  { id: 3, title: 'Анализ технического задания' },
  { id: 4, title: 'Работа с базой данных' },
]

const searchName = ref<string>('')

const filteredChats = computed(() => {
  return chats.filter(chat => chat.title.toLowerCase().includes(searchName.value.trim().toLowerCase()))
})
</script>

<template>

  <Transition name="fade">
    <div v-if="isMenuOpen"
         class="fixed inset-0 z-30 bg-black/50 backdrop-blur-sm md:hidden"
         @click="isMenuOpen = false"
    />
  </Transition>

  <aside
      :class="[
         'fixed md:relative inset-y-0 left-0 z-40 flex shrink-0 flex-col border-dark-5 bg-dark-alt transition-all duration-300 md:translate-x-0 overflow-hidden',
         isMenuOpen ? 'translate-x-0 border-r' : '-translate-x-full md:translate-x-0 opacity-0'
      ]"
  >
    <AppSidebarHead/>

    <div class="flex flex-col gap-1 px-3 pt-5">
      <Component
          :is="userStore.isLogged ? 'button' : RouterLink"
          :to="!userStore.isLogged ? '/auth' : undefined"
          class="flex h-10 items-center gap-3 rounded-xl bg-accent px-3 text-sm font-medium text-white transition hover:bg-accent/80 whitespace-nowrap"
      >
        <Plus :size="18" />
        Новый чат
        <span class="ml-auto text-xs text-white/60">Ctrl + K</span>
      </Component>

      <AppSidebarSearch v-model:search-name="searchName" />
    </div>

    <AppSidebarChats :chats="filteredChats"/>

    <div class="border-t border-dark/10 p-3">
      <RouterLink to="/documents" v-slot="{isActive}">
        <AppSidebarBtn :is-active="isActive">
          <Files :size="18" />
          Документы
        </AppSidebarBtn>
      </RouterLink>

      <AppSidebarHelp/>

      <RouterLink to="/settings" v-slot="{isActive}">
        <AppSidebarBtn :is-active="isActive">
          <Settings :size="18" />
          Настройки
        </AppSidebarBtn>
      </RouterLink>

      <AppSidebarUser/>
    </div>
  </aside>

</template>