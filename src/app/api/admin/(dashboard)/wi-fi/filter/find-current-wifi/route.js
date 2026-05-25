import { NextResponse } from "next/server";
import validationRequest from "@/app/api/util/validationRequestFields";
import Model from "../../model";
import OfficeLocationModel from "../../../office-location/model";
import mongoose from "mongoose";
import ModelUser from "../../../../../user/model";
import connectDB from "../../../../../util/connectDB";
export async function POST(request) {
  try {
    await connectDB();
    const body = await request.json();
    const { wifi_name, user_id } = body;

    const requiredFields = {
      wifi_name,
      user_id,
    };

    if (!mongoose.Types.ObjectId.isValid(user_id)) {
      return NextResponse.json(
        {
          success: false,
          message:
            "លេខកូដ ID User មិនត្រឹមត្រូវ!",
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

    // Finding
    const wifi = await Model.findOne({
      wifi_name: wifi_name,
    }).populate("office_location_id");

    if (!wifi) {
      return NextResponse.json(
        {
          success: false,
          message: "ឈ្មោះ WIFI មិនមានក្នុងប្រព័ន្ធ!",
        },
        { status: 400 }, // Remove error.message here
      );
    }

  

    // user
    const user = await ModelUser.findOne({
      _id: user_id,
    });

    if (!user) {
      return NextResponse.json(
        {
          success: false,
          message: "គណនីប្រើប្រាស់របស់អ្នកមិនត្រឹមត្រូវ!",
        },
        { status: 400 }, // Remove error.message here
      );
    }

    // tracking place
    if (
      mongoose.Types.ObjectId.isValid(user?.office_location_id) ==
      mongoose.Types.ObjectId.isValid(wifi?.office_location_id?._id)
    ) {
      return NextResponse.json(
        {
          success: true,
          message: "ស្ថិតក្នុងប្រព័ន្ធ!",
          data: wifi,
          user: user,
        },
        { status: 200 },
      );
    } else {
      return NextResponse.json(
        {
          success: false,
          message: "គណនីមិនភ្ជាប់ជាមួយ WIFI និងទីតាំងធ្វើការនេះទេ!",
        },
        { status: 400 }, // Remove error.message here
      );
    }
  } catch (error) {
    console.error("Error:", error); // Add this for debugging
    return NextResponse.json(
      {
        success: false,
        message: "មាន​បញ្ហាក្នុងប្រព័ន្ធ!",
        error: error.message, // Include this for debugging
      },
      { status: 500 },
    );
  }
}
