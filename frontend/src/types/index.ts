
export interface User {
    id: number
    email: string
    fullName: string | null
}

export interface LoginCredentials {
    email: string
    password: string
}

export interface ApiResponse<T = any> {
    success: boolean
    message: string
    data?: T
}

export interface DashboardData {
    stats: {
        totalUsers: number
        activeProjects: number
        completedTasks: number
        pendingRequests: number
    }
    recentActivity: Array<{
        id: number
        action: string
        timestamp: string
    }>
    notifications: Array<{
        id: number
        message: string
        type: string
    }>
}
