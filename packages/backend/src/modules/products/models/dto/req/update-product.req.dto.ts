import { ProductBaseReqDto } from './product-base.req.dto';
import { PartialType, PickType } from '@nestjs/mapped-types';

export class UpdateProductDto extends PartialType(
	PickType(ProductBaseReqDto, [
		'name',
		'description',
		'inStock',
		'price',
		'category',
	]),
) {}
