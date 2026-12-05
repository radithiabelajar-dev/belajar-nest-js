import { PartialType } from "@nestjs/swagger";
import { CreateMstCategoryDto } from "./create-mst-category";

export class UpdateMstCategoryDto extends PartialType(CreateMstCategoryDto) { }