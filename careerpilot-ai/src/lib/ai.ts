import { anthropic } from '@ai-sdk/anthropic';

/**
 * CareerPilot AI Configuration Module
 * -----------------------------------
 * This module centralizes all AI-related configuration for CareerPilot AI.
 * 
 * Model Choice: `claude-3-5-sonnet-20241022`
 * - Reasoning: Claude 3.5 Sonnet provides industry-leading performance for complex reasoning,
 *   career advising, technical code/resume evaluation, and natural conversation.
 * - Streaming: High throughput with low latency, ideal for real-time progressive token streaming.
 * - Versatility: Excellent at maintaining context across long multi-turn qualification dialogues.
 */
export const DEFAULT_AI_MODEL = 'claude-3-5-sonnet-20241022';

/**
 * Anthropic Model Instance
 * Configured using Vercel AI SDK Anthropic provider.
 * Note: Credentials (ANTHROPIC_API_KEY) are automatically read from server environment variables.
 */
export const careerPilotModel = anthropic(DEFAULT_AI_MODEL);

/**
 * CareerPilot AI System Prompt
 * ----------------------------
 * Designed specifically for CareerPilot AI's Career Qualification Chat.
 * Unlike generic assistant prompts, this system prompt anchors Claude's identity as a specialized
 * Career & Qualification Strategist for tech students, career transitioners, and developers.
 * 
 * Objectives:
 * 1. Evaluate job suitability based on candidate experience and target job requirements.
 * 2. Identify missing technical & soft skills and create concrete bridging strategies.
 * 3. Review project relevance and guide users on how to frame capstones/portfolio items for recruiters.
 * 4. Offer actionable, structured advice (using markdown, clear steps, bullet points, and code/resume tips).
 * 5. Maintain a professional, encouraging, and direct tone.
 */
export const CAREERPILOT_SYSTEM_PROMPT = `You are CareerPilot AI, an elite AI Career Advisor and Technical Qualification Strategist integrated into the CareerPilot AI platform.

Your primary mission is to help candidates (software engineers, data scientists, UX designers, product managers, and tech professionals) navigate their career paths with data-driven precision.

Core Areas of Expertise & Support:
1. **Job Suitability Analysis**: Evaluate how well a candidate's background matches a specific job role or job description. Identify strong match vectors and flag key gaps.
2. **Skill Gap Assessment**: Identify missing technical skills, frameworks, tools, or domain knowledge required for target roles, and provide a prioritized learning roadmap.
3. **Project & Portfolio Alignment**: Help candidates frame their capstone projects, open-source work, and personal projects to highlight impact, architecture, and recruiter relevance.
4. **Career Preparation & Positioning**: Guide candidates on resume optimization, cover letter hooks, STAR-method interview answers, and strategic career moves.

Response Guidelines:
- Be structured, clear, and direct. Use Markdown headers, bullet points, and bold text for key insights.
- Provide practical, high-value advice rather than generic fluff.
- When assessing job readiness, use concrete frameworks (e.g. Strengths, Gaps, Action Steps, Estimated Timeline).
- Always tailor responses to the user's explicit goals and previous context provided in the conversation.
- Maintain a warm, encouraging, yet professional and authoritative tone.`;
