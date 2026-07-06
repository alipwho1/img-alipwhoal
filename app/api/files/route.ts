import { NextResponse } from 'next/server';
import { extractApiKeyFromRequest, getApiKeyRecord, listFileRecords } from '@/lib/apikey';

export const runtime = 'nodejs';

export async function GET(req: Request) {
  const apiKey = extractApiKeyFromRequest(req);

  if (!apiKey) {
    return NextResponse.json(
      { success: false, error: 'API key dibutuhkan.' },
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

  const files = await listFileRecords(apiKey);

  return NextResponse.json({ success: true, data: { files, uploadCount: record.uploadCount } });
}
