import path from 'node:path'
import url from 'node:url'

export default {
    path: path.dirname(url.fileURLToPath(import.meta.url)) + '/../',
    title: 'Task API',
    version: '1.0.0',
    description:
        'API documentation',
    tagIndex: 3,
    snakeCase: true,
    ignore: ['/swagger', '/docs'],
    preferredPutPatch: 'PUT',
    common: {
        parameters: {},
        headers: {},
    },

    // Security schemes
    securitySchemes: {
        BearerAuth: {
            type: 'http',
            scheme: 'bearer',
            bearerFormat: 'JWT',
            description: 'Enter your Bearer token in the format: Bearer <token>',
        },
    },
    authMiddlewares: ['auth'],
    defaultSecurityScheme: '',
    persistAuthorization: true,
    showFullPath: false,
}
