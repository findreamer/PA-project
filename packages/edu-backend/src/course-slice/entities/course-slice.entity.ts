import { Entity, Column, ManyToOne, JoinColumn, PrimaryColumn } from 'typeorm';
import { Course } from '../../course/entities/course.entity';

@Entity()
export class CourseSlice {
  @PrimaryColumn()
  courseId: number;

  @Column({ comment: '章节标题' })
  chapter_title: string;

  @Column({ comment: '切片内容' })
  chapter_content: string;

  @Column({ comment: '时间段' })
  timestamp: string;

  @PrimaryColumn({ unique: true })
  chapter_number: number;

  @ManyToOne(() => Course)
  @JoinColumn({ name: 'courseId' })
  course: Course;
}
