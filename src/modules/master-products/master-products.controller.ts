import { Body, Controller, Delete, Get, Param, ParseIntPipe, Patch, Post, Query } from "@nestjs/common";
import { ApiOperation, ApiTags } from "@nestjs/swagger";
import { MasterProductsService } from "./master-products.service";
import { QueryMstProductsDto } from "./dto/query-mst-products.dto";
import { UpdateMstProductsDto } from "./dto/update-mst-products.dto";
import { CreateMstProductsDto } from "./dto/create-mst-products.dto";


@ApiTags('Master Product')
@Controller('master/products')
export class MasterProductsController {
    constructor(private readonly service: MasterProductsService) { }

    @Get()
    @ApiOperation({ summary: 'Get all products with pagination & filter' })
    getAll(@Query() query: QueryMstProductsDto) {
        return this.service.getAll(query);
    }

    @Get(':id')
    @ApiOperation({ summary: 'Get products by ID' })
    getById(@Param('id', ParseIntPipe) id: number) {
        return this.service.getById(id);
    }

    @Post()
    @ApiOperation({ summary: 'Create new Products' })
    create(@Body() dto: CreateMstProductsDto) {
        return this.service.create(dto)
    }

    @Patch(':id')
    @ApiOperation({ summary: 'Update products by ID' })
    update(
        @Param('id', ParseIntPipe) id: number,
        @Body() dto: UpdateMstProductsDto,
    ) {
        return this.service.update(id, dto);
    }

    @Delete(':id')
    @ApiOperation({ summary: 'Delete products by ID' })
    delete(@Param('id', ParseIntPipe) id: number) {
        return this.service.delete(id);
    }
}