import { PartialType } from "@nestjs/swagger";
import { CreateMstProductsDto } from "./create-mst-products";


export class UpdateMstProductsDto extends PartialType(CreateMstProductsDto) {}