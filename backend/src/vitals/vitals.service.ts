import { Injectable, NotFoundException } from '@nestjs/common';
import { VitalType } from '@prisma/client';
import { PrismaService } from '../prisma/prisma.service';
import { CreateVitalDto } from './dto/create-vital.dto';

function classify(type: VitalType, value: string): 'normal' | 'warning' | 'critical' {
  const n = parseFloat(value);
  if (isNaN(n)) return 'normal';
  switch (type) {
    case VitalType.heart_rate:
      return n < 50 || n > 130 ? 'critical' : n < 60 || n > 100 ? 'warning' : 'normal';
    case VitalType.oxygen:
      return n < 90 ? 'critical' : n < 95 ? 'warning' : 'normal';
    case VitalType.temperature:
      return n > 39.5 || n < 35.5 ? 'critical' : n > 38.5 || n < 36.0 ? 'warning' : 'normal';
    case VitalType.glucose:
      return n > 300 || n < 50 ? 'critical' : n > 180 || n < 70 ? 'warning' : 'normal';
    default: return 'normal';
  }
}

@Injectable()
export class VitalsService {
  constructor(private prisma: PrismaService) {}

  async create(userId: number, dto: CreateVitalDto) {
    const status = classify(dto.type as VitalType, dto.value);
    const vital = await this.prisma.vitalSign.create({
      data: { userId, type: dto.type as VitalType, value: dto.value, status },
    });
    if (status !== 'normal') {
      await this.prisma.alert.create({
        data: {
          userId,
          title: `${dto.type.replace('_', ' ')} ${status}`,
          description: `Value ${dto.value} is ${status}`,
          type: status === 'critical' ? 'danger' : 'warning',
        },
      });
    }
    return vital;
  }

  async findAll(userId: number, type?: string, limit = 30) {
    return this.prisma.vitalSign.findMany({
      where: { userId, ...(type ? { type: type as VitalType } : {}) },
      orderBy: { timestamp: 'desc' },
      take: limit,
    });
  }

  async findLatest(userId: number) {
    const types = Object.values(VitalType);
    const results = await Promise.all(
      types.map((t) =>
        this.prisma.vitalSign.findFirst({ where: { userId, type: t }, orderBy: { timestamp: 'desc' } }),
      ),
    );
    return results.filter(Boolean);
  }

  async findOne(userId: number, id: number) {
    const v = await this.prisma.vitalSign.findFirst({ where: { id, userId } });
    if (!v) throw new NotFoundException('Vital not found');
    return v;
  }

  async delete(userId: number, id: number) {
    await this.findOne(userId, id);
    return this.prisma.vitalSign.delete({ where: { id } });
  }
}
