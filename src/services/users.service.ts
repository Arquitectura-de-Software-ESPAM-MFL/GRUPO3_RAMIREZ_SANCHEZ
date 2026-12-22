import { BadRequestException, Injectable } from '@nestjs/common';
import { LoginDto } from '../dtos/auth/login.dto.js';
import { RegisterDto } from '../dtos/auth/register.dto.js';
import { UsersEntity } from '../entities/users.entity.js';
import { UsersRepository } from '../repositories/users.repository.js';
import { UpdateProfileDto } from '../dtos/auth/update-profile.dto.js';

@Injectable()
export class UsersService {
    constructor(private readonly usersRepository: UsersRepository) {}

    register(registerDto: RegisterDto) {
        if (this.usersRepository.findByEmail(registerDto.email)) {
            throw new BadRequestException('El registro no pudo ser completado, el email ya esta en uso');
        }

        if (registerDto.password.length < 8) {
            throw new BadRequestException('La contraseña debe tener al menos 8 caracteres');
        }

        const user = this.usersRepository.create(registerDto);
        return this.toResponse(user);
    }

    login(loginDto: LoginDto) {
        const user = this.findActiveUser(loginDto.email);

        if (user.password !== loginDto.password) {
            throw new BadRequestException('La contraseña es incorrecta');
        }

        return this.toResponse(user);
    }

     resetPassword(email: string) {
    const user = this.findActiveUser(email);
    const newPassword = Math.random().toString(36).substring(2, 15);

    this.usersRepository.updatePassword(user, newPassword);
  }

  updateProfile(currentEmail: string, updateProfileDto: UpdateProfileDto) {
    const user = this.findActiveUser(currentEmail);

    if (
      updateProfileDto.email &&
      updateProfileDto.email !== user.email &&
      this.usersRepository.findByEmail(updateProfileDto.email)
    ) {
      throw new BadRequestException('El nuevo email ya esta en uso');
    }

    const updated = this.usersRepository.updateProfile(user, updateProfileDto);
    return this.toResponse(updated);
  }


    getAllUsers() {
        return this.usersRepository.findAll().map(user => this.toResponse(user));
    }

    getUserByEmail(email: string) {
        const user = this.usersRepository.findByEmail(email);
        return user && this.toResponse(user);
    }

    private findActiveUser(email: string) {
        const user = this.usersRepository.findByEmail(email);

        if (!user) {
            throw new BadRequestException('El usuario no existe');
        }

        if (user.blocked) {
            throw new BadRequestException('El usuario esta bloqueado');
        }

        return user;
    }

    private toResponse({ password, ...user }: UsersEntity) {
        return user;
    }
}
