import { model, models, Schema } from "mongoose";

export type TicketType = "bug" | "suggestion" | "timestamp" | "question" | "other";

export interface Ticket {
 type: TicketType;
 message: string;
 submittedBy: string;
 createdAt: Date;
}

const TicketSchema = new Schema<Ticket>({
 type: { type: String, required: true, enum: ["bug", "suggestion", "timestamp", "question", "other"] },
 message: { type: String, required: true },
 submittedBy: { type: String, default: "anonymous" },
 createdAt: { type: Date, default: Date.now },
});

const TicketModel = models.Ticket ?? model<Ticket>("Ticket", TicketSchema);
export default TicketModel;
