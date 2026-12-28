import { Injectable } from '@nestjs/common';
import { SendFriendRequestDto } from '../dtos/friends/send-friend-request.dto.js';
import {
  FriendRequestStatus,
  FriendsEntity,
} from '../entities/friends.entity.js';

@Injectable()
export class FriendsRepository {
  private requests: FriendsEntity[] = [];

  create(data: SendFriendRequestDto): FriendsEntity {
    const request: FriendsEntity = {
      id: this.requests.length + 1,
      senderEmail: data.senderEmail,
      receiverEmail: data.receiverEmail,
      status: FriendRequestStatus.PENDIENTE,
      createdAt: new Date(),
      updatedAt: new Date(),
    };

    this.requests.push(request);
    return request;
  }

  findAll(): FriendsEntity[] {
    return this.requests;
  }

  findById(id: number): FriendsEntity | undefined {
    return this.requests.find((req) => req.id === id);
  }

  findBetweenUsers(emailA: string, emailB: string): FriendsEntity | undefined {
    return this.requests.find(
      (req) =>
        (req.senderEmail === emailA && req.receiverEmail === emailB) ||
        (req.senderEmail === emailB && req.receiverEmail === emailA),
    );
  }

  findPendingByReceiver(email: string): FriendsEntity[] {
    return this.requests.filter(
      (req) =>
        req.receiverEmail === email &&
        req.status === FriendRequestStatus.PENDIENTE,
    );
  }

  findAcceptedByUser(email: string): FriendsEntity[] {
    return this.requests.filter(
      (req) =>
        req.status === FriendRequestStatus.ACEPTADA &&
        (req.senderEmail === email || req.receiverEmail === email),
    );
  }

  updateStatus(
    request: FriendsEntity,
    status: FriendRequestStatus,
  ): FriendsEntity {
    request.status = status;
    request.updatedAt = new Date();
    return request;
  }
}
