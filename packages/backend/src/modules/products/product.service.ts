import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '@/common/prisma/prisma.service';
import { CreateProductDto } from './models/dto/req/create-product.req.dto';
import { ProductResDto } from './models/dto/res/product.res.dto';
import { UpdateProductDto } from './models/dto/req/update-product.req.dto';
import { ProductsQueryReqDto } from './models/dto/req/products-query.req.dto';
import { PriceSortOrder } from './models/enums/sort-filter.enum';
import { ProductsPaginatedResDto } from './models/dto/res/products-paginated.res.dto';

@Injectable()
export class ProductService {
	constructor(private prismaService: PrismaService) {}

	create(dto: CreateProductDto): Promise<ProductResDto> {
		return this.prismaService.product.create({
			data: {
				name: dto.name,
				description: dto.description,
				inStock: dto.inStock ?? 0,
				price: dto.price,
				category: dto.category,
			},
		});
	}

	async findAll(
		query: ProductsQueryReqDto = {},
	): Promise<ProductsPaginatedResDto> {
		const { name, priceSort, page = 1, limit = 10 } = query;

		const skip = (page - 1) * limit;

		const where = name
			? {
					name: {
						contains: name,
						mode: 'insensitive' as const,
					},
				}
			: undefined;

		const orderBy = priceSort
			? {
					price:
						priceSort === PriceSortOrder.ASC
							? ('asc' as const)
							: ('desc' as const),
				}
			: undefined;

		const [data, total] = await Promise.all([
			this.prismaService.product.findMany({
				where,
				orderBy,
				skip,
				take: limit,
			}),
			this.prismaService.product.count({ where }),
		]);

		const totalPages = Math.ceil(total / limit);

		return {
			data,
			total,
			page,
			limit,
			totalPages,
		};
	}

	async findById(id: string) {
		const product = await this.prismaService.product.findUnique({
			where: { id },
		});

		if (!product) {
			throw new NotFoundException('Product not found');
		}

		return product;
	}

	update(id: string, dto: UpdateProductDto): Promise<ProductResDto> {
		return this.prismaService.product.update({
			where: { id },
			data: dto,
		});
	}

	delete(id: string) {
		return this.prismaService.product.delete({
			where: { id },
		});
	}
}
