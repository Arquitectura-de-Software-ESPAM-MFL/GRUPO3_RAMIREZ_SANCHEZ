import {
  Body,
  Controller,
  Get,
  Param,
  ParseIntPipe,
  Patch,
  Post,
} from '@nestjs/common';
import { SendFriendRequestDto } from '../dtos/friends/send-friend-request.dto.js';
import { FriendsService } from '../services/friends.service.js';

@Controller('friends')
export class FriendsController {
  constructor(private readonly friendsService: FriendsService) {}

  @Post('request')
  sendRequest(@Body() dto: SendFriendRequestDto) {
    return this.friendsService.sendRequest(dto);
  }

  @Get()
  getAllRequests() {
    return this.friendsService.getAllRequests();
  }

  @Get('pending/:email')
  getPendingRequests(@Param('email') email: string) {
    return this.friendsService.getPendingRequests(email);
  }

  @Get(':email')
  getFriendsList(@Param('email') email: string) {
    return this.friendsService.getFriendsList(email);
  }

  @Patch('accept/:id')
  acceptRequest(@Param('id', ParseIntPipe) id: number) {
    return this.friendsService.acceptRequest(id);
  }

  @Patch('reject/:id')
  rejectRequest(@Param('id', ParseIntPipe) id: number) {
    return this.friendsService.rejectRequest(id);
  }
}
