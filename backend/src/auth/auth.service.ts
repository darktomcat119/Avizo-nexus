import {
  ConflictException, Injectable, NotFoundException, UnauthorizedException,
} from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import { PrismaService } from '../prisma/prisma.service';
import * as bcrypt from 'bcrypt';
import * as crypto from 'crypto';
import { RegisterDto } from './dto/register.dto';
import { LoginDto } from './dto/login.dto';
import { OnboardingDto } from './dto/onboarding.dto';
import { ForgotPasswordDto, ResetPasswordDto } from './dto/reset-password.dto';

@Injectable()
export class AuthService {
  constructor(private prisma: PrismaService, private jwt: JwtService) {}

  async register(dto: RegisterDto) {
    const exists = await this.prisma.user.findUnique({ where: { email: dto.email } });
    if (exists) throw new ConflictException('Email already in use');

    const hashed = await bcrypt.hash(dto.password, 10);
    const user = await this.prisma.user.create({
      data: {
        username: dto.username,
        email: dto.email,
        password: hashed,
        fullName: dto.fullName,
        userTokens: { create: { balance: 0 } },
      },
      select: { id: true, email: true, username: true, fullName: true, onboardingCompleted: true },
    });

    return { access_token: this.sign(user.id, user.email), user };
  }

  async login(dto: LoginDto) {
    const user = await this.prisma.user.findUnique({ where: { email: dto.email } });
    if (!user) throw new UnauthorizedException('Invalid credentials');

    const valid = await bcrypt.compare(dto.password, user.password);
    if (!valid) throw new UnauthorizedException('Invalid credentials');

    const { password: _, ...safeUser } = user;
    return { access_token: this.sign(user.id, user.email), user: safeUser };
  }

  async me(userId: number) {
    const user = await this.prisma.user.findUnique({
      where: { id: userId },
      select: {
        id: true, username: true, email: true, fullName: true,
        phone: true, birthDate: true, gender: true, height: true,
        weight: true, imc: true, bloodType: true, conditions: true,
        medications: true, allergies: true, healthGoals: true,
        isPregnant: true, isSmoker: true, onboardingCompleted: true,
        profilePicture: true, createdAt: true,
      },
    });
    if (!user) throw new NotFoundException('User not found');
    return user;
  }

  async onboarding(userId: number, dto: OnboardingDto) {
    let imc: number | undefined;
    if (dto.height && dto.weight) {
      const hm = dto.height / 100;
      imc = Math.round((dto.weight / (hm * hm)) * 10) / 10;
    }

    const user = await this.prisma.user.update({
      where: { id: userId },
      data: {
        fullName:    dto.fullName,
        birthDate:   dto.birthDate ? new Date(dto.birthDate) : undefined,
        gender:      dto.gender,
        height:      dto.height,
        weight:      dto.weight,
        imc,
        bloodType:   dto.bloodType,
        conditions:  dto.conditions  ?? [],
        medications: dto.medications ?? [],
        allergies:   dto.allergies   ?? [],
        healthGoals: dto.healthGoals ?? [],
        lgpdConsent: dto.lgpdConsent,
        lgpdConsentDate: dto.lgpdConsent ? new Date() : undefined,
        onboardingCompleted: true,
      },
      select: { id: true, email: true, onboardingCompleted: true },
    });

    return { message: 'Onboarding completed', user };
  }

  async forgotPassword(dto: ForgotPasswordDto) {
    const user = await this.prisma.user.findUnique({ where: { email: dto.email } });
    if (!user) return { message: 'Reset link sent if email exists' };

    const rawToken = crypto.randomBytes(32).toString('hex');
    const hashedToken = await bcrypt.hash(rawToken, 10);
    const expiresAt = new Date(Date.now() + 60 * 60 * 1000);

    await this.prisma.passwordResetToken.create({
      data: { userId: user.id, token: hashedToken, expiresAt },
    });

    // TODO: Send email with reset link
    console.log(`[DEV] Reset token for ${dto.email}: ${rawToken}`);
    return { message: 'Reset link sent if email exists' };
  }

  async resetPassword(dto: ResetPasswordDto) {
    const tokens = await this.prisma.passwordResetToken.findMany({
      where: { used: false, expiresAt: { gt: new Date() } },
    });

    let valid: (typeof tokens)[0] | null = null;
    for (const t of tokens) {
      if (await bcrypt.compare(dto.token, t.token)) { valid = t; break; }
    }
    if (!valid) throw new UnauthorizedException('Invalid or expired token');

    await this.prisma.user.update({
      where: { id: valid.userId },
      data: { password: await bcrypt.hash(dto.newPassword, 10) },
    });
    await this.prisma.passwordResetToken.update({
      where: { id: valid.id }, data: { used: true },
    });

    return { message: 'Password updated successfully' };
  }

  private sign(userId: number, email: string) {
    return this.jwt.sign({ sub: userId, email });
  }
}
