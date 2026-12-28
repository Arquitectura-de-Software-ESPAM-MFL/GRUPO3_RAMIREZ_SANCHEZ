import {
  Body,
  Controller,
  Get,
  Param,
  ParseIntPipe,
  Patch,
  Post,
} from '@nestjs/common';
import { CreateMetaDto } from '../dtos/metas/create-meta.dto.js';
import { InviteMetaDto } from '../dtos/metas/invite-meta.dto.js';
import { UpdateMetaDto } from '../dtos/metas/update-meta.dto.js';
import { MetasService } from '../services/metas.service.js';

@Controller('metas')
export class MetasController {
  constructor(private readonly metasService: MetasService) {}

  @Post()
  createMeta(@Body() createMetaDto: CreateMetaDto) {
    return this.metasService.createMeta(createMetaDto);
  }

  @Get()
  getAllMetas() {
    return this.metasService.getAllMetas();
  }

  @Get('user/:email')
  getMetasByUser(@Param('email') email: string) {
    return this.metasService.getMetasByUser(email);
  }

  @Get(':id')
  getMetaById(@Param('id', ParseIntPipe) id: number) {
    return this.metasService.getMetaById(id);
  }

  @Post(':id/invite')
  inviteParticipant(
    @Param('id', ParseIntPipe) id: number,
    @Body() inviteMetaDto: InviteMetaDto,
  ) {
    return this.metasService.inviteParticipant(
      id,
      inviteMetaDto.participantEmail,
    );
  }

  @Patch(':id')
  updateMeta(
    @Param('id', ParseIntPipe) id: number,
    @Body() updateMetaDto: UpdateMetaDto,
  ) {
    return this.metasService.updateMeta(id, updateMetaDto);
  }

  @Patch(':id/close')
  closeMeta(@Param('id', ParseIntPipe) id: number) {
    return this.metasService.closeMeta(id);
  }
}
