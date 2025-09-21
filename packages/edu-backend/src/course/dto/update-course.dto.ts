import { IsOptional, IsNumber, IsString, IsUrl } from 'class-validator';

/**
 * 更新课程的DTO类
 */
export class UpdateCourseDto {
  @IsNumber()
  @IsOptional()
  courseId?: number;

  @IsString()
  @IsOptional()
  title?: string;

  @IsString()
  @IsOptional()
  description?: string;

  @IsUrl()
  @IsOptional()
  url?: string;
}
