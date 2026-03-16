import {
  IsArray, IsBoolean, IsDateString, IsNumber,
  IsOptional, IsString, Max, Min,
} from 'class-validator';

export class OnboardingDto {
  @IsString() @IsOptional() fullName?: string;
  @IsDateString() @IsOptional() birthDate?: string;
  @IsString() @IsOptional() gender?: string;
  @IsNumber() @IsOptional() @Min(50) @Max(300) height?: number;
  @IsNumber() @IsOptional() @Min(1)  @Max(500) weight?: number;
  @IsString() @IsOptional() bloodType?: string;
  @IsArray() @IsOptional() conditions?: string[];
  @IsArray() @IsOptional() medications?: string[];
  @IsArray() @IsOptional() allergies?: string[];
  @IsArray() @IsOptional() healthGoals?: string[];
  @IsBoolean() lgpdConsent: boolean;
}
