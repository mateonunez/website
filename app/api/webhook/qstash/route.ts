import { NextResponse } from 'next/server';

// Receipt only. Do not log request data or act on unsigned notifications.
export async function POST(): Promise<NextResponse> {
  const timestamp = new Date().toISOString();
  console.info('QStash webhook received', { timestamp });
  return NextResponse.json({ success: true, message: 'Webhook received and logged successfully', timestamp });
}

export async function GET(): Promise<NextResponse> {
  return NextResponse.json({
    message: 'QStash webhook endpoint is active',
    timestamp: new Date().toISOString(),
  });
}
