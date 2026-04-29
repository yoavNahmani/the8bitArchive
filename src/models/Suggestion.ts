import { model, models, Schema } from "mongoose";
import * as Yup from "yup";

// Matches: https://www.youtube.com/watch?v=ID, https://youtu.be/ID, https://www.youtube.com/embed/ID
export const youtubeUrlRegex =
 /^https:\/\/(www\.youtube\.com\/(watch\?v=[\w-]{11}|embed\/[\w-]{11}|live\/[\w-]{11})|youtu\.be\/[\w-]{11})/;

export const youtubeUrl = () => Yup.string().matches(youtubeUrlRegex, "Must be a valid YouTube URL");

export const SuggestionValidation = Yup.object({
 name: Yup.string().required("Song name is required"),
 link: youtubeUrl().required("Song URL is required"),
 datePlayed: Yup.string().required("Date played is required"),
 coverLink: youtubeUrl().optional(),
});

export interface Suggestion {
 id: string;
 name: string;
 link: string;
 datePlayed: Date;
 suggestedBy: string[];
 availableHighlight: boolean;
 coverLink: string;
}

function validateYoutubeUrl(value: string) {
 if (!value) return true; // empty is allowed (field is optional at DB level)
 return youtubeUrlRegex.test(value);
}

function extractVideoId(link: string): string | null {
 try {
  const url = new URL(link);
  if (url.hostname === "youtu.be") return url.pathname.slice(1).split("/")[0];
  if (url.hostname === "www.youtube.com" || url.hostname === "youtube.com") {
   if (url.searchParams.get("v")) return url.searchParams.get("v");
   // /embed/ID or /live/ID
   const match = url.pathname.match(/\/(?:embed|live)\/([\w-]{11})/);
   if (match) return match[1];
  }
 } catch {}
 return null;
}

function normalizeToShortUrl(link: string): string {
 if (!link) return link;
 const id = extractVideoId(link);
 return id ? `https://youtu.be/${id}` : link;
}

function extractTimestamp(url: URL): number {
 const raw = url.searchParams.get("t") ?? url.searchParams.get("start");
 if (!raw) return 0;
 const seconds = parseInt(raw.replace(/s$/, ""), 10);
 return isNaN(seconds) ? 0 : seconds;
}

function normalizeToEmbedUrl(link: string): string {
 if (!link) return link;
 try {
  const url = new URL(link);
  const id = extractVideoId(link);
  if (!id) return link;
  const seconds = extractTimestamp(url);
  const base = `https://www.youtube.com/embed/${id}`;
  return seconds > 0 ? `${base}?start=${seconds}` : base;
 } catch {}
 return link;
}

const SuggestionSchema = new Schema<Suggestion>({
 name: { type: String, required: true },
 link: {
  type: String,
  default: "",
  set: normalizeToShortUrl,
  validate: { validator: validateYoutubeUrl, message: "Must be a valid YouTube URL" },
 },
 datePlayed: { type: Date, required: true },
 suggestedBy: { type: [String], default: [] },
 availableHighlight: { type: Boolean, default: false },
 coverLink: {
  type: String,
  default: "",
  set: normalizeToEmbedUrl,
  validate: { validator: validateYoutubeUrl, message: "Must be a valid YouTube URL" },
 },
});

SuggestionSchema.index({ name: 1 });
SuggestionSchema.index({ suggestedBy: 1 });
SuggestionSchema.index({ link: 1 });
SuggestionSchema.index({ datePlayed: -1 });

// Keep model name as "Song" to preserve the existing MongoDB collection
if (models.Song) delete (models as Record<string, unknown>).Song;
const Suggestion = model<Suggestion>("Song", SuggestionSchema);

export default Suggestion;
