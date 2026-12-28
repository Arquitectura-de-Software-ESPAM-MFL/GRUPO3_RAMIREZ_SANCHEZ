export enum MetaStatus {
  ACTIVA = 'activa',
  COMPLETADA = 'completada',
  CERRADA = 'cerrada',
}

export class MetasEntity {
  id: number;
  title: string;
  description: string;
  targetAmount: number;
  currentAmount: number;
  deadline: string;
  creatorEmail: string;
  participants: string[];
  status: MetaStatus;
  createdAt: Date;
  updatedAt: Date;
}
