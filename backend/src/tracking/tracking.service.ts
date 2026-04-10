import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { createHash } from 'crypto';

export interface TrackEventPayload {
  refCode?: string | null;
  campaignId?: string | null;
  eventType: string;
  utmSource?: string;
  utmMedium?: string;
  utmCampaign?: string;
  utmContent?: string;
  utmTerm?: string;
  origin?: string;
  ip?: string;
  metadata?: object;
}

@Injectable()
export class TrackingService {
  constructor(private prisma: PrismaService) {}

  async record(payload: TrackEventPayload) {
    const ipHash = payload.ip
      ? createHash('sha256').update(payload.ip).digest('hex')
      : null;

    let resolvedCreatorId = null;
    if (payload.refCode) {
      const creator = await this.prisma.creator.findUnique({
        where: { refCode: payload.refCode },
      });
      if (creator) {
        resolvedCreatorId = creator.id;
      }
    }

    return this.prisma.event.create({
      data: {
        creatorId: resolvedCreatorId,
        campaignId: payload.campaignId ?? null,
        eventType: payload.eventType,
        utmSource: payload.utmSource ?? null,
        utmMedium: payload.utmMedium ?? null,
        utmCampaign: payload.utmCampaign ?? null,
        utmContent: payload.utmContent ?? null,
        utmTerm: payload.utmTerm ?? null,
        origin: payload.origin ?? null,
        ipHash,
        metadata: payload.metadata ? payload.metadata : undefined,
      },
    });
  }
}
