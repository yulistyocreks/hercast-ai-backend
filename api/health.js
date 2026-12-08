export default function handler(_req, res) {
  res.status(200).json({
    ok: true,
    service: 'HERCAST AI backend',
    apiKeyConfigured: Boolean(process.env.OPENROUTER_API_KEY)
  });
}
