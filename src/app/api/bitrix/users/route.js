import { NextResponse } from "next/server";
import axios from "axios";

export async function GET(request) {
  try {
    const { searchParams } = new URL(request.url);
    const page = parseInt(searchParams.get("page") || "1");
    const limit = parseInt(searchParams.get("limit") || "10");

    const targetUrl = process.env.BITRIX_ALL_USER;
    const response = await axios.get(targetUrl);
    const allData = response?.data?.result || [];
    const activeUsers = allData.filter((user) => user.ACTIVE === true);

    // Otherwise, return paginated results
    const startIndex = (page - 1) * limit;
    const endIndex = startIndex + limit;
    const paginatedData = activeUsers.slice(startIndex, endIndex);

    return NextResponse.json(
      {
        success: true,
        message: "success",
        data: paginatedData,
        pagination: {
          currentPage: page,
          totalPages: Math.ceil(activeUsers.length / limit),
          totalItems: activeUsers.length,
          itemsPerPage: limit,
          hasNext: endIndex < activeUsers.length,
          hasPrev: startIndex > 0,
        },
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
