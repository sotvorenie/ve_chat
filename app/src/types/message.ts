export type MessageRole = 'USER' | 'ASSISTANT'

export interface Message {
    id: number
    role: MessageRole
    content: string
}