"use client";

import { useEffect, useState } from "react";
import { useSearchParams } from "next/navigation";
import axios from "axios";
import { Button } from "@/components/ui/button";

type ArticleType = {
  id: number;
  title: string;
  content: string;
  summary?: string;
  createdAt?: string;
};

export default function HistoryPage() {
  const searchParams = useSearchParams();
  const id = searchParams.get("id");
  const [article, setArticle] = useState<ArticleType | null>(null);
  const [loading, setLoading] = useState(false);

  const fetchArticle = async () => {
    if (!id) return;
    try {
      setLoading(true);
      const res = await axios.get(`/api/articles?id=${id}`);
      const data = res.data;
      if (data?.data) {
        setArticle(data.data);
      } else {
        console.error("Invalid response", data);
      }
    } catch (err) {
      console.error("Failed to load article:", err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchArticle();
  }, [id]);

  if (!id) {
    return (
      <div className="p-8 text-center text-gray-500">
        Select an article from the sidebar to view details.
      </div>
    );
  }

  if (loading) {
    return (
      <div className="p-8 text-center text-gray-500">Loading article...</div>
    );
  }

  if (!article) {
    return (
      <div className="p-8 text-center text-gray-500">
        No article found for ID {id}.
      </div>
    );
  }
  console.log(article, "aaaaaaaaa");

  return (
    <div className="bg-white rounded-xl shadow-md p-8 mt-10 ml-[256px] w-[800px]">
      <h1 className="text-2xl font-semibold mb-4">{article.title}</h1>
      {article.createdAt && (
        <p className="text-gray-400 text-sm mb-6">
          Created: {new Date(article.createdAt).toLocaleString()}
        </p>
      )}

      <div className="mb-8">
        <h2 className="font-semibold text-lg text-gray-700 mb-2">
          Original Article
        </h2>
        <p className="text-gray-700 whitespace-pre-wrap leading-relaxed">
          {article.content}
        </p>
      </div>

      {article.summary && (
        <div>
          <h2 className="font-semibold text-lg text-gray-700 mb-2">Summary</h2>
          <p className="text-gray-700 whitespace-pre-wrap leading-relaxed">
            {article.summary}
          </p>
        </div>
      )}

      <div className="mt-8 flex justify-end">
        <Button
          onClick={() => window.history.back()}
          className="bg-primary text-white hover:bg-primary/90"
        >
          Back
        </Button>
      </div>
    </div>
  );
}
