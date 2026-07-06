import Link from 'next/link';
import Navbar from '@/components/Navbar';
import KeyGenerator from '@/components/KeyGenerator';
import UploadConsole from '@/components/UploadConsole';
import CodeBlock from '@/components/CodeBlock';

const curlExample = `curl -X POST https://your-app.vercel.app/api/upload \\
  -H "Authorization: Bearer ap_xxx_alipjoestar" \\
  -F "file=@photo.jpg"`;

export default function Home() {
  return (
    <main className="min-h-screen">
      <Navbar />

      {/* Hero */}
      <section className="mx-auto max-w-6xl px-6 pt-20 pb-16">
        <div className="flex items-center gap-2 mb-6 font-mono text-xs uppercase tracking-widest text-paper/50">
          <span className="h-1.5 w-1.5 rounded-full bg-sage animate-blink" />
          self-hosted · open source · runs on vercel
        </div>
        <h1 className="font-display font-bold text-4xl sm:text-6xl leading-[1.05] tracking-tight text-paper max-w-3xl">
          Kirim file.
          <br />
          <span className="text-signal">Terima link.</span>
        </h1>
        <p className="mt-6 max-w-xl text-paper/60 text-base sm:text-lg leading-relaxed">
          MediaHost adalah API sederhana untuk meng-host gambar dan video. Deploy
          sendiri di Vercel, terbitkan API key sendiri, dan bagikan link yang
          langsung bisa diakses siapa bae/saja.
        </p>
        <div className="mt-8 flex flex-wrap gap-3">
          <a
            href="#playground"
            className="bg-signal text-ink font-mono text-sm font-medium px-5 py-3 rounded-md hover:brightness-110 transition"
          >
            coba sekarang ↓
          </a>
          <Link
            href="/docs"
            className="border border-line text-paper font-mono text-sm px-5 py-3 rounded-md hover:border-paper/40 transition"
          >
            baca dokumentasi
          </Link>
        </div>
      </section>

      {/* Feature strip */}
      <section className="mx-auto max-w-6xl px-6 pb-20">
        <div className="grid sm:grid-cols-3 gap-4">
          {[
            {
              title: 'API key instan',
              desc: 'Setiap key otomatis diberi tanda tangan "_alipjoestar" di akhir, tanpa perlu daftar akun.',
            },
            {
              title: 'Image & video',
              desc: 'Terima file gambar maupun video hingga 100MB, langsung disimpan ke Vercel Blob.',
            },
            {
              title: 'Open source',
              desc: 'Seluruh kode tersedia untuk di-fork, dimodifikasi, dan di-deploy ulang sesuai kebutuhanmu.',
            },
          ].map((f) => (
            <div key={f.title} className="border border-line rounded-lg p-5 bg-panel/40">
              <h3 className="font-display font-bold text-paper mb-2">{f.title}</h3>
              <p className="text-sm text-paper/55 leading-relaxed">{f.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Playground */}
      <section id="playground" className="mx-auto max-w-6xl px-6 pb-20 scroll-mt-20">
        <div className="mb-8">
          <span className="text-xs font-mono uppercase tracking-widest text-paper/40">
            playground
          </span>
          <h2 className="font-display font-bold text-2xl sm:text-3xl text-paper mt-2">
            Coba tanpa tulis kode
          </h2>
        </div>
        <div className="grid lg:grid-cols-2 gap-6">
          <KeyGenerator />
          <UploadConsole />
        </div>
      </section>

      {/* Quick start */}
      <section className="mx-auto max-w-6xl px-6 pb-24">
        <div className="mb-6">
          <span className="text-xs font-mono uppercase tracking-widest text-paper/40">
            quick start
          </span>
          <h2 className="font-display font-bold text-2xl sm:text-3xl text-paper mt-2">
            Atau langsung lewat terminal
          </h2>
        </div>
        <CodeBlock code={curlExample} label="curl" />
        <p className="mt-4 text-sm text-paper/50 font-mono">
          lihat contoh JavaScript, Python, dan referensi endpoint lengkap di{' '}
          <Link href="/docs" className="text-scan hover:underline">
            /docs
          </Link>
          .
        </p>
      </section>

      <footer className="border-t border-line">
        <div className="mx-auto max-w-6xl px-6 py-8 flex flex-col sm:flex-row justify-between gap-3 text-xs font-mono text-paper/40">
          <span>MediaHost — MIT licensed, self-hosted media uploader.</span>
          <span>built for user tercinta · we love alip dakfys</span>
        </div>
      </footer>
    </main>
  );
}
