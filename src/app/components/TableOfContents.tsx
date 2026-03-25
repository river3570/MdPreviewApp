"use client";

type Props = { markdown: string };

export function TableOfContents({ markdown }: Props) {
  const headings = markdown
    .split("\n")
    .filter((line) => line.startsWith("#"))
    .map((line) => {
      const level = line.match(/^#+/)?.[0].length ?? 1;
      const text = line.replace(/^#+\s*/, "");
      return { level, text };
    });

  return (
    <aside className="w-48 shrink-0 border-r overflow-y-auto p-4 text-sm">
      <p className="font-semibold mb-2 text-xs text-white uppercase tracking-wide">
        目次
      </p>
      {headings.map((h, i) => (
        <div
          key={i}
          style={{ paddingLeft: `${(h.level - 1) * 12}px` }}
          className="py-1 text-white hover:text-black cursor-pointer truncate"
        >
          {h.text}
        </div>
      ))}
    </aside>
  );
}