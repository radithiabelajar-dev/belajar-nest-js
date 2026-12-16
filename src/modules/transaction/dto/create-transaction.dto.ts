import { Type } from "class-transformer";
import { ArrayMinSize, IsArray, IsDateString, IsNotEmpty, IsOptional, IsString, MaxLength, Validate, ValidateNested } from "class-validator";
import { CreateTransactionDetailDto } from "./create-transaction-detail.dto";


export class CreateTransactionDto {
    @IsString()
    @IsNotEmpty()
    @MaxLength(50)
    invoiceNumber: string;

    @IsOptional()
    @IsDateString()
    transactionDate?: Date;

    @IsString()
    @IsOptional()
    @MaxLength(255)
    notes: string;

    @IsArray()
    @ArrayMinSize(1)
    @ValidateNested({ each: true })
    @Type(() => CreateTransactionDetailDto)
    details: CreateTransactionDetailDto[];
}