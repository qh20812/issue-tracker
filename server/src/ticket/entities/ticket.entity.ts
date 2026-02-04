import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { HydratedDocument } from 'mongoose';
import { TicketPriority } from "./ticket-priority.enum";
import { TicketStatus } from "./ticket-status.enum";

export type TicketDocument = HydratedDocument<Ticket>;

@Schema({ timestamps: true })
export class Ticket {
    @Prop({ required: true, unique: true })
    code: string; // Unique ticket code

    @Prop({ required: true })
    title: string; // Ticket title

    @Prop({ required: true })
    description: string; // Ticket description

    @Prop({ required: true, enum: TicketStatus })
    status: TicketStatus;

    @Prop({ required: true, enum: TicketPriority })
    priority: TicketPriority;

    @Prop()
    assigneeEmail?: string; // Email of the user assigned to the ticket

    @Prop({ type: [String], default: [] })
    tags: string[];

    createdAt: Date;
    updatedAt: Date;
}

export const TicketSchema = SchemaFactory.createForClass(Ticket);

// Indexes
TicketSchema.index({ code: 1 }, { unique: true });
TicketSchema.index({ status: 1, priority: -1, createdAt: -1 });
TicketSchema.index({ assigneeEmail: 1 });
