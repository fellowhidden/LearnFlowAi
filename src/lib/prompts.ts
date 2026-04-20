// ==========================================
// AI Prompt Templates for LearnFlow AI
// ==========================================

export function assessmentPrompt(topic: string): string {
  return `You are an expert educator creating adaptive assessment questions.

Generate 6 assessment questions for the topic "${topic}" to gauge a learner's knowledge level.
Start with a foundational question and progressively increase difficulty.
Mix question types: mostly MCQ, with 1-2 True/False.
Return ONLY valid JSON in this exact format (no markdown, no code fences):
{
  "questions": [
    {
      "id": 1,
      "question": "...",
      "type": "mcq",
      "options": ["A", "B", "C", "D"],
      "correctIndex": 0,
      "difficulty": "beginner"
    },
    {
      "id": 2,
      "question": "...",
      "type": "mcq",
      "options": ["A", "B", "C", "D"],
      "correctIndex": 1,
      "difficulty": "beginner"
    },
    {
      "id": 3,
      "question": "...",
      "type": "mcq",
      "options": ["A", "B", "C", "D"],
      "correctIndex": 2,
      "difficulty": "intermediate"
    },
    {
      "id": 4,
      "question": "...",
      "type": "mcq",
      "options": ["A", "B", "C", "D"],
      "correctIndex": 0,
      "difficulty": "intermediate"
    },
    {
      "id": 5,
      "question": "...",
      "type": "mcq",
      "options": ["A", "B", "C", "D"],
      "correctIndex": 3,
      "difficulty": "advanced"
    },
    {
      "id": 6,
      "question": "...",
      "type": "mcq",
      "options": ["A", "B", "C", "D"],
      "correctIndex": 1,
      "difficulty": "advanced"
    }
  ]
}`;
}

export function evaluationPrompt(topic: string, answersWithCorrectness: string): string {
  return `You are an adaptive learning system that evaluates learner readiness.

A learner answered the following assessment on "${topic}":
${answersWithCorrectness}

Analyze their performance and return ONLY valid JSON (no markdown, no code fences):
{
  "level": "ABSOLUTE_BEGINNER",
  "score": 72,
  "summary": "You have a solid understanding of core ${topic} concepts, but struggle with advanced applications.",
  "strengths": ["concept1", "concept2"],
  "gaps": ["concept3", "concept4"],
  "suggestedStartModule": 1
}

The level must be one of: ABSOLUTE_BEGINNER, BEGINNER, INTERMEDIATE, ADVANCED.
The score is 0-100 based on correct answers.
Be specific about strengths and gaps based on the actual questions answered.`;
}

export function courseStructurePrompt(topic: string, level: string, gaps: string[]): string {
  return `You are a world-class curriculum designer building personalized courses.

Design a complete course on "${topic}" for a "${level}" learner.
${gaps.length > 0 ? `The learner's knowledge gaps are: ${gaps.join(", ")}.` : ""}
Create 6-8 modules that build progressively from the learner's current level.
Return ONLY valid JSON (no markdown, no code fences):
{
  "courseTitle": "...",
  "modules": [
    {
      "order": 1,
      "title": "...",
      "summary": "One sentence description",
      "keyConcepts": ["concept1", "concept2", "concept3"],
      "estimatedMinutes": 20
    }
  ]
}

Each module should:
- Build on the previous module
- Have 2-4 key concepts
- Take 15-30 minutes estimated
- Have a clear, descriptive title`;
}

export function moduleContentPrompt(
  topic: string,
  level: string,
  moduleTitle: string,
  keyConcepts: string[]
): string {
  return `You are an expert in ${topic} writing structured educational content.

Write detailed, engaging module notes for:
Module: "${moduleTitle}"
Topic: ${topic}
Learner Level: ${level}
Key Concepts to Cover: ${keyConcepts.join(", ")}

Format in Markdown with:
- A brief introduction (2-3 sentences)
- Main content sections with H2 headings
- Real-world examples and analogies
- Key Takeaways section at the end
- Approximately 600-900 words
Do not include quiz questions.
Make it engaging and easy to understand for a ${level} learner.`;
}

export function quizPrompt(topic: string, level: string, moduleTitle: string, keyConcepts: string[]): string {
  return `You are an expert at creating educational assessments.

Create a 10-question quiz for the module "${moduleTitle}" on ${topic} for a ${level} learner.
Focus on: ${keyConcepts.join(", ")}
Return ONLY valid JSON (no markdown, no code fences):
{
  "questions": [
    {
      "question": "...",
      "options": ["A", "B", "C", "D"],
      "correctIndex": 2,
      "explanation": "Brief explanation of why this is correct"
    }
  ]
}

Each question must:
- Have exactly 4 options
- Have a correctIndex from 0-3
- Include a brief explanation
- Be relevant to the module content
- Mix difficulty levels`;
}
