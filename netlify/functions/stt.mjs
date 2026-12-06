// Khmer speech-to-text for masteraifilmkh.com/voice
// The page sends 16 kHz mono 16-bit PCM audio (base64). This function forwards it to
// Google Cloud Speech-to-Text (language km-KH) and returns the Khmer text.
// Needs one Netlify environment variable: GOOGLE_STT_KEY (a Google Cloud API key
// restricted to the Speech-to-Text API).

const ALLOWED = [/^https:\/\/(www\.)?masteraifilmkh\.com$/, /^https:\/\/[a-z0-9-]+\.netlify\.app$/];
const MAX_SECONDS = 58;               // Google's quick mode accepts up to 1 minute
const BYTES_PER_SECOND = 16000 * 2;   // 16 kHz, 16-bit, mono

const json = (status, body, origin) => new Response(JSON.stringify(body), {
  status,
  headers: {
    'Content-Type': 'application/json; charset=utf-8',
    'Access-Control-Allow-Origin': origin || 'https://masteraifilmkh.com',
    'Access-Control-Allow-Methods': 'POST, OPTIONS',
    'Access-Control-Allow-Headers': 'Content-Type',
    'Cache-Control': 'no-store'
  }
});

export default async (req) => {
  const origin = req.headers.get('origin') || '';
  const okOrigin = ALLOWED.some(r => r.test(origin)) ? origin : '';
  if (req.method === 'OPTIONS') return json(204, {}, okOrigin);
  if (req.method !== 'POST') return json(405, { error: 'method' }, okOrigin);
  if (!okOrigin) return json(403, { error: 'origin' }, okOrigin);

  const key = process.env.GOOGLE_STT_KEY;
  if (!key) return json(503, { error: 'not_configured' }, okOrigin);

  let body;
  try { body = await req.json(); } catch { return json(400, { error: 'bad_json' }, okOrigin); }
  const audio = typeof body.audio === 'string' ? body.audio : '';
  if (!audio || !/^[A-Za-z0-9+/=]+$/.test(audio)) return json(400, { error: 'no_audio' }, okOrigin);
  const bytes = Math.floor(audio.length * 3 / 4);
  if (bytes < BYTES_PER_SECOND / 4) return json(400, { error: 'too_short' }, okOrigin);
  if (bytes > BYTES_PER_SECOND * (MAX_SECONDS + 2)) return json(413, { error: 'too_long' }, okOrigin);

  const r = await fetch('https://speech.googleapis.com/v1/speech:recognize?key=' + encodeURIComponent(key), {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', 'Referer': 'https://masteraifilmkh.com/' },
    body: JSON.stringify({
      config: { encoding: 'LINEAR16', sampleRateHertz: 16000, audioChannelCount: 1, languageCode: 'km-KH', enableAutomaticPunctuation: true },
      audio: { content: audio }
    })
  });
  const data = await r.json().catch(() => ({}));
  if (!r.ok) {
    console.log('google error', r.status, JSON.stringify(data).slice(0, 500));
    return json(502, { error: 'google', status: r.status, message: (data.error && data.error.message) || '' }, okOrigin);
  }
  const text = (data.results || []).map(x => (x.alternatives && x.alternatives[0] && x.alternatives[0].transcript) || '').join(' ').trim();
  return json(200, { text }, okOrigin);
};

export const config = { path: '/api/stt' };
