"use client";

import { io, Socket } from "socket.io-client";

const SOCKET_URL = process.env.NEXT_PUBLIC_SOCKET_URL!;
let socket: Socket | null = null;

export const initializeSocket = (): Socket => {

  if (socket) {
    return socket;
  }

  socket = io(SOCKET_URL, {
    withCredentials: true,
    transports: ["websocket", "polling"],

    reconnection: true,
    reconnectionAttempts: Infinity,
    reconnectionDelay: 1000,
    reconnectionDelayMax: 5000,
    timeout: 20000,
  });

  socket.on("connect", () => {
    console.log("Socket connected:", socket?.id);
  });

  socket.on("disconnect", (reason) => {
    console.log("Socket disconnected:", reason);
  });

  socket.on("connect_error", (error) => {
    console.error("Socket connection error:", error.message);
  });

  return socket;
};

export const getSocket = (): Socket | null => socket;

export const disconnectSocket = (): void => {
  if (socket) {
    socket.disconnect();
    socket = null;
  }
};

export const emitEvent = (event: string, payload?: unknown): void => {
  if (!socket?.connected) {
    console.error("Socket is not connected");
    return;
  }

  socket.emit(event, payload);
};

export const onEvent = (event: string, callback: (...args: any[]) => void): void => {
  socket?.on(event, callback);
};

export const offEvent = (event: string, callback: (...args: any[]) => void): void => {
  socket?.off(event, callback);
};