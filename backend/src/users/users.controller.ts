import { Controller, Get, UseGuards, Param, ParseIntPipe } from '@nestjs/common';
import { UsersService } from './users.service';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard';

@Controller('users')
export class UsersController {
  constructor(private usersService: UsersService) {}

  @UseGuards(JwtAuthGuard)
  @Get(':id')
  async getUser(@Param('id', ParseIntPipe) id: number) {
    const u = await this.usersService.findById(id);
    if (!u) return { message: 'User not found' };
    const { password, hashedRefreshToken, ...safe } = u as any;
    return safe;
  }
}
