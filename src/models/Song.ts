import { model, models, Schema } from "mongoose";

export interface ISong {
  name: string;
  link: string;
  datePlayed: Date;
  suggestedBy: string[];
  availableHighlight: boolean;
  coverLink: string;
}

const SongSchema = new Schema<ISong>({
  name: { type: String, required: true },
  link: { type: String, default: "" },
  datePlayed: { type: Date, required: true },
  suggestedBy: { type: [String], default: [] },
  availableHighlight: { type: Boolean, default: false },
  coverLink: { type: String, default: "" },
});

SongSchema.index({ name: 1 });
SongSchema.index({ suggestedBy: 1 });
SongSchema.index({ link: 1 });
SongSchema.index({ datePlayed: -1 });

if (models.Song) delete (models as Record<string, unknown>).Song;
const Song = model<ISong>("Song", SongSchema);

export default Song;
