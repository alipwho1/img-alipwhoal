# MediaHost

Open-source image & video uploader API. Kirim file, terima link publik yang
langsung bisa diakses. Self-host di Vercel dalam hitungan menit, tanpa
backend server terpisah.

- 🔑 **API key otomatis** — setiap key yang diterbitkan selalu diakhiri `_alipjoestar`
- 🖼️ **Image & video** — hingga 100MB per file
- ⚡ **Serverless** — jalan penuh di atas Vercel Functions + Vercel Blob + Vercel KV
- 🌐 **Open source** — MIT licensed, fork dan modifikasi sesuka hati
- 📖 **Dokumentasi bawaan** — halaman `/docs` dengan contoh curl, JS, dan Python

## Stack

| Bagian          | Teknologi                          |
| --------------- | ----------------------------------- |
| Framework       | Next.js 14 (App Router)             |
| Penyimpanan file| [Vercel Blob](https://vercel.com/docs/storage/vercel-blob) |
| Penyimpanan key | [Vercel KV](https://vercel.com/docs/storage/vercel-kv) (Redis) |
| Styling         | Tailwind CSS                        |
| Hosting         | Vercel                              |

## Deploy ke Vercel

1. **Fork** repo ini, lalu import ke [vercel.com/new](https://vercel.com/new).
2. Setelah project dibuat, buka tab **Storage**:
   - Tambahkan **Blob** → *Connect to Project*
   - Tambahkan **KV** → *Connect to Project*
   
   Vercel otomatis mengisi environment variable yang dibutuhkan
   (`BLOB_READ_WRITE_TOKEN`, `KV_REST_API_URL`, dst) — tidak perlu diisi manual.
3. Redeploy project (Vercel biasanya melakukan ini otomatis setelah storage terhubung).
4. Buka domain project kamu — instance MediaHost sudah live.

## Menjalankan secara lokal

```bash
git clone https://github.com/<username>/mediahost-api.git
cd mediahost-api
npm install
cp .env.example .env.local
```

Isi `.env.local` dengan kredensial Blob & KV dari dashboard Vercel project
kamu (Storage tab → masing-masing store → `.env.local` tab → copy semua).

```bash
npm run dev
```

Buka [http://localhost:3000](http://localhost:3000).

## Cara pakai API

### 1. Generate API key

```bash
curl -X POST https://your-app.vercel.app/api/keys/generate \
  -H "Content-Type: application/json" \
  -d '{"label": "my-app"}'
```

Key yang dihasilkan berbentuk `ap_<random>_alipjoestar`. Simpan baik-baik —
key hanya ditampilkan sekali saat dibuat.

### 2. Upload file

```bash
curl -X POST https://your-app.vercel.app/api/upload \
  -H "Authorization: Bearer ap_xxx_alipjoestar" \
  -F "file=@photo.jpg"
```

Response berisi `data.url` — link publik yang langsung bisa diakses/dibagikan.

### 3. Lihat riwayat upload

```bash
curl https://your-app.vercel.app/api/files \
  -H "Authorization: Bearer ap_xxx_alipjoestar"
```

Dokumentasi endpoint lengkap (request/response, kode error, contoh
JavaScript & Python) ada di halaman **`/docs`** pada instance yang sudah kamu
deploy.

## Struktur proyek

```
app/
  page.tsx                 → landing page + playground interaktif
  docs/page.tsx             → dokumentasi API
  api/keys/generate/route.ts → POST menerbitkan API key
  api/upload/route.ts        → POST upload file
  api/files/route.ts          → GET riwayat upload per key
components/                 → Navbar, CodeBlock, KeyGenerator, UploadConsole
lib/apikey.ts                → helper KV: generate/lookup key, catat file
```

## Batasan & ide pengembangan

- Belum ada rate limiting per key — tambahkan middleware jika dipakai publik.
- Belum ada penghapusan file/key lewat API — bisa ditambahkan lewat Vercel KV/Blob SDK.
- Belum ada dashboard login — API key generate bersifat terbuka (siapa saja bisa generate). Tambahkan proteksi (mis. captcha atau login) sebelum deploy untuk publik luas.

## Lisensi

MIT — lihat [LICENSE](./LICENSE).
