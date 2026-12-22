import { Body, Controller, Get, Param, Patch, Post } from '@nestjs/common';
import { LoginDto } from '../dtos/auth/login.dto.js';
import { RegisterDto } from '../dtos/auth/register.dto.js';
import { ResetPasswordDto } from '../dtos/auth/reset-password.dto.js';
import { UpdateProfileDto } from '../dtos/auth/update-profile.dto.js';
import { UsersService } from '../services/users.service.js';


@Controller('users')
export class UsersController {
    constructor(private readonly usersService: UsersService) {}
@Post('reset-password')
resetPassword(@Body() resetPasswordDto: ResetPasswordDto) {
  this.usersService.resetPassword(resetPasswordDto.email);
  return { message: 'Contraseña restablecida correctamente' };
}

@Patch('profile/:email')
updateProfile(
  @Param('email') email: string,
  @Body() updateProfileDto: UpdateProfileDto,
) {
  return this.usersService.updateProfile(email, updateProfileDto);
}

    @Post('register')
    register(@Body() registerDto: RegisterDto) {
        return this.usersService.register(registerDto);
    }

    @Post('login')
    login(@Body() loginDto: LoginDto) {
        return this.usersService.login(loginDto);
    }

    @Get()
    getAllUsers() {
        return this.usersService.getAllUsers();
    }

    @Get(':email')
    getUserByEmail(@Param('email') email: string) {
        return this.usersService.getUserByEmail(email);
    }
}
