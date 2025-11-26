import React, { createContext, useContext, useState, useEffect } from 'react'
import type { User, LoginCredentials } from '../types'
import { api } from '../services/api'


interface AuthContextType {
    user: User | null
    isAuthenticated: boolean
    isLoading: boolean
    login: (credentials: LoginCredentials) => Promise<void>
    register: (userData: { email: string; password: string; fullName?: string }) => Promise<void>
    logout: () => Promise<void>
}


const AuthContext = createContext<AuthContextType | undefined>(undefined)

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
    const [user, setUser] = useState<User | null>(null)
    const [isLoading, setIsLoading] = useState(true)

    useEffect(() => {
        const initAuth = () => {
            const storedUser = localStorage.getItem('user')
            const token = localStorage.getItem('authToken')

            if (storedUser && token) {
                try {
                    setUser(JSON.parse(storedUser))
                } catch (error) {
                    console.error('Failed to parse stored user:', error)
                    localStorage.removeItem('user')
                    localStorage.removeItem('authToken')
                }
            }

            setIsLoading(false)
        }

        initAuth()
    }, [])

    const login = async (credentials: LoginCredentials) => {
        try {
            const { user: loggedInUser } = await api.login(credentials)
            setUser(loggedInUser)
        } catch (error) {
            throw error
        }
    }

    const register = async (userData: { email: string; password: string; fullName?: string }) => {
        try {
            const { user: registeredUser } = await api.register(userData)
            setUser(registeredUser)
        } catch (error) {
            throw error
        }
    }

    const logout = async () => {
        try {
            await api.logout()
        } finally {
            setUser(null)
        }
    }

    const value: AuthContextType = {
        user,
        isAuthenticated: !!user,
        isLoading,
        login,
        register,
        logout,
    }
    return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}

export const useAuth = (): AuthContextType => {
    const context = useContext(AuthContext)
    if (!context) {
        throw new Error('useAuth must be used within an AuthProvider')
    }
    return context
}
