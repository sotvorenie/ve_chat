import {
    type MaybeRef,
    type MaybeRefOrGetter,
    onBeforeUnmount,
    onMounted,
    toValue,
    watch,
    nextTick,
} from 'vue'

export const useObserve = (
    element: MaybeRef<HTMLElement | null>,
    func: () => Promise<void> | void,
    hasMore: MaybeRefOrGetter<boolean> = true,
    loading: MaybeRefOrGetter<boolean> = false,
    root: MaybeRef<HTMLElement | null> = null,
) => {
    let observer: IntersectionObserver | null = null
    let isProcessing = false
    let cooldownUntil = 0
    let isMounted = false

    const canRun = () =>
        !isProcessing &&
        Date.now() >= cooldownUntil &&
        toValue(hasMore) &&
        !toValue(loading) &&
        !!toValue(element)

    const run = async () => {
        if (!canRun()) return
        isProcessing = true
        try {
            await func()
        } finally {
            isProcessing = false
            cooldownUntil = Date.now() + 400
        }
    }

    const clearObserver = () => {
        observer?.disconnect()
        observer = null
    }

    const setup = async () => {
        clearObserver()

        if (!isMounted) return

        const el = toValue(element)
        const rt = toValue(root)
        const more = toValue(hasMore)
        const busy = toValue(loading)

        if (!el || !more || busy) return
        if (typeof IntersectionObserver === 'undefined') return

        await nextTick()
        if (!isMounted || !el.isConnected) return

        observer = new IntersectionObserver(
            (entries) => {
                if (entries.some((e) => e.isIntersecting)) run()
            },
            { root: rt, rootMargin: '300px' },
        )
        observer.observe(el)
    }

    watch(
        [
            () => toValue(root),
            () => toValue(element),
            () => toValue(hasMore),
            () => toValue(loading),
        ],
        async ([,, more, busy]) => {
            if (!isMounted) return
            if (!more || busy) return clearObserver()
            await setup()
        },
    )

    onMounted(async () => {
        isMounted = true
        await setup()
    })

    onBeforeUnmount(() => {
        isMounted = false
        clearObserver()
    })
}