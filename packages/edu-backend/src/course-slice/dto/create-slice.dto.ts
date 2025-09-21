import { IsNumber, IsNotEmpty } from 'class-validator';

export class CreateSliceDto {
  @IsNumber()
  @IsNotEmpty()
  courseId: number;

  @IsNumber()
  @IsNotEmpty()
  chapter_number: number;

  @IsNotEmpty()
  chapter_content: string;

  @IsNotEmpty()
  timestamp: string;
}
