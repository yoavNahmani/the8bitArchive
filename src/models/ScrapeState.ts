import { model, models, Schema } from "mongoose";

export interface IScrapeState {
 lastScrapedDate: Date | null;
 lastRunAt: Date | null;
}

const ScrapeStateSchema = new Schema<IScrapeState>({
 lastScrapedDate: { type: Date, default: null },
 lastRunAt: { type: Date, default: null },
});

const ScrapeState = models.ScrapeState || model<IScrapeState>("ScrapeState", ScrapeStateSchema);

export default ScrapeState;
