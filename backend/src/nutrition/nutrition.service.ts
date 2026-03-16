import { Injectable, NotFoundException } from '@nestjs/common';
import { MealType } from '@prisma/client';
import { PrismaService } from '../prisma/prisma.service';
import { CreateMealDto } from './dto/create-meal.dto';

@Injectable()
export class NutritionService {
  constructor(private prisma: PrismaService) {}

  async create(userId: number, dto: CreateMealDto) {
    return this.prisma.mealRecord.create({
      data: {
        userId,
        mealType: dto.mealType as unknown as MealType,
        description: dto.description,
        calories: dto.calories,
        proteins: dto.proteins,
        carbs: dto.carbs,
        fats: dto.fats,
      },
    });
  }

  async findAll(userId: number, limit = 50) {
    return this.prisma.mealRecord.findMany({
      where: { userId },
      orderBy: { timestamp: 'desc' },
      take: limit,
    });
  }

  async getSummary(userId: number) {
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    const meals = await this.prisma.mealRecord.findMany({
      where: { userId, timestamp: { gte: today } },
    });
    return {
      count: meals.length,
      calories: meals.reduce((s, m) => s + (m.calories ?? 0), 0),
      proteins: meals.reduce((s, m) => s + (m.proteins ?? 0), 0),
      carbs:    meals.reduce((s, m) => s + (m.carbs ?? 0), 0),
      fats:     meals.reduce((s, m) => s + (m.fats ?? 0), 0),
    };
  }

  async delete(userId: number, id: number) {
    const m = await this.prisma.mealRecord.findFirst({ where: { id, userId } });
    if (!m) throw new NotFoundException('Meal not found');
    return this.prisma.mealRecord.delete({ where: { id } });
  }
}
