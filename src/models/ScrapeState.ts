import { model, models, Schema } from "mongoose";

export interface IScrapeState {
  lastScrapedDate: Date | null;
}

const ScrapeStateSchema = new Schema<IScrapeState>({
  lastScrapedDate: { type: Date, default: null },
});

const ScrapeState =
  models.ScrapeState || model<IScrapeState>("ScrapeState", ScrapeStateSchema);

export default ScrapeState;
