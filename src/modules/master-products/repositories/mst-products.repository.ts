import { Inject, Injectable } from "@nestjs/common";
import { InjectRepository } from "@nestjs/typeorm";
import { MstProducts } from "../entities/mst-products.entity";
import { Repository } from "typeorm";
import { Knex } from "knex";
import { QueryMstProductsDto } from "../dto/query-mst-products.dto";
import { CreateMstProductsDto } from "../dto/create-mst-products.dto";
import { UpdateMstProductsDto } from "../dto/update-mst-products.dto";
import { KNEX_CONNECTION } from "../../../database/database.module";

@Injectable()
export class MstProductsRepository {
    private readonly sortableColumns: Record<string, string> = {
        id: 'products.id',
        name: 'products.name',
        createdAt: 'products.created_at',
        created_at: 'products.created_at',
    };

    constructor(
        @InjectRepository(MstProducts)
        private readonly orm: Repository<MstProducts>,
        @Inject(KNEX_CONNECTION)
        private readonly knex: Knex,
    ) { }

    async getAll(query: QueryMstProductsDto) {
        const page = query.page || 1;
        const limit = query.limit || 10;
        const offset = (page - 1) * limit;

        const baseQuery = this.knex('products').leftJoin(
            'categories',
            'categories.id',
            'products.category_id',
        );

        if (query.search) {
            baseQuery.where('products.name', 'like', `%${query.search}%`);
        }

        if (query.categoryId) {
            baseQuery.where('products.category_id', query.categoryId);
        }

        const countResult = await baseQuery.clone().count('* as total');
        const totalData = Number(countResult[0]?.total || 0);

        const sortColumn = (query.sortBy && this.sortableColumns[query.sortBy]) || 'products.id';
        const sortOrder = query.sortOrder || 'ASC';

        const data = await baseQuery.select([
            'products.id',
            'products.category_id as categoryId',
            'categories.name as categoryName',
            'products.sku',
            'products.name',
            'products.price',
            'products.stock',
            'products.is_active as isActive',
            'products.created_at as createdAt',
            'products.updated_at as updatedAt',
        ])
            .orderBy(sortColumn, sortOrder)
            .orderBy('products.id', 'ASC')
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

    getById(id: number): Promise<MstProducts | null> {
        return this.orm.findOne({ where: { id } })
    }

    async create(dto: CreateMstProductsDto): Promise<MstProducts> {
        const entity = this.orm.create(dto)
        return this.orm.save(entity);
    }

    async update(
        id: number,
        dto: UpdateMstProductsDto,
    ): Promise<MstProducts | null> {
        await this.orm.update({ id }, dto);
        return this.getById(id);
    }

    delete(id: number) {
        return this.orm.delete({ id });
    }
}