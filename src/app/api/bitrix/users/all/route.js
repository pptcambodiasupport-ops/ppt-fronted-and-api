import { NextResponse } from "next/server";
import axios from "axios";

export async function GET(request) {
  try {
    const targetUrl = process.env.BITRIX_ALL_USER;
    const response = await axios.get(targetUrl);
    const allData = response?.data?.result || [];
    const activeUsers = allData; //allData.filter((user) => user.ACTIVE === true);
    return NextResponse.json(
      {
        success: true,
        message: "success",
        data: activeUsers,
        count: activeUsers.length,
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
