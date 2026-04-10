import { Controller, Post, Body, Ip, Headers } from '@nestjs/common';
import { TrackingService, type TrackEventPayload } from './tracking.service';

@Controller('track')
export class TrackingController {
  constructor(private trackingService: TrackingService) {}

  @Post('event')
  async trackEvent(
    @Body() body: TrackEventPayload,
    @Ip() ip: string,
    @Headers('referer') origin: string,
  ) {
    try {
      return await this.trackingService.record({ ...body, origin, ip });
    } catch {
      return { ok: false };
    }
  }
}
