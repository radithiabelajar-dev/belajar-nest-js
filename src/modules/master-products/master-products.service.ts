import { Injectable, NotFoundException } from "@nestjs/common";
import { MstProductsRepository } from "./repositories/mst-products.repository";
import { QueryMstProductsDto } from "./dto/query-mst-products.dto";
import { CreateMstProductsDto } from "./dto/create-mst-products.dto";
import { UpdateMstProductsDto } from "./dto/update-mst-products.dto";
import { MasterCategoryService } from "../master-category/master-category.service";


@Injectable()
export class MasterProductsService {
    constructor(
        private readonly repository: MstProductsRepository,
        private readonly categoryService: MasterCategoryService,
    ) { }

    getAll(query: QueryMstProductsDto) {
        return this.repository.getAll(query);
    }

    async getById(id: number) {
        const data = await this.repository.getById(id);

        if (!data) {
            throw new NotFoundException('Data produk tidak ditemukan');
        }
        return data;
    }

    async create(dto: CreateMstProductsDto) {
        await this.categoryService.getById(dto.categoryId);
        return this.repository.create(dto);
    }

    async update(id: number, dto: UpdateMstProductsDto) {
        await this.getById(id);
        if (dto.categoryId !== undefined) {
            await this.categoryService.getById(dto.categoryId);
        }
        return this.repository.update(id, dto);
    }

    async delete(id: number) {
        await this.getById(id);
        await this.repository.delete(id);
        return { message: 'Data produk berhasil dihapus', data: null };
    }
}