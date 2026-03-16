import { ConflictException, Injectable, NotFoundException } from '@nestjs/common';
import { RelationshipType } from '@prisma/client';
import { PrismaService } from '../prisma/prisma.service';
import { InviteDoctorDto } from './dto/invite-doctor.dto';

@Injectable()
export class DoctorsService {
  constructor(private prisma: PrismaService) {}

  async getMyDoctors(userId: number) {
    return this.prisma.doctorPatient.findMany({
      where: { patientId: userId },
      include: { doctor: { select: { id: true, name: true, email: true, specialty: true, crm: true } } },
      orderBy: { createdAt: 'desc' },
    });
  }

  async inviteDoctor(userId: number, dto: InviteDoctorDto) {
    const doctor = await this.prisma.doctor.findUnique({ where: { email: dto.email } });
    if (!doctor) throw new NotFoundException('Doctor not found');

    const existing = await this.prisma.doctorPatient.findUnique({
      where: { doctorId_patientId: { doctorId: doctor.id, patientId: userId } },
    });
    if (existing) throw new ConflictException('Doctor already linked');

    return this.prisma.doctorPatient.create({
      data: {
        doctorId: doctor.id,
        patientId: userId,
        relationshipType: (dto.relationshipType as unknown as RelationshipType) ?? RelationshipType.primary,
      },
      include: { doctor: { select: { id: true, name: true, email: true, specialty: true, crm: true } } },
    });
  }

  async removeDoctor(userId: number, doctorId: number) {
    const link = await this.prisma.doctorPatient.findUnique({
      where: { doctorId_patientId: { doctorId, patientId: userId } },
    });
    if (!link) throw new NotFoundException('Doctor relationship not found');
    return this.prisma.doctorPatient.delete({ where: { id: link.id } });
  }

  async getPatients(doctorId: number) {
    return this.prisma.doctorPatient.findMany({
      where: { doctorId },
      include: {
        patient: { select: { id: true, fullName: true, email: true, username: true, birthDate: true, gender: true, conditions: true } },
      },
      orderBy: { createdAt: 'desc' },
    });
  }

  async getPatientVitals(doctorId: number, patientId: number) {
    const link = await this.prisma.doctorPatient.findUnique({
      where: { doctorId_patientId: { doctorId, patientId } },
    });
    if (!link) throw new NotFoundException('Patient not linked to this doctor');
    return this.prisma.vitalSign.findMany({ where: { userId: patientId }, orderBy: { timestamp: 'desc' }, take: 50 });
  }
}
