import { model, models, Schema } from "mongoose";

export interface IAdminConfig {
  admins: string[];
}

const AdminConfigSchema = new Schema<IAdminConfig>({
  admins: { type: [String], default: [] },
});

const AdminConfig =
  models.AdminConfig || model<IAdminConfig>("AdminConfig", AdminConfigSchema);

export default AdminConfig;
