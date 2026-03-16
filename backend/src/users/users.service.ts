import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { UpdateUserDto } from './dto/update-user.dto';

const USER_SELECT = {
  id: true, username: true, email: true, fullName: true,
  phone: true, birthDate: true, gender: true, height: true,
  weight: true, imc: true, bloodType: true, conditions: true,
  medications: true, allergies: true, healthGoals: true,
  isPregnant: true, isSmoker: true, onboardingCompleted: true,
  profilePicture: true, createdAt: true, updatedAt: true,
};

@Injectable()
export class UsersService {
  constructor(private prisma: PrismaService) {}

  async findOne(userId: number) {
    const user = await this.prisma.user.findUnique({ where: { id: userId }, select: USER_SELECT });
    if (!user) throw new NotFoundException('User not found');
    return user;
  }

  async update(userId: number, dto: UpdateUserDto) {
    let imc: number | undefined;
    if (dto.height && dto.weight) {
      const hm = dto.height / 100;
      imc = Math.round((dto.weight / (hm * hm)) * 10) / 10;
    }
    return this.prisma.user.update({
      where: { id: userId },
      data: { ...dto, birthDate: dto.birthDate ? new Date(dto.birthDate) : undefined, imc },
      select: USER_SELECT,
    });
  }

  async getTokenBalance(userId: number) {
    const tokens = await this.prisma.userToken.findUnique({ where: { userId }, select: { balance: true } });
    return { balance: tokens?.balance ?? 0 };
  }

  async getTokenTransactions(userId: number) {
    return this.prisma.tokenTransaction.findMany({
      where: { userId }, orderBy: { createdAt: 'desc' }, take: 50,
    });
  }
}
