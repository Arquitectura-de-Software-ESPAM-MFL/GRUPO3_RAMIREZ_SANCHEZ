import { Injectable } from '@nestjs/common';
import { RegisterDto } from '../dtos/auth/register.dto.js';
import { Role, UsersEntity } from '../entities/users.entity.js';

@Injectable()
export class UsersRepository {
    private users: UsersEntity[] = [];

    create(data: RegisterDto) {
        const user: UsersEntity = {
            id: this.users.length + 1,
            name: data.name,
            lastName: data.lastName,
            identificationNumber: data.identificationNumber,
            email: data.email,
            password: data.password,
            photoUrl: '',
            blocked: false,
            role: Role.USER,
            createdAt: new Date(),
            updatedAt: new Date(),
        };

        this.users.push(user);
        return user;
    }

    findAll() {
        return this.users;
    }

    findByEmail(email: string) {
        return this.users.find(user => user.email === email);
    }

    updatePassword(user: UsersEntity, password: string) {
        user.password = password;
        user.updatedAt = new Date();
    }
    
    updateProfile(user: UsersEntity, data: {
    name?: string;
    lastName?: string;
    identificationNumber?: string;
    email?: string;
    photoUrl?: string;
  }) {
    if (data.name !== undefined) user.name = data.name;
    if (data.lastName !== undefined) user.lastName = data.lastName;
    if (data.identificationNumber !== undefined) {
      user.identificationNumber = data.identificationNumber;
    }
    if (data.email !== undefined) user.email = data.email;
    if (data.photoUrl !== undefined) user.photoUrl = data.photoUrl;
    user.updatedAt = new Date();
    return user;
  }

}
