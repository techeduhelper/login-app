import React, { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { useAuth } from '../contexts/AuthContext'
import { api } from '../services/api'
import type { DashboardData } from '../types'
import '../styles/Dashboard.css'


export const Dashboard: React.FC = () => {
    const [dashboardData, setDashboardData] = useState<DashboardData | null>(null)
    const [isLoading, setIsLoading] = useState(true)
    const [error, setError] = useState('')
    const { user, logout } = useAuth()
    const navigate = useNavigate()

    useEffect(() => {
        const fetchDashboardData = async () => {
            try {
                const data = await api.getDashboard()
                setDashboardData(data)
            } catch (err: any) {
                setError(err.response?.data?.message || 'Failed to load dashboard data')
            } finally {
                setIsLoading(false)
            }
        }

        fetchDashboardData()
    }, [])

    // Handle logout
    const handleLogout = async () => {
        try {
            await logout()
            navigate('/login')
        } catch (err) {
            console.error('Logout error:', err)
            navigate('/login')
        }
    }

    if (isLoading) {
        return (
            <div className="dashboard-container">
                <div className="loading">Loading dashboard...</div>
            </div>
        )
    }

    if (error) {
        return (
            <div className="dashboard-container">
                <div className="error-message">{error}</div>
            </div>
        )
    }

    return (
        <div className="dashboard-container">
            <header className="dashboard-header">
                <div className="header-content">
                    <h1>Dashboard</h1>
                    <div className="user-info">
                        <span className="user-name">
                            {user?.fullName || user?.email}
                        </span>
                        <button onClick={handleLogout} className="logout-button">
                            Logout
                        </button>
                    </div>
                </div>
            </header>

            <main className="dashboard-main">
                <section className="welcome-section">
                    <h2>Welcome, {user?.fullName || 'User'}!</h2>
                    <p>Email: {user?.email}</p>
                </section>

                {dashboardData && (
                    <>
                        <section className="stats-section">
                            <h3>Statistics</h3>
                            <div className="stats-grid">
                                <div className="stat-card">
                                    <div className="stat-value">{dashboardData.stats.totalUsers}</div>
                                    <div className="stat-label">Total Users</div>
                                </div>
                                <div className="stat-card">
                                    <div className="stat-value">{dashboardData.stats.activeProjects}</div>
                                    <div className="stat-label">Active Projects</div>
                                </div>
                                <div className="stat-card">
                                    <div className="stat-value">{dashboardData.stats.completedTasks}</div>
                                    <div className="stat-label">Completed Tasks</div>
                                </div>
                                <div className="stat-card">
                                    <div className="stat-value">{dashboardData.stats.pendingRequests}</div>
                                    <div className="stat-label">Pending Requests</div>
                                </div>
                            </div>
                        </section>

                        <div className="dashboard-grid">
                            <section className="activity-section">
                                <h3>Recent Activity</h3>
                                <div className="activity-list">
                                    {dashboardData.recentActivity.map((activity) => (
                                        <div key={activity.id} className="activity-item">
                                            <div className="activity-action">{activity.action}</div>
                                            <div className="activity-time">
                                                {new Date(activity.timestamp).toLocaleString()}
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            </section>

                            <section className="notifications-section">
                                <h3>Notifications</h3>
                                <div className="notifications-list">
                                    {dashboardData.notifications.map((notification) => (
                                        <div key={notification.id} className={`notification-item ${notification.type}`}>
                                            <div className="notification-message">{notification.message}</div>
                                            <div className="notification-type">{notification.type}</div>
                                        </div>
                                    ))}
                                </div>
                            </section>
                        </div>
                    </>
                )}
            </main>
        </div>
    )
}
