import { BadRequestException, Injectable } from '@nestjs/common';
import { CreateMetaDto } from '../dtos/metas/create-meta.dto.js';
import { UpdateMetaDto } from '../dtos/metas/update-meta.dto.js';
import { MetaStatus } from '../entities/metas.entity.js';
import { MetasRepository } from '../repositories/metas.repository.js';
import { UsersRepository } from '../repositories/users.repository.js';

@Injectable()
export class MetasService {
  constructor(
    private readonly metasRepository: MetasRepository,
    private readonly usersRepository: UsersRepository,
  ) {}

  createMeta(createMetaDto: CreateMetaDto) {
    if (!createMetaDto.title || !createMetaDto.creatorEmail) {
      throw new BadRequestException(
        'El título y el correo del creador son obligatorios',
      );
    }

    if (createMetaDto.targetAmount <= 0) {
      throw new BadRequestException(
        'El objetivo de ahorro debe ser mayor a 0',
      );
    }

    const creator = this.usersRepository.findByEmail(createMetaDto.creatorEmail);
    if (!creator) {
      throw new BadRequestException('El usuario creador no existe');
    }

    return this.metasRepository.create(createMetaDto);
  }

  getAllMetas() {
    return this.metasRepository.findAll();
  }

  getMetaById(id: number) {
    const meta = this.metasRepository.findById(id);
    if (!meta) {
      throw new BadRequestException('La meta (vaca) no existe');
    }
    return meta;
  }

  getMetasByUser(email: string) {
    return this.metasRepository.findByUser(email);
  }

  inviteParticipant(id: number, participantEmail: string) {
    const meta = this.getMetaById(id);

    if (meta.status !== MetaStatus.ACTIVA) {
      throw new BadRequestException(
        'No se pueden invitar amigos a una vaca cerrada',
      );
    }

    const user = this.usersRepository.findByEmail(participantEmail);
    if (!user) {
      throw new BadRequestException('El usuario invitado no existe');
    }

    if (meta.participants.includes(participantEmail)) {
      throw new BadRequestException(
        'El usuario ya es participante de esta vaca',
      );
    }

    return this.metasRepository.addParticipant(meta, participantEmail);
  }

  updateMeta(id: number, updateMetaDto: UpdateMetaDto) {
    const meta = this.getMetaById(id);

    if (meta.status !== MetaStatus.ACTIVA) {
      throw new BadRequestException('No se puede editar una vaca cerrada');
    }

    if (
      updateMetaDto.targetAmount !== undefined &&
      updateMetaDto.targetAmount <= 0
    ) {
      throw new BadRequestException(
        'El objetivo de ahorro debe ser mayor a 0',
      );
    }

    return this.metasRepository.update(meta, updateMetaDto);
  }

  closeMeta(id: number) {
    const meta = this.getMetaById(id);

    if (meta.status === MetaStatus.CERRADA) {
      throw new BadRequestException('La vaca ya se encuentra cerrada');
    }

    return this.metasRepository.closeMeta(meta);
  }
}
