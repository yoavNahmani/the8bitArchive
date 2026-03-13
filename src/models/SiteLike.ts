import { model, models, Schema } from "mongoose";

interface ISiteLike {
  count: number;
}

const SiteLikeSchema = new Schema<ISiteLike>({
  count: { type: Number, default: 0 },
});

const SiteLike =
  models.SiteLike || model<ISiteLike>("SiteLike", SiteLikeSchema);

export default SiteLike;
