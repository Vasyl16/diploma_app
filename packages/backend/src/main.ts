import { NestFactory } from '@nestjs/core';
import { AppModule } from './modules/app.module';
import { ValidationPipe } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { AppConfig } from './configs/config.type';

async function bootstrap() {
	const app = await NestFactory.create(AppModule);

	app.enableCors({ origin: true, credentials: true });

	app.useGlobalPipes(
		new ValidationPipe({
			whitelist: true,
			forbidNonWhitelisted: true,
			transform: true,
		}),
	);

	const configService = app.get(ConfigService);

	const appConfig = configService.get('app') as AppConfig;

	await app.listen(appConfig.port ?? 3030);
}
bootstrap();
