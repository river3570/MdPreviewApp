"use client";

import { useState } from "react";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import rehypeHighlight from "rehype-highlight";
import "highlight.js/styles/github-dark.css";

export function MarkdownEditor() {
  const [markdown, setMarkdown] = useState(
    "# はじめに\n\nここに書いてみよう。",
  );

  return (
    <div className="flex h-screen">
      {/* 左: エディタ */}
      <textarea
        className="w-1/2 p-4 font-mono text-sm resize-none border-r outline-none"
        value={markdown}
        onChange={(e) => setMarkdown(e.target.value)}
      />

      {/* 右: 目次 + プレビュー */}
      <div className="w-1/2 flex overflow-hidden">
        <div className="flex-1 overflow-y-auto p-6 text-white prose-sm max-w-none">
          <ReactMarkdown
            remarkPlugins={[remarkGfm]}
            rehypePlugins={[rehypeHighlight]}
          >
            {markdown}
          </ReactMarkdown>
        </div>
      </div>
    </div>
  );
}
