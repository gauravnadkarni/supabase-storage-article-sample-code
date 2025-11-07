import { createClientWithServiceCreds } from "@/lib/helper";
import { NextRequest, NextResponse } from "next/server";

export async function GET(request: NextRequest) {
  const bucketId = request.nextUrl.searchParams.get("bucketId");
  if (!bucketId) {
    return NextResponse.json(
      { message: "Bucket id is required" },
      { status: 400 }
    );
  }

  const supabase = await createClientWithServiceCreds();
  // Create a new bucket
  const { data, error } = await supabase.storage
    .from(bucketId)
    .list(undefined, {
      limit: 10,
      offset: 0,
      sortBy: { column: "name", order: "asc" },
    });

  if (error) {
    return NextResponse.json(
      { message: "Unable to list files" },
      { status: 500 }
    );
  }
  return NextResponse.json(
    {
      files: data
        .filter((file) => file.id)
        .map((file) => ({
          name: file.name,
          id: file.id,
          metadata: file.metadata,
        })),
      message: "Files fetched successfully",
    },
    { status: 200 }
  );
}

export async function DELETE(request: NextRequest) {
  const bucketId = request.nextUrl.searchParams.get("bucketId");
  const filePath = request.nextUrl.searchParams.get("filePath");
  if (!bucketId || !filePath) {
    return NextResponse.json(
      { message: "Bucket id and file path are required" },
      { status: 400 }
    );
  }

  const supabase = await createClientWithServiceCreds();
  // Create a new bucket
  const { data, error } = await supabase.storage
    .from(bucketId)
    .remove([filePath]);

  if (error) {
    return NextResponse.json(
      { message: "Unable to delete file" },
      { status: 500 }
    );
  }
  return NextResponse.json(
    {
      message: "File deleted successfully",
    },
    { status: 200 }
  );
}
