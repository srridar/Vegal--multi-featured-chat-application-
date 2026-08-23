"use client";

import React from "react";
import { Download, ExternalLink, FileText} from "lucide-react";
import Image from "next/image";

interface MessageBubbleProps {
    text?: string;
    sender: "me" | "other";
    time: string;
    seen?: boolean;

    messageType?:
    | "text"
    | "image"
    | "video"
    | "audio"
    | "file";

    fileUrl?: string;
    fileName?: string;
    fileSize?: number;
    mimeType?: string;
}

const formatFileSize = (bytes?: number) => {
    if (!bytes) return "";
    const k = 1024;
    const sizes = ["B", "KB", "MB", "GB"];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return `${parseFloat((bytes / Math.pow(k, i)).toFixed(1))} ${sizes[i]}`;
};

const MessageBubble: React.FC<MessageBubbleProps> = ({
    text,
    sender,
    time,
    messageType = "text",
    fileUrl,
    fileName,
    fileSize,
}) => {
    const isMe = sender === "me";

    const renderMedia = () => {
        switch (messageType) {
            case "image":
                return (
                    fileUrl && (
                        <div className="relative group overflow-hidden rounded-lg mb-2 max-w-full">
                            <div className="relative w-full h-60">
                                {messageType === "image" && fileUrl && (
                                    <div className="relative w-full h-60">
                                        <Image
                                            src={fileUrl}
                                            alt={fileName || "Image"}
                                            fill
                                            sizes="(max-width: 768px) 100vw, 600px"
                                            className="rounded-lg object-cover"
                                        />
                                    </div>
                                )}
                            </div>
                            <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-3">
                                <a
                                    href={fileUrl}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="p-2 bg-white/20 hover:bg-white/40 rounded-full text-white backdrop-blur-sm transition"
                                    title="View Full Screen"
                                >
                                    <ExternalLink className="w-4 h-4" />
                                </a>
                                <a
                                    href={fileUrl}
                                    download={fileName || "download"}
                                    className="p-2 bg-white/20 hover:bg-white/40 rounded-full text-white backdrop-blur-sm transition"
                                    title="Download"
                                >
                                    <Download className="w-4 h-4" />
                                </a>
                            </div>
                        </div>
                    )
                );

            case "video":
                return (
                    fileUrl && (
                        <div className="relative overflow-hidden rounded-lg mb-2 max-w-full">
                            <video
                                src={fileUrl}
                                controls
                                className="w-full max-h-60 rounded-lg"
                            />
                        </div>
                    )
                );

            case "audio":
                return (
                    fileUrl && (
                        <div className="mb-2 min-w-[220px]">
                            <audio src={fileUrl} controls className="w-full h-10 rounded-md" />
                        </div>
                    )
                );

            case "file":
                return (
                    fileUrl && (
                        <div className="flex items-center gap-3 p-2.5 mb-2 rounded-xl bg-black/10 border border-white/10 max-w-xs">
                            <div className="p-2 rounded-lg bg-emerald-500/20 text-emerald-300">
                                <FileText className="w-6 h-6" />
                            </div>
                            <div className="flex-1 min-w-0">
                                <p className="text-xs font-medium truncate text-white">
                                    {fileName || "Attachment File"}
                                </p>
                                {fileSize && (
                                    <p className="text-[10px] opacity-70">
                                        {formatFileSize(fileSize)}
                                    </p>
                                )}
                            </div>
                            <div className="flex items-center gap-1">
                                <a
                                    href={fileUrl}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="p-1.5 hover:bg-white/10 rounded-md transition text-white/80 hover:text-white"
                                    title="Open File"
                                >
                                    <ExternalLink className="w-4 h-4" />
                                </a>
                                <a
                                    href={fileUrl}
                                    download={fileName || "file"}
                                    className="p-1.5 hover:bg-white/10 rounded-md transition text-white/80 hover:text-white"
                                    title="Download File"
                                >
                                    <Download className="w-4 h-4" />
                                </a>
                            </div>
                        </div>
                    )
                );

            case "text":
            default:
                return null;
        }
    };

    return (
        <div className={`flex ${isMe ? "justify-end" : "justify-start"} my-1`}>
            <div
                className={`max-w-xs md:max-w-md p-3 rounded-2xl text-sm ${isMe
                    ? "bg-gradient-to-r from-emerald-600 to-teal-700 text-white"
                    : "bg-white/10 backdrop-blur-md border border-white/10 text-white"
                    }`}
            >
                {renderMedia()}
                {text && <p className="break-words leading-relaxed">{text}</p>}
                <div className="flex items-center justify-end gap-1 mt-1 select-none">
                    {time && (
                        <span className="text-[10px] opacity-70">{time}</span>
                    )}
                </div>
            </div>
        </div>
    );
};

export default MessageBubble;