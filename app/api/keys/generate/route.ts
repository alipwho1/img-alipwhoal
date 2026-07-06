import { NextResponse } from 'next/server';
import { createApiKey } from '@/lib/apikey';

export const runtime = 'nodejs';

export async function POST(req: Request) {
  try {
    const body = await req.json().catch(() => ({} as { label?: string }));
    const label = typeof body?.label === 'string' ? body.label.slice(0, 60) : undefined;

    const record = await createApiKey(label);

    return NextResponse.json({
      success: true,
      data: record,
      message: 'Simpan API key ini baik-baik — key tidak ditampilkan lagi setelah ini.',
    });
  } catch (err) {
    console.error('[keys/generate]', err);
    return NextResponse.json(
      {
        success: false,
        error: 'Gagal membuat API key. Pastikan Vercel KV sudah terhubung ke project ini.',
      },
      { status: 500 },
    );
  }
}
