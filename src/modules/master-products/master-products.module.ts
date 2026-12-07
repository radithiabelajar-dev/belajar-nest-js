import { Module } from "@nestjs/common";
import { TypeOrmModule } from "@nestjs/typeorm";
import { MstProducts } from "./entities/mst-products.entity";
import { MasterProductsController } from "./master-products.controller";
import { MasterProductsService } from "./master-products.service";
import { MstProductsRepository } from "./repositories/mst-products.repository";
import { MasterCategoryModule } from "../master-category/master-category.module";

@Module({
    imports: [TypeOrmModule.forFeature([MstProducts]), MasterCategoryModule],
    controllers: [MasterProductsController],
    providers: [MasterProductsService, MstProductsRepository],
    exports: [MasterProductsService],
})
export class MasterProductsModule { }