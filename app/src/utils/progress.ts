import type { AxiosProgressEvent } from 'axios'

export const getProgress = (event: AxiosProgressEvent) => {
    if (!event.total) return null

    return Math.round((event.loaded / event.total) * 100)
}
