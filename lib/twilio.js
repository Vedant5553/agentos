/**
 * Twilio WhatsApp messaging utility
 * Note: Requires twilio npm package. Uses lazy initialization to avoid
 * errors when credentials aren't set (demo mode).
 */

let twilioClient = null;

function getTwilioClient() {
  if (!twilioClient) {
    try {
      const twilio = require('twilio');
      twilioClient = twilio(
        process.env.TWILIO_ACCOUNT_SID,
        process.env.TWILIO_AUTH_TOKEN
      );
    } catch (e) {
      console.error('Twilio initialization failed:', e.message);
      return null;
    }
  }
  return twilioClient;
}

/**
 * Send a WhatsApp message via Twilio
 */
export async function sendWhatsAppMessage(to, body) {
  const client = getTwilioClient();
  if (!client) {
    console.warn('Twilio not configured, skipping WhatsApp message');
    return { success: false, error: 'Twilio not configured' };
  }

  try {
    const message = await client.messages.create({
      body,
      from: process.env.TWILIO_WHATSAPP_NUMBER,
      to: `whatsapp:${to}`,
    });
    return { success: true, sid: message.sid };
  } catch (error) {
    console.error('WhatsApp send error:', error.message);
    return { success: false, error: error.message };
  }
}
