import type {ListResponse} from "@/types/response.ts";
import type {Document} from "@/types/document.ts";

import {apiPost} from "@/api";

import {getProgress} from "@utils/progress.ts";

export const UploadService = {
    uploadDocuments(
        payload: {
            files: File[]
            name: string
            onProgress?: (percent: number | null) => void
            signal?: AbortSignal
        }
    ): Promise<ListResponse<Document>> {
        const { files, name, onProgress, signal } = payload

        const formData = new FormData()
        for (const file of files) {
            formData.append('files', file)
        }
        formData.append('name', name)

        return apiPost('/upload/documents', formData, {
            signal,

            onUploadProgress: (event) => {
                onProgress?.(getProgress(event))
            },
        })
    },
}