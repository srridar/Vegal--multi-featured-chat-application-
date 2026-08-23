import { isAuthenticated } from "@/lib/authGuard";
import { getUserProfile } from "@/services/auth.services";
import { NextRequest, NextResponse } from "next/server";

export async function GET(req: NextRequest) {
  try {
    const userId = await isAuthenticated(req);

    if (!userId) {
      return NextResponse.json(
        { message: "Unauthorized" },
        { status: 401 }
      );
    }

    const result = await getUserProfile(userId);

    return NextResponse.json(result, { status: 200 });
  } catch (error: any) {
    return NextResponse.json(
      { message: "Failed to fetch current user" },
      { status: 500 }
    );
  }
}