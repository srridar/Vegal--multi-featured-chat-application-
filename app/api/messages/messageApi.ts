import axios from "axios";

interface SendFileResponse {
    success: boolean;
    message: any;
}

interface SendFileParams {
    chatId: string;
    file: File;
    content?: string;
    replyTo?: string | null;
    onProgress?: (progress: number) => void;
}

export const uploadChatFile = async ({ chatId, file, content = "", replyTo = null, onProgress,}: SendFileParams): Promise<SendFileResponse> => {
    const formData = new FormData();

    formData.append("file", file);
    formData.append("chatId", chatId);

    if (content.trim()) {
        formData.append("content", content.trim());
    }

    if (replyTo) {
        formData.append("replyTo", replyTo);
    }

    const response = await axios.post<SendFileResponse>("/api/upload", formData,
        {
            withCredentials: true,

            onUploadProgress: (event) => {
                if (!event.total) return;

                const progress = Math.round(
                    (event.loaded / event.total) * 100
                );

                onProgress?.(progress);
            },
        }
    );

    return response.data;
};