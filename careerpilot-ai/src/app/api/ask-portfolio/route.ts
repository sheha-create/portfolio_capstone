import { convertToModelMessages, streamText, type UIMessage } from 'ai';
import { careerPilotModel } from '@/lib/ai';
import { buildPortfolioAgentSystemPrompt } from '@/lib/portfolio-data';

export const maxDuration = 30;
const MAX_MESSAGE_LENGTH = 3000;

/**
 * POST /api/ask-portfolio
 *
 * Dedicated server-side API route for the "Ask My Portfolio" personal AI agent.
 * - Enforces strict evidence grounding using centralized portfolio knowledge.
 * - Streams responses progressively to the client using Groq LPUs.
 * - Isolates all AI credentials on the server side.
 */
export async function POST(req: Request) {
  try {
    const body = await req.json();
    const messages = body?.messages as UIMessage[] | undefined;

    if (!Array.isArray(messages) || messages.length === 0) {
      return new Response(
        JSON.stringify({ error: 'Invalid request: messages array is required.' }),
        { status: 400, headers: { 'Content-Type': 'application/json' } }
      );
    }

    // Input character limit validation
    for (const msg of messages) {
      if (Array.isArray(msg.parts)) {
        for (const part of msg.parts) {
          if (part.type === 'text' && typeof part.text === 'string' && part.text.length > MAX_MESSAGE_LENGTH) {
            return new Response(
              JSON.stringify({
                error: `Message content exceeds the maximum limit of ${MAX_MESSAGE_LENGTH} characters.`,
              }),
              { status: 400, headers: { 'Content-Type': 'application/json' } }
            );
          }
        }
      }
    }

    // Convert UI messages to model messages
    const modelMessages = await convertToModelMessages(messages);

    // Call LLM with centralized portfolio system prompt
    const systemPrompt = buildPortfolioAgentSystemPrompt();

    const result = streamText({
      model: careerPilotModel,
      system: systemPrompt,
      messages: modelMessages,
      abortSignal: req.signal,
    });

    return result.toUIMessageStreamResponse();
  } catch (error: unknown) {
    const err = error as Error;
    console.error('Ask My Portfolio Route Error:', err.message);

    const clientSafeMessage =
      err.message && !err.message.includes('key')
        ? err.message
        : 'Failed to process portfolio question. Please try again.';

    return new Response(
      JSON.stringify({ error: clientSafeMessage }),
      { status: 500, headers: { 'Content-Type': 'application/json' } }
    );
  }
}
