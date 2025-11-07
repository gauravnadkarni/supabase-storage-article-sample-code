import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Combobox } from "./ComboBox";

export function FileUpload({
  buckets,
  selectedBucketForFileUpload,
  setOpenBucketListingComboBox,
  openBucketListingComboBox,
  setSelectedBucketForFileUpload,
  handleFileChange,
  isFileUploading,
  handleFileUpload,
  uploadFolderPath,
  setUploadFolderPath,
}: {
  buckets: { name: string; id: string; public: boolean; mimeTypes: string[] }[];
  selectedBucketForFileUpload: {
    name: string;
    id: string;
    public: boolean;
    mimeTypes: string[];
  } | null;
  setSelectedBucketForFileUpload: (
    bucket: {
      name: string;
      id: string;
      public: boolean;
      mimeTypes: string[];
    } | null
  ) => void;
  setOpenBucketListingComboBox: (open: boolean) => void;
  openBucketListingComboBox: boolean;
  handleFileChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
  isFileUploading: boolean;
  handleFileUpload: () => void;
  uploadFolderPath: string;
  setUploadFolderPath: (path: string) => void;
}) {
  return (
    <div className="flex gap-2 p-2">
      <Input
        type="file"
        accept={selectedBucketForFileUpload?.mimeTypes.join(",")}
        onChange={handleFileChange}
      />
      <Input
        type="text"
        value={uploadFolderPath}
        onChange={(e) => setUploadFolderPath(e.target.value)}
        placeholder="Folder path from supabase storage"
      />
      <Combobox
        data={buckets.map((bucket) => ({
          value: bucket.name,
          label: bucket.name,
        }))}
        setOpen={setOpenBucketListingComboBox}
        isOpen={openBucketListingComboBox}
        setValue={(value) => {
          const bucket = buckets.find((bucket) => bucket.id === value);
          setSelectedBucketForFileUpload(bucket || null);
        }}
        value={selectedBucketForFileUpload?.name}
      />
      <Button disabled={isFileUploading} onClick={handleFileUpload}>
        Upload
      </Button>
    </div>
  );
}
