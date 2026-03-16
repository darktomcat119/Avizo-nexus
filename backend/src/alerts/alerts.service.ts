import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';

@Injectable()
export class AlertsService {
  constructor(private prisma: PrismaService) {}

  async findAll(userId: number, unreadOnly = false) {
    return this.prisma.alert.findMany({
      where: { userId, ...(unreadOnly ? { isRead: false } : {}) },
      orderBy: { timestamp: 'desc' },
      take: 50,
    });
  }

  async getUnreadCount(userId: number) {
    return { count: await this.prisma.alert.count({ where: { userId, isRead: false } }) };
  }

  async markRead(userId: number, id: number) {
    const a = await this.prisma.alert.findFirst({ where: { id, userId } });
    if (!a) throw new NotFoundException('Alert not found');
    return this.prisma.alert.update({ where: { id }, data: { isRead: true } });
  }

  async markAllRead(userId: number) {
    await this.prisma.alert.updateMany({ where: { userId, isRead: false }, data: { isRead: true } });
    return { message: 'All alerts marked as read' };
  }

  async delete(userId: number, id: number) {
    const a = await this.prisma.alert.findFirst({ where: { id, userId } });
    if (!a) throw new NotFoundException('Alert not found');
    return this.prisma.alert.delete({ where: { id } });
  }
}
