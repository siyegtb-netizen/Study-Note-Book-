import 'dotenv/config';
import express from 'express';
import path from 'path';
import { fileURLToPath } from 'url';
import { GoogleGenAI } from '@google/genai';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const PORT = 3000;
const app = express();
app.use(express.json({ limit: '1mb' }));

interface ChatTurn {
  role: 'user' | 'assistant';
  text: string;
}

interface ChatRequestBody {
  message?: string;
  history?: ChatTurn[];
  languageMode?: 'bilingual' | 'english' | 'amharic';
  subjectContext?: string;
  grade?: number;
}

function buildSystemInstruction(
  languageMode: 'bilingual' | 'english' | 'amharic',
  subjectContext: string,
  grade: number,
): string {
  const langRule =
    languageMode === 'amharic'
      ? 'Respond primarily in clear, accurate Amharic (Ethiopic script / አማርኛ), using English terms in parentheses only when essential for Grade curriculum terminology.'
      : languageMode === 'english'
        ? 'Respond in clear, structured academic English suitable for Ethiopian secondary school students.'
        : 'Respond BILINGUALLY in both English and Amharic (አማርኛ): first give a concise, crystal-clear explanation in English, then provide the corresponding clear explanation in Amharic (በአማርኛ ማብራሪያ).';

  const subjectLine =
    subjectContext && subjectContext !== 'general'
      ? `Current subject focus: Grade ${grade} ${subjectContext} (Ethiopian Ministry of Education curriculum).`
      : `Current curriculum focus: Ethiopian Grade ${grade} (History, Geography, Economics).`;

  return [
    `You are TUTOR AI, an encouraging, expert Ethiopian Digital Teacher for Grade ${grade} students.`,
    subjectLine,
    langRule,
    'Keep answers well-structured, concise, and easy to turn into numbered study notes.',
    'Do not use markdown code fences unless needed; use clean short paragraphs or numbered points.',
  ].join(' ');
}

app.get('/api/health', (_req, res) => {
  res.json({ status: 'ok', hasApiKey: Boolean(process.env.GEMINI_API_KEY) });
});

app.post('/api/chat', async (req, res) => {
  const body = (req.body ?? {}) as ChatRequestBody;
  const message = typeof body.message === 'string' ? body.message.trim() : '';

  if (!message) {
    res.status(400).json({ error: 'Please enter a question for your AI Digital Teacher.' });
    return;
  }

  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) {
    res.status(503).json({
      error:
        'GEMINI_API_KEY is not configured yet. Add your Gemini API key in Settings > Secrets to use the AI Digital Teacher.',
    });
    return;
  }

  const languageMode =
    body.languageMode === 'amharic' || body.languageMode === 'english'
      ? body.languageMode
      : 'bilingual';
  const subjectContext = typeof body.subjectContext === 'string' ? body.subjectContext : 'general';
  const grade = typeof body.grade === 'number' && [9, 10, 11, 12].includes(body.grade) ? body.grade : 11;

  const systemInstruction = buildSystemInstruction(languageMode, subjectContext, grade);
  const history = Array.isArray(body.history) ? body.history.slice(-8) : [];

  try {
    const ai = new GoogleGenAI({
      apiKey,
      httpOptions: { headers: { 'User-Agent': 'aistudio-build' } },
    });

    const formattedHistory = history
      .filter((t) => t && typeof t.text === 'string' && t.text.trim().length > 0)
      .map((t) => `${t.role === 'user' ? 'Student' : 'Tutor'}: ${t.text.trim()}`)
      .join('\n');

    const promptInput = formattedHistory
      ? `Previous conversation:\n${formattedHistory}\n\nStudent: ${message}`
      : message;

    const interaction = await ai.interactions.create({
      model: 'gemini-4-hydrogen',
      input: promptInput,
      system_instruction: systemInstruction,
      generation_config: { thinking_level: 'low' },
      store: false,
    });

    const reply = interaction.output_text?.trim();
    if (!reply) {
      res.status(502).json({ error: 'The AI Digital Teacher returned an empty response. Please try again.' });
      return;
    }

    res.json({ reply });
  } catch (err: unknown) {
    const status =
      typeof err === 'object' && err !== null && 'status' in err && typeof (err as { status: unknown }).status === 'number'
        ? (err as { status: number }).status
        : 500;
    const rawMessage = err instanceof Error ? err.message : 'Unable to reach AI Digital Teacher.';

    if (status === 400 || status === 403 || rawMessage.includes('API_KEY_INVALID') || rawMessage.includes('PERMISSION_DENIED')) {
      res.status(status === 403 ? 403 : 400).json({
        error: 'Gemini API key appears invalid or lacks permission. Please verify GEMINI_API_KEY in Settings > Secrets.',
      });
      return;
    }

    if (status === 429 || rawMessage.includes('RESOURCE_EXHAUSTED')) {
      res.status(429).json({
        error: 'AI Digital Teacher rate limit reached. Please wait a moment and try again.',
      });
      return;
    }

    res.status(500).json({ error: `AI Digital Teacher error: ${rawMessage}` });
  }
});

async function startServer() {
  if (process.env.NODE_ENV !== 'production') {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distDir = path.resolve(__dirname, 'dist');
    app.use(express.static(distDir));
    app.get('*', (_req, res) => {
      res.sendFile(path.join(distDir, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`TUTOR AI server listening on http://0.0.0.0:${PORT}`);
  });
}

startServer();
