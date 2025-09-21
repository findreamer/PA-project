import {
  Controller,
  Get,
  Post,
  Put,
  Delete,
  Body,
  Param,
} from '@nestjs/common';
import { CourseSliceService } from './course-slice.service';
import { CourseSlice } from './entities/course-slice.entity';
import { CreateSliceDto } from './dto/create-slice.dto';

@Controller('course-slice')
export class CourseSliceController {
  constructor(private readonly courseSliceService: CourseSliceService) {}

  // 创建课程切片
  @Post()
  create(@Body() sliceData: CreateSliceDto): Promise<CourseSlice> {
    return this.courseSliceService.create(sliceData);
  }

  // 获取所有课程切片
  @Get()
  findAll(): Promise<CourseSlice[]> {
    return this.courseSliceService.findAll();
  }

  // 获取单个课程切片
  @Get(':courseId/:chapterNumber')
  findOne(
    @Param('courseId') courseId: number,
    @Param('chapterNumber') chapterNumber: number,
  ): Promise<CourseSlice> {
    return this.courseSliceService.findOne(courseId, chapterNumber);
  }

  // 获取指定课程的所有切片
  @Get('course/:courseId')
  findByCourseId(@Param('courseId') courseId: number): Promise<CourseSlice[]> {
    return this.courseSliceService.findByCourseId(courseId);
  }

  // 更新课程切片
  @Put(':courseId/:chapterNumber')
  update(
    @Param('courseId') courseId: number,
    @Param('chapterNumber') chapterNumber: number,
    @Body() sliceData: Partial<CourseSlice>,
  ): Promise<CourseSlice> {
    return this.courseSliceService.update(courseId, chapterNumber, sliceData);
  }

  // 删除课程切片
  @Delete(':courseId/:chapterNumber')
  remove(
    @Param('courseId') courseId: number,
    @Param('chapterNumber') chapterNumber: number,
  ): Promise<void> {
    return this.courseSliceService.remove(courseId, chapterNumber);
  }

  // 批量存储切片
  @Post('batch')
  batchCreate(@Body() sliceData: CreateSliceDto[]): Promise<CourseSlice[]> {
    return this.courseSliceService.batchCreate(sliceData);
  }
}
