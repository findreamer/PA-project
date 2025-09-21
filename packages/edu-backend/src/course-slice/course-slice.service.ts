import { HttpException, Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { CourseSlice } from './entities/course-slice.entity';
import { CourseService } from '../course/course.service';
import { CreateSliceDto } from './dto/create-slice.dto';

@Injectable()
export class CourseSliceService {
  constructor(
    @InjectRepository(CourseSlice)
    private courseSliceRepository: Repository<CourseSlice>,
    private courseService: CourseService,
  ) {}

  // 创建课程切片
  async create(sliceData: CreateSliceDto): Promise<CourseSlice> {
    // 检查关联的课程是否存在
    await this.courseService.findOne(sliceData.courseId);

    const slice = this.courseSliceRepository.create(sliceData);
    return await this.courseSliceRepository.save(slice);
  }

  // 根据联合主键获取单个课程切片
  async findOne(courseId: number, chapterNumber: number): Promise<CourseSlice> {
    const slice = await this.courseSliceRepository.findOne({
      where: { courseId, chapter_number: chapterNumber },
      relations: ['course'],
    });

    if (!slice) {
      throw new NotFoundException(
        `Course slice with courseId ${courseId} and chapterNumber ${chapterNumber} not found`,
      );
    }

    return slice;
  }

  // 获取所有课程切片
  async findAll() {
    return await this.courseSliceRepository.find({
      relations: ['course'],
      order: { courseId: 'ASC', chapter_number: 'ASC' },
    });
  }

  // 获取所有课程切片
  async findByCourseId(courseId: number): Promise<CourseSlice[]> {
    return await this.courseSliceRepository.find({
      where: { courseId },
      relations: ['course'],
      order: { chapter_number: 'ASC' },
    });
  }

  // 更新课程切片
  async update(
    courseId: number,
    chapterNumber: number,
    sliceData: Partial<CourseSlice>,
  ): Promise<CourseSlice> {
    const slice = await this.findOne(courseId, chapterNumber);

    // 如果更新了courseId，检查新的课程是否存在
    if (sliceData.courseId && sliceData.courseId !== slice.courseId) {
      await this.courseService.findOne(sliceData.courseId);
    }

    Object.assign(slice, sliceData);
    return await this.courseSliceRepository.save(slice);
  }

  // 删除课程切片
  async remove(courseId: number, chapterNumber: number): Promise<void> {
    const result = await this.courseSliceRepository.delete({
      courseId,
      chapter_number: chapterNumber,
    });

    if (result.affected === 0) {
      throw new NotFoundException(
        `Course slice with courseId ${courseId} and chapterNumber ${chapterNumber} not found`,
      );
    }
  }

  // 批量创建课程切片，增加对课程id的有效性校验
  async batchCreate(sliceData: CreateSliceDto[]): Promise<CourseSlice[]> {
    if (!sliceData.length) {
      throw new HttpException('No course slice data provided', 400);
    }
    // 检查所有关联的课程是否存在
    const courseIds = sliceData.map(
      (slice) => slice.courseId && Number(slice.courseId),
    );
    await this.courseService.checkCourseExist(
      Array.from(new Set(courseIds.filter((id) => id !== undefined))),
    );

    return await this.courseSliceRepository.save(sliceData);
  }
}
