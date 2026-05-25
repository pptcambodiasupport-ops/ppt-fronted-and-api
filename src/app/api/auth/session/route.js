import { NextResponse } from "next/server";
import jwt from "jsonwebtoken";
import User from "@/app/api/user/model";
import Session from "@/app/api/auth/session/model";


export async function POST(request) {
  try {
    const body = await request.json();
    const { user_id } = body;

    // 1. Validate user_id
    if (!user_id) {
      return NextResponse.json(
        {
          success: false,
          message: "Field 'user_id' is required",
        },
        { status: 400 },
      );
    }

    // 2. Find user
    const user = await User.findById(user_id);
    if (!user) {
      return NextResponse.json(
        {
          success: false,
          message: "User not found",
        },
        { status: 404 },
      );
    }

    // 3. Check if user is active
    if (user.deleted) {
      return NextResponse.json(
        {
          success: false,
          message: "User account is deleted",
        },
        { status: 403 },
      );
    }

    if (!user.status) {
      return NextResponse.json(
        {
          success: false,
          message: "User account is suspended",
        },
        { status: 403 },
      );
    }

    // 4. Generate new access token
    const access_token = jwt.sign(
      {
        userId: user._id,
        userName: user.email,
        email: user.email,
        role: user.role,
      },
      process.env.JWT_SECRET || "access_token",
      { expiresIn: "3h" },
    );

    // 5. Update or create session
    const deviceInfo = {
      userAgent: request.headers.get("user-agent") || "Unknown",
      ip:
        request.headers.get("x-forwarded-for") ||
        request.headers.get("x-real-ip") ||
        "Unknown",
      timestamp: new Date().toISOString(),
    };

    const currentTime = new Date().toLocaleString("en-US", {
      timeZone: "Asia/Phnom_Penh",
    });

    const existingSession = await Session.findOne({ user_id: user._id });

    if (existingSession) {
      // Update existing session
      existingSession.access_token = access_token;
      existingSession.time = currentTime;
      existingSession.device = deviceInfo;
      existingSession.lastActivity = new Date();
      await existingSession.save();
    } else {
      // Create new session
      const session = new Session({
        user_id: user._id,
        access_token: access_token,
        device: deviceInfo,
        time: currentTime,
        create_by: user._id,
        lastActivity: new Date(),
      });
      await session.save();
    }

    // 6. Return updated user data
    const userData = user.toObject();
    delete userData.password;
    userData.access_token = access_token;

    return NextResponse.json({
      success: true,
      message: "Session updated successfully",
      data: userData,
      session: {
        updated: true,
        time: currentTime,
      },
    });
  } catch (error) {
    console.error("Session update error:", error);
    return NextResponse.json(
      {
        success: false,
        message: error.message,
      },
      { status: 500 },
    );
  }
}
