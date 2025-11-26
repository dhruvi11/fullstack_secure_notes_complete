import { Injectable, NotFoundException } from '@nestjs/common';
import { Repository } from 'typeorm';
import { InjectRepository } from '@nestjs/typeorm';
import { User } from './entities/user.entity';

@Injectable()
export class UsersService {
  constructor(@InjectRepository(User) private usersRepository: Repository<User>) {}

  async create(email: string, hashedPassword: string, role: 'user' | 'admin' = 'user') {
    const user = this.usersRepository.create({ email, password: hashedPassword, role });
    return this.usersRepository.save(user);
  }

  async findByEmail(email: string) {
    return this.usersRepository.findOne({ where: { email } });
  }

  async findById(id: number) {
    return this.usersRepository.findOne({ where: { id } });
  }

  async setCurrentRefreshToken(userId: number, hashedRt: string | null) {
    const user = await this.findById(userId);
    if (!user) throw new NotFoundException('User not found');
    user.hashedRefreshToken = hashedRt;
    return this.usersRepository.save(user);
  }
}
