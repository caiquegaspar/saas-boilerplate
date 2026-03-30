import { Controller, Post, Body, Ip, Headers } from '@nestjs/common';
import { TrackingService } from './tracking.service';

@Controller('track')
export class TrackingController {
  constructor(private trackingService: TrackingService) {}

  @Post('event')
  async trackEvent(
    @Body() body: any,
    @Ip() ip: string,
    @Headers('referer') origin: string,
  ) {
    // Falha silenciosa — evento perdido é melhor que página quebrada
    try {
      return await this.trackingService.record({ ...body, origin, ip });
    } catch {
      return { ok: false };
    }
  }
}
