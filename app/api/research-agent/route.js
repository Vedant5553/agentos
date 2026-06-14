import { NextResponse } from 'next/server';
import { conductResearch } from '@/agents/researchAgent';

export async function POST(request) {
  try {
    const body = await request.json();
    const query = body.query;
    if (!query) {
      return NextResponse.json({ success: false, error: 'Query is required' }, { status: 400 });
    }
    const results = await conductResearch(query);
    return NextResponse.json({ success: true, ...results });
  } catch (error) {
    return NextResponse.json({ success: false, error: error.message }, { status: 500 });
  }
}

export async function GET() {
  return NextResponse.json({
    agent: 'researchAgent',
    status: 'ready',
    description: 'Conducts deep research on any topic with source analysis',
  });
}
