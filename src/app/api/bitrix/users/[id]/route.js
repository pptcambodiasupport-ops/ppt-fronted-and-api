import { NextResponse } from "next/server";
import axios from "axios";

export async function GET(request, { params }) {
  try {
    // Get the ID from params (Next.js will await this for you)
    const { id } = await params;
    const targetUrl = process.env.BITRIX_ALL_USER;

    const response = await axios.get(targetUrl);
    const allData = response?.data?.result || [];
    const activeUsers = allData.filter((user) => user.ACTIVE === true);

    // Find user by ID (convert to string for comparison since ID might be string)
    const user = activeUsers.find((user) => String(user.ID) === String(id));

    if (!user) {
      return NextResponse.json(
        {
          success: false,
          message: `User with ID ${id} not found`,
        },
        { status: 404 },
      );
    }

    return NextResponse.json(
      {
        success: true,
        message: "Success",
        data: user,
      },
      { status: 200 },
    );
  } catch (error) {
    return NextResponse.json(
      {
        success: false,
        message: error.message,
      },
      { status: 500 },
    );
  }
}

