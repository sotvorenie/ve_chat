import type {Meta} from "@/types/meta.ts";

export interface OnceResponse<T> {
    data: T
}

export interface ListResponse<T> {
    data: T[]
}

export interface PaginatedResponse<T> extends ListResponse<T> {
    meta: Meta
}