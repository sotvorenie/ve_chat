export type SortBy = 'old' | 'new' | 'heavy' | 'light'

export interface FiltersForDocuments {
    search: string | undefined
    type: string | undefined
    sort_by: string | undefined
}