import { Controller, Get, UseGuards } from '@nestjs/common';
import { AnalyticsService } from './analytics.service';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';

@Controller('analytics')
@UseGuards(JwtAuthGuard)
export class AnalyticsController {
  constructor(private readonly analyticsService: AnalyticsService) {}

  @Get('overview')
  getOverview() {
    return this.analyticsService.getOverview();
  }

  @Get('creators')
  getCreators() {
    return this.analyticsService.getCreatorsList();
  }

  @Get('performance')
  getPerformance() {
    return this.analyticsService.getCreatorsPerformance();
  }

  @Get('utm')
  getUtmBreakdown() {
    return this.analyticsService.getUtmBreakdown();
  }
}
