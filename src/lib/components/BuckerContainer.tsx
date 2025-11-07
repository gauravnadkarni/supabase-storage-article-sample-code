"use client";
import { AddBucketForm } from "@/lib/components/AddBucketForm";
import axios from "axios";
import { useEffect, useState } from "react";
import { BucketList } from "./BucketList";
import { FileUpload } from "./FileUpload";

export function BucketContainer() {
  const mimeTypesInitialState = {
    image: false,
    pdf: false,
    text: false,
  };
  const [bucketName, setBucketName] = useState("");
  const [uploadFolderPath, setUploadFolderPath] = useState("");
  const [isPublic, setIsPublic] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [mimeTypes, setMimeTypes] = useState({ ...mimeTypesInitialState });
  const [selectedBucketForFileUpload, setSelectedBucketForFileUpload] =
    useState<{
      name: string;
      id: string;
      public: boolean;
      mimeTypes: string[];
    } | null>(null);

  const [buckets, setBuckets] = useState<
    {
      name: string;
      id: string;
      public: boolean;
      mimeTypes: string[];
    }[]
  >([]);
  const [openBucketListingComboBox, setOpenBucketListingComboBox] =
    useState(false);

  const [fileForUpload, setFileForUpload] = useState<File | null>(null);
  const [isFileUploading, setIsFileUploading] = useState(false);

  const [filesRepository, setFilesRepository] = useState<
    {
      bucketId: string;
      files: {
        name: string;
        id: string;
        metadata: any;
        url?: string;
        isDeleting?: boolean;
      }[];
    }[]
  >([]);

  const onSubmit = () => {
    if (!bucketName) return;
    setIsSubmitting(true);
    axios
      .post("/api/bucket", { bucketName, isPublic, mimeTypes })
      .then(() => {
        onReset();
        fetchBuckets();
      })
      .finally(() => {
        setIsSubmitting(false);
      });
  };

  const onReset = () => {
    setBucketName("");
    setUploadFolderPath("");
    setIsPublic(false);
    setMimeTypes({ ...mimeTypesInitialState });
    setIsSubmitting(false);
    setFileForUpload(null);
    setSelectedBucketForFileUpload(null);
    setOpenBucketListingComboBox(false);
    setIsFileUploading(false);
  };

  const fetchBuckets = async () => {
    return axios.get("/api/bucket").then((res) => {
      setBuckets(res.data.buckets);
      return res.data.buckets;
    });
  };

  const fetchFilesFromBuckets = async (bucketId: string) => {
    const files = await axios.get(`/api/bucket/files?bucketId=${bucketId}`);
    setFilesRepository((prev) => {
      const existingBucket = prev.find(
        (bucket) => bucket.bucketId === bucketId
      );
      if (existingBucket) {
        return prev.map((bucket) => {
          if (bucket.bucketId === bucketId) {
            return { ...bucket, files: files.data.files };
          }
          return bucket;
        });
      }
      return [...prev, { bucketId: bucketId, files: files.data.files }];
    });
    return files;
  };

  const fetchFiles = async (
    buckets: {
      name: string;
      id: string;
      public: boolean;
      mimeTypes: string[];
    }[]
  ) => {
    if (!buckets || buckets.length === 0) return;
    for (let bucket of buckets) {
      await fetchFilesFromBuckets(bucket.id);
    }
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files.length > 0) {
      setFileForUpload(e.target.files[0]);
    } else {
      setFileForUpload(null);
    }
  };

  const handleFileUpload = async () => {
    if (!fileForUpload || !selectedBucketForFileUpload) {
      alert("Select file and bucket");
      return;
    }
    setIsFileUploading(true);
    const formData = new FormData();
    formData.append("file", fileForUpload);
    formData.append("bucketId", selectedBucketForFileUpload.id);
    formData.append("uploadFolderPath", uploadFolderPath);
    console.log("file upload server call done");
    try {
      axios.post("/api/upload", formData).then(async () => {
        onReset();
        await fetchFiles(buckets);
      });
    } catch (error) {
      console.log(error);
    } finally {
      setIsFileUploading(false);
    }
  };

  const generateUrlForFile = async (bucketId: string, filePath: string) => {
    const url = await axios.post("/api/bucket/files/url", {
      bucketId,
      filePath,
    });
    return url.data.downloadUrl;
  };

  const setUrlForFile = async (
    bucketId: string,
    fileId: string,
    filePath: string
  ) => {
    const url = await generateUrlForFile(bucketId, filePath);
    setFilesRepository((prev) => {
      const existingBucket = prev.find(
        (bucket) => bucket.bucketId === bucketId
      );
      if (existingBucket) {
        return prev.map((bucket) => {
          if (bucket.bucketId === bucketId) {
            return {
              ...bucket,
              files: bucket.files.map((file) =>
                file.id === fileId ? { ...file, url } : file
              ),
            };
          }
          return bucket;
        });
      }
      return prev;
    });
  };

  const onFileDelete = async (
    bucketId: string,
    fileId: string,
    filePath: string
  ) => {
    setFilesRepository((prev) => {
      const existingBucket = prev.find(
        (bucket) => bucket.bucketId === bucketId
      );
      if (existingBucket) {
        return prev.map((bucket) => {
          if (bucket.bucketId === bucketId) {
            return {
              ...bucket,
              files: bucket.files.map((file) =>
                file.id === fileId ? { ...file, isDeleting: true } : file
              ),
            };
          }
          return bucket;
        });
      }
      return prev;
    });
    await axios.delete(
      `/api/bucket/files?bucketId=${bucketId}&filePath=${filePath}`
    );
    await fetchFiles(buckets);
  };

  useEffect(() => {
    fetchBuckets().then((buckets) => fetchFiles(buckets));
  }, []);

  return (
    <>
      <div>
        <div className="text-center text-3xl m-2 font-bold">Add Bucket</div>
        <div className="w-1/3 mx-auto border p-2 gap-2 bg-green-200">
          <AddBucketForm
            bucketName={bucketName}
            setBucketName={setBucketName}
            isPublic={isPublic}
            setIsPublic={setIsPublic}
            onSubmit={onSubmit}
            onReset={onReset}
            isSubmitting={isSubmitting}
            mimeTypes={mimeTypes}
            setMimeTypes={setMimeTypes}
          />
        </div>
      </div>
      <div>
        <div className="text-center text-3xl m-2 font-bold">Upload File</div>
        <div className="w-1/3 mx-auto border p-2 gap-2 m-2 bg-yellow-100">
          <FileUpload
            buckets={buckets}
            selectedBucketForFileUpload={selectedBucketForFileUpload}
            setSelectedBucketForFileUpload={setSelectedBucketForFileUpload}
            setOpenBucketListingComboBox={setOpenBucketListingComboBox}
            openBucketListingComboBox={openBucketListingComboBox}
            handleFileChange={handleFileChange}
            isFileUploading={isFileUploading}
            handleFileUpload={handleFileUpload}
            setUploadFolderPath={setUploadFolderPath}
            uploadFolderPath={uploadFolderPath}
          />
        </div>
      </div>
      <div>
        <div className="text-center text-3xl m-2 font-bold">Buckets</div>
        <div className="flex flex-wrap gap-2 p-2 m-2 border bg-red-50">
          <BucketList
            buckets={buckets}
            filesRepository={filesRepository}
            onGenerateFileUrl={setUrlForFile}
            onFileDelete={onFileDelete}
          />
        </div>
      </div>
    </>
  );
}
