import Message from "@/models/Message";
import Chat from "@/models/Chat";
import { uploadFile } from "./storageService";


type MessageType = | "text" | "image" | "file" | "audio" | "video";

interface SendMessageData {
    chatId: string;
    senderId: string;
    content?: string;
    file?: File;
    messageType: MessageType;
}

interface SendFileAndPdfParams {
    chatId: string;
    senderId: string;
    file: File;
    content?: string;
    replyTo?: string | null;
}

//  1.             Send Message (TEXT / FILE)

export const sendMessage = async (data: SendMessageData) => {
    const {  chatId,  senderId,  content, messageType } = data;

    if (!chatId || !senderId) {
        throw new Error("chatId and senderId required");
    }

    const chat = await Chat.findById(chatId);

    if (!chat) {
        throw new Error("Chat not found");
    }

    const isParticipant = chat.participants.some(
        (id: any) => id.toString() === senderId
    );

    if (!isParticipant) {
        throw new Error("You are not part of this chat");
    }

    // Create message
    const message = await Message.create({
        chat: chatId,
        sender: senderId,
        content: content || "",
        messageType,
    });

    // Update latest message
    await Chat.findByIdAndUpdate(chatId, {
        latestMessage: message._id,
    });

    // Populate message
    const populatedMessage = await Message.findById(message._id)
        .populate("sender", "-password")
        .populate("chat");

    return populatedMessage;
};


//    2. Get all messages for a chat

export const getMessages = async (chatId: string, userId: string) => {
    if (!chatId) throw new Error("chatId required");
    const messages = await Message.find({ chat: chatId, deletedFor: { $ne: userId } }).populate("sender", "_id username avatar").sort({ createdAt: 1 });
    return messages;
};



//            4. Delete Message (for everyone)
export const deleteMessageForEveryone = async (messageId: string, userId: string) => {
    const message = await Message.findById(messageId);
    if (!message) throw new Error("Message not found");

    if (message.sender.toString() !== userId) {
        throw new Error("Not authorized");
    }

    const chatId = message.chat;
    await Message.findByIdAndDelete(messageId);

    //            fix latest message if needed
    const lastMessage = await Message.findOne({ chat: chatId }).sort({ createdAt: -1 });

    await Chat.findByIdAndUpdate(chatId, {
        latestMessage: lastMessage?._id || null,
    });

    return { success: true };
};


//           5. Delete Message (for me)
export const deleteMessageForMe = async (messageId: string, userId: string) => {
    const message = await Message.findById(messageId);
    if (!message) throw new Error("Message not found");
    await Message.findByIdAndUpdate(messageId, {
        $addToSet: { deletedFor: userId },
    });

    return { success: true };
};



//           6. sendFileAndPdf
export const sendFileAndPdf = async ({ chatId, senderId, file, content = "", replyTo = null }: SendFileAndPdfParams) => {
    try {
        if (!file) {
            throw new Error("File is required");
        }

        const chat = await Chat.findById(chatId);

        if (!chat) {
            throw new Error("Chat not found");
        }

        const isParticipant = chat.participants.some(
            (participant: any) => participant.toString() === senderId.toString()
        );

        if (!isParticipant) {
            throw new Error("You are not a member of this chat");
        }

        const allowedTypes = [
            "application/pdf",

            // Images
            "image/jpeg",
            "image/png",
            "image/webp",

            // Documents
            "application/msword",
            "application/vnd.openxmlformats-officedocument.wordprocessingml.document",

            // Text
            "text/plain",
        ];

        if (!allowedTypes.includes(file.type)) {
            throw new Error("This file type is not supported");
        }

        const MAX_FILE_SIZE = 10 * 1024 * 1024;

        if (file.size > MAX_FILE_SIZE) {
            throw new Error("File size cannot exceed 10 MB");
        }


        const messageType: "image" | "file" = file.type.startsWith("image/") ? "image": "file";

        const uploadedFile = await uploadFile(file);

        const message = await Message.create({
            chat: chatId,
            sender: senderId,
            content: content.trim(),
            type: messageType,
            mediaUrl: uploadedFile.url,
            fileName: file.name,
            fileSize: file.size,
            mimeType: file.type,
            replyTo,
        });

        // Populate message
        const populatedMessage = await Message.findById(message._id)
            .populate("sender", "username profileImage")
            .populate("replyTo");


        return populatedMessage;

    } catch (err) {
        console.error("sendFileAndPdf error:", err);
        throw err;
    }

}

