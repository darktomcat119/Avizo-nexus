import {
  IsArray, IsBoolean, IsDateString, IsNumber,
  IsOptional, IsString, Max, Min,
} from 'class-validator';

export class UpdateUserDto {
  @IsString()  @IsOptional() fullName?: string;
  @IsDateString() @IsOptional() birthDate?: string;
  @IsString()  @IsOptional() gender?: string;
  @IsNumber()  @IsOptional() @Min(50)  @Max(300) height?: number;
  @IsNumber()  @IsOptional() @Min(1)   @Max(500) weight?: number;
  @IsString()  @IsOptional() bloodType?: string;
  @IsString()  @IsOptional() phone?: string;
  @IsArray()   @IsOptional() conditions?: string[];
  @IsArray()   @IsOptional() medications?: string[];
  @IsArray()   @IsOptional() allergies?: string[];
  @IsArray()   @IsOptional() healthGoals?: string[];
  @IsBoolean() @IsOptional() isPregnant?: boolean;
  @IsBoolean() @IsOptional() isSmoker?: boolean;
}
