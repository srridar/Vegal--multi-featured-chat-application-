import { isAuthenticated } from "@/lib/authGuard";
import jwt from "jsonwebtoken";
import { NextRequest } from "next/server";

export async function GET(req: NextRequest) {
  try {
    const userId = await isAuthenticated(req);

    if (!userId) {
      return Response.json({ message: "Unauthorized" }, { status: 401 });
    }

    const secret = process.env.JWT_SECRET;

    if (!secret) {
      throw new Error("JWT_SECRET is not configured");
    }

    const socketToken = jwt.sign(
      { userId },
      secret,
      { expiresIn: "15m" }
    );

    return Response.json({ token: socketToken }, { status: 200 });
  } catch (error) {
    console.error("Socket token error:", error);

    return Response.json(
      { message: "Failed to create socket token" },
      { status: 500 }
    );
  }
}