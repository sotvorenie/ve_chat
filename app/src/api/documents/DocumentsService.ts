import {fetchEventSource} from "@microsoft/fetch-event-source";

import type {PaginatedResponse} from "@/types/response.ts";
import type {Document, DocumentProcessing} from "@/types/document";
import type {FiltersForDocuments} from "@/types/filters.ts";

import {apiDelete, apiGet, apiPatch} from "@/api";

import {getProgress} from "@utils/progress.ts";
import {getToken} from "@utils/auth.ts";

export const DocumentsService = {
    getDocuments(
      payload: {
          page?: number
          filters?: FiltersForDocuments
          limit?: number
          signal?: AbortSignal
      }
    ): Promise<PaginatedResponse<Document>> {
        const {page = 1, limit = 21, filters, signal} = payload

        return apiGet(`/documents`, {
            params: {
                page,
                limit,
                search: filters?.search,
                type: filters?.type,
                sort_by: filters?.sort_by,
            },
            timeout: 10000,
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

        return apiDelete(`/documents/${id}`, {
            timeout: 20000,
            signal,
        })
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
        }, {
            timeout: 10000,
            signal,
        })
    },

    events(payload: {
        id: number
        onEvent: (document: DocumentProcessing) => void
        onError?: (error: unknown) => void
        signal?: AbortSignal
    }) {
        const {id, onEvent, onError, signal} = payload

        const controller = new AbortController()

        if (signal) {
            signal.addEventListener('abort', () => controller.abort(), {once: true})
        }

        fetchEventSource(`${import.meta.env.VITE_API_URL}/api/documents/${id}/events`, {
            method: 'GET',
            headers: {
                Authorization: `Bearer ${getToken()}`,
            },
            signal: controller.signal,

            async onopen(response) {
                if (!response.ok) {
                    throw new Error(`SSE error: ${response.status}`)
                }

                if (!response.headers.get('content-type')?.includes('text/event-stream')) {
                    throw new Error('Invalid SSE response')
                }
            },

            onmessage(event) {
                if (event.event !== 'document-progress') return

                const document = JSON.parse(event.data) as DocumentProcessing

                onEvent(document)

                if (document.status === 'COMPLETED' || document.status === 'FAILED') {
                    controller.abort()
                }
            },

            onerror(error) {
                onError?.(error)
                throw error
            },
        }).catch((error) => {
            if (!controller.signal.aborted) {
                onError?.(error)
            }
        })

        return () => {
            controller.abort()
        }
    },
}