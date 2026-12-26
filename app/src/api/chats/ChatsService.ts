import type {OnceResponse, PaginatedResponse} from "@/types/response.ts";
import type {Chat} from "@/types/chat.ts";
import type {Message} from "@/types/message.ts";

import {apiDelete, apiGet, apiPost} from "@/api";

export const ChatsService = {
    getChats(
        payload: {
            page?: number
            limit?: number
            search?: string
            signal?: AbortSignal
        }
    ): Promise<PaginatedResponse<Chat>> {
        const {page = 1, limit = 21, search, signal} = payload

        return apiGet(`/chats`, {
            params: {
                page,
                limit,
                search,
            },
            timeout: 10000,
            signal,
        })
    },

    createChat(
        payload: {
            message: string
            signal?: AbortSignal
        }
    ): Promise<OnceResponse<{chatId: number; chatTitle: string}>> {
        const {message, signal} = payload

        return apiPost(`/chats`, {
            message,
        }, {
            timeout: 20000,
            signal,
        })
    },

    getMessages(
        payload: {
            chatId: number
            page?: number
            limit?: number
            signal?: AbortSignal
        }
    ): Promise<PaginatedResponse<Message>> {
        const {chatId, page = 1, limit = 21, signal} = payload

        return apiGet(`/chats/${chatId}/messages`, {
            params: {
                page,
                limit,
            },
            timeout: 10000,
            signal,
        })
    },

    createMessage(
        payload: {
            chatId: number
            message: string
            signal?: AbortSignal
        }
    ): Promise<OnceResponse<Message>> {
        const {chatId, message, signal} = payload

        return apiPost(`/chats/${chatId}/messages`, {
            message,
        }, {
            timeout: 15000,
            signal,
        })
    },

    deleteChat(
        payload: {
            chatId: number
            signal?: AbortSignal
        }
    ) {
        const {chatId, signal} = payload

        return apiDelete(`/chats/${chatId}`, {
            timeout: 10000,
            signal,
        })
    },
}