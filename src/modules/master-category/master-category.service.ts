import { Injectable, NotFoundException } from "@nestjs/common";
import { MstCategoryRepository } from "./repositories/mst-category.repository";
import { QueryMstCatgoryDto } from "./dto/query-mst-category.dto";
import { CreateMstCategoryDto } from "./dto/create-mst-category.dto";
import { UpdateMstCategoryDto } from "./dto/update-mst-category.dto";

@Injectable()
export class MasterCategoryService {
    constructor(private readonly repository: MstCategoryRepository) { }

    getAll(query: QueryMstCatgoryDto) {
        return this.repository.getAll(query);
    }

    async getById(id: number) {
        const data = await this.repository.getById(id);

        if (!data) {
            throw new NotFoundException('Data Kategori tidak ditemukan');
        }
        return data;
    }

    create(dto: CreateMstCategoryDto) {
        return this.repository.create(dto);
    }

    async update(id: number, dto: UpdateMstCategoryDto) {
        await this.getById(id);
        return this.repository.update(id, dto);
    }

    async delete(id: number) {
        await this.getById(id);
        await this.repository.delete(id);
        return { message: 'Data kategori berhasil dihapus', data: null };
    }
}