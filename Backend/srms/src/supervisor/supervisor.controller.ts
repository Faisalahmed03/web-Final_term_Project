import { Body, Controller, Post, Get, Put, Delete, Param, ParseIntPipe, UsePipes, ValidationPipe } from '@nestjs/common';
import { SupervisorService } from './supervisor.service';
// THIS IS THE LINE THAT FIXES YOUR ERROR:
import { CreateSupervisorDto, LoginSupervisorDto, UpdateSupervisorDto } from './supervisor.dto';

@Controller('supervisor')
export class SupervisorController {
  constructor(private readonly svc: SupervisorService) {}

  @Post('register')
  @UsePipes(new ValidationPipe({ whitelist: true }))
  async create(@Body() dto: CreateSupervisorDto) {
    return this.svc.create(dto);
  }

  @Post('login')
  @UsePipes(new ValidationPipe({ whitelist: true }))
  async login(@Body() dto: LoginSupervisorDto) {
    return this.svc.login(dto);
  }

  @Get('request-info')
  findAllRequests() {
    return this.svc.findAllRequests();
  }
@Get() 
findAll() {
  return this.svc.findAll();
}
  @Get('assets')
  findAllAssets() {
    return this.svc.findAllAssets();
  }
    // DYNAMIC ROUTE LAST
  @Get(':id')
  findOne(@Param('id', ParseIntPipe) id: number) {
    return this.svc.findOne(id);
  }
}