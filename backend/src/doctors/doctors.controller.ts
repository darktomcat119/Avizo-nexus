import { Body, Controller, Delete, Get, Param, Post, Request, UseGuards } from '@nestjs/common';
import { DoctorsService } from './doctors.service';
import { InviteDoctorDto } from './dto/invite-doctor.dto';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';

@UseGuards(JwtAuthGuard)
@Controller('users/:userId/doctors')
export class DoctorsController {
  constructor(private doctors: DoctorsService) {}

  @Get()             getMyDoctors(@Request() req: { user: { id: number } }) { return this.doctors.getMyDoctors(req.user.id); }
  @Post('invite')    inviteDoctor(@Request() req: { user: { id: number } }, @Body() dto: InviteDoctorDto) { return this.doctors.inviteDoctor(req.user.id, dto); }
  @Delete(':doctorId') removeDoctor(@Request() req: { user: { id: number } }, @Param('doctorId') id: string) { return this.doctors.removeDoctor(req.user.id, Number(id)); }
}

@UseGuards(JwtAuthGuard)
@Controller('doctor')
export class DoctorViewController {
  constructor(private doctors: DoctorsService) {}

  @Get('patients')                          getPatients(@Request() req: { user: { id: number } }) { return this.doctors.getPatients(req.user.id); }
  @Get('patients/:patientId/vitals')        getPatientVitals(@Request() req: { user: { id: number } }, @Param('patientId') id: string) { return this.doctors.getPatientVitals(req.user.id, Number(id)); }
}
