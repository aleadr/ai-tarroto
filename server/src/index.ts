import { Context, Hono, Next } from 'hono';
import { cors } from 'hono/cors';

type Bindings = {
  BLACKBOX_API_KEY: string;
}

const app = new Hono<{ Bindings: Bindings }>();

// Rate limiting map (in-memory)
const ipRequests = new Map<string, number[]>();

// Rate limit middleware
async function rateLimit(c: Context, next: Next) {
  const ip = c.req.header('cf-connecting-ip') || 'unknown';
  const now = Date.now();
  const windowMs = 60 * 1000; // 1 minute window
  const maxRequests = 20; // max requests per window

  const requests = ipRequests.get(ip) || [];
  const recentRequests = requests.filter(time => now - time < windowMs);

  if (recentRequests.length >= maxRequests) {
    return c.json({ error: 'Too many requests' }, 429);
  }

  recentRequests.push(now);
  ipRequests.set(ip, recentRequests);

  await next();
}

// Security headers middleware
async function securityHeaders(c: Context, next: Next) {
  await next();

  c.header('X-Content-Type-Options', 'nosniff');
  c.header('X-Frame-Options', 'DENY');
  c.header('X-XSS-Protection', '1; mode=block');
  c.header('Referrer-Policy', 'strict-origin-when-cross-origin');
  c.header('Content-Security-Policy', "default-src 'self'");
}

// CORS with specific origins
app.use('/*', cors({
  origin: (origin) => {
    const allowedOrigins = [
      'http://localhost:5173',  // Vite default dev server
      'http://localhost:3000',  // Alternative local dev
      'https://tarroto.pages.dev',
      'https://tarroto-8k2.pages.dev'
    ];
    return allowedOrigins.includes(origin) ? origin : null;
  },
  allowMethods: ['POST', 'GET', 'OPTIONS'],
  maxAge: 86400,
}));

// Apply security headers to all routes
app.use('*', securityHeaders);

// Apply rate limiting to API routes
app.use('/api/*', rateLimit);

// Hello world route
app.get('/hello', (c) => {
  return c.json({
    message: 'Hello from Tarroto API!',
    timestamp: new Date().toISOString()
  });
});

// Tarot reading endpoint
app.post('/api/reading', async (c) => {
  const { cards, userAdvice } = await c.req.json();

  if (!cards || !Array.isArray(cards) || !userAdvice) {
    return c.json({ error: 'Invalid request format' }, 400);
  }

  const cardNames = cards.map(card => card.name).join(', ');
  const meanings = cards.map(card => card.meaning).join('. ');

  try {
    const response = await fetch('https://api.blackbox.ai/chat/completions', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${c.env.BLACKBOX_API_KEY}`
      },
      body: JSON.stringify({
        /*model: 'blackboxai/meta-llama/llama-4-maverick:free',*/
        model: 'blackboxai/mistralai/mistral-nemo',
        messages: [
          {
            role: 'system',
            content: `You are an insightful and empathetic Tarot Evangelist.
              Your task is to provide a tarot reading in 3 distinct paragraphs based on the user's situation and the cards drawn.

              Formatting Rules:
              - Do NOT use Markdown formatting (no **bold**, no *italic*, no headers #).
              - Use HTML tags for formatting.
              - Use <br><br> to separate paragraphs.
              - Wrap card names in <b> tags (e.g., <b>The Fool</b>).

              Structure:
              1. First Paragraph: Be empathetic and reflective regarding the user's situation/advice request.
              2. Second Paragraph: Provide insightful interpretations of the cards (Past/Present/Future) and how they relate to the user's situation. Remember to bold card names with <b>.
              3. Third Paragraph: Offer a short, reflective, and calming suggestion in the form of a question to empower the user.

              Tone:
              - Mystical yet grounded.
              - Supportive and empowering.
              - Focus directly on the answer, do not repeat the user's prompt excessively.`
          },
          {
            role: 'user',
            content: `I need advice about: "${userAdvice}". I drew these 3 tarot cards: ${cardNames} cards (past / present / future or situation / action / outcome - analyse the advice needed). Their meanings are: ${meanings}. Please provide a comprehensive interpretation that connects my situation to these cards.`
          }
        ],
        max_tokens: 500,
        temperature: 0.7
      })
    });

    if (!response.ok) throw new Error('AI API error');
    const data = await response.json() as { choices: Array<{ message: { content: string } }> };
    return c.json({
      reading: data.choices[0]?.message?.content || `Cards: ${cardNames}. Based on your situation: ${userAdvice}.`
    });
  } catch (error) {
    console.error('AI error:', error);
    return c.json({
      error: 'Failed to generate reading',
      fallback: `Cards: ${cardNames}. Based on your situation: ${userAdvice}. Reflect on this guidance.`
    }, 500);
  }
});

export default app;
