import { NextResponse } from "next/server";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import User from "@/app/api/user/model";
import Session from "@/app/api/auth/session/model";
import OfficeLocation from "@/app/api/admin/(dashboard)/office-location/model";
import LocalKey from "@/app/api/util/local_key";
import connectDB from "../../util/connectDB";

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
    // Get request body
    const body = await request.json();
    const { email, password } = body;

    // 1. Validate required fields
    const requiredFields = { email, password };
    for (const [key, value] of Object.entries(requiredFields)) {
      if (!value) {
        return NextResponse.json(
          {
            success: false,
            message: `សូមបញ្ចូល '${key}'`,
          },
          { status: 400 },
        );
      }
    }

    // 2. Find user
    const user = await User.findOne({ email }).populate("office_location_id");
    if (!user) {
      return NextResponse.json(
        {
          success: false,
          message: "ឈ្មោះអ្នកប្រើប្រាស់​ និងពាក្យសម្ងាត់មិនត្រឹមត្រូវ!",
        },
        { status: 401 },
      );
    }

    // 3. Check password
    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) {
      return NextResponse.json(
        {
          success: false,
          message: "ឈ្មោះអ្នកប្រើប្រាស់​ និងពាក្យសម្ងាត់មិនត្រឹមត្រូវ!",
        },
        { status: 401 },
      );
    }

    // 4. Check if account is deleted
    if (user.deleted) {
      return NextResponse.json(
        {
          success: false,
          message: "មិនមានអ្នកប្រើប្រាស់ក្នុងប្រព័ន្ធ!",
        },
        { status: 401 },
      );
    }

    // 5. Check if account is active
    if (!user.status) {
      return NextResponse.json(
        {
          success: false,
          message: "គណនីត្រូវបានផ្អាក!",
        },
        { status: 403 },
      );
    }

    // 6. Create JWT token
    const access_token = jwt.sign(
      {
        userId: user._id.toString(),
        email: user.email,
      },
      LocalKey.JWT_HARDCODED_SECRET,
      { expiresIn: "720h" }, // 30 days
    );

    // 7. Handle session
    const deviceInfo = extractDeviceInfo(request);
    const currentTime = cambodiaDate();

    const existingSession = await Session.findOne({
      user_id: user._id,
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
        user_id: user._id,
        device: deviceInfo,
        create_by: user._id,
        time: currentTime,
        access_token: access_token,
      });
      await session.save();
    }

    // 8. Return success response
    const userData = user.toObject();
    delete userData.password; // Remove password from response

    userData.access_token = access_token;

    return NextResponse.json({
      success: true,
      data: userData,
      log: {
        device: deviceInfo,
      },
    });
  } catch (error) {
    console.error("Login error:", error);
    return NextResponse.json(
      {
        success: false,
        message: error.message || "Internal server error",
      },
      { status: 500 },
    );
  }
}
