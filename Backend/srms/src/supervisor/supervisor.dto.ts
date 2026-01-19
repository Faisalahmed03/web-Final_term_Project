import { IsEmail, IsNotEmpty, IsNumber, IsString, MinLength, IsOptional } from 'class-validator';

export class CreateSupervisorDto {
  @IsString() @IsNotEmpty() s_username: string;
  @IsString() @MinLength(6) s_password: string;
  @IsString() @IsNotEmpty() s_fullname: string;
  @IsEmail() s_email: string;
  @IsNumber() @IsNotEmpty() adminId: number;
}

export class LoginSupervisorDto {
  @IsString() @IsNotEmpty() s_username: string;
  @IsString() @IsNotEmpty() s_password: string;
}

export class UpdateSupervisorDto {
  @IsString() @IsOptional() s_fullname?: string;
  @IsEmail() @IsOptional() s_email?: string;
  @IsString() @IsOptional() @MinLength(6) s_password?: string;
}