import { v2 as cloudinary } from "cloudinary";

cloudinary.config({
  cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
  api_key: process.env.CLOUDINARY_API_KEY,
  api_secret: process.env.CLOUDINARY_API_SECRET,
});

interface UploadedFile {
  url: string;
  publicId: string;
  resourceType: string;
}

export const uploadFile = async (
  file: File
): Promise<UploadedFile> => {
  if (!file) {
    throw new Error("File is required");
  }

  if (!file.type) {
    throw new Error("File MIME type is missing");
  }

  const resourceType = file.type.startsWith("image/")
    ? "image"
    : "raw";

  const buffer = Buffer.from(await file.arrayBuffer());

  const fileNameWithoutExtension = file.name
    .split(".")
    .slice(0, -1)
    .join(".") || file.name;

  return new Promise((resolve, reject) => {
    const uploadStream = cloudinary.uploader.upload_stream(
      {
        folder: "vegal/chat",
        resource_type: resourceType,
        public_id: `${Date.now()}-${fileNameWithoutExtension}`,
      },
      (error, result) => {
        if (error) {
          reject(error);
          return;
        }

        if (!result) {
          reject(new Error("File upload failed"));
          return;
        }

        resolve({
          url: result.secure_url,
          publicId: result.public_id,
          resourceType: result.resource_type,
        });
      }
    );

    uploadStream.end(buffer);
  });
};