import {
  IsEmail,
  IsNotEmpty,
  IsNumber,
  IsOptional,
  IsString,
} from 'class-validator';
import { ApiProperty } from "@nestjs/swagger";

export class CreateStudentDto {
  @ApiProperty({ type: String })
  @IsString()
  @IsNotEmpty()
  full_name: string;

  @ApiProperty({ type: String })
  @IsEmail()
  @IsNotEmpty()
  email: string;

  @ApiProperty({ type: Number })
  @IsNumber()
  @IsOptional()
  age?: number;

  @ApiProperty({ type: Number })
  @IsNumber()
  @IsNotEmpty()
  groupId: number;
}