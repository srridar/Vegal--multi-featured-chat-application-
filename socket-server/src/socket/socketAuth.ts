import jwt from "jsonwebtoken";
import { Socket } from "socket.io";
import { parse } from "cookie";

interface JwtPayload {
  userId: string;
}

export const authenticateSocket = (socket: Socket, next: (err?: Error) => void) => {
  try {
    const secret = process.env.JWT_SECRET;

    if (!secret) {
      return next(new Error("JWT secret not configured"));
    }

    const cookieHeader = socket.handshake.headers.cookie;

    if (!cookieHeader) {
      return next(new Error("Authentication cookie required"));
    }

    const cookies = parse(cookieHeader);
    const token = cookies.token;

    if (!token) {
      return next(new Error("Authentication token required"));
    }

    const decoded = jwt.verify(token, secret) as JwtPayload;

    if (!decoded.userId) {
      return next(new Error("Invalid authentication token"));
    }

    socket.data.userId = decoded.userId;

    console.log(`Authenticated socket user: ${decoded.userId}`);

    next();
  } catch (error) {
    console.error("Socket authentication failed:", error);
    next(new Error("Invalid or expired token"));
  }
};