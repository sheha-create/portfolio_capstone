import { describe, it, expect } from 'vitest';
import { CAREERPILOT_SYSTEM_PROMPT, DEFAULT_AI_MODEL, getCareerPilotModel } from '../../careerpilot-ai/src/lib/ai';

describe('CareerPilot AI Core Config (PRD Section 7 Compliance)', () => {
  it('defines the active production model', () => {
    expect(DEFAULT_AI_MODEL).toBe('llama-3.3-70b-versatile');
  });

  it('initializes a valid language model instance', () => {
    const model = getCareerPilotModel();
    expect(model).toBeDefined();
    expect(model.modelId).toBeDefined();
  });

  it('enforces strict evidence rules in the system prompt (FR-11)', () => {
    expect(CAREERPILOT_SYSTEM_PROMPT).toContain('Evidence-Based Qualification');
    expect(CAREERPILOT_SYSTEM_PROMPT).toContain('Never Hallucinate or Invent Facts');
    expect(CAREERPILOT_SYSTEM_PROMPT).toContain('Handle Uncertainty & Missing Evidence');
    expect(CAREERPILOT_SYSTEM_PROMPT).toContain('No Guaranteed Outcomes');
  });

  it('specifies structured output sections in the system prompt (FR-12)', () => {
    expect(CAREERPILOT_SYSTEM_PROMPT).toContain('### 🎯 Role Match & Strengths');
    expect(CAREERPILOT_SYSTEM_PROMPT).toContain('### ⚠️ Evidence & Skill Gaps');
    expect(CAREERPILOT_SYSTEM_PROMPT).toContain('### 📋 Concrete Next Steps');
  });
});
