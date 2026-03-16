import { Controller, Delete, Get, Param, Patch, Query, Request, UseGuards } from '@nestjs/common';
import { AlertsService } from './alerts.service';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';

@UseGuards(JwtAuthGuard)
@Controller('users/:userId/alerts')
export class AlertsController {
  constructor(private alerts: AlertsService) {}

  @Get()            findAll(@Request() req: { user: { id: number } }, @Query('unread') u?: string) { return this.alerts.findAll(req.user.id, u === 'true'); }
  @Get('unread-count') getUnreadCount(@Request() req: { user: { id: number } }) { return this.alerts.getUnreadCount(req.user.id); }
  @Patch('read-all')   markAllRead(@Request() req: { user: { id: number } })   { return this.alerts.markAllRead(req.user.id); }
  @Patch(':id/read')   markRead(@Request() req: { user: { id: number } }, @Param('id') id: string) { return this.alerts.markRead(req.user.id, Number(id)); }
  @Delete(':id')       delete(@Request() req: { user: { id: number } }, @Param('id') id: string)   { return this.alerts.delete(req.user.id, Number(id)); }
}
