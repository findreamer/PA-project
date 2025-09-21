import {
  IsArray,
  IsNotEmpty,
  IsNumber,
  IsOptional,
  IsString,
  IsUrl,
} from 'class-validator';

/**
 * 创建课程的DTO类
 */
export class CreateCourseDto {
  @IsNumber()
  @IsNotEmpty()
  courseId: number;

  @IsString()
  @IsNotEmpty()
  title: string;

  @IsString()
  description: string;

  @IsUrl()
  @IsNotEmpty()
  url: string;

  @IsArray()
  @IsOptional()
  sliceIds: Array<number>;
}
