import { Injectable, NotFoundException, ConflictException, BadRequestException } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model, Types } from 'mongoose';
import { CreateTicketDto } from './dto/create-ticket.dto';
import { UpdateTicketDto } from './dto/update-ticket.dto';
import { ListQueryDto } from './dto/list-query.dto';
import { Ticket, TicketDocument } from './entities/ticket.entity';

@Injectable()
export class TicketService {
  constructor(
    @InjectModel(Ticket.name) private ticketModel: Model<TicketDocument>,
  ) {}

  async create(createTicketDto: CreateTicketDto) {
    try {
      const ticket = await this.ticketModel.create(createTicketDto);
      return ticket;
    } catch (error) {
      if (error.code === 11000) {
        throw new ConflictException('Ticket code already exists');
      }
      throw error;
    }
  }

  async findAll(query: ListQueryDto) {
    const { status, priority, assigneeEmail, search, limit = 20, cursor } = query;
    
    const filter: any = {};
    
    if (status) filter.status = status;
    if (priority) filter.priority = priority;
    if (assigneeEmail) filter.assigneeEmail = assigneeEmail;
    
    if (search) {
      filter.$or = [
        { title: { $regex: search, $options: 'i' } },
        { description: { $regex: search, $options: 'i' } },
        { tags: { $in: [new RegExp(search, 'i')] } },
      ];
    }
    
    if (cursor) {
      // Validate cursor is a valid ObjectId
      if (!Types.ObjectId.isValid(cursor)) {
        throw new BadRequestException('Invalid cursor format');
      }
      filter._id = { $gt: new Types.ObjectId(cursor) };
    }
    
    const tickets = await this.ticketModel
      .find(filter)
      .sort({ status: 1, priority: -1, createdAt: -1 })
      .limit(limit)
      .lean();
    
    return tickets;
  }

  async findOne(id: string) {
    const ticket = await this.ticketModel.findById(id).lean();
    if (!ticket) {
      throw new NotFoundException(`Ticket with ID ${id} not found`);
    }
    return ticket;
  }

  async update(id: string, updateTicketDto: UpdateTicketDto) {
    try {
      const ticket = await this.ticketModel
        .findByIdAndUpdate(id, updateTicketDto, { new: true })
        .lean();
      
      if (!ticket) {
        throw new NotFoundException(`Ticket with ID ${id} not found`);
      }
      
      return ticket;
    } catch (error) {
      if (error.code === 11000) {
        throw new ConflictException('Ticket code already exists');
      }
      throw error;
    }
  }

  async remove(id: string) {
    const result = await this.ticketModel.findByIdAndDelete(id).lean();
    if (!result) {
      throw new NotFoundException(`Ticket with ID ${id} not found`);
    }
    return result;
  }
}
