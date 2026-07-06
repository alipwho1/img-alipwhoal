import Navbar from '@/components/Navbar';
import CodeBlock from '@/components/CodeBlock';

const sections = [
  { id: 'intro', label: 'Pengantar' },
  { id: 'auth', label: 'Autentikasi' },
  { id: 'generate-key', label: 'POST /api/keys/generate' },
  { id: 'upload', label: 'POST /api/upload' },
  { id: 'list-files', label: 'GET /api/files' },
  { id: 'errors', label: 'Kode error' },
  { id: 'deploy', label: 'Deploy sendiri' },
];

const genKeyCurl = `curl -X POST https://your-app.vercel.app/api/keys/generate \\
  -H "Content-Type: application/json" \\
  -d '{"label": "my-app"}'`;

const genKeyResponse = `{
  "success": true,
  "data": {
    "key": "ap_9f2c1a7e4b5d6c8f0a1b2c3d_alipjoestar",
    "label": "my-app",
    "createdAt": "2026-07-06T09:12:00.000Z",
    "uploadCount": 0
  }
}`;

const uploadCurl = `curl -X POST https://your-app.vercel.app/api/upload \\
  -H "Authorization: Bearer ap_xxx_alipjoestar" \\
  -F "file=@video.mp4"`;

const uploadJs = `const form = new FormData();
form.append("file", fileInput.files[0]);

const res = await fetch("https://your-app.vercel.app/api/upload", {
  method: "POST",
  headers: { Authorization: "Bearer ap_xxx_alipjoestar" },
  body: form,
});

const { data } = await res.json();
console.log(data.url); // link yang bisa diakses publik`;

const uploadPython = `import requests

url = "https://your-app.vercel.app/api/upload"
headers = {"Authorization": "Bearer ap_xxx_alipjoestar"}
files = {"file": open("photo.jpg", "rb")}

res = requests.post(url, headers=headers, files=files)
print(res.json()["data"]["url"])`;

const uploadResponse = `{
  "success": true,
  "data": {
    "url": "https://xyz.public.blob.vercel-storage.com/1720000000-a1b2c3.jpg",
    "filename": "1720000000-a1b2c3.jpg",
    "originalName": "photo.jpg",
    "size": 482913,
    "type": "image/jpeg",
    "uploadedAt": "2026-07-06T09:14:02.000Z"
  }
}`;

const listFilesCurl = `curl https://your-app.vercel.app/api/files \\
  -H "Authorization: Bearer ap_xxx_alipjoestar"`;

const listFilesResponse = `{
  "success": true,
  "data": {
    "uploadCount": 2,
    "files": [
      {
        "url": "https://xyz.public.blob.vercel-storage.com/....jpg",
        "filename": "1720000000-a1b2c3.jpg",
        "originalName": "photo.jpg",
        "size": 482913,
        "type": "image/jpeg",
        "uploadedAt": "2026-07-06T09:14:02.000Z"
      }
    ]
  }
}`;

const errorExample = `{
  "success": false,
  "error": "API key tidak valid."
}`;

const envExample = `# .env.local — isi otomatis saat kamu menghubungkan
# Vercel Blob & Vercel KV dari dashboard Storage

BLOB_READ_WRITE_TOKEN=
KV_REST_API_URL=
KV_REST_API_TOKEN=
KV_REST_API_READ_ONLY_TOKEN=
KV_URL=`;

function Th({ children }: { children: React.ReactNode }) {
  return (
    <th className="text-left text-xs font-mono uppercase tracking-wider text-paper/40 pb-2 pr-4">
      {children}
    </th>
  );
}
function Td({ children }: { children: React.ReactNode }) {
  return <td className="text-sm text-paper/70 py-2 pr-4 align-top">{children}</td>;
}

export default function DocsPage() {
  return (
    <main className="min-h-screen">
      <Navbar />
      <div className="mx-auto max-w-6xl px-6 grid lg:grid-cols-[220px_1fr] gap-10 py-12">
        {/* Sidebar */}
        <aside className="hidden lg:block">
          <nav className="sticky top-24 flex flex-col gap-1 text-sm font-mono">
            {sections.map((s) => (
              <a
                key={s.id}
                href={`#${s.id}`}
                className="text-paper/50 hover:text-scan transition-colors py-1"
              >
                {s.label}
              </a>
            ))}
          </nav>
        </aside>

        {/* Content */}
        <div className="min-w-0 space-y-16">
          <section id="intro" className="scroll-mt-24">
            <span className="text-xs font-mono uppercase tracking-widest text-paper/40">
              dokumentasi
            </span>
            <h1 className="font-display font-bold text-3xl sm:text-4xl text-paper mt-2 mb-4">
              MediaHost API Reference
            </h1>
            <p className="text-paper/60 leading-relaxed max-w-2xl">
              MediaHost punya tiga endpoint: satu untuk menerbitkan API key,
              satu untuk mengunggah file, dan satu untuk melihat riwayat
              unggahan sebuah key. Semua respons berbentuk JSON dengan field{' '}
              <code className="text-scan">success</code> yang menandakan
              apakah permintaan berhasil.
            </p>
          </section>

          <section id="auth" className="scroll-mt-24">
            <h2 className="font-display font-bold text-2xl text-paper mb-3">
              Autentikasi
            </h2>
            <p className="text-paper/60 leading-relaxed max-w-2xl mb-4">
              Endpoint upload dan list files butuh API key. Kirim lewat header{' '}
              <code className="text-scan">Authorization: Bearer &lt;key&gt;</code>{' '}
              atau header alternatif <code className="text-scan">x-api-key</code>.
              Key dibuat lewat endpoint generate — tidak ada proses pendaftaran
              akun.
            </p>
          </section>

          <section id="generate-key" className="scroll-mt-24">
            <div className="flex items-center gap-2 mb-3">
              <span className="text-xs font-mono px-2 py-0.5 rounded bg-sage/20 text-sage">
                POST
              </span>
              <h2 className="font-display font-bold text-xl text-paper">
                /api/keys/generate
              </h2>
            </div>
            <p className="text-paper/60 leading-relaxed max-w-2xl mb-4">
              Menerbitkan API key baru. Body opsional{' '}
              <code className="text-scan">label</code> untuk menandai key ini
              dipakai untuk apa. Setiap key yang dihasilkan selalu diakhiri
              dengan <code className="text-scan">_alipjoestar</code>.
            </p>
            <div className="space-y-3">
              <CodeBlock code={genKeyCurl} label="request" />
              <CodeBlock code={genKeyResponse} language="json" label="response · 200" />
            </div>
          </section>

          <section id="upload" className="scroll-mt-24">
            <div className="flex items-center gap-2 mb-3">
              <span className="text-xs font-mono px-2 py-0.5 rounded bg-sage/20 text-sage">
                POST
              </span>
              <h2 className="font-display font-bold text-xl text-paper">
                /api/upload
              </h2>
            </div>
            <p className="text-paper/60 leading-relaxed max-w-2xl mb-4">
              Menerima file lewat <code className="text-scan">multipart/form-data</code>{' '}
              pada field <code className="text-scan">file</code>. Menerima
              tipe <code className="text-scan">image/*</code> dan{' '}
              <code className="text-scan">video/*</code>, maksimal 100MB.
              Mengembalikan URL publik yang langsung bisa diakses.
            </p>

            <table className="w-full mb-6">
              <thead>
                <tr>
                  <Th>Field</Th>
                  <Th>Tipe</Th>
                  <Th>Keterangan</Th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <Td><code>file</code></Td>
                  <Td>File</Td>
                  <Td>File gambar/video yang akan diunggah</Td>
                </tr>
              </tbody>
            </table>

            <div className="space-y-3 mb-3">
              <CodeBlock code={uploadCurl} label="curl" />
              <CodeBlock code={uploadJs} language="javascript" label="javascript" />
              <CodeBlock code={uploadPython} language="python" label="python" />
              <CodeBlock code={uploadResponse} language="json" label="response · 200" />
            </div>
          </section>

          <section id="list-files" className="scroll-mt-24">
            <div className="flex items-center gap-2 mb-3">
              <span className="text-xs font-mono px-2 py-0.5 rounded bg-scan/20 text-scan">
                GET
              </span>
              <h2 className="font-display font-bold text-xl text-paper">
                /api/files
              </h2>
            </div>
            <p className="text-paper/60 leading-relaxed max-w-2xl mb-4">
              Mengembalikan riwayat file yang pernah diunggah dengan API key
              tersebut (maksimal 100 entri terbaru).
            </p>
            <div className="space-y-3">
              <CodeBlock code={listFilesCurl} label="request" />
              <CodeBlock code={listFilesResponse} language="json" label="response · 200" />
            </div>
          </section>

          <section id="errors" className="scroll-mt-24">
            <h2 className="font-display font-bold text-2xl text-paper mb-3">
              Kode error
            </h2>
            <table className="w-full mb-4">
              <thead>
                <tr>
                  <Th>Status</Th>
                  <Th>Arti</Th>
                </tr>
              </thead>
              <tbody>
                <tr><Td>400</Td><Td>Field file kosong atau tipe file tidak didukung</Td></tr>
                <tr><Td>401</Td><Td>Header API key tidak dikirim</Td></tr>
                <tr><Td>403</Td><Td>API key tidak dikenali / tidak valid</Td></tr>
                <tr><Td>413</Td><Td>Ukuran file melebihi 100MB</Td></tr>
                <tr><Td>500</Td><Td>Storage belum terhubung dengan benar di server</Td></tr>
              </tbody>
            </table>
            <CodeBlock code={errorExample} language="json" label="contoh error" />
          </section>

          <section id="deploy" className="scroll-mt-24">
            <h2 className="font-display font-bold text-2xl text-paper mb-3">
              Deploy instance sendiri
            </h2>
            <ol className="list-decimal list-inside space-y-2 text-paper/70 text-sm mb-5">
              <li>Fork atau clone repository ini ke akun GitHub kamu.</li>
              <li>Import project ke Vercel (New Project → pilih repo).</li>
              <li>
                Di tab <span className="text-paper">Storage</span>, tambahkan{' '}
                <span className="text-paper">Blob</span> dan{' '}
                <span className="text-paper">KV</span> — Vercel otomatis
                mengisi environment variable yang dibutuhkan.
              </li>
              <li>Deploy. Selesai — instance kamu sudah live dan siap menerbitkan API key.</li>
            </ol>
            <CodeBlock code={envExample} label=".env.local" />
            <p className="text-sm text-paper/50 mt-4">
              Lihat file <code className="text-scan">README.md</code> di
              repository untuk panduan menjalankan secara lokal.
            </p>
          </section>
        </div>
      </div>
    </main>
  );
}
