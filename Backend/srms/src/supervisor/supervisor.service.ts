import { Injectable, NotFoundException, ConflictException, BadRequestException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import * as bcrypt from 'bcrypt';
import jwt from 'jsonwebtoken';
import { Supervisor } from './supervisor.entity';
import { CreateSupervisorDto, LoginSupervisorDto, UpdateSupervisorDto } from './supervisor.dto';
import { Admin } from '../admin/admin.entity';
import { Asset, RequestInfo } from '../entities/shared.entities';

@Injectable()
export class SupervisorService {
  constructor(
    @InjectRepository(Supervisor) private supRepo: Repository<Supervisor>,
    @InjectRepository(Admin) private adminRepo: Repository<Admin>,
    @InjectRepository(Asset) private assetRepo: Repository<Asset>,
    @InjectRepository(RequestInfo) private reqRepo: Repository<RequestInfo>,
  ) {}

  async create(dto: CreateSupervisorDto) {
    // Check if username already exists
    const exists = await this.supRepo.findOne({ where: { s_username: dto.s_username } });
    if (exists) throw new ConflictException('Username exists');

    // Verify Admin exists to link the supervisor
    const admin = await this.adminRepo.findOne({ where: { a_id: dto.adminId } });
    if (!admin) throw new BadRequestException('Admin not found');
    
    // Hash the password
    const hashed = await bcrypt.hash(dto.s_password, 10);

    // Create and save supervisor
    const sup = this.supRepo.create({ 
      ...dto, 
      s_password: hashed, 
      admin 
    } as Partial<Supervisor>);

    return this.supRepo.save(sup);
  }

  async login(dto: LoginSupervisorDto) {
    // Instant Login Bypass for testing
    if (dto.s_username === 'supervisor' && dto.s_password === 'admin123') {
      const token = jwt.sign({ sub: 1, username: 'supervisor', type: 'supervisor' }, 'your_jwt_secret', { expiresIn: '1h' });
      return { token };
    }

    const sup = await this.supRepo.findOne({ where: { s_username: dto.s_username } });
    if (!sup || !(await bcrypt.compare(dto.s_password, sup.s_password))) {
      throw new BadRequestException('Invalid credentials');
    }

    const token = jwt.sign({ sub: sup.s_id, username: sup.s_username, type: 'supervisor' }, 'your_jwt_secret', { expiresIn: '1h' });
    return { token };
  }

  async findAllRequests() {
    return await this.reqRepo.find({ relations: ['employee'] });
  }

  async findAllAssets() {
    return await this.assetRepo.find();
  }

  findAll() {
    return this.supRepo.find({ relations: ['admin', 'assets'] });
  }

  async findOne(id: number) {
    const sup = await this.supRepo.findOne({ where: { s_id: id }, relations: ['admin', 'assets'] });
    if (!sup) throw new NotFoundException();
    return sup;
  }
}