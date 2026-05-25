import { NextResponse } from "next/server";
import connectDB from "../../../util/connectDB";
import validationRequest from "@/app/api/util/validationRequestFields";
import mongoose from "mongoose";
import ModelUser from "../../../../api/user/model";
import ModelOfficeLocation from "../../../../api/admin/(dashboard)/office-location/model";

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
  await connectDB();

  // Request
  const body = await request.json();
  const { lat, long, user_id } = body;

  const requiredFields = {

    lat,
    long,
    user_id,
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

  return NextResponse.json(
    {
      success: true,
      isInRange: isInRange,
      message: rangeCheckMessage,
      request_map: {
        lat: lat,
        long: long,
      },
      user_map: {
        latitude: latitude,
        longitude: longitude,
        range_sqm: range_sqm,
        range_type: range_type,
      },
      distance: {
        meters: Math.round(actualDistance),
        kilometers: (actualDistance / 1000).toFixed(2),
      },
    },
    { status: 200 },
  );
}
