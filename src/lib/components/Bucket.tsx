import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";

export function Bucket({
  bucket,
  files,
  onGenerateFileUrl,
  onFileDelete,
}: {
  bucket: { name: string; id: string; public: boolean; mimeTypes: string[] };
  files:
    | { name: string; id: string; metadata: any; url?: string }[]
    | undefined;
  onGenerateFileUrl: (
    bucketId: string,
    fileId: string,
    filePath: string
  ) => void;
  onFileDelete: (bucketId: string, fileId: string, filePath: string) => void;
}) {
  return (
    <Card key={bucket.id} className="w-1/4 border p-2 bg-blue-400">
      <CardContent>
        <p className="font-bold text-xl">{bucket.name}</p>
        <p className="text-md">{bucket.mimeTypes.join(", ")}</p>
        <p className="text-sm">{bucket.public ? "Public" : "Private"}</p>
        <hr className="my-2" />
        {files &&
          files.length > 0 &&
          files.map((file) => (
            <div className="text-md flex justify-between border p-2 gap-2">
              <div>{file.name}</div>
              <div>
                <Button
                  onClick={() =>
                    onGenerateFileUrl(bucket.id, file.id, file.name)
                  }
                >
                  Gen URL
                </Button>
              </div>
              <div>
                <Button
                  disabled={!file.url}
                  onClick={() => window.open(file.url, "_blank")}
                >
                  Download
                </Button>
              </div>
              <div>
                <Button
                  onClick={() => onFileDelete(bucket.id, file.id, file.name)}
                >
                  Del
                </Button>
              </div>
            </div>
          ))}
      </CardContent>
    </Card>
  );
}
