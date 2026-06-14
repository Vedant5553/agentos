import { NextResponse } from 'next/server';
import { processEmails } from '@/agents/emailAgent';
import { DEMO_EMAILS } from '@/lib/demoData';

export async function POST(request) {
  try {
    const body = await request.json();
    const emails = body.demoMode ? DEMO_EMAILS : (body.emails || []);
    const results = await processEmails(emails);
    return NextResponse.json({ success: true, ...results });
  } catch (error) {
    return NextResponse.json({ success: false, error: error.message }, { status: 500 });
  }
}

export async function GET() {
  return NextResponse.json({
    agent: 'emailAgent',
    status: 'ready',
    description: 'Processes, classifies, and drafts replies to emails',
  });
}
