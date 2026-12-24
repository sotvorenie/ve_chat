import { createRouter, createWebHistory } from 'vue-router'
import { routes } from 'vue-router/auto-routes'
import useUserStore from "@store/useUserStore.ts";
import {getMe} from "@utils/auth.ts";

const router = createRouter({
    history: createWebHistory(),
    routes,
})

router.beforeEach(async (to) => {
    const userStore = useUserStore()

    if (to.meta.guestOnly) {
        if (userStore.isLogged) return '/'
        return true
    }

    if (!userStore.isLogged) await getMe()

    if (!userStore.isLogged || userStore.user.id < 0) {
        return {
            path: '/auth',
            query: {
                redirect: to.fullPath,
            },
        }
    }

    return true
})

export default router