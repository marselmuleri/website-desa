import { adminCredentials } from "@/lib/village-data";
import { ADMIN_AUTH_COOKIE } from "@/lib/auth";
import { NextResponse } from "next/server";

export async function POST(request: Request) {
  const formData = await request.formData();
  const username = String(formData.get("username") ?? "").trim().toLowerCase();
  const password = String(formData.get("password") ?? "");

  if (
    username !== adminCredentials.username ||
    password !== adminCredentials.password
  ) {
    const response = new NextResponse(null, {
      status: 303,
      headers: {
        Location: "/login?error=invalid",
      },
    });

    return response;
  }

  const response = new NextResponse(null, {
    status: 303,
    headers: {
      Location: "/",
    },
  });
  response.cookies.set(ADMIN_AUTH_COOKIE, "1", {
    httpOnly: true,
    sameSite: "lax",
    path: "/",
    maxAge: 60 * 60 * 24 * 7,
  });

  return response;
}
