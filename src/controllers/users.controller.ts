import { Body, Controller, Get, Param, Post } from '@nestjs/common';
import { LoginDto } from '../dtos/auth/login.dto.js';
import { RegisterDto } from '../dtos/auth/register.dto.js';
import { UsersService } from '../services/users.service.js';

@Controller('users')
export class UsersController {
    constructor(private readonly usersService: UsersService) {}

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
