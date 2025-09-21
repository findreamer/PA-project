import { Entity, PrimaryColumn, Column, OneToMany } from 'typeorm';
import { CourseSlice } from '../../course-slice/entities/course-slice.entity';

@Entity()
export class Course {
  @PrimaryColumn({ comment: '课程ID' })
  courseId: number;

  @Column({ comment: '课程名称' })
  title: string;

  @Column({ comment: '课程描述' })
  description: string;

  @Column({ comment: '课程URL', nullable: false })
  url: string;

  @OneToMany(() => CourseSlice, (courseSlice) => courseSlice.course)
  slices: CourseSlice[];
}
