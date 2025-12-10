import { forwardRef, Module } from '@nestjs/common';
import { AuthService } from './services/auth.service';
import { AuthController } from './auth.controller';
import { UserModule } from '../user/user.module';
import { TokenService } from './services/token.service';
import { JwtModule } from '@nestjs/jwt';
import { EmailModule } from '../email/email.module';
import { AtGuard } from './guard/at.guard';
import { AtStrategy } from './strategies/at.strategy';
import { RtGuard } from './guard/rt.guard';
import { RtStrategy } from './strategies/rt.strategy';

@Module({
	imports: [forwardRef(() => UserModule), JwtModule, EmailModule],
	controllers: [AuthController],
	providers: [AuthService, TokenService, AtStrategy, AtGuard, RtStrategy, RtGuard],
	exports: [AtGuard, RtGuard],
})
export class AuthModule {}
