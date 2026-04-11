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

    const conversionRate =
      totalViews > 0 ? (totalConversions / totalViews) * 100 : 0;

    return {
      totalCreators,
      totalViews,
      totalFormStarts,
      totalConversions,
      conversionRate,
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
    const grouped = await this.prisma.event.groupBy({
      by: ['creatorId', 'eventType'],
      _count: { id: true },
      where: {
        creatorId: { not: null },
        eventType: { in: ['view', 'form_start', 'conversion'] },
      },
    });

    const map = new Map<
      string,
      { views: number; formStarts: number; conversions: number }
    >();

    for (const row of grouped) {
      const cId = row.creatorId!;
      if (!map.has(cId))
        map.set(cId, { views: 0, formStarts: 0, conversions: 0 });
      const entry = map.get(cId)!;

      if (row.eventType === 'view') entry.views += row._count.id;
      if (row.eventType === 'form_start') entry.formStarts += row._count.id;
      if (row.eventType === 'conversion') entry.conversions += row._count.id;
    }

    return Array.from(map.entries()).map(([creatorId, counts]) => ({
      creatorId,
      ...counts,
      conversionRate:
        counts.views > 0 ? (counts.conversions / counts.views) * 100 : 0,
    }));
  }

  async getUtmBreakdown() {
    const grouped = await this.prisma.event.groupBy({
      by: ['utmSource', 'utmMedium', 'utmCampaign', 'eventType'],
      _count: { id: true },
      where: { utmSource: { not: null } },
    });

    const map = new Map<
      string,
      {
        source: string;
        medium: string | null;
        campaign: string | null;
        views: number;
        formStarts: number;
        conversions: number;
      }
    >();

    for (const row of grouped) {
      const key = `${row.utmSource}__${row.utmMedium ?? ''}__${row.utmCampaign ?? ''}`;

      if (!map.has(key)) {
        map.set(key, {
          source: row.utmSource!,
          medium: row.utmMedium,
          campaign: row.utmCampaign,
          views: 0,
          formStarts: 0,
          conversions: 0,
        });
      }

      const entry = map.get(key)!;
      if (row.eventType === 'view') entry.views += row._count.id;
      if (row.eventType === 'form_start') entry.formStarts += row._count.id;
      if (row.eventType === 'conversion') entry.conversions += row._count.id;
    }

    return Array.from(map.values())
      .map((entry) => ({
        ...entry,
        conversionRate:
          entry.views > 0 ? (entry.conversions / entry.views) * 100 : 0,
      }))
      .sort((a, b) => b.conversions - a.conversions);
  }
}
