import { IsInt } from 'class-validator';

export class CompleteExerciseDto {
  @IsInt() exerciseId: number;
}
