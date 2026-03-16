import { IsEnum, IsNumber, IsOptional, IsString } from 'class-validator';

export enum MealTypeDto {
  breakfast = 'breakfast',
  lunch     = 'lunch',
  dinner    = 'dinner',
  snack     = 'snack',
}

export class CreateMealDto {
  @IsEnum(MealTypeDto) mealType: MealTypeDto;
  @IsString() description: string;
  @IsNumber() @IsOptional() calories?: number;
  @IsNumber() @IsOptional() proteins?: number;
  @IsNumber() @IsOptional() carbs?: number;
  @IsNumber() @IsOptional() fats?: number;
}
