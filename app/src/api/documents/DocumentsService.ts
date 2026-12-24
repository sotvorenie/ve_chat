import type {PaginatedResponse} from "@/types/response.ts";
import type { Document } from "@/types/document";

import {apiDelete, apiGet, apiPatch} from "@/api";

import {getProgress} from "@utils/progress.ts";

export const DocumentsService = {
    getDocuments(
      payload: {
          page?: number
          limit?: number
          signal?: AbortSignal
      }
    ): Promise<PaginatedResponse<Document>> {
        const {page = 1, limit = 21, signal} = payload

        return apiGet(`/documents`, {
            params: {
                page,
                limit,
            },
            signal,
        })
    },

    downloadDocument(
      payload: {
          id: number
          onProgress?: (percent: number | null) => void,
          signal?: AbortSignal
      }
    ) {
        const {id, onProgress, signal} = payload

        return apiGet<Blob>(`/documents/${id}/download`, {
            responseType: 'blob',
            signal,

            onDownloadProgress: (event) => {
                onProgress?.(getProgress(event))
            },
        })
    },

    deleteDocument(
      payload: {
          id: number
          signal?: AbortSignal
      }
    ) {
        const {id, signal} = payload

        return apiDelete(`/documents/${id}`, {signal})
    },

    updateName(
      payload: {
          id: number
          name: string
          signal?: AbortSignal
      }
    ) {
        const {id, name, signal} = payload

        return apiPatch(`documents/${id}/name`, {
            name,
        }, {signal})
    },
}