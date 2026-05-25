const mongoose = require("mongoose");

const userSchema = new mongoose.Schema(
  {
    tracking: {
      day: {
        type: Number,
        required: true,
      },
      month: {
        type: Number,
        required: true,
      },
      year: {
        type: Number,
        required: true,
      },

      hour: {
        type: Number,
        required: true,
      },
      minute: {
        type: Number,
        required: true,
      },
      second: {
        type: Number,
        required: true,
      },
    },

    user_id: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },

    wifi_id: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "WifiConfiguration",
      required: true,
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
export default mongoose.models.AttentanceTracking ||
  mongoose.model("AttentanceTracking", userSchema);
