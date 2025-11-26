import router from '@adonisjs/core/services/router'
import { middleware } from './kernel.js'
import AutoSwagger from 'adonis-autoswagger'
import swagger from '#config/swagger'

const AuthController = () => import('#controllers/auth_controller')
const UserController = () => import('#controllers/user_controller')
const DashboardController = () => import('#controllers/dashboard_controller')


// Swagger UI
router.get('/docs', async () => {
    return AutoSwagger.default.ui('/swagger', swagger)
})

// Health check endpoint
router.get('/', async () => ({
    success: true,
    message: 'API is running',
    timestamp: new Date().toISOString(),
}))

// Authentication routes
router.post('/api/login', [AuthController, 'login'])
router.post('/api/register', [AuthController, 'register'])


// Test route
router.post('/api/test', [DashboardController, 'test'])

// Authenticated routes
router
    .group(() => {
        // User routes
        router.get('/api/user', [UserController, 'me'])

        // Dashboard routes
        router.get('/api/dashboard', [DashboardController, 'index'])

        // Logout route
        router.post('/api/logout', [AuthController, 'logout'])
    }).use(middleware.auth())
