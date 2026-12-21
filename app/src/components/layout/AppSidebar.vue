<script setup lang="ts">
import {
  ChevronDown,
  CircleHelp,
  Clock,
  MessageSquarePlus,
  Plus,
  Search,
  Settings,
  Sparkles,
  UserRound,
  X
} from "lucide-vue-next";

const isMenuOpen = defineModel<Boolean>('isMenuOpen')

const chats = [
  { id: 1, title: 'Обсуждение архитектуры проекта' },
  { id: 2, title: 'Документация по API' },
  { id: 3, title: 'Анализ технического задания' },
  { id: 4, title: 'Работа с базой данных' },
]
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
    <div class="flex h-[68px] items-center justify-between px-5">
      <a href="#" class="flex items-center gap-2.5">
        <div class="flex size-9 items-center justify-center rounded-xl bg-accent text-white">
          <Sparkles :size="19" />
        </div>

        <span class="text-xl font-semibold tracking-tight">
            ve<span class="text-accent">Chat</span>
          </span>
      </a>

      <button
          class="flex size-9 items-center justify-center rounded-lg transition hover:bg-dark/5 md:hidden"
          @click="isMenuOpen = false"
      >
        <X :size="19" />
      </button>
    </div>

    <div class="flex flex-col gap-1 px-3 pt-5">
      <button class="flex h-10 items-center gap-3 rounded-xl bg-accent px-3 text-sm font-medium text-white transition hover:bg-accent/80 whitespace-nowrap">
        <Plus :size="18" />
        Новый чат

        <span class="text-xs ml-auto text-white/60">Ctrl + K</span>
      </button>

      <button class="flex h-10 items-center gap-3 rounded-xl px-3 text-sm transition hover:bg-light/5 whitespace-nowrap">
        <Search :size="18" />
        Поиск чатов
      </button>
    </div>

    <div class="mt-8 flex-1 overflow-y-auto px-3">
      <div class="mb-3 flex items-center justify-between px-2">
        <span class="text-xs font-semibold uppercase tracking-wider">История</span>
        <Clock :size="15" />
      </div>

      <div class="flex flex-col gap-1">
        <button v-for="chat in chats"
                :key="chat.id"
                class="group flex items-center gap-3 rounded-lg px-3 py-2.5 text-left text-sm transition hover:bg-light/5"
        >
          <MessageSquarePlus :size="16" class="shrink-0 transition group-hover:text-accent"/>

          <span class="truncate">{{ chat.title }}</span>
        </button>
      </div>
    </div>

    <div class="border-t border-dark/10 p-3">
      <button class="flex h-10 w-full items-center gap-3 rounded-lg px-3 text-sm transition hover:bg-dark/5">
        <CircleHelp :size="18" />
        Помощь
      </button>

      <button class="flex h-10 w-full items-center gap-3 rounded-lg px-3 text-sm transition hover:bg-dark/5">
        <Settings :size="18" />
        Настройки
      </button>

      <div class="mt-3 flex items-center gap-3 rounded-xl bg-dark/5 p-3">
        <div class="flex size-9 shrink-0 items-center justify-center rounded-full bg-accent/15 text-accent">
          <UserRound :size="18" />
        </div>

        <div class="min-w-0 flex-1">
          <div class="truncate text-sm font-medium">Пользователь</div>
          <div class="text-xs">Рабочее пространство</div>
        </div>

        <ChevronDown :size="16" />
      </div>
    </div>
  </aside>

</template>