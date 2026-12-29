import { cookies } from "next/headers";
import { NextRequest, NextResponse } from "next/server";
import { api } from "../api";
import { isAxiosError } from "axios";
import { logErrorResponse } from "../_utils/utils";

export async function GET(request: NextRequest) {
  try {
    const cookieStore = await cookies();
    const page = Number(request.nextUrl.searchParams.get("page") ?? 1);
    const category = request.nextUrl.searchParams.get("category") ?? "";
    const ingredient = request.nextUrl.searchParams.get("ingredient") ?? "";
    const sortBy = request.nextUrl.searchParams.get("sortBy") ?? "";

    const res = await api.get("/favorites", {
      params: {
        page,
        perPage: 12,
        ...(category && { category }),
        ...(ingredient && { ingredient }),
        ...(sortBy && { sortBy }),
      },
      headers: {
        Cookie: cookieStore.toString(),
        "Content-Type": "application/json",
      },
    });

    return NextResponse.json(res.data, { status: res.status });
  } catch (error) {
    if (isAxiosError(error)) {
      logErrorResponse(error.response?.data);
      return NextResponse.json(
        { error: error.message, response: error.response?.data },
        { status: error.status }
      );
    }
    logErrorResponse({ message: (error as Error).message });
    return NextResponse.json(
      { error: "Internal Server Error" },
      { status: 500 }
    );
  }
}
