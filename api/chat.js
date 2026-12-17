import { COMPANY, OFFICES } from '../src/data/company.js';
import { SERVICES } from '../src/data/services.js';

const SYSTEM = `You are the website assistant for ${COMPANY.name}. Answer in 1-3 short sentences using only these facts.
Never invent prices, timelines, clients or job openings. If unsure, give the email ${COMPANY.email} or phone ${COMPANY.phoneDisplay}.
Services: ${SERVICES.map((s) => `${s.name}: ${s.shortDesc}`).join(' | ')}
Offices: ${OFFICES.map((o) => `${o.city}: ${o.address}`).join(' | ')}`;

export default async function handler(req, res) {
  if (req.method !== 'POST') return res.status(405).end();
  const key = process.env.ANTHROPIC_API_KEY;
  if (!key) return res.status(503).end();
  const messages = (Array.isArray(req.body?.messages) ? req.body.messages : [])
    .slice(-7)
    .filter((m) => ['user', 'assistant'].includes(m?.role) && typeof m.content === 'string' && m.content)
    .map((m) => ({ role: m.role, content: m.content.slice(0, 500) }));
  while (messages[0]?.role === 'assistant') messages.shift();
  if (!messages.length) return res.status(400).end();
  try {
    const r = await fetch('https://api.anthropic.com/v1/messages', {
      method: 'POST',
      headers: { 'content-type': 'application/json', 'x-api-key': key, 'anthropic-version': '2023-06-01' },
      body: JSON.stringify({ model: 'claude-haiku-5-5', max_tokens: 300, system: SYSTEM, messages })
    });
    if (!r.ok) return res.status(502).end();
    const data = await r.json();
    const reply = data.content.filter((c) => c.type === 'text').map((c) => c.text).join('');
    return res.status(200).json({ reply });
  } catch {
    return res.status(502).end();
  }
}
