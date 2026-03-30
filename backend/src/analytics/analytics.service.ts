import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';

@Injectable()
export class AnalyticsService {
  constructor(private prisma: PrismaService) {}

  async getOverview() {
    const [totalCreators, totalViews, totalFormStarts, totalConversions] =
      await this.prisma.$transaction([
        this.prisma.creator.count(),
        this.prisma.event.count({ where: { eventType: 'view' } }),
        this.prisma.event.count({ where: { eventType: 'form_start' } }),
        this.prisma.event.count({ where: { eventType: 'conversion' } }),
      ]);

    return {
      totalCreators,
      totalViews,
      totalFormStarts,
      totalConversions,
      conversionRate:
        totalViews > 0
          ? ((totalConversions / totalViews) * 100).toFixed(1) + '%'
          : '0%',
    };
  }

  getCreatorsList() {
    return this.prisma.creator.findMany({
      orderBy: { createdAt: 'desc' },
      select: {
        id: true,
        name: true,
        email: true,
        niche: true,
        platform: true,
        audience: true,
        refCode: true,
        status: true,
        createdAt: true,
      },
    });
  }

  async getCreatorsPerformance() {
    // Agrupa eventos por creator e origem para análise de funil
    return this.prisma.event.groupBy({
      by: ['creatorId', 'utmSource'],
      _count: { eventType: true },
      orderBy: { creatorId: 'asc' },
    });
  }
}
