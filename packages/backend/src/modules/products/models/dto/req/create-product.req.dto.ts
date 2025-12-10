import { ProductBaseReqDto } from './product-base.req.dto';
import { PickType } from '@nestjs/mapped-types';

export class CreateProductDto extends PickType(ProductBaseReqDto, [
	'name',
	'description',
	'inStock',
	'price',
	'category',
]) {}
