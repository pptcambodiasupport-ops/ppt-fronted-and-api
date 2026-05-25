import { NextResponse } from "next/server";
import mongoose from "mongoose";
import Model from "../model";
import connectDB from "../../../../util/connectDB";
export async function GET(request, { params }) {
  try {
    await connectDB();
    const { id } = await params;

    // Validate ID exists
    if (!id) {
      return NextResponse.json(
        { success: false, message: "ID is required" },
        { status: 400 },
      );
    }

    // Validate if ID is a valid MongoDB ObjectId
    if (!mongoose.Types.ObjectId.isValid(id)) {
      return NextResponse.json(
        {
          success: false,
          message:
            "Invalid ID format. ID must be a valid MongoDB ObjectId (24 characters).",
        },
        { status: 400 },
      );
    }

    // Fetch data by ID (now safe to query)
    const data = await Model.findById(id);

    if (!data) {
      return NextResponse.json(
        { success: false, message: "មិនមានទិន្នន័យ!" },
        { status: 404 },
      );
    }

    return NextResponse.json({ success: true, data }, { status: 200 });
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
