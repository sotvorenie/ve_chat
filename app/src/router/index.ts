import { createRouter, createWebHistory } from 'vue-router'
import { routes } from 'vue-router/auto-routes'
import useUserStore from "@store/useUserStore.ts";

const router = createRouter({
    history: createWebHistory(),
    routes,
})

router.beforeEach((to) => {
    const userStore = useUserStore()

    if (to.meta.requiresAuth && !userStore.isLogged) {
        return '/login'
    }

    if (to.meta.guestOnly && userStore.isLogged) {
        return '/'
    }
})

export default router