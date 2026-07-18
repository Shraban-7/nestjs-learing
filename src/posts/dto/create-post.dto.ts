import { IsBoolean, IsDateString, IsNotEmpty, IsString } from 'class-validator';

export class CreatePostDto {
  @IsString()
  @IsNotEmpty()
  title: string;

  @IsString()
  @IsNotEmpty()
  body: string;

  @IsBoolean()
  isPosted: boolean;

  @IsDateString()
  postAt: string;

  @IsString()
  @IsNotEmpty()
  author: string;
}
