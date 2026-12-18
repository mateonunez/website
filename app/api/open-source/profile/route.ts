import { NextResponse } from 'next/server';
import { getProfile } from '@/lib/github';
import { normalizeGitHubProfile } from '@/lib/utils/normalizers/normalizeGithub';

export async function GET(): Promise<NextResponse> {
  const profile = await getProfile().catch(() => null);
  if (!profile) {
    return NextResponse.json({ error: 'GitHub not available' }, { status: 503 });
  }
  const profileNormalized = normalizeGitHubProfile(profile);

  return NextResponse.json(profileNormalized);
}
