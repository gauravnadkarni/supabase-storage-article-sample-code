import { Bucket } from "./Bucket";

export function BucketList({
  buckets,
  filesRepository,
  onGenerateFileUrl,
  onFileDelete,
}: {
  buckets: { name: string; id: string; public: boolean; mimeTypes: string[] }[];
  filesRepository: {
    bucketId: string;
    files: { name: string; id: string; metadata: any }[];
  }[];
  onGenerateFileUrl: (
    bucketId: string,
    fileId: string,
    filePath: string
  ) => void;
  onFileDelete: (bucketId: string, fileId: string, filePath: string) => void;
}) {
  return buckets.map((bucket) => {
    const fileRepo = filesRepository.find(
      (file) => file.bucketId === bucket.id
    );
    return (
      <Bucket
        key={bucket.id}
        bucket={bucket}
        files={fileRepo?.files || []}
        onGenerateFileUrl={onGenerateFileUrl}
        onFileDelete={onFileDelete}
      />
    );
  });
}
