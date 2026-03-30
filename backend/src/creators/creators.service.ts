import { Injectable, ConflictException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { CreateCreatorDto } from './dto/create-creator.dto';
import { randomBytes } from 'crypto';

@Injectable()
export class CreatorsService {
  constructor(private prisma: PrismaService) {}

  async create(dto: CreateCreatorDto) {
    const exists = await this.prisma.creator.findUnique({
      where: { email: dto.email },
    });
    if (exists) throw new ConflictException('E-mail já cadastrado');

    return this.prisma.creator.create({
      data: { ...dto, refCode: randomBytes(4).toString('hex') },
    });
  }

  findAll() {
    return this.prisma.creator.findMany({ orderBy: { createdAt: 'desc' } });
  }

  findOne(id: string) {
    return this.prisma.creator.findUniqueOrThrow({ where: { id } });
  }
}
