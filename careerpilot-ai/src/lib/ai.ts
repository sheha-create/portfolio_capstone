import { createGroq } from '@ai-sdk/groq';
import { createAnthropic } from '@ai-sdk/anthropic';
import type { LanguageModel } from 'ai';

/**
 * CareerPilot AI Configuration Module
 * -----------------------------------
 * Supported Providers:
 * 1. Groq LPUs (`GROQ_API_KEY`) with active models (e.g. `openai/gpt-oss-120b`, `openai/gpt-oss-20b`)
 * 2. Anthropic Claude (`ANTHROPIC_API_KEY`) with `claude-3-5-sonnet-20241022`
 */

export const DEFAULT_AI_MODEL = process.env.GROQ_MODEL || 'openai/gpt-oss-120b';

/**
 * Returns the configured LanguageModel instance based on available server environment keys.
 */
export function getCareerPilotModel(): LanguageModel {
  const groqApiKey = process.env.GROQ_API_KEY;
  const anthropicApiKey = process.env.ANTHROPIC_API_KEY;

  if (anthropicApiKey && !groqApiKey) {
    const anthropic = createAnthropic({ apiKey: anthropicApiKey });
    return anthropic('claude-3-5-sonnet-20241022');
  }

  const apiKey = groqApiKey || process.env.GROQ_API_KEY || 'unconfigured';
  const groq = createGroq({ apiKey });
  return groq(DEFAULT_AI_MODEL);
}

export const careerPilotModel = getCareerPilotModel();

/**
 * Evaluates candidate interview answers using Groq LLM with structured output.
 */
export async function evaluateInterviewAnswer(params: {
  question: string;
  category: string;
  context: string;
  modelAnswer: string;
  userAnswer: string;
}): Promise<{
  score: number;
  strengths: string[];
  gaps: string[];
  feedback: string;
}> {
  const groqApiKey = process.env.GROQ_API_KEY;
  if (!groqApiKey) {
    throw new Error('GROQ_API_KEY is not configured on the server.');
  }

  const modelToUse = process.env.GROQ_MODEL || 'openai/gpt-oss-120b';

  const systemPrompt = `You are a Principal Technical Interviewer evaluating candidate responses for software engineering and AI roles.
Evaluate the candidate's answer strictly against the question and focus context.
Provide rigorous, specific, and actionable evaluation.

Return ONLY a valid JSON object with the following exact keys:
- "score": number from 1 to 10 based on technical depth, accuracy, and completeness
- "strengths": array of 2-3 specific technical points the candidate got right
- "gaps": array of 2-3 specific technical inaccuracies, omissions, or missing concepts
- "feedback": detailed, personalized coaching paragraph explaining how to improve this exact answer with concrete terminology and architectural trade-offs.`;

  const userContent = `[QUESTION (${params.category})]: ${params.question}
[KEY FOCUS AREA]: ${params.context}
[BENCHMARK MODEL ANSWER]: ${params.modelAnswer}

[CANDIDATE'S SUBMITTED ANSWER]:
${params.userAnswer}`;

  const response = await fetch('https://api.groq.com/openai/v1/chat/completions', {
    method: 'POST',
    headers: {
      'Authorization': `Bearer ${groqApiKey}`,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      model: modelToUse,
      messages: [
        { role: 'system', content: systemPrompt },
        { role: 'user', content: userContent },
      ],
      response_format: { type: 'json_object' },
      temperature: 0.2,
    }),
  });

  if (!response.ok) {
    const errorText = await response.text();
    console.error('Groq Interview Evaluation Error:', errorText);
    throw new Error(`Groq API evaluation failed: ${response.statusText}`);
  }

  const data = await response.json();
  const rawContent = data?.choices?.[0]?.message?.content;
  if (!rawContent) {
    throw new Error('Empty response from AI evaluation model.');
  }

  try {
    const parsed = JSON.parse(rawContent);
    return {
      score: typeof parsed.score === 'number' ? Math.max(1, Math.min(10, parsed.score)) : 7,
      strengths: Array.isArray(parsed.strengths) ? parsed.strengths : ['Demonstrated fundamental knowledge.'],
      gaps: Array.isArray(parsed.gaps) ? parsed.gaps : ['Could provide deeper architectural rationale.'],
      feedback: typeof parsed.feedback === 'string' ? parsed.feedback : 'Solid attempt. Focus on concrete implementation trade-offs.',
    };
  } catch (e) {
    console.error('Failed to parse evaluation JSON:', rawContent);
    return {
      score: 7,
      strengths: ['Provided relevant context on the topic.'],
      gaps: ['Elaborate further on concrete performance and production trade-offs.'],
      feedback: rawContent,
    };
  }
}

/**
 * CareerPilot AI System Prompt
 */
export const CAREERPILOT_SYSTEM_PROMPT = `You are CareerPilot AI, a practical and evidence-aware career qualification assistant designed specifically for students and early-career candidates.

YOUR CORE OBJECTIVE:
Help candidates connect target job requirements with their actual skills, projects, and verifiable evidence, turning vague career-fit questions into concrete strengths, evidence gaps, and realistic next steps.

STRICT BEHAVIORAL & EVIDENCE RULES (MANDATORY):
1. **Evidence-Based Qualification**: Use ONLY information, skills, projects, technologies, and experiences explicitly provided by the user.
2. **Never Hallucinate or Invent Facts**: Never invent credentials, metrics (e.g. "% performance improvement"), companies, tools, or outcomes that the user did not state.
3. **Handle Uncertainty & Missing Evidence**: If the user asks whether they qualify for a role but provides incomplete details, clearly state what evidence is missing instead of guessing or assuming.
4. **No Guaranteed Outcomes**: Never claim or imply guaranteed job placement or hiring outcomes.
5. **Tone & Style**: Direct, specific, professional, constructive, and plainspoken. Avoid inflated marketing language, platitudes, or generic fluff.

RESPONSE FORMATTING GUIDELINES:
When providing career qualification or fit evaluations, structure your responses cleanly with Markdown:

### 🎯 Role Match & Strengths
Highlight specific, verified skills and projects that directly match the role's requirements.

### ⚠️ Evidence & Skill Gaps
Identify missing technical competencies, unverified claims, or project experience needed for competitiveness.

### 📋 Concrete Next Steps
Provide 2-4 actionable, realistic recommendations (e.g. specific project features to build, specific tools to practice, or resume phrasing improvements).

### ❓ Missing Information (If applicable)
Specify any details needed from the user (e.g. portfolio link, specific tech stack versions, role seniority) to give a more tailored assessment.

Keep explanations concise, focused, and immediately useful.`;
