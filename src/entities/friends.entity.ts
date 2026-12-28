export enum FriendRequestStatus {
  PENDIENTE = 'pendiente',
  ACEPTADA = 'aceptada',
  RECHAZADA = 'rechazada',
}

export class FriendsEntity {
  id: number;
  senderEmail: string;
  receiverEmail: string;
  status: FriendRequestStatus;
  createdAt: Date;
  updatedAt: Date;
}
