import { evaluateInterviewAnswer } from '@/lib/ai';

export const maxDuration = 30;

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const { question, category, context, modelAnswer, userAnswer } = body;

    if (!question || !userAnswer || typeof userAnswer !== 'string' || !userAnswer.trim()) {
      return new Response(
        JSON.stringify({ error: 'Question and candidate answer are required.' }),
        { status: 400, headers: { 'Content-Type': 'application/json' } }
      );
    }

    const evaluation = await evaluateInterviewAnswer({
      question,
      category: category || 'General Technical',
      context: context || '',
      modelAnswer: modelAnswer || '',
      userAnswer: userAnswer.trim(),
    });

    return new Response(JSON.stringify(evaluation), {
      status: 200,
      headers: { 'Content-Type': 'application/json' },
    });
  } catch (error: unknown) {
    const err = error as Error;
    console.error('API Evaluate Interview Error:', err.message);
    return new Response(
      JSON.stringify({
        error: err.message || 'Failed to evaluate interview answer.',
      }),
      { status: 500, headers: { 'Content-Type': 'application/json' } }
    );
  }
}
