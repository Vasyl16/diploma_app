import {
	Body,
	Controller,
	Delete,
	Get,
	Param,
	Post,
	Put,
	UseGuards,
	Query,
} from '@nestjs/common';
import { ProductService } from './product.service';
import { CreateProductDto } from './models/dto/req/create-product.req.dto';
import { UpdateProductDto } from './models/dto/req/update-product.req.dto';
import { ProductResDto } from './models/dto/res/product.res.dto';
import { RolesGuard } from '@/common/guards/role.guard';
import { ProductsQueryReqDto } from './models/dto/req/products-query.req.dto';
import { ProductsPaginatedResDto } from './models/dto/res/products-paginated.res.dto';

@Controller('products')
export class ProductController {
	constructor(private readonly productService: ProductService) {}

	@UseGuards(RolesGuard)
	@Post()
	create(@Body() dto: CreateProductDto): Promise<ProductResDto> {
		return this.productService.create(dto);
	}

	@Get()
	findAll(
		@Query() query: ProductsQueryReqDto,
	): Promise<ProductsPaginatedResDto> {
		return this.productService.findAll(query);
	}

	@Get(':id')
	findOne(@Param('id') id: string): Promise<ProductResDto> {
		return this.productService.findById(id);
	}

	@UseGuards(RolesGuard)
	@Put(':id')
	update(
		@Param('id') id: string,
		@Body() dto: UpdateProductDto,
	): Promise<ProductResDto> {
		return this.productService.update(id, dto);
	}

	@UseGuards(RolesGuard)
	@Delete(':id')
	delete(@Param('id') id: string) {
		return this.productService.delete(id);
	}
}
