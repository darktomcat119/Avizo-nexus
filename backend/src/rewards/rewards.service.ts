import { BadRequestException, Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';

@Injectable()
export class RewardsService {
  constructor(private prisma: PrismaService) {}

  // ── Token Balance ──
  async getBalance(userId: number) {
    const tokens = await this.prisma.userToken.findUnique({ where: { userId } });
    return { balance: tokens?.balance ?? 0 };
  }

  async getTransactions(userId: number, limit = 50) {
    return this.prisma.tokenTransaction.findMany({
      where: { userId }, orderBy: { createdAt: 'desc' }, take: limit,
    });
  }

  async awardTokens(userId: number, amount: number, description: string, category: string) {
    const [token] = await this.prisma.$transaction([
      this.prisma.userToken.upsert({
        where: { userId },
        create: { userId, balance: amount },
        update: { balance: { increment: amount } },
      }),
      this.prisma.tokenTransaction.create({
        data: { userId, amount, description, category: category as any },
      }),
    ]);
    return token;
  }

  // ── Rewards Catalog ──
  async getAvailableRewards() {
    return this.prisma.tokenReward.findMany({ where: { available: true }, orderBy: { cost: 'asc' } });
  }

  async redeemReward(userId: number, rewardId: number) {
    const reward = await this.prisma.tokenReward.findUnique({ where: { id: rewardId } });
    if (!reward || !reward.available) throw new NotFoundException('Reward not available');

    const tokens = await this.prisma.userToken.findUnique({ where: { userId } });
    if (!tokens || tokens.balance < reward.cost) throw new BadRequestException('Insufficient balance');

    if (reward.limitedQuantity && (reward.remainingQuantity ?? 0) <= 0) {
      throw new BadRequestException('Reward out of stock');
    }

    const [, , userReward] = await this.prisma.$transaction([
      this.prisma.userToken.update({
        where: { userId }, data: { balance: { decrement: reward.cost } },
      }),
      this.prisma.tokenTransaction.create({
        data: { userId, amount: -reward.cost, description: `Redeemed: ${reward.title}`, category: 'redeem' },
      }),
      this.prisma.userReward.create({
        data: { userId, rewardId },
      }),
      ...(reward.limitedQuantity ? [
        this.prisma.tokenReward.update({ where: { id: rewardId }, data: { remainingQuantity: { decrement: 1 } } }),
      ] : []),
    ]);

    return { message: 'Reward redeemed successfully', reward: userReward };
  }

  async getUserRewards(userId: number) {
    return this.prisma.userReward.findMany({
      where: { userId }, include: { reward: true }, orderBy: { redeemDate: 'desc' },
    });
  }

  // ── Missions ──
  async getActiveMissions(userId: number) {
    const userMissions = await this.prisma.userMission.findMany({
      where: { userId, status: 'in_progress' },
      include: { mission: true },
    });
    if (userMissions.length > 0) return userMissions;

    // Auto-assign available missions if user has none
    const missions = await this.prisma.mission.findMany({ take: 5 });
    const created = await Promise.all(
      missions.map((m) =>
        this.prisma.userMission.create({
          data: { userId, missionId: m.id },
          include: { mission: true },
        }),
      ),
    );
    return created;
  }

  async updateMissionProgress(userId: number, missionId: number, increment: number) {
    const um = await this.prisma.userMission.findFirst({
      where: { userId, missionId, status: 'in_progress' },
      include: { mission: true },
    });
    if (!um) return null;

    const newValue = um.currentValue + increment;
    const completed = newValue >= um.mission.targetValue;

    const updated = await this.prisma.userMission.update({
      where: { id: um.id },
      data: {
        currentValue: newValue,
        ...(completed ? { status: 'completed', completedDate: new Date() } : {}),
      },
      include: { mission: true },
    });

    if (completed) {
      await this.awardTokens(userId, um.mission.reward, `Mission completed: ${um.mission.title}`, 'mission');
    }

    return updated;
  }

  // ── Badges ──
  async getUserBadges(userId: number) {
    return this.prisma.userBadge.findMany({
      where: { userId }, include: { badge: true }, orderBy: { earnedDate: 'desc' },
    });
  }
}
