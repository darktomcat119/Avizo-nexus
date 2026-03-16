import { Body, Controller, Get, Post, Request, UseGuards } from '@nestjs/common';
import { AuthService } from './auth.service';
import { RegisterDto } from './dto/register.dto';
import { LoginDto } from './dto/login.dto';
import { OnboardingDto } from './dto/onboarding.dto';
import { ForgotPasswordDto, ResetPasswordDto } from './dto/reset-password.dto';
import { JwtAuthGuard } from './jwt-auth.guard';

@Controller('auth')
export class AuthController {
  constructor(private auth: AuthService) {}

  @Post('register')  register(@Body() dto: RegisterDto) { return this.auth.register(dto); }
  @Post('login')     login(@Body() dto: LoginDto)       { return this.auth.login(dto); }
  @Post('forgot-password') forgotPassword(@Body() dto: ForgotPasswordDto) { return this.auth.forgotPassword(dto); }
  @Post('reset-password')  resetPassword(@Body() dto: ResetPasswordDto)   { return this.auth.resetPassword(dto); }

  @UseGuards(JwtAuthGuard)
  @Get('me')
  me(@Request() req: { user: { id: number } }) { return this.auth.me(req.user.id); }

  @UseGuards(JwtAuthGuard)
  @Post('onboarding')
  onboarding(@Request() req: { user: { id: number } }, @Body() dto: OnboardingDto) {
    return this.auth.onboarding(req.user.id, dto);
  }
}
