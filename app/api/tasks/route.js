import { NextResponse } from 'next/server';
import { DEMO_TASKS } from '@/lib/demoData';

// Simulated DB persistence in memory for demo purposes
let tasksDb = [...DEMO_TASKS];

export async function GET() {
  return NextResponse.json({ success: true, tasks: tasksDb });
}

export async function POST(request) {
  try {
    const body = await request.json();
    const newTask = {
      id: crypto.randomUUID(),
      title: body.title,
      description: body.description || '',
      priority: Number(body.priority) || 1,
      deadline: body.deadline || new Date(Date.now() + 86400000).toISOString(),
      status: body.status || 'pending',
      subtasks: body.subtasks || [],
      recommendation: body.recommendation || 'schedule',
      aiNotes: body.aiNotes || 'Added via API',
      source: body.source || 'managerAgent',
      createdAt: new Date().toISOString()
    };

    tasksDb.unshift(newTask);
    return NextResponse.json({ success: true, task: newTask });
  } catch (error) {
    return NextResponse.json({ success: false, error: error.message }, { status: 500 });
  }
}

export async function PUT(request) {
  try {
    const body = await request.json();
    const { id, updates } = body;

    tasksDb = tasksDb.map(t => {
      if (t.id === id) {
        return { ...t, ...updates };
      }
      return t;
    });

    return NextResponse.json({ success: true, tasks: tasksDb });
  } catch (error) {
    return NextResponse.json({ success: false, error: error.message }, { status: 500 });
  }
}
