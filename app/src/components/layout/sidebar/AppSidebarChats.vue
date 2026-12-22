<script setup lang="ts">
import {ref} from "vue";
import {Clock, MessageSquarePlus} from "lucide-vue-next";

import type {Chat} from "@/types/chat.ts";

import AppSidebarBtn from "@components/layout/sidebar/AppSidebarBtn.vue";

defineProps<{
  chats: Chat[]
}>()

const listRef = ref<HTMLUListElement | null>(null)

const isBottom = ref<boolean>(false)
const isScrolled = ref<boolean>(false)

const onScroll = () => {
  if (!listRef.value) return

  const list = listRef.value

  const scrollTop = list.scrollTop
  isScrolled.value = scrollTop >= 40
  isBottom.value = list.scrollHeight - list.clientHeight - scrollTop <= 10
}
</script>

<template>

  <div class="relative mt-8 flex-1 flex flex-col px-3 min-h-0 overflow-hidden">
    <div class="mb-3 flex items-center justify-between px-2">
      <span class="text-xs font-semibold uppercase tracking-wider">История</span>
      <Clock :size="15" />
    </div>

    <div class="relative flex-1 min-h-0">
      <ul class="flex flex-col gap-1 h-full overflow-y-auto"
          ref="listRef"
          v-auto-animate
          @scroll="onScroll"
      >
        <li v-for="chat in chats" :key="chat.id">
          <AppSidebarBtn>
            <MessageSquarePlus :size="16" class="shrink-0 transition group-hover:text-accent"/>
            <span class="truncate">{{ chat.title }}</span>
          </AppSidebarBtn>
        </li>
      </ul>

      <TransitionGroup name="fade">
        <div v-if="isScrolled" class="pointer-events-none absolute top-0 left-0 right-0 h-8 bg-gradient-to-b from-dark-alt to-transparent"/>
        <div v-if="!isBottom" class="pointer-events-none absolute bottom-0 left-0 right-0 h-8 bg-gradient-to-t from-dark-alt to-transparent"/>
      </TransitionGroup>
    </div>
  </div>

</template>