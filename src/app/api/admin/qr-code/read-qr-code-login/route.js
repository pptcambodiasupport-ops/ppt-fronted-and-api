import { NextResponse } from "next/server";
import axios from "axios";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import { decryptQR } from "@/app/api/util/encryptQR";
import QRCodeModel from "@/app/api/admin/qr-code/generator-for-login/model";
import User from "@/app/api/user/model";
import Session from "@/app/api/auth/session/model";
import LocalKey from "@/app/api/util/local_key";
import connectDB from "../../../util/connectDB";
import ModelOfficeLocation from "../../../../api/admin/(dashboard)/office-location/model";
// Helper function to extract device info
function extractDeviceInfo(req) {
  const userAgent = req.headers.get("user-agent") || "";
  const platform = userAgent.includes("Mobile") ? "Mobile" : "Desktop";
  const browser = userAgent.includes("Chrome")
    ? "Chrome"
    : userAgent.includes("Firefox")
      ? "Firefox"
      : userAgent.includes("Safari")
        ? "Safari"
        : "Unknown";

  return {
    userAgent,
    platform,
    browser,
    ip:
      req.headers.get("x-forwarded-for") ||
      req.headers.get("x-real-ip") ||
      "Unknown",
  };
}

// Helper function for Cambodia date
function cambodiaDate() {
  return new Date().toLocaleString("en-US", { timeZone: "Asia/Phnom_Penh" });
}
export async function POST(request) {
  try {
    await connectDB();
    const body = await request.json();
    const { qr_code_value } = body;

    // Validate QR code value
    if (!qr_code_value) {
      return NextResponse.json(
        {
          success: false,
          message: "មិនមាន QR",
        },
        { status: 400 },
      );
    }

    // Decrypt QR code
    let decrypted;
    try {
      decrypted = decryptQR(qr_code_value);
      if (!decrypted) {
        throw new Error("Decryption failed");
      }
    } catch (e) {
      return NextResponse.json(
        {
          decrypted: decrypted,
          success: false,
          message: "QR Code មិនត្រឹមត្រូវ ឬហួស",
        },
        { status: 400 },
      );
    }

    // Find QR record in database
    const qrData = await QRCodeModel.findById(decrypted.id || decrypted._id);

    if (!qrData) {
      return NextResponse.json(
        {
          success: false,
          message: "មិនមាន QR Code",
        },
        { status: 404 },
      );
    }

    // Check if QR is expired
    if (qrData.is_expired) {
      return NextResponse.json(
        {
          success: false,
          message: "QR Code បានផុតកំណត់",
        },
        { status: 400 },
      );
    }

    // Check expired date if exists
    if (qrData.expired_date && new Date() > new Date(qrData.expired_date)) {
      return NextResponse.json(
        {
          success: false,
          message: "QR Code បានផុតកំណត់",
        },
        { status: 400 },
      );
    }

    var isNotSameQR = false;
    if (qrData.qr_code_value.toString() == qr_code_value.toString()) {
      isNotSameQR = true;
    }

    if (!isNotSameQR) {
      return NextResponse.json(
        {
          success: false,
          message: "QR Code បានផុតកំណត់ និងមិនត្រឹមត្រូវ!",
        },
        { status: 400 },
      );
    }

    // Find Bitrix user
    const targetUrl = process.env.BITRIX_ALL_USER;
    const response = await axios.get(targetUrl);
    const allData = response?.data?.result || [];
    const bitrix_id = qrData.bitrix_id;

    const foundUserBitrix = allData.find(
      (u) => String(u.ID) === String(bitrix_id),
    );

    if (!foundUserBitrix) {
      return NextResponse.json(
        {
          success: false,
          message: "មិនមានអ្នកប្រើប្រាស់ក្នុង Bitrix24",
        },
        { status: 400 },
      );
    }

    const officeLocation = await ModelOfficeLocation.findOne({
      _id: decrypted.office_location_id,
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

    // ========== Login Section ==========
    const password = "Mef@2026";
    const hashedPassword = await bcrypt.hash(password, 10);

    // Find or create user
    let findUserInList = await User.findOne({ bitrix_id: bitrix_id });
    let newUsers;

    if (findUserInList) {
      // Update existing user
      newUsers = await User.findOneAndUpdate(
        { bitrix_id: bitrix_id },
        {
          firstname: foundUserBitrix.NAME || "",
          lastname: foundUserBitrix.LAST_NAME || "",
          contact: foundUserBitrix.PERSONAL_MOBILE || "0",
          email: foundUserBitrix.EMAIL || "",
          organization: "ក្រសួងសេដ្ឋកិច្ច និងហិរញ្ញវត្ថុ",
          job_title: foundUserBitrix.WORK_POSITION || "",
          password: hashedPassword,
          is_super_admin: false,
          is_first_login: true,
          note: "បានបង្កើតដោយ QR Code",
          status: true, // Changed to true for active
          api_level: "app",
          deleted: false,
          bitrix_id: bitrix_id,
          office_location_id: decrypted.office_location_id,
        },
        {
          returnDocument: "after",
          upsert: true,
        },
      );
    } else {
      // Create new user
      newUsers = await User.create({
        firstname: foundUserBitrix.NAME || "",
        lastname: foundUserBitrix.LAST_NAME || "",
        contact: foundUserBitrix.PERSONAL_MOBILE || "",
        email: foundUserBitrix.EMAIL || "",
        organization: "ក្រសួងសេដ្ឋកិច្ច និងហិរញ្ញវត្ថុ",
        job_title: foundUserBitrix.WORK_POSITION || "",
        password: hashedPassword,
        is_super_admin: false,
        is_first_login: true,
        note: "បានបង្កើតដោយ QR Code",
        status: true, // Active
        api_level: "app",
        deleted: false,
        bitrix_id: bitrix_id,
        office_location_id: decrypted.office_location_id,
      });
    }

    // 6. Create JWT token
    const access_token = jwt.sign(
      {
        userId: newUsers._id.toString(),
        email: newUsers.email,
        bitrix_id: bitrix_id,
        userName: foundUserBitrix.EMAIL,
      },
      LocalKey.JWT_HARDCODED_SECRET,
      { expiresIn: "720h" }, // 30 days
    );

    // Handle session
    const deviceInfo = extractDeviceInfo(request);
    const currentTime = cambodiaDate();

    const existingSession = await Session.findOne({
      user_id: newUsers._id,
    });

    if (existingSession) {
      // Update existing session
      existingSession.time = currentTime;
      existingSession.access_token = access_token;
      existingSession.device = deviceInfo;
      await existingSession.save();
    } else {
      // Create new session
      const session = new Session({
        user_id: newUsers._id,
        device: deviceInfo,
        create_by: newUsers._id,
        time: currentTime,
        access_token: access_token,
      });
      await session.save();
    }

    // Update QR code usage count if needed
    if (qrData.is_count_logined) {
      await QRCodeModel.findByIdAndUpdate(
        qrData._id,
        {
          $inc: { count_logined: 1 },
        },
        { returnDocument: "after" },
      );
    }

    // Prepare user data for response
    const userData = newUsers.toObject();
    delete userData.password;
    userData.access_token = access_token;
    userData.bitrix_data = foundUserBitrix;
    userData.office_location_id = officeLocation;
    return NextResponse.json({
      success: true,
      data: userData,
    });
  } catch (error) {
    console.error("QR Code login error:", error);
    return NextResponse.json(
      {
        success: false,
        message: error.message || "Internal server error",
      },
      { status: 500 },
    );
  }
}
