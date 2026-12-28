import { BadRequestException, Injectable } from '@nestjs/common';
import { SendFriendRequestDto } from '../dtos/friends/send-friend-request.dto.js';
import { FriendRequestStatus } from '../entities/friends.entity.js';
import { FriendsRepository } from '../repositories/friends.repository.js';
import { UsersRepository } from '../repositories/users.repository.js';

@Injectable()
export class FriendsService {
  constructor(
    private readonly friendsRepository: FriendsRepository,
    private readonly usersRepository: UsersRepository,
  ) {}

  sendRequest(dto: SendFriendRequestDto) {
    if (dto.senderEmail === dto.receiverEmail) {
      throw new BadRequestException(
        'No puedes enviarte una solicitud de amistad a ti mismo',
      );
    }

    const sender = this.usersRepository.findByEmail(dto.senderEmail);
    const receiver = this.usersRepository.findByEmail(dto.receiverEmail);

    if (!sender || !receiver) {
      throw new BadRequestException(
        'Uno o ambos usuarios no existen en el sistema',
      );
    }

    const existing = this.friendsRepository.findBetweenUsers(
      dto.senderEmail,
      dto.receiverEmail,
    );

    if (existing && existing.status !== FriendRequestStatus.RECHAZADA) {
      throw new BadRequestException(
        'Ya existe una solicitud pendiente o una amistad entre estos usuarios',
      );
    }

    return this.friendsRepository.create(dto);
  }

  getAllRequests() {
    return this.friendsRepository.findAll();
  }

  getPendingRequests(email: string) {
    return this.friendsRepository.findPendingByReceiver(email);
  }

  getFriendsList(email: string) {
    const accepted = this.friendsRepository.findAcceptedByUser(email);
    return accepted.map((req) => ({
      friendshipId: req.id,
      friendEmail:
        req.senderEmail === email ? req.receiverEmail : req.senderEmail,
      since: req.updatedAt,
    }));
  }

  acceptRequest(id: number) {
    const request = this.friendsRepository.findById(id);
    if (!request) {
      throw new BadRequestException('La solicitud de amistad no existe');
    }

    if (request.status !== FriendRequestStatus.PENDIENTE) {
      throw new BadRequestException(
        'Solo se pueden aceptar solicitudes pendientes',
      );
    }

    return this.friendsRepository.updateStatus(
      request,
      FriendRequestStatus.ACEPTADA,
    );
  }

  rejectRequest(id: number) {
    const request = this.friendsRepository.findById(id);
    if (!request) {
      throw new BadRequestException('La solicitud de amistad no existe');
    }

    if (request.status !== FriendRequestStatus.PENDIENTE) {
      throw new BadRequestException(
        'Solo se pueden rechazar solicitudes pendientes',
      );
    }

    return this.friendsRepository.updateStatus(
      request,
      FriendRequestStatus.RECHAZADA,
    );
  }
}
