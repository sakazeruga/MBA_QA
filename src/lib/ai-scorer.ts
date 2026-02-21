// ============================================================
// MBA Insight Catalyst — AI Scoring Engine
// ============================================================
// Uses OpenAI API if available, falls back to mock scoring.

import { AIScoreBreakdown } from './types';

const SYSTEM_PROMPT = `You are an expert evaluator for MBA-level business advice. 
You must evaluate the answer based on 4 axes, each scored from 0 to 100:

1. **Logical Framework (logical)**: Does the answer use appropriate thinking frameworks? Is the reasoning clear and structured?
2. **Actionability (actionability)**: Can the advice be executed immediately? Are there specific, concrete steps?
3. **Insight (insight)**: Does the answer provide unique perspectives beyond common knowledge? Is there original thinking?
4. **Engagement (engagement)**: Does the answer address the asker's specific context empathetically? Is it supportive?

Respond ONLY with a JSON object in this exact format (no markdown, no explanation):
{"logical": <number>, "actionability": <number>, "insight": <number>, "engagement": <number>}`;

export async function scoreAnswer(
  questionContent: string,
  answerContent: string
): Promise<AIScoreBreakdown> {
  const apiKey = process.env.OPENAI_API_KEY;

  if (!apiKey) {
    // Fallback: return mock scores with realistic distribution
    return generateMockScore();
  }

  try {
    const response = await fetch('https://api.openai.com/v1/chat/completions', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${apiKey}`,
      },
      body: JSON.stringify({
        model: 'gpt-4o',
        messages: [
          { role: 'system', content: SYSTEM_PROMPT },
          {
            role: 'user',
            content: `## Question\n${questionContent}\n\n## Answer to Evaluate\n${answerContent}`,
          },
        ],
        temperature: 0.3,
        max_tokens: 200,
      }),
    });

    if (!response.ok) {
      console.error('OpenAI API error:', response.status);
      return generateMockScore();
    }

    const data = await response.json();
    const text = data.choices?.[0]?.message?.content?.trim() ?? '';

    // Parse JSON from response
    const parsed = JSON.parse(text);
    const logical = clamp(parsed.logical ?? 50);
    const actionability = clamp(parsed.actionability ?? 50);
    const insight = clamp(parsed.insight ?? 50);
    const engagement = clamp(parsed.engagement ?? 50);
    const total = Math.round((logical + actionability + insight + engagement) / 4);

    return { logical, actionability, insight, engagement, total };
  } catch (error) {
    console.error('AI scoring failed, using mock:', error);
    return generateMockScore();
  }
}

function clamp(value: number, min = 0, max = 100): number {
  return Math.max(min, Math.min(max, Math.round(value)));
}

function generateMockScore(): AIScoreBreakdown {
  // Generate realistic-looking scores (60-95 range for MBA-quality answers)
  const base = 60 + Math.random() * 25;
  const logical = clamp(base + (Math.random() - 0.5) * 20);
  const actionability = clamp(base + (Math.random() - 0.5) * 20);
  const insight = clamp(base + (Math.random() - 0.5) * 20);
  const engagement = clamp(base + (Math.random() - 0.5) * 20);
  const total = Math.round((logical + actionability + insight + engagement) / 4);
  return { logical, actionability, insight, engagement, total };
}
