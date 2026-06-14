import { NextResponse } from 'next/server';
import { textToSpeech } from '@/lib/tts';

export async function POST(request) {
  try {
    const body = await request.json();
    const { text } = body;

    if (!text) {
      return NextResponse.json({ success: false, error: 'Text is required' }, { status: 400 });
    }

    if (!process.env.GOOGLE_TTS_API_KEY || process.env.GOOGLE_TTS_API_KEY === 'your_key_here') {
      // Return a simulated success or message if credentials not configured
      return NextResponse.json({
        success: true,
        message: 'Simulated TTS voice content (API key not set)',
        audioContent: null
      });
    }

    const audioContent = await textToSpeech(text);
    return NextResponse.json({ success: true, audioContent });
  } catch (error) {
    return NextResponse.json({ success: false, error: error.message }, { status: 500 });
  }
}
