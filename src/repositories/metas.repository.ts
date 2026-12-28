import { Injectable } from '@nestjs/common';
import { CreateMetaDto } from '../dtos/metas/create-meta.dto.js';
import { UpdateMetaDto } from '../dtos/metas/update-meta.dto.js';
import { MetaStatus, MetasEntity } from '../entities/metas.entity.js';

@Injectable()
export class MetasRepository {
  private metas: MetasEntity[] = [];

  create(data: CreateMetaDto): MetasEntity {
    const meta: MetasEntity = {
      id: this.metas.length + 1,
      title: data.title,
      description: data.description,
      targetAmount: data.targetAmount,
      currentAmount: 0,
      deadline: data.deadline,
      creatorEmail: data.creatorEmail,
      participants: [data.creatorEmail],
      status: MetaStatus.ACTIVA,
      createdAt: new Date(),
      updatedAt: new Date(),
    };

    this.metas.push(meta);
    return meta;
  }

  findAll(): MetasEntity[] {
    return this.metas;
  }

  findById(id: number): MetasEntity | undefined {
    return this.metas.find((meta) => meta.id === id);
  }

  findByUser(email: string): MetasEntity[] {
    return this.metas.filter(
      (meta) =>
        meta.creatorEmail === email || meta.participants.includes(email),
    );
  }

  addParticipant(meta: MetasEntity, email: string): MetasEntity {
    meta.participants.push(email);
    meta.updatedAt = new Date();
    return meta;
  }

  update(meta: MetasEntity, data: UpdateMetaDto): MetasEntity {
    if (data.title !== undefined) meta.title = data.title;
    if (data.description !== undefined) meta.description = data.description;
    if (data.targetAmount !== undefined) meta.targetAmount = data.targetAmount;
    if (data.deadline !== undefined) meta.deadline = data.deadline;
    meta.updatedAt = new Date();
    return meta;
  }

  closeMeta(meta: MetasEntity): MetasEntity {
    meta.status = MetaStatus.CERRADA;
    meta.updatedAt = new Date();
    return meta;
  }
}
