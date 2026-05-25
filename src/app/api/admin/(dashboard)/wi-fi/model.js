const mongoose = require("mongoose");

const userSchema = new mongoose.Schema(
  {
    wifi_name: {
      type: String,
      require: true,
    },

  

    office_location_id: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "OfficeLocation",
      required: true,
    },

    // >>>>>> Defualt <<<<< //
    note: {
      required: false,
      type: String,
      default: false,
    },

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
export default mongoose.models.WifiConfiguration ||
  mongoose.model("WifiConfiguration", userSchema);
