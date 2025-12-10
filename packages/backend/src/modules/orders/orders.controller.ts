import {
	Controller,
	Get,
	Param,
	Delete,
	Put,
	Body,
	Query,
	Post,
} from '@nestjs/common';
import { OrdersService } from './orders.service';
import { UpdateOrderDto } from './models/dto/req/update-order.req.dto';
import { OrdersQueryReqDto } from './models/dto/req/orders-query.req.dto';
import { CreateOrderDto } from './models/dto/req/create-order.req.dto';
import { GetCurrentUser } from '@/common/decorators/get-user.decorator';
import { User } from 'generated/prisma/client';

@Controller('orders')
export class OrdersController {
	constructor(private readonly ordersService: OrdersService) {}

	@Get()
	getAll(@Query() query: OrdersQueryReqDto, @GetCurrentUser() user: User) {
		return this.ordersService.getAll(query, user.id);
	}

	@Post()
	create(@Body() dto: CreateOrderDto, @GetCurrentUser() user: User) {
		return this.ordersService.createOrder(user.id, dto.orderDetails);
	}

	@Get(':id')
	getById(@Param('id') id: string, @GetCurrentUser() user: User) {
		return this.ordersService.getById(id, user.id, user.role);
	}

	@Put(':id')
	update(
		@Param('id') id: string,
		@Body() dto: UpdateOrderDto,
		@GetCurrentUser() user: User,
	) {
		return this.ordersService.update(id, dto, user.id, user.role);
	}

	@Delete(':id')
	deleteById(@Param('id') id: string, @GetCurrentUser() user: User) {
		return this.ordersService.deleteById(id, user.id, user.role);
	}
}
