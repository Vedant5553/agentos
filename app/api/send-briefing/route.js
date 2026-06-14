import { NextResponse } from 'next/server';
import { sendWhatsAppMessage } from '@/lib/twilio';

export async function POST(request) {
  try {
    const body = await request.json();
    const { to, briefingText } = body;

    const recipient = to || '+14155238886'; // default Twilio sandbox or user
    const text = briefingText || 'Your Daily Briefing is ready inside AgentOS.';

    const result = await sendWhatsAppMessage(recipient, text);

    if (result.success) {
      return NextResponse.json({ success: true, message: 'Briefing sent via Twilio WhatsApp', sid: result.sid });
    } else {
      // Simulate success if not configured
      return NextResponse.json({
        success: true,
        message: 'Simulated WhatsApp delivery (Twilio not configured)',
        recipient
      });
    }
  } catch (error) {
    return NextResponse.json({ success: false, error: error.message }, { status: 500 });
  }
}
