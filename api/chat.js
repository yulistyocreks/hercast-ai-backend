export default async function handler(req, res) {
  if (req.method !== 'POST') {
    res.setHeader('Allow', 'POST');
    return res.status(405).json({ error: 'Gunakan metode POST.' });
  }

  const message = typeof req.body?.message === 'string' ? req.body.message.trim() : '';
  const language = req.body?.language === 'en' ? 'English' : 'Indonesian';
  if (!message || message.length > 4000) {
    return res.status(400).json({ error: 'Pesan kosong atau terlalu panjang.' });
  }

  const apiKey = process.env.OPENROUTER_API_KEY;
  if (!apiKey) {
    return res.status(503).json({ error: 'OPENROUTER_API_KEY belum dipasang di Vercel.' });
  }

  try {
    const upstream = await fetch('https://openrouter.ai/api/v1/chat/completions', {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${apiKey}`,
        'Content-Type': 'application/json',
        'X-OpenRouter-Title': 'HERCAST AI'
      },
      body: JSON.stringify({
        model: process.env.OPENROUTER_MODEL || 'openrouter/free',
        messages: [
          { role: 'system', content: `You are HERCAST AI, a friendly female esports caster assistant. Reply in ${language}. Be energetic but concise. For game-screen OCR, only describe what the supplied text supports; never invent events.` },
          { role: 'user', content: message }
        ],
        temperature: 0.7,
        max_tokens: 220
      })
    });

    const data = await upstream.json().catch(() => ({}));
    if (!upstream.ok) {
      return res.status(upstream.status).json({
        error: data?.error?.message || `OpenRouter request failed (HTTP ${upstream.status}).`
      });
    }
    const reply = data?.choices?.[0]?.message?.content;
    if (typeof reply !== 'string' || !reply.trim()) {
      return res.status(502).json({ error: 'AI tidak mengirim jawaban.' });
    }
    return res.status(200).json({ reply: reply.trim() });
  } catch (_error) {
    return res.status(502).json({ error: 'Tidak dapat menghubungi OpenRouter.' });
  }
}
