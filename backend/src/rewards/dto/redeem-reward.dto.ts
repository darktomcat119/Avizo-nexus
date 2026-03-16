import { IsInt } from 'class-validator';

export class RedeemRewardDto {
  @IsInt() rewardId: number;
}
