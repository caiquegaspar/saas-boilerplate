import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';

export class CreateCampaignDto {
  creatorId!: string;
  name!: string;
  slug!: string;
  niche?: string;
}

@Injectable()
export class CampaignsService {
  constructor(private prisma: PrismaService) {}

  create(dto: CreateCampaignDto) {
    return this.prisma.campaign.create({ data: dto });
  }

  findAll() {
    return this.prisma.campaign.findMany({
      include: { creator: { select: { name: true, email: true } } },
      orderBy: { createdAt: 'desc' },
    });
  }

  findByCreator(creatorId: string) {
    return this.prisma.campaign.findMany({ where: { creatorId } });
  }
}
