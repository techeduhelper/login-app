import env from '#start/env'
import { defineConfig } from '@adonisjs/lucid'

// Database configuration for MySQL
const dbConfig = defineConfig({
    connection: 'mysql',
    connections: {
        mysql: {
            client: 'mysql2',
            connection: {
                host: env.get('DB_HOST', 'localhost'),
                port: env.get('DB_PORT', 3306),
                user: env.get('DB_USER', 'root'),
                password: env.get('DB_PASSWORD', 'root'),
                database: env.get('DB_DATABASE', 'adonis'),
            },
            migrations: {
                naturalSort: true,
                paths: ['database/migrations'],
            },
            seeders: {
                paths: ['database/seeders'],
            },
        },
    },
})

export default dbConfig