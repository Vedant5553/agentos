import axios from 'axios';

/**
 * Convert text to speech using Google Cloud TTS API
 */
export async function textToSpeech(text, languageCode = 'en-US', voiceName = 'en-US-Neural2-J') {
  try {
    const response = await axios.post(
      `https://texttospeech.googleapis.com/v1/text:synthesize?key=${process.env.GOOGLE_TTS_API_KEY}`,
      {
        input: { text },
        voice: {
          languageCode,
          name: voiceName,
          ssmlGender: 'MALE',
        },
        audioConfig: {
          audioEncoding: 'MP3',
          speakingRate: 1.0,
          pitch: 0,
        },
      }
    );

    return response.data.audioContent; // base64 encoded audio
  } catch (error) {
    console.error('TTS error:', error.response?.data || error.message);
    throw new Error(`TTS error: ${error.message}`);
  }
}
