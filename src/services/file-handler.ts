import path from "path";
import { existsSync } from "fs";
import { mkdir, writeFile } from "fs/promises";

export async function saveUploadedFile(
  file: File,
  documentName: string,
  internId: string | number
): Promise<string> {
  const fileExtension = file.name.split(".").pop() || "pdf";
  const uniqueFilename = `${documentName.replace(
    /\s+/g,
    "_"
  )}_${internId}_${Date.now()}.${fileExtension}`;

  const uploadDir = path.join(
    process.cwd(),
    "public",
    "uploads",
    "documents",
    internId.toString()
  );
  const filePath = path.join(uploadDir, uniqueFilename);

  if (!existsSync(uploadDir)) {
    await mkdir(uploadDir, { recursive: true });
  }

  const fileBuffer = await file.arrayBuffer();
  await writeFile(filePath, Buffer.from(fileBuffer));

  return `/uploads/documents/${internId}/${uniqueFilename}`;
}
