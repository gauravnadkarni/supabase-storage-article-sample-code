import { createClientWithServiceCreds } from "@/lib/helper";
import { NextResponse } from "next/server";

export async function POST(request: Request) {
  const {
    bucketName,
    isPublic,
    mimeTypes,
  }: {
    bucketName: string;
    isPublic: boolean;
    mimeTypes: {
      image: boolean;
      pdf: boolean;
      text: boolean;
      json: boolean;
    };
  } = await request.json();
  const supabase = await createClientWithServiceCreds();
  const mimeTypesData = [];
  if (mimeTypes.image) mimeTypesData.push("image/*");
  if (mimeTypes.pdf) mimeTypesData.push("application/pdf");
  if (mimeTypes.json) mimeTypesData.push("text/plain");
  const { data, error } = await supabase.storage.createBucket(bucketName, {
    public: isPublic,
    allowedMimeTypes: mimeTypesData,
    fileSizeLimit: "5MB",
  });
  if (error) {
    return NextResponse.json(
      { bucketName, isPublic, message: "Unable to create bucket" },
      { status: 400 }
    );
  } else {
    return NextResponse.json(
      {
        bucketName,
        isPublic,
        message: "Bucket created successfully",
      },
      { status: 200 }
    );
  }
}

export async function GET() {
  const supabase = await createClientWithServiceCreds();
  // Create a new bucket
  const { data: buckets, error } = await supabase.storage.listBuckets();

  if (error) {
    return NextResponse.json(
      { message: "Unable to create bucket" },
      { status: 500 }
    );
  }
  return NextResponse.json(
    {
      buckets: buckets.map((bucket) => ({
        name: bucket.name,
        id: bucket.id,
        public: bucket.public,
        mimeTypes: bucket.allowed_mime_types,
      })),
      message: "Buckets fetched successfully",
    },
    { status: 200 }
  );
}
