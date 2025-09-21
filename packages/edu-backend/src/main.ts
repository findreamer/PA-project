import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { ValidationPipe } from '@nestjs/common';
import { ExceptionsFilter } from './common/filters/exceptions-filter';
import { ResponseFormatInterceptor } from './common/interceptors/response-format.interceptor';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);

  // 监听应用关闭事件，确保数据保存
  app.enableShutdownHooks();

  // 设置全局前缀
  app.setGlobalPrefix('api');
  // 全局验证
  app.useGlobalPipes(new ValidationPipe({ transform: true, whitelist: true }));
  // 使用响应格式拦截器（必须在过滤器之前设置）
  app.useGlobalInterceptors(new ResponseFormatInterceptor());
  // 异常过滤器（保留ExceptionsFilter，但修改HttpExceptionFilter以匹配统一格式）
  app.useGlobalFilters(new ExceptionsFilter());

  // 设置配置指定域名允许跨域
  app.enableCors({
    origin: 'https://dzpl.msxf.com',
    methods: 'GET,PUT,POST,DELETE',
    credentials: true,
  });

  // 启动服务器
  await app.listen(process.env.PORT ?? 8080);

  // 应用启动成功后的日志
  console.log(`Application is running on: ${await app.getUrl()}`);
}

// 启动应用
bootstrap().catch((err) => {
  console.error('Error starting application:', err);
  process.exit(1); // 确保出错时进程退出
});

// 处理 PM2 发送的关闭信号
process.on('SIGINT', () => {
  console.log('SIGINT signal received. Closing application...');
  // NestJS 的 shutdown hooks 会处理资源清理
});

process.on('SIGTERM', () => {
  console.log('SIGTERM signal received. Closing application...');
  // NestJS 的 shutdown hooks 会处理资源清理
});
