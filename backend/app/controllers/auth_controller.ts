import User from '#models/user'
import { HttpContext } from '@adonisjs/core/http'


export default class AuthController {

    /**
     * @register
     * @summary Register a new user
     * @description Creates a new user account with email and password.
     * @tag Authentication
     * @requestBody {"email": "user@example.com", "password": "password123", "fullName": "John Doe"}
     * @responseBody 201 - {"success": true, "message": "User registered successfully", "data": {"token": "string", "user": {"id": 1, "email": "user@example.com", "fullName": "John Doe"}}}
     * @responseBody 400 - {"success": false, "message": "Email and password are required"}
     * @responseBody 409 - {"success": false, "message": "User with this email already exists"}
     * @responseBody 500 - {"success": false, "message": "An error occurred during registration"}
     */
    async register({ request, response }: HttpContext) {
        try {
            const { email, password, fullName } = request.only(['email', 'password', 'fullName'])

            // Validate required fields
            if (!email || !password) {
                return response.badRequest({
                    success: false,
                    message: 'Email and password are required',
                })
            }

            // Validate email format
            const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
            if (!emailRegex.test(email)) {
                return response.badRequest({
                    success: false,
                    message: 'Invalid email format',
                })
            }

            // Validate password length
            if (password.length < 6) {
                return response.badRequest({
                    success: false,
                    message: 'Password must be at least 6 characters long',
                })
            }

            // Check if user already exists
            const existingUser = await User.findBy('email', email)
            if (existingUser) {
                return response.conflict({
                    success: false,
                    message: 'User with this email already exists',
                })
            }

            // Create new user
            const user = await User.create({
                email,
                password,
                fullName: fullName || null,
            })

            // Generate access token
            const token = await User.accessTokens.create(user)

            return response.created({
                success: true,
                message: 'User registered successfully',
                data: {
                    token: token.value!.release(),
                    user: {
                        id: user.id,
                        email: user.email,
                        fullName: user.fullName,
                    },
                },
            })
        } catch (error) {
            console.error('Registration error:', error)
            return response.internalServerError({
                success: false,
                message: 'An error occurred during registration',
            })
        }
    }

    /**
     * @login
     * @summary User login
     * @description Authenticates a user with email and password..
     * @tag Authentication
     * @requestBody {"email": "user@example.com", "password": "password123"}
     * @responseBody 200 - {"success": true, "message": "Login successful", "data": {"token": "string", "user": {"id": 1, "email": "user@example.com", "fullName": "John Doe"}}}
     * @responseBody 400 - {"success": false, "message": "Email and password are required"}
     * @responseBody 401 - {"success": false, "message": "Invalid credentials"}
     */
    async login({ request, response }: HttpContext) {
        try {
            const { email, password } = request.only(['email', 'password'])
            if (!email || !password) {
                return response.badRequest({
                    success: false,
                    message: 'Email and password are required',
                })
            }
            const user = await User.verifyCredentials(email, password)
            const token = await User.accessTokens.create(user)

            return response.ok({
                success: true,
                message: 'Login successful',
                data: {
                    token: token.value!.release(),
                    user: {
                        id: user.id,
                        email: user.email,
                        fullName: user.fullName,
                    },
                },
            })
        } catch (error) {
            return response.unauthorized({
                success: false,
                message: 'Invalid credentials',
            })
        }
    }

    /**
     * @logout
     * @summary User logout
     * @description Logs out the current user and invalidates their access token. Requires authentication.
     * @tag Authentication
     * @security BearerAuth
     * @responseBody 200 - {"success": true, "message": "Logout successful"}
     * @responseBody 401 - {"success": false, "message": "Not authenticated"}
     */
    async logout({ auth, response }: HttpContext) {
        try {
            const user = auth.getUserOrFail()
            await User.accessTokens.delete(user, user.currentAccessToken.identifier)

            return response.ok({
                success: true,
                message: 'Logout successful',
            })
        } catch (error) {
            return response.unauthorized({
                success: false,
                message: 'Not authenticated',
            })
        }
    }
}
