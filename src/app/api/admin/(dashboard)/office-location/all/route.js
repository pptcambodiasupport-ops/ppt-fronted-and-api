import { NextResponse } from "next/server";
import Model from "../model";
import connectDB from "../../../../util/connectDB";
export async function GET(request) {
  try {
        await connectDB();
    // Success response with pagination data
    const data = await Model.find({});

    return NextResponse.json(
      {
        success: true,
        count: data.length,
        data: data,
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
