"use client";
import Image from "next/image";
import { FileText, Paperclip, Send, X } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { toast } from "sonner";

interface MessageInputProps {
    onSendMessage: (message: string) => void;
    onSendFile: (
        file: File,
        caption?: string,
        onProgress?: (progress: number) => void
    ) => Promise<void>;
    isUploading?: boolean;
}

const MAX_FILE_SIZE = 10 * 1024 * 1024; // 10 MB

const ALLOWED_FILE_TYPES = [
    // Images
    "image/jpeg",
    "image/png",
    "image/webp",

    // PDF
    "application/pdf",

    // Documents
    "application/msword",
    "application/vnd.openxmlformats-officedocument.wordprocessingml.document",

    // Text
    "text/plain",
];

export default function MessageInput({ onSendMessage, onSendFile, isUploading = false }: MessageInputProps) {
    const [input, setInput] = useState("");
    const [selectedFile, setSelectedFile] = useState<File | null>(null);
    const [filePreview, setFilePreview] = useState<string | null>(null);
    const [uploadProgress, setUploadProgress] = useState(0);

    const fileInputRef = useRef<HTMLInputElement | null>(null);

    // Create  cleanup image preview URL

    useEffect(() => {
        return () => {
            if (filePreview) {
                URL.revokeObjectURL(filePreview);
            }
        };
    }, [filePreview]);

    //  open file peaker
    const handleAttachmentClick = () => {
        if (isUploading) return;
        fileInputRef.current?.click();
    };

    //  select file
    const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
        const file = event.target.files?.[0];

        if (!file) return;

        if (!ALLOWED_FILE_TYPES.includes(file.type)) {
            toast.error("This file type is not supported.");
            event.target.value = "";
            return;
        }

        if (file.size > MAX_FILE_SIZE) {
            toast.error("File size cannot exceed 10 MB.");
            event.target.value = "";
            return;
        }

        // Remove previous preview URL
        if (filePreview) {
            URL.revokeObjectURL(filePreview);
        }

        setSelectedFile(file);
        setUploadProgress(0);

        // Generate image preview
        if (file.type.startsWith("image/")) {
            const previewUrl = URL.createObjectURL(file);
            setFilePreview(previewUrl);
        } else {
            setFilePreview(null);
        }

        event.target.value = "";
    };


    // Remove selected file
    const handleRemoveFile = () => {
        if (isUploading) return;

        if (filePreview) {
            URL.revokeObjectURL(filePreview);
        }

        setSelectedFile(null);
        setFilePreview(null);
        setUploadProgress(0);
    };


    //  Send file
    const handleSendFile = async () => {
        if (!selectedFile || isUploading) return;

        try {
            await onSendFile(
                selectedFile,
                input.trim(),
                (progress) => {
                    setUploadProgress(progress);
                }
            );

            // Clear after successful upload
            handleRemoveFile();
            setInput("");
        } catch (error) {
            console.error("Failed to send file:", error);
            toast.error(
                error instanceof Error ? error.message : "Failed to send file."
            );
        }
    };


    //  Send text message
    const handleSendMessage = () => {
        const message = input.trim();

        if (!message || isUploading) return;

        onSendMessage(message);
        setInput("");
    };

    // Send button

    const handleSend = async () => {
        if (selectedFile) {
            await handleSendFile();
            return;
        }

        handleSendMessage();
    };


    const handleKeyDown = (event: React.KeyboardEvent<HTMLInputElement>) => {
        if (event.key !== "Enter") return;
        event.preventDefault();
        handleSend();
    };

    const hasSomethingToSend =
        input.trim().length > 0 || selectedFile !== null;

    return (
        <div className="relative border-t border-white/10 bg-black/40 p-3 backdrop-blur-xl">

            {/* File Preview */}
            {selectedFile && (
                <div className="mb-3 rounded-2xl border border-white/10 bg-white/[0.04] p-3">
                    <div className="flex items-center gap-3">
                        {/* Preview */}
                        {filePreview ? (
                            <div className="relative h-16 w-16 shrink-0 overflow-hidden rounded-xl">
                                <Image
                                    src={filePreview}
                                    alt={selectedFile.name}
                                    fill
                                    unoptimized
                                    className="object-cover"
                                />
                            </div>
                        ) : (
                            <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-xl bg-emerald-500/10">
                                <FileText
                                    size={28}
                                    className="text-emerald-400"
                                />
                            </div>
                        )}

                        {/* File information */}
                        <div className="min-w-0 flex-1">
                            <p className="truncate text-sm font-medium text-white">
                                {selectedFile.name}
                            </p>

                            <p className="mt-1 text-xs text-gray-400">
                                {(
                                    selectedFile.size /
                                    1024 /
                                    1024
                                ).toFixed(2)}{" "}
                                MB
                            </p>

                            {isUploading && (
                                <p className="mt-1 text-xs text-emerald-400">
                                    Uploading... {uploadProgress}%
                                </p>
                            )}
                        </div>

                        {/* Remove */}
                        {!isUploading && (
                            <button
                                type="button"
                                onClick={handleRemoveFile}
                                className="shrink-0 rounded-full p-2 text-gray-400 transition hover:bg-white/10 hover:text-white"
                                aria-label="Remove file"
                            >
                                <X size={18} />
                            </button>
                        )}
                    </div>

                    {/* Progress bar */}
                    {isUploading && (
                        <div className="mt-3 h-1 overflow-hidden rounded-full bg-white/10">
                            <div
                                className="h-full rounded-full bg-emerald-500 transition-all duration-300"
                                style={{
                                    width: `${uploadProgress}%`,
                                }}
                            />
                        </div>
                    )}
                </div>
            )}

            {/* Input */}
            <div className="flex items-center gap-2">
                {/* Attachment button */}
                <button
                    type="button"
                    onClick={handleAttachmentClick}
                    disabled={isUploading}
                    className="shrink-0 rounded-full p-2.5 text-gray-400 transition hover:bg-emerald-500/10 hover:text-emerald-400 disabled:cursor-not-allowed disabled:opacity-40"
                    aria-label="Attach file"
                >
                    <Paperclip size={20} />
                </button>

                {/* Hidden file input */}
                <input
                    ref={fileInputRef}
                    type="file"
                    hidden
                    accept="image/jpeg,image/png,image/webp,application/pdf,.doc,.docx,.txt"
                    onChange={handleFileChange}
                />

                {/* Message input */}
                <input
                    type="text"
                    value={input}
                    onChange={(event) => setInput(event.target.value)}
                    onKeyDown={handleKeyDown}
                    disabled={isUploading}
                    placeholder={
                        selectedFile
                            ? "Add a caption..."
                            : "Type a message..."
                    }
                    className="min-w-0 flex-1 rounded-full border border-white/10 bg-white/5 px-4 py-2.5 text-sm text-white outline-none placeholder:text-gray-500 focus:border-emerald-500/40 disabled:cursor-not-allowed disabled:opacity-50"
                />

                {/* Send button */}
                <button
                    type="button"
                    onClick={handleSend}
                    disabled={!hasSomethingToSend || isUploading}
                    className="shrink-0 rounded-full bg-emerald-500 p-2.5 text-white transition hover:scale-105 hover:bg-emerald-600 disabled:cursor-not-allowed disabled:opacity-40 disabled:hover:scale-100"
                    aria-label={selectedFile ? "Send file" : "Send message"}
                >
                    <Send size={18} />
                </button>
            </div>
        </div>
    );
}