import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { PrismaModule } from './prisma/prisma.module';
import { AuthModule } from './auth/auth.module';
import { UsersModule } from './users/users.module';
import { VitalsModule } from './vitals/vitals.module';
import { AlertsModule } from './alerts/alerts.module';
import { HealthScoreModule } from './health-score/health-score.module';
import { DoctorsModule } from './doctors/doctors.module';
import { NutritionModule } from './nutrition/nutrition.module';
import { MindModule } from './mind/mind.module';
import { RewardsModule } from './rewards/rewards.module';

@Module({
  imports: [
    ConfigModule.forRoot({ isGlobal: true }),
    PrismaModule,
    AuthModule,
    UsersModule,
    VitalsModule,
    AlertsModule,
    HealthScoreModule,
    DoctorsModule,
    NutritionModule,
    MindModule,
    RewardsModule,
  ],
})
export class AppModule {}
