import { ApiProperty } from "@nestjs/swagger";
import { Type } from "class-transformer";
import { IsEnum, IsInt, IsNotEmpty, IsNumber, IsString, MaxLength, Min } from "class-validator";

export enum ProductsStatus {
    INACTIVE = 0,
    ACTIVE = 1,
}

export class CreateMstProductsDto {
    @ApiProperty({ example: 1, type: Number })
    @Type(() => Number)
    @IsInt()
    @IsNotEmpty()
    @Min(1)
    categoryId: number;

    @ApiProperty({ example: 'BTK-001' })
    @IsString()
    @IsNotEmpty()
    @MaxLength(50)
    sku: string;

    @ApiProperty({ example: 'Kemeja Batik Parang Slimfit' })
    @IsString()
    @IsNotEmpty()
    @MaxLength(150)
    name: string;

    @ApiProperty({ example: 150000, type: Number })
    @Type(() => Number)
    @IsNumber({ maxDecimalPlaces: 2 })
    @IsNotEmpty()
    @Min(0)
    price: number;

    @ApiProperty({ example: 25, type: Number })
    @Type(() => Number)
    @IsInt()
    @IsNotEmpty()
    @Min(0)
    stock: number;

    @ApiProperty({ enum: ProductsStatus, example: ProductsStatus.ACTIVE })
    @IsNotEmpty()
    @Type(() => Number)
    @IsEnum(ProductsStatus)
    isActive: ProductsStatus;
}