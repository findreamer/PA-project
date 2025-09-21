# PM2 使用说明

本项目已配置 PM2 作为 Node.js 应用的进程管理器，用于生产环境的部署和管理。以下是使用指南：

## 前提条件

确保已安装依赖：

```bash
# 在项目根目录执行
npm install
```

## 构建项目

在启动 PM2 之前，确保已构建项目：

```bash
npm run build
```

## PM2 常用命令

### 启动应用

```bash
# 启动开发环境（默认使用 dev.yml 配置）
npm run pm2:start

# 启动生产环境（使用 prod.yml 配置）
npm run pm2:start:prod
```

### 查看应用状态

```bash
npm run pm2:list
```

### 停止应用

```bash
npm run pm2:stop
```

### 重启应用

```bash
npm run pm2:restart
```

### 查看应用日志

```bash
npm run pm2:logs
```

### 删除应用

```bash
npm run pm2:delete
```

### 重载应用（零停机部署）

```bash
npm run pm2:reload
```

## 配置说明

PM2 配置文件位于项目根目录的 `ecosystem.config.js` 文件中，主要配置项包括：

- **name**: 应用名称，设置为 `edu-backend`
- **script**: 入口文件路径，设置为 `./dist/main.js`
- **instances**: 启动的实例数，设置为 `1`
- **autorestart**: 自动重启功能，设置为 `true`
- **watch**: 监听的目录，设置为 `['dist']`，当 dist 目录发生变化时会自动重启应用
- **watch_delay**: 监听延迟时间，设置为 `1000` 毫秒
- **ignore_watch**: 忽略监听的目录，设置为 `['node_modules', 'logs', '.git']`
- **max_memory_restart**: 最大内存限制，设置为 `'1G'`
- **env**: 环境变量配置
- **日志配置**: 包括日志格式、路径等

## 生产环境部署注意事项

1. 在生产环境中，请确保已正确配置 `src/config/prod.yml` 文件中的环境变量和敏感信息

2. 建议使用环境变量存储数据库密码、Redis 密码、JWT 密钥等敏感信息

3. 生产环境中建议关闭数据库详细日志记录以提高性能

4. 确保生产环境的文件存储配置正确，特别是文件服务器地址

5. 在生产环境中，建议使用 `pm2 startup` 命令生成启动脚本，确保服务器重启后应用能够自动启动

## 更多 PM2 功能

PM2 提供了更多高级功能，如负载均衡、监控、性能分析等。如需了解更多，请参考 [PM2 官方文档](https://pm2.keymetrics.io/)