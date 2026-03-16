import { Injectable, NotFoundException } from '@nestjs/common';
import { MoodLevel } from '@prisma/client';
import { PrismaService } from '../prisma/prisma.service';
import { CreateMoodDto } from './dto/create-mood.dto';

@Injectable()
export class MindService {
  constructor(private prisma: PrismaService) {}

  // ── Mood ──
  async createMood(userId: number, dto: CreateMoodDto) {
    return this.prisma.moodRecord.create({
      data: { userId, mood: dto.mood as unknown as MoodLevel, notes: dto.notes },
    });
  }

  async getMoodHistory(userId: number, limit = 30) {
    return this.prisma.moodRecord.findMany({
      where: { userId }, orderBy: { timestamp: 'desc' }, take: limit,
    });
  }

  async getLatestMood(userId: number) {
    return this.prisma.moodRecord.findFirst({ where: { userId }, orderBy: { timestamp: 'desc' } });
  }

  // ── Exercises ──
  async getExercises() {
    return this.prisma.mindfulnessExercise.findMany({ orderBy: { id: 'asc' } });
  }

  async completeExercise(userId: number, exerciseId: number) {
    const exercise = await this.prisma.mindfulnessExercise.findUnique({ where: { id: exerciseId } });
    if (!exercise) throw new NotFoundException('Exercise not found');

    const completion = await this.prisma.userExercise.create({
      data: { userId, exerciseId },
    });

    // Award 5 AVZO tokens for completing an exercise
    await this.awardTokens(userId, 5, 'Mindfulness exercise completed', 'mindfulness');

    return completion;
  }

  async getUserExercises(userId: number, limit = 20) {
    return this.prisma.userExercise.findMany({
      where: { userId },
      include: { exercise: true },
      orderBy: { completionDate: 'desc' },
      take: limit,
    });
  }

  // ── Token helper ──
  private async awardTokens(userId: number, amount: number, description: string, category: string) {
    await this.prisma.$transaction([
      this.prisma.userToken.upsert({
        where: { userId },
        create: { userId, balance: amount },
        update: { balance: { increment: amount } },
      }),
      this.prisma.tokenTransaction.create({
        data: { userId, amount, description, category: category as any },
      }),
    ]);
  }
}
