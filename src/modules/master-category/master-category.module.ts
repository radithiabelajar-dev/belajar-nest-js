// src/modules/master-category/master-category.module.ts
import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { MstCategory } from './entities/mst-category.entity';
import { MasterCategoryController } from './master-category.controller';
import { MasterCategoryService } from './master-category.service';
import { MstCategoryRepository } from './repositories/mst-category.repository';

@Module({
    imports: [TypeOrmModule.forFeature([MstCategory])],
    controllers: [MasterCategoryController],
    providers: [MasterCategoryService, MstCategoryRepository],
    exports: [MasterCategoryService],
})
export class MasterCategoryModule { }