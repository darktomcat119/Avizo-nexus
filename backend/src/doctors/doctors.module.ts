import { Module } from '@nestjs/common';
import { DoctorsController, DoctorViewController } from './doctors.controller';
import { DoctorsService } from './doctors.service';

@Module({ controllers: [DoctorsController, DoctorViewController], providers: [DoctorsService] })
export class DoctorsModule {}
