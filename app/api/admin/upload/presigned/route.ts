import { NextRequest, NextResponse } from 'next/server';
import { requireAdmin } from '@/lib/require-admin';
import { generatePresignedUploadUrl, getPublicUrl } from '@/lib/s3';

export const dynamic = 'force-dynamic';

export async function POST(req: NextRequest) {
  const session = await requireAdmin();
  if (!session) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  try {
    const { fileName, contentType } = await req.json();
    if (!fileName || !contentType) {
      return NextResponse.json({ error: 'fileName and contentType required' }, { status: 400 });
    }
    const { uploadUrl, cloud_storage_path } = await generatePresignedUploadUrl(fileName, contentType, true);
    const publicUrl = getPublicUrl(cloud_storage_path);
    return NextResponse.json({ uploadUrl, cloud_storage_path, publicUrl });
  } catch (e) {
    console.error('presigned error', e);
    return NextResponse.json({ error: 'Failed to create upload url' }, { status: 500 });
  }
}
