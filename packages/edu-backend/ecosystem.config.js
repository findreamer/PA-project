module.exports = {
  apps: [
    {
      name: 'edu-backend',
      script: './dist/main.js',
      instances: 1,
      autorestart: true,
      watch: ['dist'],
      watch_delay: 1000,
      ignore_watch: ['node_modules', 'logs', '.git'],
      max_memory_restart: '1G',
      env: {
        NODE_ENV: 'development',
      },
      env_production: {
        NODE_ENV: 'production',
      },
      // 日志配置
      log_date_format: 'YYYY-MM-DD HH:mm:ss',
      merge_logs: true,
      error_file: './logs/error.log',
      out_file: './logs/out.log',
      pid_file: './pm2.pid',
    },
  ],
  // 部署配置（可选）
  deploy: {
    production: {
      user: 'node',
      host: '212.83.163.1',
      ref: 'origin/master',
      repo: 'git@github.com:repo.git',
      path: '/var/www/production',
      'post-deploy':
        'npm install && npm run build && pm2 reload ecosystem.config.js --env production',
    },
  },
};
