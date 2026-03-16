import { IsEnum, IsOptional, IsString } from 'class-validator';

export enum MoodLevelDto {
  terrible = 'terrible',
  bad      = 'bad',
  neutral  = 'neutral',
  good     = 'good',
  great    = 'great',
}

export class CreateMoodDto {
  @IsEnum(MoodLevelDto) mood: MoodLevelDto;
  @IsString() @IsOptional() notes?: string;
}
