import { createClientWithServiceCreds } from "@/lib/helper";
import { NextResponse } from "next/server";

export async function POST(request: Request) {
  const formData = await request.formData();

  // Get the file from the FormData
  const file = formData.get("file") as File;
  const bucketId = formData.get("bucketId") as string;
  const uploadFolderPath = (formData.get("uploadFolderPath") as string) || "";

  if (!file || !(file instanceof File)) {
    return NextResponse.json({ error: "No file provided." }, { status: 400 });
  }

  try {
    // Convert file data to a Buffer
    const arrayBuffer = await file.arrayBuffer();
    const buffer = Buffer.from(arrayBuffer);

    const fileExtension = file.name.split(".").pop();
    const filename = `${Date.now()}-${Math.random()
      .toString(36)
      .substring(2)}.${fileExtension}`;
    const filePath = `${uploadFolderPath}/${filename}`;
    const supabase = await createClientWithServiceCreds();
    const { data, error } = await supabase.storage
      .from(bucketId)
      .upload(filePath, buffer, {
        cacheControl: "3600",
        upsert: true,
        contentType: file.type,
      });

    if (error) {
      return NextResponse.json(
        {
          error: `Supabase upload failed: ${error.message}`,
        },
        { status: 500 }
      );
    }

    return NextResponse.json(
      {
        message: "File uploaded successfully",
        filename: filename,
        url: `/${filename}`,
      },
      { status: 201 }
    );
  } catch (error) {
    console.error("Error saving file:", error);
    return NextResponse.json(
      {
        error: "Error uploading file to server.",
      },
      { status: 500 }
    );
  }
}
