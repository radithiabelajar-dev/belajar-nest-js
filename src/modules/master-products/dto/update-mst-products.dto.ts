import { PartialType } from "@nestjs/swagger";
import { CreateMstProductsDto } from "./create-mst-products.dto";


export class UpdateMstProductsDto extends PartialType(CreateMstProductsDto) { }