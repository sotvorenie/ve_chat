import { ref } from 'vue'
import { defineStore } from 'pinia'

export interface ConfirmOptions {
    title: string
    message?: string
    confirmText?: string
    cancelText?: string
    isClosable?: boolean
}

const useConfirmStore = defineStore('confirm', () => {
    const isVisible = ref(false)

    const options = ref<ConfirmOptions>({
        title: '',
        message: '',
        confirmText: 'Подтвердить',
        cancelText: 'Отмена',
        isClosable: true,
    })

    let resolvePromise: ((value: boolean) => void) | null = null

    const open = (payload: ConfirmOptions): Promise<boolean> => {
        resolvePromise?.(false)

        options.value = {
            confirmText: 'Подтвердить',
            cancelText: 'Отмена',
            isClosable: true,
            ...payload,
        }

        isVisible.value = true

        return new Promise((resolve) => {
            resolvePromise = resolve
        })
    }

    const close = () => {
        if (!options.value.isClosable) return

        isVisible.value = false
        resolvePromise?.(false)
        resolvePromise = null
    }

    const confirm = () => {
        isVisible.value = false
        resolvePromise?.(true)
        resolvePromise = null
    }

    return {
        isVisible,
        options,

        open,
        close,
        confirm,
    }
})

export default useConfirmStore;
