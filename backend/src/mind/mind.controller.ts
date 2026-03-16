import { Body, Controller, Get, Post, Query, Request, UseGuards } from '@nestjs/common';
import { MindService } from './mind.service';
import { CreateMoodDto } from './dto/create-mood.dto';
import { CompleteExerciseDto } from './dto/complete-exercise.dto';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';

@UseGuards(JwtAuthGuard)
@Controller('users/:userId/mind')
export class MindController {
  constructor(private mind: MindService) {}

  // Mood
  @Post('mood')        createMood(@Request() req: { user: { id: number } }, @Body() dto: CreateMoodDto) { return this.mind.createMood(req.user.id, dto); }
  @Get('mood')         getMoodHistory(@Request() req: { user: { id: number } }, @Query('limit') l?: string) { return this.mind.getMoodHistory(req.user.id, l ? Number(l) : 30); }
  @Get('mood/latest')  getLatestMood(@Request() req: { user: { id: number } }) { return this.mind.getLatestMood(req.user.id); }

  // Exercises
  @Get('exercises')          getExercises() { return this.mind.getExercises(); }
  @Post('exercises/complete') completeExercise(@Request() req: { user: { id: number } }, @Body() dto: CompleteExerciseDto) { return this.mind.completeExercise(req.user.id, dto.exerciseId); }
  @Get('exercises/history')   getUserExercises(@Request() req: { user: { id: number } }, @Query('limit') l?: string) { return this.mind.getUserExercises(req.user.id, l ? Number(l) : 20); }
}
