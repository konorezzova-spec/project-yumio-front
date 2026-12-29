import { NextRequest, NextResponse } from "next/server";
import { cookies } from "next/headers";
import { isAxiosError } from "axios";
import { api } from "../../api";
import { logErrorResponse } from "../../_utils/utils";

export async function GET(request: NextRequest) {
  try {
    const cookieStore = await cookies();
    const page = Number(request.nextUrl.searchParams.get("page") ?? 1);
    const category = request.nextUrl.searchParams.get("category") ?? "";
    const ingredient = request.nextUrl.searchParams.get("ingredient") ?? "";
    const sortBy = request.nextUrl.searchParams.get("sortBy") ?? "";

    const res = await api.get("/me/recipes", {
      params: {
        page,
        perPage: 12,
        ...(category && { category }),
        ...(ingredient && { ingredient }),
        ...(sortBy && { sortBy }),
      },
      headers: { Cookie: cookieStore.toString() },
    });
    return NextResponse.json(res.data, { status: res.status });
  } catch (error) {
    if (isAxiosError(error)) {
      logErrorResponse(error.response?.data);

      return NextResponse.json(
        { error: error.message, response: error.response?.data },
        { status: error.response?.status ?? 500 }
      );
    }

    logErrorResponse({ message: (error as Error).message });

    return NextResponse.json(
      { error: "Internal Server Error" },
      { status: 500 }
    );
  }
}

export async function POST(request: NextRequest) {
  try {
    const cookieStore = await cookies();

    // Отримуємо multipart/form-data
    const formData = await request.formData();

    // Передаємо дані на Express API
    const res = await api.post("/me/recipes", formData, {
      headers: {
        Cookie: cookieStore.toString(),
        //Axios підтримує стандартний Web FormData у сучасних версіях. Він сам сформує Content-Type із необхідним boundary. Тому вручну заголовок додавати не потрібно.
      },
    });

    return NextResponse.json(res.data, { status: res.status });
  } catch (error) {
    if (isAxiosError(error)) {
      logErrorResponse(error.response?.data);

      return NextResponse.json(
        { error: error.message, response: error.response?.data },
        { status: error.response?.status ?? 500 }
      );
    }

    logErrorResponse({ message: (error as Error).message });

    return NextResponse.json(
      { error: "Internal Server Error" },
      { status: 500 }
    );
  }
}
