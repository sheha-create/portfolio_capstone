import { convertToModelMessages, streamText, type UIMessage } from 'ai';
import { careerPilotModel, CAREERPILOT_SYSTEM_PROMPT } from '@/lib/ai';

// Allow streaming responses up to 30 seconds on Vercel before timeout
export const maxDuration = 30;

/**
 * POST /api/chat
 *
 * Server-only route handler for CareerPilot AI streaming chat.
 * - Accepts `messages: UIMessage[]` from the client (sent by useChat hook)
 * - Converts UI message format to model-compatible messages via convertToModelMessages
 * - Calls Claude via streamText with the CareerPilot system prompt
 * - Returns a UIMessageStream response compatible with the @ai-sdk/react useChat hook
 *
 * Security: ANTHROPIC_API_KEY is accessed only server-side through process.env.
 * It is never prefixed with NEXT_PUBLIC_ and never exposed to the browser.
 */
export async function POST(req: Request) {
  try {
    const { messages }: { messages: UIMessage[] } = await req.json();

    if (!Array.isArray(messages)) {
      return new Response(
        JSON.stringify({ error: 'Invalid request: messages must be an array' }),
        { status: 400, headers: { 'Content-Type': 'application/json' } }
      );
    }

    // Convert UIMessage[] (client format) to model-compatible message format
    // Note: convertToModelMessages returns a Promise in AI SDK v7 — must be awaited
    const modelMessages = await convertToModelMessages(messages);

    // Call Claude using Vercel AI SDK streamText
    const result = streamText({
      model: careerPilotModel,
      system: CAREERPILOT_SYSTEM_PROMPT,
      messages: modelMessages,
      // Pass abort signal so Claude stops if client disconnects or clicks Stop
      abortSignal: req.signal,
    });

    // Return UIMessageStream response — natively compatible with useChat hook
    return result.toUIMessageStreamResponse();
  } catch (error: unknown) {
    const err = error as Error;
    console.error('CareerPilot AI Route Handler Error:', err);
    return new Response(
      JSON.stringify({ error: err.message || 'An error occurred during AI stream generation.' }),
      { status: 500, headers: { 'Content-Type': 'application/json' } }
    );
  }
}
