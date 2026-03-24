import {
  Controller,
  Get,
  Post,
  Body,
  Patch,
  Param,
  Delete,
  UseGuards,
  Req,
  Res,
  UseInterceptors,
  UploadedFile,
  BadRequestException,
} from '@nestjs/common';
import type { Response } from 'express';
import { AuthService } from './auth.service';
import { CreateAuthDto } from './dto/create-auth.dto';
import { UpdateAuthDto } from './dto/update-auth.dto';
import { LoginAuthDto } from './dto/login-auth.dto';
import { AuthGuard } from '@nestjs/passport';
import { FileInterceptor } from '@nestjs/platform-express';
import { forgetPasswordAuthDto } from './dto/forgetPassword-auth.dto';
import { JwtAuthGuard } from 'src/guards/jwt-auth.guard';
import { ResetPasswordAuthDto } from './dto/resetPassword-auth.dto';

@Controller('auth')
export class AuthController {
  constructor(private readonly authService: AuthService) {}

  //Đăng kí
  @Post('register')
  @UseInterceptors(FileInterceptor('avatar'))
  register(
    @UploadedFile() avatar: Express.Multer.File,
    @Body() data: CreateAuthDto,
  ) {
    if (avatar) {
      data['avatar'] = avatar;
    }
    return this.authService.register(data);
  }

  //Đăng nhập
  @UseGuards(AuthGuard('local'))
  @Post('login')
  async login(@Req() req: any,  @Res({ passthrough: true }) res: Response) {
    const result = await this.authService.login(req.user);
    if (!result) {
      throw new BadRequestException('Login failed');
    }
    const {access_token, refresh_token} = result;

    //Set cookie
    res.cookie("access_token", access_token, {
      httpOnly: true,
      secure:  false,
      sameSite: "lax"
    });
    res.cookie("refresh_token", refresh_token, {
      httpOnly: true,
      secure: false,
      sameSite: "lax"
    });
    return {
      message: "Log in Success!"
    };
  }

  //Get info me
  @UseGuards(JwtAuthGuard)
  @Get("/me")
  async getProfile(@Req() req:any) {
    return req.user
  }

  //Quên mật khẩu
  @Post('/forget-password')
  async forgetPassword(@Body() data: forgetPasswordAuthDto) {
    const email: string = data.email;
    return this.authService.forgetPassword(email);
  }

  @Post('/forget-password/otp')
  async checkOtp(@Body() data: any) {
    return this.authService.checkOtp(data);
  }

  @UseGuards(JwtAuthGuard)
  @Patch('/reset-password')
  async resetPassword(@Req() req:any, @Body() data: ResetPasswordAuthDto) {
    return this.authService.resetPassword(req.user, data)
  }
}
