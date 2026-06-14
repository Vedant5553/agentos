import { NextResponse } from 'next/server';
import { processTasks } from '@/agents/taskAgent';
import { DEMO_TASKS } from '@/lib/demoData';

export async function POST(request) {
  try {
    const body = await request.json();
    const results = await processTasks(
      body.emailResults || null,
      body.calendarResults || null,
      body.demoMode ? DEMO_TASKS : (body.tasks || [])
    );
    return NextResponse.json({ success: true, ...results });
  } catch (error) {
    return NextResponse.json({ success: false, error: error.message }, { status: 500 });
  }
}

export async function GET() {
  return NextResponse.json({
    agent: 'taskAgent',
    status: 'ready',
    description: 'Creates, prioritizes, and organizes tasks from agent outputs',
  });
}
