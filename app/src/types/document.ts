export type DocumentType = 'PDF' | 'TXT' | 'DOCX'

export type DocumentStatus =
    | 'PENDING'
    | 'PROCESSING'
    | 'COMPLETED'
    | 'FAILED'

export type DocumentStage =
    | 'PARSING'
    | 'CHUNKING'
    | 'EMBEDDING'
    | 'SAVING'

export interface Document {
    id: number
    name: string
    url: string
    type: DocumentType
    size: number
}

export interface DocumentProcessing {
    id: number
    status: DocumentStatus
    stage: DocumentStage | null
    error: string | null
}