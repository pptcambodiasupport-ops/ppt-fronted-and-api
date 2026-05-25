const mongoose = require("mongoose");

const userSchema = new mongoose.Schema(
  {
    bitrix_id: {
      type: String,
      require: true,
    },

    qr_code_image: {
      type: String,
      require: true,
    },

    qr_code_value: {
      type: String,
      require: true,
    },

    is_expired: {
      type: Boolean,
      default: false,
    },

    expired_date: {
      type: Date,
    },

    is_count_logined: {
      type: Boolean,
      default: false,
    },

    count_logined: {
      type: Number,
      default: 0,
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
export default mongoose.models.QRCodeLoginForApp ||
  mongoose.model("QRCodeLoginForApp", userSchema);
