import { createClientWithServiceCreds } from "@/lib/helper";
import { NextRequest, NextResponse } from "next/server";

export async function POST(request: NextRequest) {
  const { bucketId, filePath } = await request.json();
  if (!bucketId || !filePath) {
    return NextResponse.json(
      { message: "Bucket id and filePath are required" },
      { status: 400 }
    );
  }

  const supabase = await createClientWithServiceCreds();
  // Create a new bucket
  const { data, error } = await supabase.storage.getBucket(bucketId);

  if (error) {
    return NextResponse.json(
      { message: "Unable to find bucket" },
      { status: 500 }
    );
  }

  let downloadUrl: string;
  if (data.public) {
    const { data } = supabase.storage.from(bucketId).getPublicUrl(filePath);
    downloadUrl = data.publicUrl;
  } else {
    const { data, error } = await supabase.storage
      .from(bucketId)
      .createSignedUrl(filePath, 3600);
    if (error) {
      return NextResponse.json(
        { message: "Unable to create signed url" },
        { status: 500 }
      );
    }
    downloadUrl = data.signedUrl;
  }
  return NextResponse.json({ downloadUrl }, { status: 200 });
}
