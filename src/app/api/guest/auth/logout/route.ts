import { guestApiRequest } from "@/api-request/guest";
import { HttpError } from "@/lib/http";
import { cookies } from "next/headers";
import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

export async function POST(request: NextRequest) {
  const cookieStore = await cookies();
  const accessToken = cookieStore.get("accessToken")?.value;
  const refreshToken = cookieStore.get("refreshToken")?.value;
  cookieStore.delete("accessToken");
  cookieStore.delete("refreshToken");

  if (!accessToken || !refreshToken) {
    return NextResponse.json({
      message: "Missing access token or refresh token",
      status: 200,
    });
  }

  try {
    const result = await guestApiRequest.sLogout({
      accessToken,
      refreshToken,
    });
    return NextResponse.json(result.payload);
  } catch (err) {
    return NextResponse.json(new HttpError({ status: 200, payload: err }));
  }
}
