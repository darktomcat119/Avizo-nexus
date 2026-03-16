import { Injectable } from '@nestjs/common';
import { VitalType } from '@prisma/client';
import { PrismaService } from '../prisma/prisma.service';

function compute(vitals: { type: string; value: string }[]): number {
  let score = 100;
  const m = new Map(vitals.map((v) => [v.type, parseFloat(v.value)]));

  const hr = m.get('heart_rate');
  if (hr !== undefined && !isNaN(hr)) {
    if (hr < 50 || hr > 130) score -= 20; else if (hr < 60 || hr > 100) score -= 10;
  }
  const spo2 = m.get('oxygen');
  if (spo2 !== undefined && !isNaN(spo2)) {
    if (spo2 < 90) score -= 25; else if (spo2 < 95) score -= 12;
  }
  const temp = m.get('temperature');
  if (temp !== undefined && !isNaN(temp)) {
    if (temp > 39.5 || temp < 35.5) score -= 20; else if (temp > 38.5 || temp < 36) score -= 10;
  }
  const gluc = m.get('glucose');
  if (gluc !== undefined && !isNaN(gluc)) {
    if (gluc > 300 || gluc < 50) score -= 15; else if (gluc > 180 || gluc < 70) score -= 8;
  }
  return Math.max(0, Math.min(100, score));
}

function status(score: number): 'poor' | 'fair' | 'good' | 'excellent' {
  return score >= 80 ? 'excellent' : score >= 60 ? 'good' : score >= 40 ? 'fair' : 'poor';
}

@Injectable()
export class HealthScoreService {
  constructor(private prisma: PrismaService) {}

  async computeAndSave(userId: number) {
    const types = [VitalType.heart_rate, VitalType.oxygen, VitalType.temperature, VitalType.glucose];
    const vitals = (
      await Promise.all(
        types.map((t) =>
          this.prisma.vitalSign.findFirst({ where: { userId, type: t }, orderBy: { timestamp: 'desc' }, select: { type: true, value: true } }),
        ),
      )
    ).filter(Boolean) as { type: string; value: string }[];

    const score = compute(vitals);
    return this.prisma.healthScore.create({ data: { userId, score, status: status(score) } });
  }

  async getLatest(userId: number) {
    const s = await this.prisma.healthScore.findFirst({ where: { userId }, orderBy: { timestamp: 'desc' } });
    return s ?? { score: null, message: 'No health score yet' };
  }

  async getHistory(userId: number, limit = 30) {
    return this.prisma.healthScore.findMany({ where: { userId }, orderBy: { timestamp: 'desc' }, take: limit });
  }
}
