import { Controller, Get, Post, Query, Request, UseGuards } from '@nestjs/common';
import { HealthScoreService } from './health-score.service';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';

@UseGuards(JwtAuthGuard)
@Controller('users/:userId/health-score')
export class HealthScoreController {
  constructor(private hs: HealthScoreService) {}

  @Post('compute') compute(@Request() req: { user: { id: number } }) { return this.hs.computeAndSave(req.user.id); }
  @Get('latest')   getLatest(@Request() req: { user: { id: number } }) { return this.hs.getLatest(req.user.id); }
  @Get('history')  getHistory(@Request() req: { user: { id: number } }, @Query('limit') l?: string) { return this.hs.getHistory(req.user.id, l ? Number(l) : 30); }
}
