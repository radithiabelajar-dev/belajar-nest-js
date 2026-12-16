import { Inject, Injectable } from "@nestjs/common";
import { InjectRepository } from '@nestjs/typeorm';
import { MstCategory } from "../entities/mst-category.entity";
import { Repository } from "typeorm";
import { CreateMstCategoryDto } from "../dto/create-mst-category.dto";
import { UpdateMstCategoryDto } from "../dto/update-mst-category.dto";
import { QueryMstCatgoryDto } from "../dto/query-mst-category.dto";
import { Knex } from "knex";

export const KNEX_CONNECTION = 'KNEX_CONNECTION';

@Injectable()
export class MstCategoryRepository {
    private readonly sortableColumns: Record<string, string> = {
        id: 'id',
        name: 'name',
        createdAt: 'created_at',
    };

    constructor(
        @InjectRepository(MstCategory)
        private readonly orm: Repository<MstCategory>,
        @Inject(KNEX_CONNECTION)
        private readonly knex: Knex,
    ) { }

    // GET ALL -> Knex.js
    async getAll(query: QueryMstCatgoryDto) {
        const page = query.page || 1;
        const limit = query.limit || 10;
        const offset = (page - 1) * limit;

        // 1. Query dasar + filtering
        const baseQuery = this.knex('categories');

        if (query.search) {
            baseQuery.where('name', 'like', '%${query.search}%')
        }

        // 2. Hitung totalData dengan filter yang sama
        const countResult = await baseQuery.clone().count('* as total');
        const totalData = Number(countResult[0]?.total || 0);

        // 3. Validasi whitelist sorting + secondary ordering stabil
        const sortColumn = (query.sortBy && this.sortableColumns[query.sortBy]) || 'id';
        const sortOrder = query.sortOrder || 'ASC';

        const data = await baseQuery.select([
            'id',
            'name',
            'description',
            'created_at as createdAt',
            'updated_at as updatedAt',
        ])
            .orderBy(sortColumn, sortOrder)
            .orderBy('id', 'ASC')
            .limit(limit)
            .offset(offset);

        const totalPages = totalData === 0 ? 0 : Math.ceil(totalData / limit);

        return {
            data,
            pagination: {
                currentPage: page,
                perPage: limit,
                totalData,
                totalPages,
                hasPreviousPage: page > 1,
                hasNextPage: page < totalPages,
            },
        };
    }

    // GET BY ID -> TypeORM
    getById(id: number): Promise<MstCategory | null> {
        return this.orm.findOne({ where: { id } })
    }

    // CREATE -> TypeORM
    async create(dto: CreateMstCategoryDto): Promise<MstCategory> {
        const entity = this.orm.create(dto)
        return this.orm.save(entity);
    }

    // UPDATE -> TypeORM
    async update(
        id: number,
        dto: UpdateMstCategoryDto,
    ): Promise<MstCategory | null> {
        await this.orm.update({ id }, dto);
        return this.getById(id);
    }

    // DELETE -> TypeORM
    delete(id: number) {
        return this.orm.delete({ id });
    }
}