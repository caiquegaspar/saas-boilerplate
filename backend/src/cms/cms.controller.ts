import { Controller, Get, Patch, Param, Body, UseGuards } from '@nestjs/common';
import { CmsService } from './cms.service';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';

@Controller('cms')
export class CmsController {
  constructor(private cmsService: CmsService) {}

  // Público — lido pelo frontend na inicialização da landing
  @Get('landing/:slug')
  getLanding(@Param('slug') slug: string) {
    return this.cmsService.getLanding(slug);
  }

  // Protegido — apenas admin pode editar
  @Patch('landing/:id')
  @UseGuards(JwtAuthGuard)
  updateLanding(@Param('id') id: string, @Body() body: { content: any }) {
    return this.cmsService.update(id, body.content);
  }
}
