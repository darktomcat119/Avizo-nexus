import { Body, Controller, Delete, Get, Param, Post, Query, Request, UseGuards } from '@nestjs/common';
import { NutritionService } from './nutrition.service';
import { CreateMealDto } from './dto/create-meal.dto';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';

@UseGuards(JwtAuthGuard)
@Controller('users/:userId/meals')
export class NutritionController {
  constructor(private nutrition: NutritionService) {}

  @Post()
  create(@Request() req: { user: { id: number } }, @Body() dto: CreateMealDto) {
    return this.nutrition.create(req.user.id, dto);
  }

  @Get()
  findAll(@Request() req: { user: { id: number } }, @Query('limit') limit?: string) {
    return this.nutrition.findAll(req.user.id, limit ? Number(limit) : 50);
  }

  @Get('summary')
  getSummary(@Request() req: { user: { id: number } }) {
    return this.nutrition.getSummary(req.user.id);
  }

  @Delete(':id')
  delete(@Request() req: { user: { id: number } }, @Param('id') id: string) {
    return this.nutrition.delete(req.user.id, Number(id));
  }
}
