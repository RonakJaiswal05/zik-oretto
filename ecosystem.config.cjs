/**
 * PM2 ecosystem — Oretto monorepo
 * Start:   pm2 start ecosystem.config.cjs
 * Save:    pm2 save && pm2 startup
 */
const { join } = require('path')
const root = __dirname

module.exports = {
  apps: [
    {
      name:        'oretto-store',
      script:      join(root, 'apps/store/.output/server/index.mjs'),
      cwd:         join(root, 'apps/store'),
      instances:   1,
      exec_mode:   'fork',
      watch:       false,
      max_memory_restart: '512M',
      env: {
        NODE_ENV:     'production',
        PORT:         '8018',
        DATABASE_URL: join(root, 'oretto.db'),
      },
    },
    {
      name:        'oretto-admin',
      script:      join(root, 'apps/admin/.output/server/index.mjs'),
      cwd:         join(root, 'apps/admin'),
      instances:   1,
      exec_mode:   'fork',
      watch:       false,
      max_memory_restart: '512M',
      env: {
        NODE_ENV:     'production',
        PORT:         '8019',
        DATABASE_URL: join(root, 'oretto.db'),
        // Sensitive vars (JWT_SECRET, B2_*) — load from server environment
        // or set them here (not committed to git):
        // JWT_SECRET:   'xxx',
        // B2_KEY_ID:    'xxx',
        // B2_APP_KEY:   'xxx',
        // B2_BUCKET:    'oretto-media',
        // B2_ENDPOINT:  'https://s3.us-west-004.backblazeb2.com',
        // B2_CDN:       'https://media.oretto.com',
      },
    },
  ],
}
