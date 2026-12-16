import { ApiProperty, ApiPropertyOptional } from "@nestjs/swagger";
import { IsNotEmpty, IsOptional, IsString, MaxLength } from 'class-validator';

export class CreateMstCategoryDto {
    @ApiProperty({ example: 'Kemeja Batik' })
    @IsString()
    @IsNotEmpty()
    @MaxLength(100)
    name: string;

    @ApiPropertyOptional({ example: 'Koleksi kemeja batik pria' })
    @IsString()
    @IsOptional()
    description?: string;
}