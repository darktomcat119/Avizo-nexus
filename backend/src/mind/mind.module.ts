import { Module } from '@nestjs/common';
import { MindController } from './mind.controller';
import { MindService } from './mind.service';

@Module({ controllers: [MindController], providers: [MindService] })
export class MindModule {}
