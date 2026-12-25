<script setup lang="ts">
import {ref} from "vue";
import {definePage} from "unplugin-vue-router/runtime";
import {useRouter} from "vue-router";

import {getErrMessage, isCanceledErr} from "@/api";
import {ChatsService} from "@api/chats/ChatsService.ts";

import {useAbortableRequest} from "@composables/useAbortableRequest.ts";

import IndexInfo from "@components/block/index/IndexInfo.vue";

import ChatForm from "@components/common/ChatForm.vue";

import useMessageStore from "@store/useMessageStore.ts";
const messageStore = useMessageStore();
import useChatsStore from "@store/useChatsStore.ts";
const chatsStore = useChatsStore();

definePage({
  meta: {
    requiresAuth: true,
  },
})

const router = useRouter()

const {nextSignal, isCurrent} = useAbortableRequest()

const isLoading = ref<boolean>(false)

const success = ({chatId, chatTitle}: {chatId: number, chatTitle: string}) => {
  chatsStore.updateChat(chatId, chatTitle)
  router.replace(`/chats/${chatId}`)
}

const createChat = async (message: string) => {
  if (isLoading.value) return

  isLoading.value = true
  const signal = nextSignal()
  chatsStore.createChat()

  try {
    const response = await ChatsService.createChat({
      message,
      signal,
    })

    success(response.data)
  } catch (err: unknown) {
    if (isCanceledErr(err)) return
    messageStore.show(getErrMessage(err))
    chatsStore.deleteChat()
  } finally {
    if (isCurrent(signal)) {
      isLoading.value = false
    }
  }
}
</script>

<template>
  <IndexInfo/>

  <ChatForm :is-disabled="isLoading"
            :is-loading="isLoading"
            @submit="createChat"
  />
</template>
