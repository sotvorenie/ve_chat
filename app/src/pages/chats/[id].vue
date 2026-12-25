<script setup lang="ts">
import {computed, onBeforeMount, ref} from "vue";
import {useRoute} from "vue-router";
import {definePage} from "unplugin-vue-router/runtime";

import type {Message} from "@/types/message.ts";

import {getErrMessage, isCanceledErr} from "@/api";
import {ChatsService} from "@api/chats/ChatsService.ts";

import {useAbortableRequest} from "@composables/useAbortableRequest.ts";

import ChatMessages from "@components/block/chats/ChatMessages.vue";

import ChatForm from "@components/common/ChatForm.vue";

import MessagesSkeleton from "@components/ui/skeletons/MessagesSkeleton.vue";

import useMessageStore from "@store/useMessageStore.ts";
const messageStore = useMessageStore();

definePage({
  meta:{
    requiresAuth: true,
  },
})

const route = useRoute()

const {nextSignal, isCurrent} = useAbortableRequest()

const chatId = computed(() => route.params.id)

const isLoading = ref<boolean>(false)
const page = ref<number>(1)
const total = ref<number>(0)
const hasMore = ref<boolean>(true)
const isMounted = ref<boolean>(false)

const messages = ref<Message[]>([])

const getMessages = async (isClear: boolean = false) => {
  if (!chatId.value) return

  if (isClear) {
    messages.value = []
    page.value = 1
    hasMore.value = true
    total.value = 0
  }

  isLoading.value = true
  const signal = nextSignal()

  try {
    const response = await ChatsService.getMessages({
      chatId: +chatId.value,
      page: page.value,
      signal,
    })

    if (isCurrent(signal)) {
      isMounted.value = true
      messages.value = response.data
      page.value = page.value + 1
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

onBeforeMount(getMessages)
</script>

<template>

  <div class="flex flex-col h-full gap-10">
    <MessagesSkeleton v-if="isLoading && !isMounted"/>

    <ChatMessages v-else :messages="messages"/>

    <ChatForm :is-loading="isLoading"/>
  </div>

</template>