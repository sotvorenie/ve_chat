export type DocumentType = 'PDF' | 'TXT' | 'DOCX'

export interface Document {
    id: number
    name: string
    url: string
    type: DocumentType
    size: number
}