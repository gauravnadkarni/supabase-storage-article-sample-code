import { BucketContainer } from "@/lib/components/BuckerContainer";

export default function Home() {
  return (
    <div className="bg-blue-100">
      <div className="text-center text-6xl m-2 font-bold border-b p-4 bg-green-50">
        Supabase Storage Example
      </div>

      <BucketContainer />
    </div>
  );
}
