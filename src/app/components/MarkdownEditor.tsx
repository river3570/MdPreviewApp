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
  const [markdownValue, setMarkdownValue] = useState("Hello");
  const [editorWidth, setEditorWidth] = useState(50); // percentage
  const containerRef = useRef<HTMLDivElement>(null);
  const editorContainerRef = useRef<HTMLDivElement>(null);
  const previewRef = useRef<HTMLDivElement>(null);
  const isDragging = useRef(false);
  const isSyncing = useRef(false);

  useEffect(() => {
    const savedContent = localStorage.getItem("smde_saved_content") ?? "Hello World!!";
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

  // MutationObserver で CodeMirror-scroll が DOM に現れたらスクロール同期を設定
  useEffect(() => {
    const editorContainer = editorContainerRef.current;
    const preview = previewRef.current;
    if (!editorContainer || !preview) return;

    let removeListeners: (() => void) | undefined;

    const setup = () => {
      const cmScroll = editorContainer.querySelector<HTMLElement>(".CodeMirror-scroll");
      if (!cmScroll || removeListeners) return;

      observer.disconnect();

      const syncToPreview = () => {
        if (isSyncing.current) return;
        isSyncing.current = true;
        const ratio = cmScroll.scrollTop / (cmScroll.scrollHeight - cmScroll.clientHeight) || 0;
        preview.scrollTop = ratio * (preview.scrollHeight - preview.clientHeight);
        isSyncing.current = false;
      };

      const syncToEditor = () => {
        if (isSyncing.current) return;
        isSyncing.current = true;
        const ratio = preview.scrollTop / (preview.scrollHeight - preview.clientHeight) || 0;
        cmScroll.scrollTop = ratio * (cmScroll.scrollHeight - cmScroll.clientHeight);
        isSyncing.current = false;
      };

      cmScroll.addEventListener("scroll", syncToPreview);
      preview.addEventListener("scroll", syncToEditor);
      removeListeners = () => {
        cmScroll.removeEventListener("scroll", syncToPreview);
        preview.removeEventListener("scroll", syncToEditor);
      };
    };

    const observer = new MutationObserver(setup);
    observer.observe(editorContainer, { childList: true, subtree: true });
    setup(); // すでに DOM にあれば即設定

    return () => {
      observer.disconnect();
      removeListeners?.();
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
        <div ref={editorContainerRef} style={{ width: `${editorWidth}%` }} className="overflow-hidden h-full shrink-0">
          <ReactSimpleMdeEditor
            className="h-full"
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
          <div
            ref={previewRef}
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
