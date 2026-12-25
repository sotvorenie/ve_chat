import {defineStore} from "pinia";
import {ref} from "vue";

import type {Chat} from "@/types/chat.ts";

const useChatsStore = defineStore('chatsStore', () => {
    const chats = ref<Partial<Chat>[]>([])

    const createChat = () => {
        chats.value.unshift({id: -1})
    }

    const deleteChat = () => {
        chats.value = chats.value.filter(chat => chat.id !== -1)
    }

    const updateChat = (
        id: number,
        title: string,
    ) => {
        chats.value = chats.value.map(chat => {
            if (chat.id !== -1) return chat
            return {
                id,
                title,
            }
        })
    }

    const clear = () => {
        chats.value = []
    }

    return {
        chats,

        createChat,
        deleteChat,
        updateChat,
        clear,
    }
})

export default useChatsStore;