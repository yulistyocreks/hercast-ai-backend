import 'dotenv/config';
import express from 'express';
import helmet from 'helmet';
import rateLimit from 'express-rate-limit';

const app = express();
app.use(helmet());
app.use(express.json({ limit: '16kb' }));
app.use(rateLimit({ windowMs: 60_000, limit: 20, standardHeaders: 'draft-7', legacyHeaders: false }));

app.get('/health', (_req, res) => res.json({ ok: true, service: 'HERCAST AI backend' }));
app.get('/status', (_req, res) => res.json({ ok: true, service: 'HERCAST AI backend', apiKeyConfigured: Boolean(process.env.OPENROUTER_API_KEY) }));
app.post('/chat', async (req, res) => {
  const message = typeof req.body?.message === 'string' ? req.body.message.trim() : '';
  const language = req.body?.language === 'en' ? 'English' : 'Indonesian';
  if (!message || message.length > 4000) return res.status(400).json({ error: 'Pesan kosong atau terlalu panjang.' });
  if (!process.env.OPENROUTER_API_KEY) return res.status(503).json({ error: 'OPENROUTER_API_KEY belum dipasang di server.' });

  try {
    const upstream = await fetch('https://openrouter.ai/api/v1/chat/completions', {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${process.env.OPENROUTER_API_KEY}`,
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
    const data = await upstream.json();
    if (!upstream.ok) return res.status(upstream.status).json({ error: data?.error?.message || `OpenRouter request failed (HTTP ${upstream.status}).` });
    const reply = data?.choices?.[0]?.message?.content;
    if (typeof reply !== 'string' || !reply.trim()) return res.status(502).json({ error: 'AI tidak mengirim jawaban.' });
    res.json({ reply: reply.trim() });
  } catch (_error) {
    res.status(502).json({ error: 'Tidak dapat menghubungi OpenRouter.' });
  }
});

const port = Number(process.env.PORT || 3000);
app.listen(port, '0.0.0.0', () => console.log(`HERCAST backend listening on ${port}`));
