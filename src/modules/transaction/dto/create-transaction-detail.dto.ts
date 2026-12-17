import { Type } from "class-transformer";
import { IsInt, IsNumber, Min } from "class-validator";


export class CreateTransactionDetailDto {
    @Type(() => Number)
    @IsInt()
    @Min(1)
    productId: number;

    @Type(() => Number)
    @IsInt()
    @Min(1)
    qty: number;

    @Type(() => Number)
    @IsNumber({ maxDecimalPlaces: 2 })
    @Min(0.01)
    unitPrice: number;
}