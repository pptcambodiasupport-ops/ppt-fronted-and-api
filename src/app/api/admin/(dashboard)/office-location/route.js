import { NextResponse } from "next/server";
import validationRequest from "@/app/api/util/validationRequestFields";
import Model from "./model";
import connectDB from "../../../util/connectDB";

export async function POST(request) {
  // Request
  await connectDB();
  const body = await request.json();
  const {
    office_name,
    google_map,
    full_address,
    latitude,
    longitude,
    range_sqm,
    range_type,
    note,
  } = body;

  // Validation
  const requiredFields = {
    office_name,
    google_map,
    full_address,
    latitude,
    longitude,
    range_sqm,
    range_type,
  };

  if (!validationRequest(request, requiredFields).success) {
    return NextResponse.json(
      {
        success: false,
        message: validationRequest(request, requiredFields).message,
      },
      { status: 400 },
    );
  }

  // Preparation data and Push Data
  const dataWillSaved = await Model.create({
    office_name: office_name,
    google_map: google_map,
    full_address: full_address,
    latitude: latitude,
    longitude: longitude,
    range_sqm: range_sqm,
    range_type: range_type,
    note: note,
  });

  // Success
  return NextResponse.json(
    {
      success: true,
      data: dataWillSaved,
    },
    { status: 200 },
  );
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
    console.error("GET error:", error);
    return NextResponse.json(
      {
        success: false,
        message: "Failed to fetch data",
        error: error.message,
      },
      { status: 500 },
    );
  }
}

// Optional: DELETE endpoint for bulk delete or single delete
export async function DELETE(request) {
  try {
    await connectDB();
    const { searchParams } = new URL(request.url);
    const id = searchParams.get("id");

    if (id) {
      // Delete single record
      const deleted = await Model.findByIdAndDelete(id);
      if (!deleted) {
        return NextResponse.json(
          { success: false, message: "មិនមានទិន្នន័យលុប" },
          { status: 400 },
        );
      }
      return NextResponse.json(
        { success: true, message: "ទិន្នន័យត្រូវបានលុប" },
        { status: 200 },
      );
    } else {
      return NextResponse.json(
        { success: true, message: "មិនមានទិន្នន័យលុប" },
        { status: 400 },
      );
    }
  } catch (error) {
    return NextResponse.json(
      { success: false, message: error.message },
      { status: 500 },
    );
  }
}

// Optional: PUT endpoint for updating
export async function PUT(request) {
  try {
    await connectDB();
    const body = await request.json();
    const { id, ...updateData } = body;

    if (!id) {
      return NextResponse.json(
        { success: false, message: "ID is required" },
        { status: 400 },
      );
    }

    const updated = await Model.findByIdAndUpdate(id, updateData, {
      new: true,
      runValidators: true,
    });

    if (!updated) {
      return NextResponse.json(
        { success: false, message: "Record not found" },
        { status: 404 },
      );
    }

    return NextResponse.json({ success: true, data: updated }, { status: 200 });
  } catch (error) {
    return NextResponse.json(
      { success: false, message: error.message },
      { status: 500 },
    );
  }
}
