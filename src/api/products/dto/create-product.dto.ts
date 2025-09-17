import { ApiProperty } from '@nestjs/swagger';
import { IsNotEmpty, IsNumber, IsString } from 'class-validator';

export class CreateProductDto {
  @ApiProperty({ example: 'Book' })
  @IsNotEmpty()
  @IsString()
  name: string;

  @ApiProperty({ example: 70 })
  @IsNotEmpty()
  @IsNumber()
  price: number;
}
