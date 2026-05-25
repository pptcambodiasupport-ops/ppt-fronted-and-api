const mongoose = require("mongoose");
const userSchema = new mongoose.Schema(
  {
    firstname: { type: String, required: true },
    lastname: { type: String, required: true },
    contact: { type: String, required: false },
    email: { type: String, required: true },
    organization: { type: String, required: true },
    job_title: { type: String, required: false },
    password: { type: String, required: true },

    is_first_login: {
      type: Boolean,
      default: true,
    },
    is_super_admin: {
      type: Boolean,
      default: false,
    },

    api_level: {
      // ''
      type: String,
      required: true,
    },

    bitrix_id: {
      type: String,
      required: false,
    },
    office_location_id: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "OfficeLocation",
      required: true,
    },

    // >>>>>> Defualt <<<<< //
    note: String,
    status: {
      type: Boolean,
      default: true,
    },
    deleted: {
      type: Boolean,
      default: false,
    },
    created_by: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: false,
    },
    updated_by: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: false,
    },
  },
  {
    timestamps: { createdAt: "created_date", updatedAt: "updated_date" },
  },
);
export default mongoose.models.User || mongoose.model("User", userSchema);
