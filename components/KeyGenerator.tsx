'use client';

import { useState } from 'react';

export default function KeyGenerator() {
  const [label, setLabel] = useState('');
  const [status, setStatus] = useState<'idle' | 'loading' | 'done' | 'error'>('idle');
  const [key, setKey] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);

  async function generate() {
    setStatus('loading');
    setError(null);
    try {
      const res = await fetch('/api/keys/generate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ label }),
      });
      const json = await res.json();
      if (!json.success) throw new Error(json.error || 'Gagal membuat key');
      setKey(json.data.key);
      setStatus('done');
    } catch (err: any) {
      setError(err.message || 'Terjadi kesalahan');
      setStatus('error');
    }
  }

  async function copyKey() {
    if (!key) return;
    await navigator.clipboard.writeText(key);
    setCopied(true);
    setTimeout(() => setCopied(false), 1600);
  }

  return (
    <div className="sprocket-frame bg-panel rounded-xl px-6 py-8">
      <div className="flex items-center gap-2 mb-4">
        <span className="h-1.5 w-1.5 rounded-full bg-signal" />
        <span className="text-xs font-mono uppercase tracking-widest text-paper/50">
          key issuer
        </span>
      </div>

      <p className="text-paper/70 text-sm mb-5 max-w-md">
        Buat API key gratis. Setiap key otomatis diberi akhiran{' '}
        <code className="text-scan">_alipjoestar</code> sebagai tanda tangan instance ini.
      </p>

      <div className="flex flex-col sm:flex-row gap-3 mb-5">
        <input
          value={label}
          onChange={(e) => setLabel(e.target.value)}
          placeholder="label (opsional, mis. 'my-app')"
          className="flex-1 bg-ink border border-line rounded-md px-4 py-2.5 text-sm font-mono text-paper placeholder:text-paper/30 focus-ring outline-none"
        />
        <button
          onClick={generate}
          disabled={status === 'loading'}
          className="bg-signal text-ink font-mono font-medium text-sm px-5 py-2.5 rounded-md hover:brightness-110 active:scale-[0.98] transition disabled:opacity-50 focus-ring"
        >
          {status === 'loading' ? 'menerbitkan…' : 'generate key'}
        </button>
      </div>

      {key && (
        <div className="animate-rise">
          <div className="flex items-center justify-between bg-ink border border-line rounded-md px-4 py-3">
            <code className="text-sage text-sm font-mono break-all pr-3">{key}</code>
            <button
              onClick={copyKey}
              className="shrink-0 text-xs font-mono text-paper/50 hover:text-scan transition-colors"
            >
              {copied ? 'copied ✓' : 'copy'}
            </button>
          </div>
          <p className="text-xs text-paper/40 font-mono mt-2">
            key tidak ditampilkan lagi setelah kamu tinggalkan halaman ini — simpan sekarang.
          </p>
        </div>
      )}

      {error && (
        <p className="text-crimson text-sm font-mono mt-2">✕ {error}</p>
      )}
    </div>
  );
}
