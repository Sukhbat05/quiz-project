"use client";
import React, { useState } from "react";
import { Input } from "./ui/input";
import { Button } from "./ui/button";
import { Textarea } from "./ui/textarea";
import { useRouter } from "next/navigation";

const GenerateSummary = () => {
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");
  const [loading, setLoading] = useState(false);
  const router = useRouter();

  const handleShorten = async () => {
    if (!content.trim()) {
      alert("Please enter article content");
      return;
    }

    setLoading(true);

    try {
      const res = await fetch("/api/generate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ content, title }),
      });

      const data = await res.json();

      if (res.ok && data.summary && data.summary.trim() !== "") {
        const encodedSummary = encodeURIComponent(data.summary.trim());
        router.push(
          `/summary?title=${encodeURIComponent(title)}&text=${encodedSummary}`
        );
      } else {
        console.error("API response error:", data);
        alert(data.error || "Something went wrong while processing the text.");
      }
    } catch (err) {
      console.error("Network error:", err);
      alert("Error connecting to API");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="bg-card mt-12 max-w-3xl mx-auto px-7 py-6 rounded-2xl shadow-sm">
      <div className="text-[24px] font-semibold">Article Summarizer</div>
      <div className="mt-2 text-[#71717A] text-[16px]">
        Paste your article below to generate a short summarized version.
      </div>

      <div className="mt-5 text-[#71717A]">Article title</div>
      <Input
        className="h-10 mb-5"
        placeholder="Enter a title..."
        value={title}
        onChange={(e) => setTitle(e.target.value)}
      />

      <div className="text-[#71717A]">Article content</div>
      <Textarea
        className="min-h-[120px] mb-5"
        placeholder="Paste article content..."
        value={content}
        onChange={(e) => setContent(e.target.value)}
      />

      <Button
        onClick={handleShorten}
        disabled={loading}
        className="text-[14px] bg-primary text-white hover:bg-primary/90 my-5"
      >
        {loading ? "Summarizing..." : "Generate Short Version"}
      </Button>
    </div>
  );
};

export default GenerateSummary;
