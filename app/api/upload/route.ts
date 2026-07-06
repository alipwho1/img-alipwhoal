import { NextResponse } from 'next/server';
import { put } from '@vercel/blob';
import {
  addFileRecord,
  extractApiKeyFromRequest,
  getApiKeyRecord,
  incrementUploadCount,
} from '@/lib/apikey';

export const runtime = 'nodejs';

const ALLOWED_PREFIXES = ['image/', 'video/'];
const MAX_SIZE_BYTES = 100 * 1024 * 1024; // 100 MB

export async function POST(req: Request) {
  const apiKey = extractApiKeyFromRequest(req);

  if (!apiKey) {
    return NextResponse.json(
      {
        success: false,
        error:
          'API key dibutuhkan. Kirim lewat header "Authorization: Bearer <key>" atau "x-api-key: <key>".',
      },
      { status: 401 },
    );
  }

  const record = await getApiKeyRecord(apiKey);
  if (!record) {
    return NextResponse.json(
      { success: false, error: 'API key tidak valid.' },
      { status: 403 },
    );
  }

  let formData: FormData;
  try {
    formData = await req.formData();
  } catch {
    return NextResponse.json(
      { success: false, error: 'Body harus berupa multipart/form-data.' },
      { status: 400 },
    );
  }

  const file = formData.get('file');

  if (!file || !(file instanceof File)) {
    return NextResponse.json(
      { success: false, error: 'Field "file" tidak ditemukan pada form-data.' },
      { status: 400 },
    );
  }

  if (!ALLOWED_PREFIXES.some((prefix) => file.type.startsWith(prefix))) {
    return NextResponse.json(
      { success: false, error: 'Tipe file tidak didukung. Hanya image/* dan video/* yang diperbolehkan.' },
      { status: 400 },
    );
  }

  if (file.size > MAX_SIZE_BYTES) {
    return NextResponse.json(
      { success: false, error: 'File terlalu besar. Maksimal 100MB per file.' },
      { status: 413 },
    );
  }

  const extension = file.name.includes('.') ? file.name.split('.').pop() : undefined;
  const safeExt = extension ? `.${extension.replace(/[^a-zA-Z0-9]/g, '').slice(0, 10)}` : '';
  const filename = `${Date.now()}-${Math.random().toString(36).slice(2, 8)}${safeExt}`;

  try {
    const blob = await put(filename, file, {
      access: 'public',
      contentType: file.type,
    });

    const fileRecord = {
      url: blob.url,
      filename,
      originalName: file.name,
      size: file.size,
      type: file.type,
      uploadedAt: new Date().toISOString(),
    };

    await incrementUploadCount(apiKey);
    await addFileRecord(apiKey, fileRecord);

    return NextResponse.json({ success: true, data: fileRecord });
  } catch (err) {
    console.error('[upload]', err);
    return NextResponse.json(
      {
        success: false,
        error: 'Upload gagal. Pastikan Vercel Blob storage sudah terhubung ke project ini.',
      },
      { status: 500 },
    );
  }
}
