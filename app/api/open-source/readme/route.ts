import { NextResponse } from 'next/server';
import { getReadme } from '@/lib/github';

export async function GET(): Promise<NextResponse> {
  const readme = await getReadme().catch(() => null);
  if (!readme) {
    return NextResponse.json({ error: 'GitHub not available' }, { status: 503 });
  }

  return NextResponse.json({ readme });
}
