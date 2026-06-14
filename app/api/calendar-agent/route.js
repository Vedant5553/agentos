import { NextResponse } from 'next/server';
import { processCalendar } from '@/agents/calendarAgent';
import { DEMO_EVENTS } from '@/lib/demoData';

export async function POST(request) {
  try {
    const body = await request.json();
    const events = body.demoMode ? DEMO_EVENTS : (body.events || []);
    const results = await processCalendar(events);
    return NextResponse.json({ success: true, ...results });
  } catch (error) {
    return NextResponse.json({ success: false, error: error.message }, { status: 500 });
  }
}

export async function GET() {
  return NextResponse.json({
    agent: 'calendarAgent',
    status: 'ready',
    description: 'Analyzes calendar, detects conflicts, suggests optimizations',
  });
}
