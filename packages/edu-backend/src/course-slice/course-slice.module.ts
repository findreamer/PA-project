import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { CourseSlice } from './entities/course-slice.entity';
import { CourseSliceService } from './course-slice.service';
import { CourseSliceController } from './course-slice.controller';
import { CourseModule } from '../course/course.module';

@Module({
  imports: [TypeOrmModule.forFeature([CourseSlice]), CourseModule],
  controllers: [CourseSliceController],
  providers: [CourseSliceService],
  exports: [CourseSliceService],
})
export class CourseSliceModule {}
