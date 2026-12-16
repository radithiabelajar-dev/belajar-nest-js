import { PartialType } from "@nestjs/swagger";
import { CreateMstCategoryDto } from "./create-mst-category.dto";

export class UpdateMstCategoryDto extends PartialType(CreateMstCategoryDto) { }