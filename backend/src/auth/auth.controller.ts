import { Controller, Post, Body, HttpCode, UseGuards, Req } from '@nestjs/common';
import { AuthService } from './auth.service';
import { SignupDto } from './dto/signup.dto';
import { SigninDto } from './dto/signin.dto';
import { JwtAuthGuard } from './guards/jwt-auth.guard';

@Controller('auth')
export class AuthController {
  constructor(private authService: AuthService) {}

  @Post('signup')
  async signup(@Body() dto: SignupDto) {
    return this.authService.signup(dto.email, dto.password);
  }

  @HttpCode(200)
  @Post('login')
  async login(@Body() dto: SigninDto) {
    return this.authService.login(dto.email, dto.password);
  }

  @HttpCode(200)
  @Post('refresh')
  async refresh(
    @Body() body: { userId: number; refreshToken: string }
  ) {
    return this.authService.refreshTokens(body.userId, body.refreshToken);
  }

  @UseGuards(JwtAuthGuard)
  @Post('logout')
  async logout(@Req() req: any) {
    const user = req.user;
    return this.authService.logout(user.sub);
  }
}
