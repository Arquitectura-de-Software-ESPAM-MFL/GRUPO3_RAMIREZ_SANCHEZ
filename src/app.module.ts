import { Module } from '@nestjs/common';
import { UsersController } from './controllers/users.controller.js';
import { UsersService } from './services/users.service.js';
import { MetasController } from './controllers/metas.controller.js';
import { MetasService } from './services/metas.service.js';
import { FriendsController } from './controllers/friends.controller.js';
import { FriendsService } from './services/friends.service.js';
import { UsersRepository } from './repositories/users.repository.js';
import { MetasRepository } from './repositories/metas.repository.js';
import { FriendsRepository } from './repositories/friends.repository.js';

@Module({
  imports: [],
  controllers: [UsersController, MetasController, FriendsController],
  providers: [
    UsersService,
    MetasService,
    FriendsService,
    UsersRepository,
    MetasRepository,
    FriendsRepository,
  ],
})
export class AppModule {}

