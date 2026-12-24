import {defineStore} from "pinia";
import {ref} from "vue";

import type {User} from "@/types/user.ts";

const useUserStore = defineStore('userStore', () => {
    const user = ref<User>({
        id: -1,
        name: '',
        role: 'USER',
    })

    const isLogged = ref<boolean>(false)

    const clear = () => {
        user.value = {
            id: -1,
            name: '',
            role: 'USER',
        }
        isLogged.value = false
    }

    return {
        user,
        isLogged,

        clear,
    }
})

export default useUserStore;