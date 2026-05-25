const mongoose = require("mongoose");

const userSchema = new mongoose.Schema(
  {
    office_name: {
      type: String,
      require: true,
    },

    google_map: {
      type: String,
      require: true,
    },

    full_address: {
      type: String,
      require: true,
    },

    latitude: {
      type: Number,
      require: true,
    },

    longitude: {
      type: Number,
      require: true,
    },

    range_sqm: {
      type: Number,
      require: true,
    },
    range_type: {
      // circle, sqaure
      type: String,
      require: true,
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
export default mongoose.models.OfficeLocation ||
  mongoose.model("OfficeLocation", userSchema);
