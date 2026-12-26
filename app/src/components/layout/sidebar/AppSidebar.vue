<script setup lang="ts">
import {inject, onBeforeMount, type Ref, ref, watch} from "vue";
import {RouterLink} from "vue-router";
import {Plus, Settings, Files} from "lucide-vue-next";
import {useDebounceFn} from "@vueuse/core";

import {getErrMessage, isCanceledErr} from "@/api";
import {ChatsService} from "@api/chats/ChatsService.ts";

import {useAbortableRequest} from "@composables/useAbortableRequest.ts";

import AppSidebarHelp from "@components/layout/sidebar/AppSidebarHelp.vue";
import AppSidebarBtn from "@components/layout/sidebar/AppSidebarBtn.vue";
import AppSidebarSearch from "@components/layout/sidebar/AppSidebarSearch.vue";
import AppSidebarHead from "@components/layout/sidebar/AppSidebarHead.vue";
import AppSidebarChats from "@components/layout/sidebar/AppSidebarChats.vue";
import AppSidebarUser from "@components/layout/sidebar/AppSidebarUser.vue";

import useUserStore from "@store/useUserStore.ts";
const userStore = useUserStore();
import useMessageStore from "@store/useMessageStore.ts";
const messageStore = useMessageStore();
import useChatsStore from "@store/useChatsStore.ts";
const chatsStore = useChatsStore();

const {nextSignal, isCurrent} = useAbortableRequest()

const isMenuOpen = inject<Ref<boolean>>('isMenuOpen')

const searchName = ref<string>('')

const isLoading = ref<boolean>(false)
const page = ref<number>(1)
const total = ref<number>(0)
const hasMore = ref<boolean>(true)
const isMounted = ref<boolean>(false)

const getChats = async (isClear: boolean = false) => {
  if (isClear) {
    isMounted.value = false
    chatsStore.clear()
    page.value = 1
    total.value = 0
    hasMore.value = true
  }

  isLoading.value = true
  const signal = nextSignal()

  try {
    const response = await ChatsService.getChats({
      page: page.value,
      search: searchName.value || undefined,
      signal,
    })

    if (isCurrent(signal)) {
      isMounted.value = true
      chatsStore.chats = response.data
      page.value += 1
      total.value = response.meta.total
      hasMore.value = response.meta.hasMore
    }
  } catch (err: unknown) {
    if (isCanceledErr(err)) return
    messageStore.show(getErrMessage(err))
  } finally {
    if (isCurrent(signal)) {
      isLoading.value = false
    }
  }
}

const debouncedSearch = useDebounceFn(() => getChats(true), 500)

watch(searchName, debouncedSearch)

onBeforeMount(getChats)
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
      <RouterLink :to="userStore.isLogged ? '/' : '/auth'"
                  class="flex h-10 items-center gap-3 rounded-xl bg-accent px-3 text-sm font-medium text-white transition hover:bg-accent/80 whitespace-nowrap"
      >
        <Plus :size="18" />
        Новый чат
        <span class="ml-auto text-xs text-white/60">Ctrl + K</span>
      </RouterLink>

      <AppSidebarSearch v-model:search-name="searchName" />
    </div>

    <AppSidebarChats :is-loading="isLoading"
                     :is-mounted="isMounted"
    />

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