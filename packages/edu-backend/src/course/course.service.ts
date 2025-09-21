import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository, In } from 'typeorm';
import { Course } from './entities/course.entity';

@Injectable()
export class CourseService {
  constructor(
    @InjectRepository(Course)
    private courseRepository: Repository<Course>,
  ) {}

  // 创建课程，包含课程切片
  async create(courseData: Partial<Course>): Promise<Course> {
    const course = this.courseRepository.create(courseData);
    return await this.courseRepository.save(course);
  }

  // 获取所有课程
  async findAll(): Promise<Course[]> {
    return await this.courseRepository.find();
  }

  // 根据ID获取课程
  async findOne(courseId: number): Promise<Course> {
    const course = await this.courseRepository.findOne({
      where: { courseId },
      relations: ['slices'],
    });
    if (!course) {
      throw new NotFoundException(`Course with ID ${courseId} not found`);
    }
    return course;
  }

  // 更新课程
  async update(courseId: number, courseData: Partial<Course>): Promise<Course> {
    const course = await this.findOne(courseId);
    Object.assign(course, courseData);
    return await this.courseRepository.save(course);
  }

  // 删除课程
  async remove(courseId: number): Promise<void> {
    const result = await this.courseRepository.delete(courseId);
    if (result.affected === 0) {
      throw new NotFoundException(`Course with ID ${courseId} not found`);
    }
  }

  // 检查课程是否存在
  async checkCourseExist(courseIds: number[]): Promise<void> {
    const courses = await this.courseRepository.find({
      where: { courseId: In(courseIds) },
      select: ['courseId'],
    });
    if (courses.length !== courseIds.length) {
      throw new NotFoundException(`One or more courses not found`);
    }
  }
}
