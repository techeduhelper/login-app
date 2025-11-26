import { HttpContext } from '@adonisjs/core/http'

export default class DashboardController {

    /**
     * @index
     * @summary Get dashboard data
     * @description Returns dashboard statistics, recent activity, and notifications. Requires authentication.
     * @tag Dashboard
     * @security BearerAuth
     * @responseBody 200 - {"success": true, "message": "Dashboard data retrieved successfully", "data": {"stats": {"totalUsers": 1250, "activeProjects": 42, "completedTasks": 387, "pendingRequests": 15}, "recentActivity": [], "notifications": []}}
     * @responseBody 401 - {"success": false, "message": "Authentication required"}
     */
    async index({ response }: HttpContext) {
        try {

            const dashboardData = {
                stats: {
                    totalUsers: 1250,
                    activeProjects: 42,
                    completedTasks: 387,
                    pendingRequests: 15,
                },
                recentActivity: [
                    {
                        action: 'New user registered',
                        timestamp: new Date().toISOString(),
                    },
                    {
                        action: 'Project completed',
                        timestamp: new Date(Date.now() - 3600000).toISOString(),
                    },
                    {
                        action: 'Task assigned',
                        timestamp: new Date(Date.now() - 7200000).toISOString(),
                    },
                ],
                notifications: [
                    {
                        message: 'System maintenance scheduled for tonight',
                        type: 'info',
                    },
                    {
                        message: 'New feature released',
                        type: 'success',
                    },
                ],
            }

            return response.ok({
                success: true,
                message: 'Dashboard data retrieved successfully',
                data: dashboardData,
            })
        } catch (error) {
            return response.unauthorized({
                success: false,
                message: 'Authentication required',
            })
        }
    }


    /**
     * @test
     * @summary Test endpoint
     * @description Test endpoint that echoes back the received data. Useful for testing API connectivity.
     * @tag Testing
     * @requestBody {"key": "value"}
     * @responseBody 200 - {"success": true, "message": "Test endpoint working correctly", "receivedData": {}, "timestamp": "2025-11-26T10:00:00.000Z"}
     * @responseBody 400 - {"success": false, "message": "Invalid request data"}
     */
    async test({ request, response }: HttpContext) {
        try {
            const data = request.all()
            return response.ok({
                success: true,
                message: 'Test endpoint working correctly',
                receivedData: data,
                timestamp: new Date().toISOString(),
            })
        } catch (error) {
            return response.badRequest({
                success: false,
                message: 'Invalid request data',
            })
        }
    }
}
