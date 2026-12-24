export type UserRole = 'USER' | 'ADMIN'

export interface User {
    id: number
    name: string
    role: UserRole
}

export interface UserWithToken {
    user: User,
    token: string
}