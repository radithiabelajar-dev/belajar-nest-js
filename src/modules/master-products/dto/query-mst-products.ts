import { ApiPropertyOptional } from "@nestjs/swagger";
import { Type } from "class-transformer";
import { IsIn, IsInt, IsOptional, IsString, Max, Min } from "class-validator";


export class QueryMstProductsDto {
    @ApiPropertyOptional({ default: 1, minimum: 1})
    @IsOptional()
    @Type(() => Number)
    @IsInt()
    @Min(1)
    page: number = 1;

    @ApiPropertyOptional({ default: 10, minimum: 1, maximum: 100})
    @IsOptional()
    @Type(() => Number)
    @IsInt()
    @Min(1)
    @Max(100)
    limit: number = 10;

    @ApiPropertyOptional({ description: 'Kata kunci pencarian nama produk' })
    @IsOptional()
    @IsString()
    search?: string;

    @ApiPropertyOptional({ description: 'Filter berdasarkan ID kategori', type: Number })
    @IsOptional()
    @Type(() => Number)
    @IsInt()
    @Min(1)
    categoryId?: number;

    @ApiPropertyOptional({ enum: ['id', 'name', 'createdAt'], default: 'id' })
    @IsOptional()
    @IsString()
    sortBy?: string;
    
    @ApiPropertyOptional({ enum: ['ASC','DESC'], default: 'ASC' })
    @IsOptional()
    @IsIn(['ASC','DESC'])
    sortOrder: 'ASC' | 'DESC' = 'ASC';
}