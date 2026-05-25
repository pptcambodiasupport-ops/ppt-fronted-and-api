import { NextResponse } from "next/server";
import validationRequest from "@/app/api/util/validationRequestFields";
import Model from "./model";
import connectDB from "../../../util/connectDB";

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
