import { authApiRequest } from "@/api-request/auth";
import { EntityError, HttpError } from "@/lib/http";
import { LoginBody } from "@/schema/auth.schema";
import { cookies } from "next/headers";
import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";
import jwt from "jsonwebtoken";

export async function POST(request: NextRequest) {
  const { email, password } = await request.json();
  const {
    data: loginBody,
    success,
    error,
  } = LoginBody.safeParse({ email, password });

  if (!success) {
    return NextResponse.json(
      new EntityError({
        status: 422,
        payload: {
          message: error.message,
          errors: [
            {
              field: "body",
              message: error.message,
            },
          ],
        },
      })
    );
  }

  try {
    const { payload } = await authApiRequest.sLogin(loginBody);
    if (!payload) {
      throw new Error("Please check your login credentials");
    }

    const { accessToken, refreshToken } = payload.data;
    const cookieStore = await cookies();
    const accessExpTime = jwt.decode(accessToken) as { exp: number };
    const refreshExpTime = jwt.decode(refreshToken) as { exp: number };
    console.log("accessExpTime", accessExpTime);

    cookieStore.set("accessToken", accessToken, {
      httpOnly: true,
      secure: true,
      sameSite: "lax",
      expires: new Date(accessExpTime.exp * 1000),
      path: "/",
    });
    cookieStore.set("refreshToken", refreshToken, {
      httpOnly: true,
      secure: true,
      sameSite: "lax",
      expires: new Date(refreshExpTime.exp * 1000),
      path: "/",
    });
    return NextResponse.json(payload);
  } catch (err) {
    return NextResponse.json(new HttpError({ status: 500, payload: err }));
  }
}
