import { kv } from '@vercel/kv';
import { randomBytes } from 'crypto';

// Every generated key is suffixed with this string, e.g.
// ap_9f2c1a...e4_alipjoestar
const KEY_SUFFIX = 'alipjoestar';
const KEY_PREFIX = 'ap';

export interface ApiKeyRecord {
  key: string;
  label: string;
  createdAt: string;
  uploadCount: number;
}

export interface FileRecord {
  url: string;
  filename: string;
  originalName: string;
  size: number;
  type: string;
  uploadedAt: string;
}

function generateRawKey(): string {
  const random = randomBytes(20).toString('hex');
  return `${KEY_PREFIX}_${random}_${KEY_SUFFIX}`;
}

export async function createApiKey(label?: string): Promise<ApiKeyRecord> {
  const key = generateRawKey();
  const record: ApiKeyRecord = {
    key,
    label: label?.trim() || 'default',
    createdAt: new Date().toISOString(),
    uploadCount: 0,
  };

  await kv.set(`apikey:${key}`, record);
  return record;
}

export async function getApiKeyRecord(key: string): Promise<ApiKeyRecord | null> {
  if (!key) return null;
  const record = await kv.get<ApiKeyRecord>(`apikey:${key}`);
  return record ?? null;
}

export async function incrementUploadCount(key: string): Promise<void> {
  const record = await getApiKeyRecord(key);
  if (!record) return;
  record.uploadCount += 1;
  await kv.set(`apikey:${key}`, record);
}

export async function addFileRecord(key: string, file: FileRecord): Promise<void> {
  await kv.lpush(`files:${key}`, JSON.stringify(file));
  await kv.ltrim(`files:${key}`, 0, 199); // keep the last 200 uploads per key
}

export async function listFileRecords(key: string): Promise<FileRecord[]> {
  const raw = await kv.lrange(`files:${key}`, 0, 99);
  return raw.map((item) => (typeof item === 'string' ? JSON.parse(item) : item));
}

export function extractApiKeyFromRequest(req: Request): string | null {
  const auth = req.headers.get('authorization');
  if (auth?.toLowerCase().startsWith('bearer ')) {
    return auth.slice(7).trim();
  }
  const header = req.headers.get('x-api-key');
  if (header) return header.trim();
  return null;
}

export function isWellFormedKey(key: string): boolean {
  return key.startsWith(`${KEY_PREFIX}_`) && key.endsWith(`_${KEY_SUFFIX}`);
}
