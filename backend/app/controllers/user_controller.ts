import { HttpContext } from '@adonisjs/core/http'

export default class UserController {

    /**
     * @me
     * @summary Get current user
     * @description Returns the authenticated user's information. Requires authentication.
     * @tag User
     * @security BearerAuth
     * @responseBody 200 - {"success": true, "message": "User data retrieved successfully", "data": {"id": 1, "email": "user@example.com", "fullName": "John Doe", "createdAt": "2025-11-26T10:00:00.000Z"}}
     * @responseBody 401 - {"success": false, "message": "Authentication required"}
     */
    async me({ auth, response }: HttpContext) {
        try {
            const user = auth.getUserOrFail()

            return response.ok({
                success: true,
                message: 'User data retrieved successfully',
                data: {
                    id: user.id,
                    email: user.email,
                    fullName: user.fullName,
                    createdAt: user.createdAt,
                },
            })
        } catch (error) {
            return response.unauthorized({
                success: false,
                message: 'Authentication required',
            })
        }
    }
}
