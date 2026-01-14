import { createAnthropic } from '@ai-sdk/anthropic';
import { devToolsMiddleware } from '@ai-sdk/devtools';
import { generateText, Output, wrapLanguageModel } from 'ai';
import { z } from 'zod';

// Removed 'edge' runtime to support devtools (requires Node.js)

const anthropic = createAnthropic({
  apiKey: process.env.AI_GATEWAY_API_KEY,
  baseURL: 'https://ai-gateway.vercel.sh/v1',
});

const model = wrapLanguageModel({
  model: anthropic('anthropic/claude-sonnet-4'),
  middleware: devToolsMiddleware(),
});

const ResponseSchema = z.object({
  answer: z.string().describe('La risposta alla domanda'),
  confidence: z.number().min(0).max(100).describe('Livello di confidenza 0-100'),
  sources: z.array(z.string()).optional().describe('Fonti se disponibili'),
});

export async function POST(req: Request) {
  try {
    const { messages } = await req.json();

    // Get the last user message
    const lastMessage = messages[messages.length - 1];
    const prompt = lastMessage.parts
      ? lastMessage.parts.map((p: { text: string }) => p.text).join('')
      : lastMessage.content || '';

    const result = await generateText({
      model,
      prompt,
      output: Output.object({ schema: ResponseSchema }),
      experimental_telemetry: { isEnabled: true },
    });

    return Response.json(result.output);
  } catch (error) {
    console.error('Error in chat route:', error);
    return new Response(
      JSON.stringify({ error: 'Failed to process chat request' }),
      {
        status: 500,
        headers: { 'Content-Type': 'application/json' },
      }
    );
  }
}
