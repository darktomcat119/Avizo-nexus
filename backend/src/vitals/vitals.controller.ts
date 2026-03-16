import { Body, Controller, Delete, Get, Param, Post, Query, Request, UseGuards } from '@nestjs/common';
import { VitalsService } from './vitals.service';
import { CreateVitalDto } from './dto/create-vital.dto';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';

@UseGuards(JwtAuthGuard)
@Controller('users/:userId/vitals')
export class VitalsController {
  constructor(private vitals: VitalsService) {}

  @Post()
  create(@Request() req: { user: { id: number } }, @Body() dto: CreateVitalDto) {
    return this.vitals.create(req.user.id, dto);
  }

  @Get()
  findAll(@Request() req: { user: { id: number } }, @Query('type') type?: string, @Query('limit') limit?: string) {
    return this.vitals.findAll(req.user.id, type, limit ? Number(limit) : 30);
  }

  @Get('latest')
  findLatest(@Request() req: { user: { id: number } }) { return this.vitals.findLatest(req.user.id); }

  @Get(':id')
  findOne(@Request() req: { user: { id: number } }, @Param('id') id: string) {
    return this.vitals.findOne(req.user.id, Number(id));
  }

  @Delete(':id')
  delete(@Request() req: { user: { id: number } }, @Param('id') id: string) {
    return this.vitals.delete(req.user.id, Number(id));
  }
}
