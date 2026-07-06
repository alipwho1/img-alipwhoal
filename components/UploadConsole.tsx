'use client';

import { useCallback, useRef, useState } from 'react';

type UploadState = 'idle' | 'dragging' | 'uploading' | 'done' | 'error';

interface Result {
  url: string;
  filename: string;
  size: number;
  type: string;
}

export default function UploadConsole() {
  const [apiKey, setApiKey] = useState('');
  const [state, setState] = useState<UploadState>('idle');
  const [result, setResult] = useState<Result | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);

  const upload = useCallback(
    async (file: File) => {
      if (!apiKey.trim()) {
        setError('Masukkan API key dulu di kolom atas.');
        setState('error');
        return;
      }
      setState('uploading');
      setError(null);
      setResult(null);

      const formData = new FormData();
      formData.append('file', file);

      try {
        const res = await fetch('/api/upload', {
          method: 'POST',
          headers: { Authorization: `Bearer ${apiKey.trim()}` },
          body: formData,
        });
        const json = await res.json();
        if (!json.success) throw new Error(json.error || 'Upload gagal');
        setResult(json.data);
        setState('done');
      } catch (err: any) {
        setError(err.message || 'Terjadi kesalahan saat upload');
        setState('error');
      }
    },
    [apiKey],
  );

  function handleDrop(e: React.DragEvent) {
    e.preventDefault();
    const file = e.dataTransfer.files?.[0];
    if (file) upload(file);
  }

  function handleSelect(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    if (file) upload(file);
  }

  async function copyUrl() {
    if (!result) return;
    await navigator.clipboard.writeText(result.url);
    setCopied(true);
    setTimeout(() => setCopied(false), 1600);
  }

  return (
    <div className="sprocket-frame bg-panel rounded-xl px-6 py-8">
      <div className="flex items-center gap-2 mb-4">
        <span className="h-1.5 w-1.5 rounded-full bg-scan" />
        <span className="text-xs font-mono uppercase tracking-widest text-paper/50">
          upload console
        </span>
      </div>

      <input
        value={apiKey}
        onChange={(e) => setApiKey(e.target.value)}
        placeholder="tempel API key kamu di sini (ap_..._alipjoestar)"
        className="w-full bg-ink border border-line rounded-md px-4 py-2.5 text-sm font-mono text-paper placeholder:text-paper/30 focus-ring outline-none mb-5"
      />

      <div
        onDragOver={(e) => {
          e.preventDefault();
          setState('dragging');
        }}
        onDragLeave={() => setState('idle')}
        onDrop={handleDrop}
        onClick={() => inputRef.current?.click()}
        className={`cursor-pointer rounded-lg border-2 border-dashed transition-colors px-6 py-10 text-center ${
          state === 'dragging'
            ? 'border-scan bg-scan/5'
            : 'border-line hover:border-paper/30'
        }`}
      >
        <input
          ref={inputRef}
          type="file"
          accept="image/*,video/*"
          className="hidden"
          onChange={handleSelect}
        />
        <p className="font-mono text-sm text-paper/60">
          {state === 'uploading'
            ? 'mengirim byte…'
            : 'jatuhkan file di sini, atau klik untuk pilih (image / video, maks 100MB)'}
        </p>
      </div>

      {result && (
        <div className="mt-5 animate-rise bg-ink border border-line rounded-md px-4 py-4 font-mono text-sm">
          <div className="text-paper/40 text-xs mb-1">// receipt</div>
          <div className="text-paper/70">
            file: <span className="text-paper">{result.filename}</span>
          </div>
          <div className="text-paper/70">
            size: <span className="text-paper">{(result.size / 1024).toFixed(1)} KB</span>
          </div>
          <div className="flex items-center justify-between gap-3 mt-2 pt-2 border-t border-line">
            <a
              href={result.url}
              target="_blank"
              rel="noreferrer"
              className="text-sage break-all hover:underline"
            >
              {result.url}
            </a>
            <button
              onClick={copyUrl}
              className="shrink-0 text-xs text-paper/50 hover:text-scan transition-colors"
            >
              {copied ? 'copied ✓' : 'copy'}
            </button>
          </div>
        </div>
      )}

      {error && <p className="text-crimson text-sm font-mono mt-3">✕ {error}</p>}
    </div>
  );
}
