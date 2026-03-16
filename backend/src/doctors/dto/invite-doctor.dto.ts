import { IsEmail, IsEnum, IsOptional } from 'class-validator';

export enum RelationshipTypeDto {
  primary    = 'primary',
  consulting = 'consulting',
  emergency  = 'emergency',
}

export class InviteDoctorDto {
  @IsEmail() email: string;
  @IsEnum(RelationshipTypeDto) @IsOptional() relationshipType?: RelationshipTypeDto;
}
