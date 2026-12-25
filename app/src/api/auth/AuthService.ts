import type {UserWithToken} from "@/types/user.ts";

import {apiGet, apiPost} from "@/api";

export const AuthService = {
    auth(
        payload: {
            login: string
            password: string
            signal?: AbortSignal
        }
    ): Promise<UserWithToken> {
        const {login, password, signal} = payload

        return apiPost(`/auth/login`, {
            login,
            password,
        }, {
            timeout: 10000,
            signal,
        })
    },

    registration(
        payload: {
            login: string
            password: string
            name: string
            signal?: AbortSignal
        }
    ): Promise<UserWithToken> {
        const {login, password, name, signal} = payload

        return apiPost(`/auth/register`, {
            login,
            password,
            name,
        }, {
            timeout: 10000,
            signal,
        })
    },

    getMe(): Promise<UserWithToken> {
        return apiGet('/auth/me', {timeout: 10000})
    },

    logOutAll() {
        return apiPost('/auth/logout-all', {timeout: 10000})
    },
}