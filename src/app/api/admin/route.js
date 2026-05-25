import { NextResponse } from "next/server";

export async function GET(request) {
  // Get the header value
  const userBitrixHeader = request.headers.get("x-user-bitrix");

  // Parse the JSON string to an object
  const userBitrix = userBitrixHeader ? JSON.parse(userBitrixHeader) : null;

  return NextResponse.json(
    {
      success: true,
      user: userBitrix,
    },
    { status: 200 },
  );
}
