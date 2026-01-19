// supervisor/supervisor.module.ts
import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { SupervisorController } from './supervisor.controller';
import { SupervisorService } from './supervisor.service';
import { Supervisor } from './supervisor.entity';
import { Admin } from '../admin/admin.entity';
import { Asset, RequestInfo } from '../entities/shared.entities';

@Module({
  imports: [
    // Feature registration for repositories
    TypeOrmModule.forFeature([Supervisor, Admin, Asset, RequestInfo])
  ],
  controllers: [SupervisorController],
  providers: [SupervisorService],
  exports: [SupervisorService]
})
export class SupervisorModule {}