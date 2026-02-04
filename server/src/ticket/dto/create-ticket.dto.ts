import { IsString, IsNotEmpty, IsEmail, IsEnum, IsArray, IsOptional } from 'class-validator';
import { TicketStatus } from '../entities/ticket-status.enum';
import { TicketPriority } from '../entities/ticket-priority.enum';

export class CreateTicketDto {
  @IsString()
  @IsNotEmpty()
  code: string;

  @IsString()
  @IsNotEmpty()
  title: string;

  @IsString()
  @IsNotEmpty()
  description: string;

  @IsEnum(TicketStatus)
  @IsNotEmpty()
  status: TicketStatus;

  @IsEnum(TicketPriority)
  @IsNotEmpty()
  priority: TicketPriority;

  @IsEmail()
  @IsOptional()
  assigneeEmail?: string;

  @IsArray()
  @IsString({ each: true })
  @IsOptional()
  tags?: string[];
}
