import { convertToModelMessages, streamText, type UIMessage } from 'ai';
import { careerPilotModel, CAREERPILOT_SYSTEM_PROMPT } from '@/lib/ai';

// Maximum allowed streaming duration in seconds
export const maxDuration = 30;

// Maximum allowed characters per user message (resilience safeguard)
const MAX_MESSAGE_LENGTH = 4000;

/**
 * POST /api/chat
 *
 * Server-only route handler for CareerPilot AI streaming chat.
 * - Validates incoming message array and payload bounds (FR-01, Section 9 Resilience)
 * - Converts UI messages to model format via convertToModelMessages
 * - Streams career qualification response using server-configured AI model (FR-02, FR-03)
 * - Listens to client abort signal to stop generation cleanly on user request (FR-05)
 * - Returns a UIMessageStream response for client consumption
 *
 * Security:
 * Server keys (GROQ_API_KEY / ANTHROPIC_API_KEY) are never leaked to client responses.
 */
export async function POST(req: Request) {
  try {
    const body = await req.json();
    const messages = body?.messages as UIMessage[] | undefined;

    if (!Array.isArray(messages) || messages.length === 0) {
      return new Response(
        JSON.stringify({ error: 'Invalid request: messages array is required and cannot be empty.' }),
        { status: 400, headers: { 'Content-Type': 'application/json' } }
      );
    }

    // Resilience check: Validate character limits on message parts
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

    // Convert UIMessage[] (client format) to model-compatible message format
    const modelMessages = await convertToModelMessages(messages);

    // Call AI model via Vercel AI SDK streamText
    const result = streamText({
      model: careerPilotModel,
      system: CAREERPILOT_SYSTEM_PROMPT,
      messages: modelMessages,
      abortSignal: req.signal,
    });

    // Return UIMessageStream response compatible with useChat
    return result.toUIMessageStreamResponse();
  } catch (error: unknown) {
    const err = error as Error;
    console.error('CareerPilot AI Chat Route Error:', err.message);

    // Safe error message to client without exposing internal credentials
    const clientSafeMessage =
      err.message && !err.message.includes('key')
        ? err.message
        : 'Failed to process qualification chat request. Please verify API configuration.';

    return new Response(
      JSON.stringify({ error: clientSafeMessage }),
      { status: 500, headers: { 'Content-Type': 'application/json' } }
    );
  }
}

