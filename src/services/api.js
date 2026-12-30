import { buildSystemPrompt, buildUserPrompt } from './prompts';
import { buildMockOutput } from './mockGenerator';

function normalizeBaseUrl(rawUrl) {
  const trimmed = (rawUrl || '').trim().replace(/\/+$/, '');
  if (!trimmed) return '';
  return trimmed;
}

function buildChatEndpoint(baseUrl) {
  const normalized = normalizeBaseUrl(baseUrl);
  if (!normalized) return '';
  if (normalized.endsWith('/chat/completions')) return normalized;
  return `${normalized}/chat/completions`;
}

export async function generateContent({ settings, type, topic, duration, tone, extraNotes }) {
  const endpoint = buildChatEndpoint(settings.baseUrl);
  const apiKey = (settings.apiKey || '').trim();
  const model = (settings.model || 'gpt-4o-mini').trim();

  const canCallLive = Boolean(endpoint && apiKey) && !settings.demoMode;

  if (!canCallLive) {
    // Realistic brief delay so the mobile UI feels responsive and alive
    await new Promise((r) => setTimeout(r, 650));
    const text = buildMockOutput({ type, topic, duration, tone, extraNotes });
    return {
      text,
      source: 'demo',
      model: 'demo-local',
    };
  }

  const systemPrompt = buildSystemPrompt(settings);
  const userPrompt = buildUserPrompt({ type, topic, duration, tone, extraNotes });

  const response = await fetch(endpoint, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${apiKey}`,
    },
    body: JSON.stringify({
      model,
      messages: [
        { role: 'system', content: systemPrompt },
        { role: 'user', content: userPrompt },
      ],
      temperature: 0.75,
    }),
  });

  if (!response.ok) {
    let errorDetail = `HTTP ${response.status}`;
    try {
      const errJson = await response.json();
      const msg = errJson?.error?.message || errJson?.message;
      if (msg) errorDetail += `: ${msg}`;
    } catch {
      const text = await response.text().catch(() => '');
      if (text) errorDetail += `: ${text.slice(0, 160)}`;
    }
    throw new Error(errorDetail);
  }

  const data = await response.json();
  const text =
    data?.choices?.[0]?.message?.content ||
    data?.choices?.[0]?.text ||
    data?.output_text ||
    '';

  if (!text) {
    throw new Error('API yanıtında içerik bulunamadı. Model veya endpoint formatını kontrol edin.');
  }

  return {
    text: text.trim(),
    source: 'live',
    model,
  };
}

export async function testApiConnection(settings) {
  const endpoint = buildChatEndpoint(settings.baseUrl);
  const apiKey = (settings.apiKey || '').trim();
  const model = (settings.model || 'gpt-4o-mini').trim();

  if (!endpoint) {
    return { ok: false, message: 'Önce geçerli bir Base URL girin (örn. https://api.openai.com/v1).' };
  }
  if (!apiKey) {
    return { ok: false, message: 'API anahtarı boş olamaz.' };
  }

  const start = performance.now();
  try {
    const response = await fetch(endpoint, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${apiKey}`,
      },
      body: JSON.stringify({
        model,
        messages: [{ role: 'user', content: 'Sadece "OK" yaz.' }],
        max_tokens: 10,
      }),
    });

    const elapsed = Math.round(performance.now() - start);
    if (!response.ok) {
      let detail = '';
      try {
        const err = await response.json();
        detail = err?.error?.message || err?.message || '';
      } catch {
        detail = (await response.text().catch(() => '')).slice(0, 140);
      }
      return {
        ok: false,
        message: `Bağlantı başarısız (HTTP ${response.status})${detail ? `: ${detail}` : ''}`,
      };
    }

    return {
      ok: true,
      message: `Bağlantı başarılı! (${elapsed} ms • Model: ${model})`,
    };
  } catch (err) {
    return {
      ok: false,
      message: `Ağ / CORS hatası: ${err.message || 'Sunucuya ulaşılamadı.'}`,
    };
  }
}
