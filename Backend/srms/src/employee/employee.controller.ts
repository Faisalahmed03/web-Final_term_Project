import { Body, Controller, Delete, Get, Param, ParseIntPipe, Post, Put, Query, UseGuards,UsePipes, ValidationPipe } from '@nestjs/common';
import { EmployeeService } from './employee.service';
import { CreateEmployeeDto, LoginEmployeeDto, UpdateEmployeeDto } from './employee.dto';
import { SupervisorGuard } from '../supervisor/supervisor.guard';
import { EmployeeGuard } from './employee.guard';

@Controller('employee')
export class EmployeeController {
  constructor(private svc: EmployeeService) {}

  @UseGuards(SupervisorGuard)
  @Post('register')
  @UsePipes(new ValidationPipe({ whitelist: true }))
  create(@Body() dto: CreateEmployeeDto) {
    return this.svc.create(dto);
  }

  @Post('login')
  @UsePipes(new ValidationPipe({ whitelist: true }))
  login(@Body() dto: LoginEmployeeDto) {
    return this.svc.login(dto);
  }

  @UseGuards(SupervisorGuard)
  @Get()
  findAll() {
    return this.svc.findAll();
  }

  @UseGuards(SupervisorGuard)
  

  @Put(':id')
  update(@Param('id', ParseIntPipe) id: number, @Body() dto: UpdateEmployeeDto) {
    return this.svc.update(id, dto);
  }
@Get(':id')
  findOneemp(@Param('id', ParseIntPipe) id: number) {
    return this.svc.findOne(id);
  }

  @Get(':supervisorid')
  findOneByemp(@Query('supervisorid', ParseIntPipe) id: number) {
    return this.svc.findOneByemp(id);
  }


  @Delete(':id')
  remove(@Param('id', ParseIntPipe) id: number) {
    return this.svc.remove(id);
  }


  @Post(':id/requests')
  @UsePipes(new ValidationPipe({ whitelist: true }))
  createRequest(@Param('id', ParseIntPipe) id: number, @Body() body: { supervisorId: number; r_type: string; r_name: string }) {
    return this.svc.createRequest(id, body.supervisorId, body.r_type, body.r_name);
  }
}