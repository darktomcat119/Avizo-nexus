import { Body, Controller, Get, Post, Query, Request, UseGuards } from '@nestjs/common';
import { RewardsService } from './rewards.service';
import { RedeemRewardDto } from './dto/redeem-reward.dto';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';

@UseGuards(JwtAuthGuard)
@Controller('users/:userId')
export class RewardsController {
  constructor(private rewards: RewardsService) {}

  // Tokens
  @Get('tokens')              getBalance(@Request() req: { user: { id: number } }) { return this.rewards.getBalance(req.user.id); }
  @Get('tokens/transactions') getTransactions(@Request() req: { user: { id: number } }, @Query('limit') l?: string) { return this.rewards.getTransactions(req.user.id, l ? Number(l) : 50); }

  // Rewards catalog
  @Get('rewards')             getAvailable() { return this.rewards.getAvailableRewards(); }
  @Post('rewards/redeem')     redeem(@Request() req: { user: { id: number } }, @Body() dto: RedeemRewardDto) { return this.rewards.redeemReward(req.user.id, dto.rewardId); }
  @Get('rewards/mine')        getUserRewards(@Request() req: { user: { id: number } }) { return this.rewards.getUserRewards(req.user.id); }

  // Missions
  @Get('missions')            getMissions(@Request() req: { user: { id: number } }) { return this.rewards.getActiveMissions(req.user.id); }

  // Badges
  @Get('badges')              getBadges(@Request() req: { user: { id: number } }) { return this.rewards.getUserBadges(req.user.id); }
}
