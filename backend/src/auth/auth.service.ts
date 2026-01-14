import { Injectable, UnauthorizedException } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import { UsersService } from '../users/users.service';

@Injectable()
export class AuthService {
  constructor(
    private usersService: UsersService,
    private jwtService: JwtService,
  ) {}

  async login(phone: string, code?: string) {
    // 模拟验证码验证（生产环境需要真实的短信验证）
    // 这里简化处理，任何验证码都通过
    
    let user = await this.usersService.findByPhone(phone);
    
    if (!user) {
      // 首次登录，自动注册
      user = await this.usersService.create(phone);
    }

    const payload = { phone: user.phone, sub: user.id };
    return {
      access_token: this.jwtService.sign(payload),
      user: {
        id: user.id,
        phone: user.phone,
        nickname: user.nickname,
      },
    };
  }

  async sendCode(phone: string) {
    // 模拟发送验证码
    // 生产环境需要集成真实的短信服务
    const code = Math.floor(100000 + Math.random() * 900000).toString();
    console.log(`📱 发送验证码到 ${phone}: ${code}`);
    
    return {
      success: true,
      message: '验证码已发送（模拟）',
      code: code, // 开发环境返回验证码，生产环境不应返回
    };
  }

  async validateUser(userId: string) {
    return this.usersService.findById(userId);
  }
}
