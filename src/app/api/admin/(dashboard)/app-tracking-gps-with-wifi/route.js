import { NextResponse } from "next/server";
import connectDB from "../../../util/connectDB";
import validationRequest from "@/app/api/util/validationRequestFields";
import mongoose from "mongoose";
import ModelUser from "../../../../api/user/model";
import ModelOfficeLocation from "../../../../api/admin/(dashboard)/office-location/model";
import ModelWifi from "../wi-fi/model";
import ModelTracking from "../attendance/model";
// Function to calculate distance between two points (Haversine formula)
function calculateDistance(lat1, lon1, lat2, lon2) {
  const R = 6371000; // Earth's radius in meters
  const φ1 = (lat1 * Math.PI) / 180;
  const φ2 = (lat2 * Math.PI) / 180;
  const Δφ = ((lat2 - lat1) * Math.PI) / 180;
  const Δλ = ((lon2 - lon1) * Math.PI) / 180;

  const a =
    Math.sin(Δφ / 2) * Math.sin(Δφ / 2) +
    Math.cos(φ1) * Math.cos(φ2) * Math.sin(Δλ / 2) * Math.sin(Δλ / 2);
  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));

  return R * c; // Distance in meters
}

// Function to check if point is within square range
function isWithinSquare(userLat, userLon, centerLat, centerLon, rangeMeters) {
  // For square, we check if the point is within range in both latitude and longitude directions
  // Convert meters to degrees (approximate)
  const latDiff = rangeMeters / 111320; // 1 degree latitude ≈ 111.32 km
  const lonDiff =
    rangeMeters / (111320 * Math.cos((centerLat * Math.PI) / 180));

  return (
    Math.abs(userLat - centerLat) <= latDiff &&
    Math.abs(userLon - centerLon) <= lonDiff
  );
}

// Function to check if point is within circle range
function isWithinCircle(userLat, userLon, centerLat, centerLon, rangeMeters) {
  const distance = calculateDistance(userLat, userLon, centerLat, centerLon);
  return distance <= rangeMeters;
}

export async function POST(request, { params }) {
  try {
    await connectDB();

    // Request
    const body = await request.json();
    const { wifi_name, lat, long, user_id, fake_location, device_secure } =
      body;

    const requiredFields = {
      wifi_name,
      lat,
      long,
      user_id,
      fake_location,
      device_secure,
    };

    if (!mongoose.Types.ObjectId.isValid(user_id)) {
      return NextResponse.json(
        {
          success: false,
          message: "លេខកូដ ID User មិនត្រឹមត្រូវ!",
        },
        { status: 400 },
      );
    }

    // Call validation once and store the result
    const validation = validationRequest(requiredFields);
    if (!validation.success) {
      return NextResponse.json(
        {
          success: false,
          message: validation.message,
        },
        { status: 400 },
      );
    }

    // Find User
    const user = await ModelUser.findOne({
      _id: user_id,
    }).populate("office_location_id");

    if (!user) {
      return NextResponse.json(
        {
          success: false,
          message: "មិនមានអ្នកប្រើប្រាស់!",
        },
        { status: 400 },
      );
    }

    // Get user data
    const latitude = user.office_location_id.latitude;
    const longitude = user.office_location_id.longitude;
    const range_sqm = user.office_location_id.range_sqm;
    const range_type = user.office_location_id.range_type;

    // Check if user is in range
    let isInRange = false;
    let rangeCheckMessage = "";

    if (range_type === "circle") {
      isInRange = isWithinCircle(lat, long, latitude, longitude, range_sqm);
      rangeCheckMessage = isInRange
        ? "អ្នកស្ថិតក្នុងរង្វង់កំណត់"
        : "អ្នកនៅក្រៅរង្វង់កំណត់";
    } else if (range_type === "square") {
      isInRange = isWithinSquare(lat, long, latitude, longitude, range_sqm);
      rangeCheckMessage = isInRange
        ? "អ្នកស្ថិតក្នុងការ៉េកំណត់"
        : "អ្នកនៅក្រៅការ៉េកំណត់";
    } else {
      rangeCheckMessage = "ប្រភេទរង្វង់មិនត្រឹមត្រូវ";
    }

    // Calculate actual distance for debugging/information
    const actualDistance = calculateDistance(lat, long, latitude, longitude);

    // Check WIFI
    const wifi = await ModelWifi.findOne({
      wifi_name: wifi_name,
    });

    var isHaveWIFI = false;
    var messageWifi = "អ្នកមិនស្ថិតក្នុងទីតាំង Router!";
    if (wifi) {
      if (
        wifi?.office_location_id?.toString() ==
        user?.office_location_id?._id?.toString()
      ) {
        messageWifi = "អ្នកស្ថិតក្នុងទីតាំង Router ត្រឹមត្រូវ: " + wifi_name;
        isHaveWIFI = true;
      } else {
        messageWifi = "Router មិនស្ថិតក្នុងទីតាំងមួយនេះ!";
      }
    }

    // Start count time
    var isrecordingtime = false;
    var isCountTime = false;
    var countTime = null;
    var trackingtime = null;
    if (isHaveWIFI && isInRange && !fake_location && device_secure) {
      // count
      // i want can save from 6am to 8pm (can saved) if not no
      const now = new Date();
      const cambodiaTime = new Date(
        now.toLocaleString("en-US", { timeZone: "Asia/Phnom_Penh" }),
      );
      const currentHour = cambodiaTime.getHours();
      if (currentHour > 6 && currentHour < 20) {
        isrecordingtime = true;
        isCountTime = true;
        trackingtime = {
          day: cambodiaTime.getDate(),
          month: cambodiaTime.getMonth() + 1,
          year: cambodiaTime.getFullYear(),
          hour: cambodiaTime.getHours(),
          minute: cambodiaTime.getMinutes(),
          second: cambodiaTime.getSeconds(),
        };

        countTime = await ModelTracking.create({
          user_id: user_id,
          wifi_id: wifi?._id,
          office_location_id: user?.office_location_id?._id,
          tracking: trackingtime,
        });
      }
    }

    const dataWillSend = {
      success: true,
      data: {
        isrecordingtime: isrecordingtime,
        wifi: {
          success: isHaveWIFI,
          message: messageWifi,
        },
        gps: {
          success: isInRange,
          message: rangeCheckMessage,
          distance: {
            meters: Math.round(actualDistance),
            kilometers: (actualDistance / 1000).toFixed(2),
          },
        },

        device: {
          fake_location: fake_location,
          device_secure: device_secure,
        },

        time: {
          success: isCountTime,
          latest: trackingtime,
        },
      },
    };

    return NextResponse.json(dataWillSend, { status: 200 });
  } catch (error) {
    console.error("Error in POST request:", error);

    // Handle specific MongoDB errors
    if (error.name === "ValidationError") {
      return NextResponse.json(
        {
          success: false,
          message: "ទិន្នន័យមិនត្រឹមត្រូវ: " + error.message,
        },
        { status: 400 },
      );
    }

    if (error.name === "CastError") {
      return NextResponse.json(
        {
          success: false,
          message: "ID មិនត្រឹមត្រូវ",
        },
        { status: 400 },
      );
    }

    // Handle JSON parsing error
    if (error instanceof SyntaxError) {
      return NextResponse.json(
        {
          success: false,
          message: "សូមផ្ញើទិន្នន័យជា JSON ត្រឹមត្រូវ",
        },
        { status: 400 },
      );
    }

    // Generic error response
    return NextResponse.json(
      {
        success: false,
        message: "មានបញ្ហាក្នុងប្រព័ន្ធ សូមព្យាយាមម្តងទៀតក្រោយមក",
      },
      { status: 500 },
    );
  }
}

export async function GET(request) {
  try {
    await connectDB();
    const { searchParams } = new URL(request.url);

    // Pagination parameters
    const page = parseInt(searchParams.get("page") || "1");
    const limit = parseInt(searchParams.get("limit") || "10");
    const skip = (page - 1) * limit;

    // Search/filter parameters (optional)
    const search = searchParams.get("search") || "";
    const range_type = searchParams.get("range_type") || "";

    // Build filter query
    let filter = {};

    if (search) {
      filter.$or = [
        { office_name: { $regex: search, $options: "i" } },
        { full_address: { $regex: search, $options: "i" } },
        { note: { $regex: search, $options: "i" } },
      ];
    }

    if (range_type) {
      filter.range_type = range_type;
    }

    // Execute queries in parallel for better performance
    const [data, total] = await Promise.all([
      ModelTracking.find(filter)
        .sort({ created_date: -1 }) // -1 = newest first on top
        .skip(skip)
        .limit(limit)
        .lean(),
      ModelTracking.countDocuments(filter),
    ]);

    // Calculate pagination metadata
    const totalPages = Math.ceil(total / limit);
    const hasNextPage = page < totalPages;
    const hasPrevPage = page > 1;

    // Success response with pagination data
    return NextResponse.json(
      {
        success: true,
        data: data,
        pagination: {
          currentPage: page,
          limit: limit,
          totalItems: total,
          totalPages: totalPages,
          hasNextPage: hasNextPage,
          hasPrevPage: hasPrevPage,
          nextPage: hasNextPage ? page + 1 : null,
          prevPage: hasPrevPage ? page - 1 : null,
        },
      },
      { status: 200 },
    );
  } catch (error) {
    return NextResponse.json(
      {
        success: false,
        message: "មាន​បញ្ហាក្នុងប្រព័ន្ធ!",
        error: error.message,
      },
      { status: 500 },
    );
  }
}
