import {
  Controller,
  Get,
  Post,
  Put,
  Delete,
  Body,
  Param,
  ParseIntPipe,
} from '@nestjs/common';
import { CourseService } from './course.service';
import { Course } from './entities/course.entity';
import { CreateCourseDto } from './dto/create-course.dto';
import { UpdateCourseDto } from './dto/update-course.dto';

@Controller('course')
export class CourseController {
  constructor(private readonly courseService: CourseService) {}

  // 创建课程, 包含课程切片
  @Post()
  create(@Body() courseData: CreateCourseDto): Promise<Course> {
    console.log('create course', courseData);
    return this.courseService.create(courseData);
  }

  // 获取所有课程
  @Get()
  findAll(): Promise<Course[]> {
    return this.courseService.findAll();
  }

  // 获取单个课程
  @Get(':id')
  findOne(@Param('id', new ParseIntPipe()) id: number): Promise<Course> {
    return this.courseService.findOne(id);
  }

  // 更新课程
  @Put(':id')
  update(
    @Param('id') id: number,
    @Body() courseData: UpdateCourseDto,
  ): Promise<Course> {
    return this.courseService.update(id, courseData);
  }

  // 删除课程
  @Delete(':id')
  remove(@Param('id') id: number): Promise<void> {
    return this.courseService.remove(id);
  }
}
