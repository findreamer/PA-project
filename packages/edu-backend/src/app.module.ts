import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { ConfigModule, ConfigService } from '@nestjs/config';
import configuration from './config/index';
import { TypeOrmModule, TypeOrmModuleOptions } from '@nestjs/typeorm';
import { CourseModule } from './course/course.module';
import { CourseSliceModule } from './course-slice/course-slice.module';

@Module({
  imports: [
    ConfigModule.forRoot({
      isGlobal: true,
      cache: true,
      load: [configuration],
    }),
    // 数据库配置
    TypeOrmModule.forRootAsync({
      imports: [ConfigModule],
      inject: [ConfigService],
      useFactory: (config: ConfigService) => {
        console.log('db_config', config.get('db.mysql'));
        return {
          type: 'mysql',
          entities: [__dirname + '/**/*.entity{.ts,.js}'],
          ...config.get('db.mysql'),
          synchronize: true,
          logging: process.env.NODE_ENV === 'development',
          autoLoadEntities: true,
        } as TypeOrmModuleOptions;
      },
    }),
    CourseModule,
    CourseSliceModule,
  ],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
