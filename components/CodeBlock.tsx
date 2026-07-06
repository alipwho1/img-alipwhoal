'use client';

import { useState } from 'react';

export default function CodeBlock({
  code,
  language = 'bash',
  label,
}: {
  code: string;
  language?: string;
  label?: string;
}) {
  const [copied, setCopied] = useState(false);

  async function handleCopy() {
    try {
      await navigator.clipboard.writeText(code);
      setCopied(true);
      setTimeout(() => setCopied(false), 1600);
    } catch {
      // clipboard not available — silently ignore
    }
  }

  return (
    <div className="rounded-lg border border-line bg-panel overflow-hidden">
      <div className="flex items-center justify-between px-4 py-2 border-b border-line">
        <span className="text-xs font-mono uppercase tracking-wider text-paper/50">
          {label || language}
        </span>
        <button
          onClick={handleCopy}
          className="text-xs font-mono text-paper/60 hover:text-scan transition-colors focus-ring rounded px-2 py-1"
        >
          {copied ? 'copied ✓' : 'copy'}
        </button>
      </div>
      <pre className="p-4 overflow-x-auto scrollbar-thin text-sm leading-relaxed">
        <code className="font-mono text-paper/90 whitespace-pre">{code}</code>
      </pre>
    </div>
  );
}
