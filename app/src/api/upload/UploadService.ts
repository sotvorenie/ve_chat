import {apiPost} from "@/api";

import {getProgress} from "@utils/progress.ts";

export const UploadService = {
    uploadDocuments(
        payload: {
            files: File[]
            onProgress?: (percent: number | null) => void
            signal?: AbortSignal
        }
    ) {
        const { files, onProgress, signal } = payload

        const formData = new FormData()
        for (const file of files) {
            formData.append('files', file)
        }

        return apiPost('/upload/documents', formData, {
            signal,

            onUploadProgress: (event) => {
                onProgress?.(getProgress(event))
            },
        })
    },
}