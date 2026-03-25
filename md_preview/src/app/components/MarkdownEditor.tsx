"use client";

import { useEffect, useMemo, useState } from "react";
import dynamic from "next/dynamic";
const ReactSimpleMdeEditor = dynamic(() => import("react-simplemde-editor"), {
  ssr: false,
});
import "easymde/dist/easymde.min.css";
import ReactMarkdown from "react-markdown";
import breaks from "remark-breaks";
import remarkGfm from "remark-gfm";
import "github-markdown-css/github-markdown.css";

export const MarkdownEditor = () => {
  const [markdownValue, setMarkdownValue] = useState("");

  useEffect(() => {
    const savedContent = localStorage.getItem("smde_saved_content") ?? "";
    setMarkdownValue(savedContent);
  }, []);

  const onChange = (value: string) => {
    setMarkdownValue(value);
  };

  const options = useMemo(() => {
    return {
      autofocus: true,
      spellChecker: false,
      autosave: {
        enabled: true,
        uniqueId: "saved_content",
        delay: 1000,
      },
    };
  }, []);

  return (
    <>
      <div className="flex justify-between h-screen">
        <ReactSimpleMdeEditor
          className="flex-1 overflow-hidden h-full"
          value={markdownValue}
          onChange={onChange}
          options={options}
        />
        <div className="flex-1 flex flex-col overflow-hidden">
          <h1 className="text-4xl font-bold mb-4 text-left pl-4 shrink-0">プレビュー</h1>
          <div
            className="markdown-body p-4 border border-gray-300 flex-1 overflow-y-auto"
            style={{ fontFamily: "inherit", fontSize: "inherit" }}
          >
            <ReactMarkdown remarkPlugins={[remarkGfm, breaks]}>
              {markdownValue}
            </ReactMarkdown>
          </div>
        </div>
      </div>
    </>
  );
};
