import { NextResponse } from "next/server";
import validationRequest from "@/app/api/util/validationRequestFields";
import Model from "../model";
import connectDB from "../../../../util/connectDB";
import mongoose from "mongoose";

export async function GET(request, { params }) {
  try {
    await connectDB();

    const { searchParams } = new URL(request.url);

    // Pagination parameters - FIXED: user_id should be string, not parsed as int
    const user_id = searchParams.get("user_id") || "";
    const page = parseInt(searchParams.get("page") || "1");
    const limit = parseInt(searchParams.get("limit") || "10");
    const skip = (page - 1) * limit;

    // FIXED: Check if user_id is empty
    if (!user_id) {
      return NextResponse.json(
        {
          success: false,
          message: "មិនមាន user_id!",
        },
        { status: 400 },
      );
    }

    // FIXED: Use isValidObjectId, not isValidObjectId with a string that might not be ObjectId
    // Also, user_id from URL is a string, so we need to convert if it's a number ID
    // If user_id is MongoDB ObjectId format (24 chars), use this:
    if (!mongoose.Types.ObjectId.isValid(user_id)) {
      return NextResponse.json(
        {
          success: false,
          message: "user_id មិនត្រឹមត្រូវ!",
        },
        { status: 400 },
      );
    }

    // Search/filter parameters (optional)
    const search = searchParams.get("search") || "";
    const range_type = searchParams.get("range_type") || "";

    // Build filter query
    let filter = {};

    // FIXED: Add user_id filter to only get records for specific user
    filter.user_id = user_id;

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
      Model.find(filter)
        .sort({ created_date: -1 }) // -1 = newest first on top
        .skip(skip)

        .limit(limit)
        .lean(),
      Model.countDocuments(filter),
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
    console.error("Error in GET request:", error); // Add this for debugging

    return NextResponse.json(
      {
        success: false,
        message: "មាន​បញ្ហាក្នុងប្រព័ន្ធ!",
        error: error.message, // Optional: include error message for debugging
      },
      { status: 500 },
    );
  }
}
