import { NextResponse } from "next/server";
import axios from "axios";
import QRCode from "qrcode";
import { encryptQR } from "@/app/api/util/encryptQR";
import QRCodeModel from "@/app/api/admin/qr-code/generator-for-login/model";
import ModelOfficeLocation from "@/app/api/admin/(dashboard)/office-location/model";
import connectDB from "../../../util/connectDB";
import mongoose from "mongoose";
// Helper function to parse DD-MM-YYYY to Date object
function parseDDMMYYYY(dateString) {
  if (!dateString) return null;

  // If it's already a Date object or ISO string, return as is
  if (dateString instanceof Date) return dateString;

  // Check if it's in DD-MM-YYYY format
  const parts = dateString.split("-");
  if (parts.length === 3) {
    const day = parseInt(parts[0], 10);
    const month = parseInt(parts[1], 10) - 1; // Month is 0-indexed in JS
    const year = parseInt(parts[2], 10);

    const date = new Date(year, month, day);
    if (!isNaN(date.getTime())) {
      return date;
    }
  }

  // Try standard date parsing (YYYY-MM-DD)
  const standardDate = new Date(dateString);
  if (!isNaN(standardDate.getTime())) {
    return standardDate;
  }

  return null;
}

export async function POST(request) {
  try {
    await connectDB();
    const body = await request.json();
    const {
      bitrix_id,
      is_expired,
      expired_date,
      is_count_logined,
      count_logined,
      office_location_id,
    } = body;

    // Validate required fields
    const requiredFields = {
      bitrix_id,
      is_expired,
      is_count_logined,
      office_location_id,
    };
    for (const [key, value] of Object.entries(requiredFields)) {
      if (value === undefined || value === null) {
        return NextResponse.json(
          {
            success: false,
            message: `Field '${key}' is required`,
          },
          { status: 400 },
        );
      }
    }

    if (!office_location_id) {
      return NextResponse.json(
        {
          success: false,
          message: `Invalid Office Lcoation ID!`,
        },
        { status: 400 },
      );
    }

    if (!mongoose.isValidObjectId(office_location_id)) {
      return NextResponse.json(
        {
          success: false,
          message: `Invalid Format Office Lcoation ID!`,
        },
        { status: 400 },
      );
    }

    const officeLocation = await ModelOfficeLocation.findOne({
      _id: office_location_id,
    });
    if (!officeLocation) {
      return NextResponse.json(
        {
          success: false,
          message: `មិនមានទីតាំង!`,
        },
        { status: 400 },
      );
    }

    // Find Bitrix user
    const targetUrl = process.env.BITRIX_ALL_USER;
    const response = await axios.get(targetUrl);
    const allData = response?.data?.result || [];

    const foundUser = allData.find((u) => String(u.ID) === String(bitrix_id));

    if (!foundUser) {
      return NextResponse.json(
        {
          success: false,
          message: "មិនមានអ្នកប្រើប្រាស់ក្នុង Bitrix24",
        },
        { status: 400 },
      );
    }

    // Parse expired_date if provided
    let parsedExpiredDate = null;
    if (expired_date) {
      parsedExpiredDate = parseDDMMYYYY(expired_date);
      if (!parsedExpiredDate) {
        return NextResponse.json(
          {
            success: false,
            message:
              "Invalid date format. Please use DD-MM-YYYY format (e.g., 23-12-2030)",
          },
          { status: 400 },
        );
      }
    }

    // UPSERT record - Updated to use returnDocument instead of new
    const record = await QRCodeModel.findOneAndUpdate(
      { bitrix_id },
      {
        bitrix_id,
        is_expired: is_expired || false,
        expired_date: parsedExpiredDate || new Date(),
        is_count_logined: is_count_logined || false,
        count_logined: count_logined || 0,
        office_location_id: office_location_id,
      },
      { returnDocument: "after", upsert: true }, // Changed from 'new: true' to 'returnDocument: "after"'
    );

    console.log(record);

    // Create QR payload (ONLY SAFE DATA)
    const qrPayloadENC = encryptQR({
      id: record._id.toString(),
      bitrix_id: record.bitrix_id,
      office_location_id: office_location_id.toString(),
    });

    // Generate QR code image
    const qrCodeImage = await QRCode.toDataURL(qrPayloadENC, {
      errorCorrectionLevel: "H",
      margin: 2,
      width: 300,
      color: {
        dark: "#000000",
        light: "#ffffff",
      },
    });

    // Update record with QR data - Updated to use returnDocument instead of new
    const updated = await QRCodeModel.findByIdAndUpdate(
      record._id,
      {
        office_location_id: office_location_id,
        qr_code_value: qrPayloadENC,
        qr_code_image: qrCodeImage,
      },
      { returnDocument: "after" }, // Changed from 'new: true' to 'returnDocument: "after"'
    );

    return NextResponse.json({
      success: true,
      data: {
        bitrix_user: {
          ID: foundUser.ID,
          NAME: foundUser.NAME,
          LAST_NAME: foundUser.LAST_NAME,
          EMAIL: foundUser.EMAIL,
          PERSONAL_MOBILE: foundUser.PERSONAL_MOBILE,
          WORK_POSITION: foundUser.WORK_POSITION,
        },
        qr_code: qrCodeImage,
        record: {
          _id: updated._id,
          bitrix_id: updated.bitrix_id,

          is_expired: updated.is_expired,
          expired_date: updated.expired_date,
          is_count_logined: updated.is_count_logined,
          count_logined: updated.count_logined,
          created_date: updated.created_date,
        },
        officeLocation: officeLocation,
      },
    });
  } catch (error) {
    console.error("QR Code generation error:", error);
    return NextResponse.json(
      {
        success: false,
        message: error.message || "Failed to generate QR code",
      },
      { status: 500 },
    );
  }
}
