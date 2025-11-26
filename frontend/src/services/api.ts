import axios from 'axios'
import type { LoginCredentials, User, DashboardData, ApiResponse } from '../types'

// Base API URL
const API_BASE_URL = 'http://localhost:3333'

const apiClient = axios.create({
    baseURL: API_BASE_URL,
    headers: {
        'Content-Type': 'application/json',
    },
})

// Request interceptor 
apiClient.interceptors.request.use(
    (config) => {
        const token = localStorage.getItem('authToken')
        if (token) {
            config.headers.Authorization = `Bearer ${token}`
        }
        return config
    },
    (error) => {
        return Promise.reject(error)
    }
)

// Response interceptor 
apiClient.interceptors.response.use(
    (response) => response,
    (error) => {
        // Handle 401 Unauthorized errors
        if (error.response?.status === 401) {
            localStorage.removeItem('authToken')
            localStorage.removeItem('user')
            window.location.href = '/login'
        }
        return Promise.reject(error)
    }
)

export const api = {
    // Login user
    login: async (credentials: LoginCredentials): Promise<{ token: string; user: User }> => {
        const response = await apiClient.post<ApiResponse<{ token: string; user: User }>>(
            '/api/login',
            credentials
        )
        if (response.data.success && response.data.data) {
            const { token, user } = response.data.data
            localStorage.setItem('authToken', token)
            localStorage.setItem('user', JSON.stringify(user))
            return { token, user }
        }
        throw new Error(response.data.message || 'Login failed')
    },

    // Register new user
    register: async (userData: { email: string; password: string; fullName?: string }): Promise<{ token: string; user: User }> => {
        const response = await apiClient.post<ApiResponse<{ token: string; user: User }>>(
            '/api/register',
            userData
        )
        if (response.data.success && response.data.data) {
            const { token, user } = response.data.data
            localStorage.setItem('authToken', token)
            localStorage.setItem('user', JSON.stringify(user))
            return { token, user }
        }
        throw new Error(response.data.message || 'Registration failed')
    },

    // Logout the current user
    logout: async (): Promise<void> => {
        try {
            await apiClient.post('/api/logout')
        } finally {
            localStorage.removeItem('authToken')
            localStorage.removeItem('user')
        }
    },

    // Get current user
    getCurrentUser: async (): Promise<User> => {
        const response = await apiClient.get<ApiResponse<User>>('/api/user')

        if (response.data.success && response.data.data) {
            return response.data.data
        }
        throw new Error(response.data.message || 'Failed to fetch user data')
    },

    // Get dashboard data
    getDashboard: async (): Promise<DashboardData> => {
        const response = await apiClient.get<ApiResponse<DashboardData>>('/api/dashboard')

        if (response.data.success && response.data.data) {
            return response.data.data
        }

        throw new Error(response.data.message || 'Failed to fetch dashboard data')
    },

    // Test endpoint
    testEndpoint: async (data: any): Promise<any> => {
        const response = await apiClient.post<ApiResponse>('/api/test', data)
        return response.data
    },
}
