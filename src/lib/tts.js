const OpenAI = require('openai');

// Uses the same API key env as the chat AI.
const client = process.env.OPENAI_API_KEY ? new OpenAI({ apiKey: process.env.OPENAI_API_KEY }) : null;

/**
 * Synthesize speech with OpenAI TTS.
 * Returns an MP3 Buffer.
 */
async function ttsMp3(text, voice){
  if(!client) throw new Error('openai_not_configured');
  const input = String(text || '').trim();
  if(!input) throw new Error('empty_text');

  const v = String(voice || process.env.ANECTA_TTS_VOICE || 'verse').trim() || 'verse';
  const model = String(process.env.ANECTA_TTS_MODEL || 'gpt-4o-mini-tts');

  const resp = await client.audio.speech.create({
    model,
    voice: v,
    format: 'mp3',
    input,
  });

  const ab = await resp.arrayBuffer();
  return Buffer.from(ab);
}

module.exports = { ttsMp3 };
