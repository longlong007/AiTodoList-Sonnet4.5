import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { User } from './user.entity';
import * as bcrypt from 'bcrypt';

@Injectable()
export class UsersService {
  constructor(
    @InjectRepository(User)
    private usersRepository: Repository<User>,
  ) {}

  async findByPhone(phone: string): Promise<User | undefined> {
    return this.usersRepository.findOne({ where: { phone } });
  }

  async findById(id: string): Promise<User | undefined> {
    return this.usersRepository.findOne({ where: { id } });
  }

  async create(phone: string, password?: string, nickname?: string): Promise<User> {
    const user = new User();
    user.phone = phone;
    if (password) {
      user.password = await bcrypt.hash(password, 10);
    }
    user.nickname = nickname || `用户${phone.slice(-4)}`;
    return this.usersRepository.save(user);
  }

  async validatePassword(user: User, password: string): Promise<boolean> {
    if (!user.password) return true; // 模拟登录模式
    return bcrypt.compare(password, user.password);
  }
}
