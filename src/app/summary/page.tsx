"use client";
import { useSearchParams, useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";

export default function SummaryPage() {
  const params = useSearchParams();
  const router = useRouter();

  const title = params.get("title");
  const text = params.get("text");

  return (
    <div className="max-w-3xl mx-auto mt-12 bg-card p-6 rounded-2xl shadow-sm">
      <h1 className="text-[24px] font-semibold mb-4">Summary Result</h1>

      {title && (
        <div className="text-lg font-medium mb-2">
          <span className="text-gray-500">Title:</span> {title}
        </div>
      )}

      {text ? (
        <div className="bg-muted p-4 rounded-lg whitespace-pre-wrap mb-6">
          {decodeURIComponent(text)}
        </div>
      ) : (
        <p className="text-gray-500">No summary found.</p>
      )}

      <Button
        onClick={() => router.push("/")}
        className="bg-primary text-white hover:bg-primary/90"
      >
        Back to Home
      </Button>
    </div>
  );
}
