import { Controller, Post, Body, HttpCode, HttpStatus, Get, Logger } from '@nestjs/common';
import { AuthService } from './auth.service';
import { IsNotEmpty, IsString, Length } from 'class-validator';

class SendCodeDto {
  @IsNotEmpty()
  @IsString()
  @Length(11, 11, { message: '手机号必须为11位' })
  phone: string;
}

class LoginDto {
  @IsNotEmpty()
  @IsString()
  @Length(11, 11, { message: '手机号必须为11位' })
  phone: string;

  @IsNotEmpty()
  @IsString()
  @Length(6, 6, { message: '验证码必须为6位' })
  code: string;
}

@Controller('auth')
export class AuthController {
  constructor(private authService: AuthService) {}

  @Post('send-code')
  @HttpCode(HttpStatus.OK)
  async sendCode(@Body() sendCodeDto: SendCodeDto) {
    return this.authService.sendCode(sendCodeDto.phone);
  }

  @Post('login')
  @HttpCode(HttpStatus.OK)
  async login(@Body() loginDto: LoginDto) {
    return this.authService.login(loginDto.phone, loginDto.code);
  }
}
