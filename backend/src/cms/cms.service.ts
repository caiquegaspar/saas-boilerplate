import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { Prisma } from '../generated/prisma/client';

@Injectable()
export class CmsService {
  constructor(private prisma: PrismaService) {}

  async getLanding(slug: string) {
    const config = await this.prisma.landingConfig.findFirst({
      where: { slug, published: true },
    });
    if (!config)
      throw new NotFoundException(`Landing "${slug}" não encontrada`);
    return config;
  }

  async update(id: string, content: Prisma.InputJsonValue) {
    return this.prisma.landingConfig.update({
      where: { id },
      data: { content },
    });
  }

  async seed(slug: string, content: Prisma.InputJsonValue) {
    return this.prisma.landingConfig.upsert({
      where: { slug },
      update: {},
      create: { slug, content },
    });
  }
}
