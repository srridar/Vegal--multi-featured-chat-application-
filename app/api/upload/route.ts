import { NextRequest, NextResponse } from "next/server";
import { sendFileAndPdf } from "@/services/message.service";
import { isAuthenticated } from "@/lib/authGuard";

export async function POST(req: NextRequest) {
    try {
        const userId = await isAuthenticated(req);

        if (!userId) {
            return NextResponse.json(
                {
                    success: false,
                    message: "Unauthorized",
                },
                { status: 401 }
            );
        }

        const formData = await req.formData();

        const file = formData.get("file");
        const chatId = formData.get("chatId");
        const content = formData.get("content");
        const replyTo = formData.get("replyTo");

        if (!(file instanceof File)) {
            return NextResponse.json(
                {
                    success: false,
                    message: "File is required",
                },
                { status: 400 }
            );
        }

        if (typeof chatId !== "string" || !chatId) {
            return NextResponse.json(
                {
                    success: false,
                    message: "Chat ID is required",
                },
                { status: 400 }
            );
        }

        const message = await sendFileAndPdf({
            chatId,
            senderId: userId.toString(),
            file,
            content: typeof content === "string" ? content : "",
            replyTo:
                typeof replyTo === "string"
                    ? replyTo
                    : null,
        });

        return NextResponse.json(
            {
                success: true,
                message,
            },
            { status: 201 }
        );
    } catch (error) {
        console.error("Upload API error:", error);

        return NextResponse.json(
            {
                success: false,
                message:
                    error instanceof Error
                        ? error.message
                        : "Failed to upload file",
            },
            { status: 500 }
        );
    }
}