"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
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
  const [editorWidth, setEditorWidth] = useState(50); // percentage
  const containerRef = useRef<HTMLDivElement>(null);
  const isDragging = useRef(false);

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

  const onMouseDown = useCallback(() => {
    isDragging.current = true;
    document.body.style.cursor = "col-resize";
    document.body.style.userSelect = "none";
  }, []);

  const onMouseMove = useCallback((e: MouseEvent) => {
    if (!isDragging.current || !containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const newWidth = ((e.clientX - rect.left) / rect.width) * 100;
    setEditorWidth(Math.min(Math.max(newWidth, 20), 80));
  }, []);

  const onMouseUp = useCallback(() => {
    isDragging.current = false;
    document.body.style.cursor = "";
    document.body.style.userSelect = "";
  }, []);

  useEffect(() => {
    document.addEventListener("mousemove", onMouseMove);
    document.addEventListener("mouseup", onMouseUp);
    return () => {
      document.removeEventListener("mousemove", onMouseMove);
      document.removeEventListener("mouseup", onMouseUp);
    };
  }, [onMouseMove, onMouseUp]);

  return (
    <>
      <div ref={containerRef} className="flex h-screen">
        <div style={{ width: `${editorWidth}%` }} className="overflow-hidden h-full shrink-0">
          <ReactSimpleMdeEditor
            className="overflow-hidden h-full"
            value={markdownValue}
            onChange={onChange}
            options={options}
          />
        </div>
        <div
          className="w-2 cursor-col-resize bg-gray-300 dark:bg-gray-600 shrink-0 hover:bg-blue-400 dark:hover:bg-blue-500 transition-colors flex items-center justify-center group"
          onMouseDown={onMouseDown}
          onDoubleClick={() => setEditorWidth(50)}
          title="ダブルクリックで均等に戻す"
        >
          <div className="flex flex-col gap-1 opacity-40 group-hover:opacity-80 transition-opacity">
            {[...Array(5)].map((_, i) => (
              <div key={i} className="w-0.5 h-0.5 rounded-full bg-gray-700 dark:bg-gray-200" />
            ))}
          </div>
        </div>
        <div className="flex-1 flex flex-col overflow-hidden">
          <div className="shrink-0 flex items-center border-b border-white pl-4" style={{ height: "50px" }}>
            <h1 className="text-4xl font-bold">プレビュー</h1>
          </div>
          <div
            className="markdown-body p-4 flex-1 overflow-y-auto"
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
