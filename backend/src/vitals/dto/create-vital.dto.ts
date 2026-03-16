import { IsEnum, IsOptional, IsString } from 'class-validator';

export enum VitalTypeDto {
  blood_pressure  = 'blood_pressure',
  heart_rate      = 'heart_rate',
  oxygen          = 'oxygen',
  temperature     = 'temperature',
  glucose         = 'glucose',
  respiratory_rate = 'respiratory_rate',
  stress_index    = 'stress_index',
  sleep_score     = 'sleep_score',
}

export class CreateVitalDto {
  @IsEnum(VitalTypeDto) type: VitalTypeDto;
  @IsString() value: string;
  @IsString() @IsOptional() notes?: string;
}
