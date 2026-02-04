import { IsString, IsNotEmpty, IsEmail, IsEnum, IsArray, IsOptional } from 'class-validator';
import { TicketStatus } from '../entities/ticket-status.enum';
import { TicketPriority } from '../entities/ticket-priority.enum';

export class UpdateTicketDto {
  @IsString()
  @IsNotEmpty()
  @IsOptional()
  code?: string;

  @IsString()
  @IsNotEmpty()
  @IsOptional()
  title?: string;

  @IsString()
  @IsNotEmpty()
  @IsOptional()
  description?: string;

  @IsEnum(TicketStatus)
  @IsOptional()
  status?: TicketStatus;

  @IsEnum(TicketPriority)
  @IsOptional()
  priority?: TicketPriority;

  @IsEmail()
  @IsOptional()
  assigneeEmail?: string;

  @IsArray()
  @IsString({ each: true })
  @IsOptional()
  tags?: string[];
}
