import {
    Body,
    Controller,
    Delete,
    Get,
    Param,
    ParseIntPipe,
    Patch,
    Post,
    Query,
} from '@nestjs/common';
import { ApiOperation, ApiTags } from '@nestjs/swagger';
import { MasterCategoryService } from './master-category.service';
import { UpdateMstCategoryDto } from './dto/update-mst-category.dto';
import { CreateMstCategoryDto } from './dto/create-mst-category.dto';
import { QueryMstCatgoryDto } from './dto/query-mst-category.dto';


@ApiTags('Master Category')
@Controller('master/category')
export class MasterCategoryController {
    constructor(private readonly service: MasterCategoryService) { }

    @Get()
    @ApiOperation({ summary: 'Get all categories with pagination & filter' })
    getAll(@Query() query: QueryMstCatgoryDto) {
        return this.service.getAll(query);
    }

    @Get(':id')
    @ApiOperation({ summary: 'Get category by ID' })
    getById(@Param('id', ParseIntPipe) id: number) {
        return this.service.getById(id);
    }

    @Post()
    @ApiOperation({ summary: 'Create new category' })
    create(@Body() dto: CreateMstCategoryDto) {
        return this.service.create(dto);
    }

    @Patch(':id')
    @ApiOperation({ summary: 'Update category by ID' })
    update(
        @Param('id', ParseIntPipe) id: number,
        @Body() dto: UpdateMstCategoryDto,
    ) {
        return this.service.update(id, dto);
    }

    @Delete(':id')
    @ApiOperation({ summary: 'Delete category by ID' })
    delete(@Param('id', ParseIntPipe) id: number) {
        return this.service.delete(id);
    }
}