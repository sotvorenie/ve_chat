import type {ListResponse} from "@/types/response.ts";
import type {Document} from "@/types/document.ts";

import {apiPost} from "@/api";

import {getProgress} from "@utils/progress.ts";

export const UploadService = {
    uploadDocuments(
        payload: {
            file: File
            name: string
            onProgress?: (percent: number | null) => void
            signal?: AbortSignal
        }
    ): Promise<ListResponse<Document>> {
        const { file, name, onProgress, signal } = payload

        const formData = new FormData()
        formData.append('file', file)
        formData.append('name', name)

        return apiPost('/upload/document', formData, {
            signal,

            onUploadProgress: (event) => {
                onProgress?.(getProgress(event))
            },
        })
    },
}