// ==========================================
// AI Client — Ollama (local) + Groq (cloud free) + Claude (cloud paid)
// ==========================================

const AI_PROVIDER = process.env.AI_PROVIDER || "ollama";
const OLLAMA_BASE_URL = process.env.OLLAMA_BASE_URL || "http://localhost:11434";
const OLLAMA_MODEL = process.env.OLLAMA_MODEL || "llama3.2:latest";

// ---- Ollama Client (local) ----

async function ollamaGenerate(prompt: string): Promise<string> {
  const response = await fetch(`${OLLAMA_BASE_URL}/api/generate`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      model: OLLAMA_MODEL,
      prompt,
      stream: false,
      options: {
        temperature: 0.7,
        num_predict: 4096,
      },
    }),
  });

  if (!response.ok) {
    const errorText = await response.text();
    throw new Error(`Ollama API error: ${response.status} - ${errorText}`);
  }

  const data = await response.json();
  return data.response;
}

async function ollamaChat(
  messages: { role: string; content: string }[]
): Promise<string> {
  const response = await fetch(`${OLLAMA_BASE_URL}/api/chat`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      model: OLLAMA_MODEL,
      messages,
      stream: false,
      options: {
        temperature: 0.7,
        num_predict: 4096,
      },
    }),
  });

  if (!response.ok) {
    const errorText = await response.text();
    throw new Error(`Ollama API error: ${response.status} - ${errorText}`);
  }

  const data = await response.json();
  return data.message.content;
}

// ---- Groq Client (free cloud, uses Llama models) ----

async function groqGenerate(prompt: string): Promise<string> {
  const apiKey = process.env.GROQ_API_KEY;
  if (!apiKey) throw new Error("GROQ_API_KEY is not set");

  const model = process.env.GROQ_MODEL || "llama-3.3-70b-versatile";

  const response = await fetch("https://api.groq.com/openai/v1/chat/completions", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${apiKey}`,
    },
    body: JSON.stringify({
      model,
      messages: [{ role: "user", content: prompt }],
      temperature: 0.7,
      max_tokens: 4096,
    }),
  });

  if (!response.ok) {
    const errorText = await response.text();
    throw new Error(`Groq API error: ${response.status} - ${errorText}`);
  }

  const data = await response.json();
  return data.choices[0].message.content;
}

// ---- Claude Client (paid cloud) ----

async function claudeGenerate(prompt: string): Promise<string> {
  const apiKey = process.env.ANTHROPIC_API_KEY;
  if (!apiKey) throw new Error("ANTHROPIC_API_KEY is not set");

  const model = process.env.ANTHROPIC_MODEL || "claude-sonnet-4-20250514";

  const response = await fetch("https://api.anthropic.com/v1/messages", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      "x-api-key": apiKey,
      "anthropic-version": "2023-06-01",
    },
    body: JSON.stringify({
      model,
      max_tokens: 4096,
      messages: [{ role: "user", content: prompt }],
    }),
  });

  if (!response.ok) {
    const errorText = await response.text();
    throw new Error(`Claude API error: ${response.status} - ${errorText}`);
  }

  const data = await response.json();
  return data.content[0].text;
}

// ---- Unified AI Interface ----

export async function generateAIResponse(prompt: string): Promise<string> {
  // Try primary provider
  try {
    if (AI_PROVIDER === "groq") return await groqGenerate(prompt);
    if (AI_PROVIDER === "anthropic") return await claudeGenerate(prompt);
    return await ollamaGenerate(prompt);
  } catch (error) {
    console.error(`AI generation failed (${AI_PROVIDER}):`, error);

    // Fallback chain: Ollama → Groq → Claude
    if (process.env.GROQ_API_KEY && AI_PROVIDER !== "groq") {
      console.log("Falling back to Groq...");
      try { return await groqGenerate(prompt); } catch (e) {
        console.error("Groq fallback failed:", e);
      }
    }

    if (process.env.ANTHROPIC_API_KEY && AI_PROVIDER !== "anthropic") {
      console.log("Falling back to Claude...");
      try { return await claudeGenerate(prompt); } catch (e) {
        console.error("Claude fallback failed:", e);
      }
    }

    throw error;
  }
}

export async function generateAIChatResponse(
  messages: { role: string; content: string }[]
): Promise<string> {
  if (AI_PROVIDER === "anthropic") {
    // Convert to single prompt for Claude
    const prompt = messages.map((m) => `${m.role}: ${m.content}`).join("\n\n");
    return await claudeGenerate(prompt);
  }
  return await ollamaChat(messages);
}

/**
 * Parse JSON from AI response, handling the many ways
 * small LLMs (like llama3.2) break JSON output
 */
export function parseAIJson<T>(response: string): T {
  // Log raw response for debugging
  console.log("AI raw response (first 500 chars):", response.substring(0, 500));

  // Remove markdown code fences
  let cleaned = response
    .replace(/```json\s*/gi, "")
    .replace(/```\s*/gi, "")
    .trim();

  // Find JSON boundaries — match outermost { }
  let depth = 0;
  let jsonStart = -1;
  let jsonEnd = -1;

  for (let i = 0; i < cleaned.length; i++) {
    if (cleaned[i] === "{") {
      if (depth === 0) jsonStart = i;
      depth++;
    } else if (cleaned[i] === "}") {
      depth--;
      if (depth === 0) {
        jsonEnd = i;
        break;
      }
    }
  }

  if (jsonStart !== -1 && jsonEnd !== -1) {
    cleaned = cleaned.substring(jsonStart, jsonEnd + 1);
  }

  // Attempt 1: direct parse
  try {
    return JSON.parse(cleaned) as T;
  } catch (e) {
    console.log("JSON parse attempt 1 failed, trying fixes...");
  }

  // Attempt 2: fix common issues
  try {
    let fixed = cleaned
      // Remove trailing commas
      .replace(/,\s*}/g, "}")
      .replace(/,\s*]/g, "]")
      // Fix single quotes to double quotes (but not inside strings)
      .replace(/'/g, '"')
      // Remove comments
      .replace(/\/\/.*$/gm, "")
      // Fix unquoted keys
      .replace(/(\{|,)\s*(\w+)\s*:/g, '$1"$2":')
      // Remove control characters
      .replace(/[\x00-\x1F\x7F]/g, (c) => c === "\n" || c === "\t" ? c : "")
      // Fix escaped newlines inside strings
      .replace(/\n/g, "\\n")
      // Restore structural newlines
      .replace(/\\n(\s*[{}\[\],:])/g, "\n$1");

    return JSON.parse(fixed) as T;
  } catch (e) {
    console.log("JSON parse attempt 2 failed, trying line-by-line reconstruction...");
  }

  // Attempt 3: extract JSON-like content more aggressively
  try {
    // Try to find a valid JSON substring by progressively trimming
    const lines = cleaned.split("\n");
    let reconstructed = "";
    for (const line of lines) {
      const trimmed = line.trim();
      // Skip non-JSON commentary lines
      if (trimmed && !trimmed.startsWith("//") && !trimmed.startsWith("Here") && !trimmed.startsWith("Note")) {
        reconstructed += trimmed + "\n";
      }
    }
    reconstructed = reconstructed.trim()
      .replace(/,\s*}/g, "}")
      .replace(/,\s*]/g, "]");

    return JSON.parse(reconstructed) as T;
  } catch (e) {
    console.error("All JSON parse attempts failed. Raw response:", response);
    throw new Error("Failed to parse AI response as JSON");
  }
}

/**
 * Generate AI response with automatic retry on JSON parse failure
 */
export async function generateAndParseJSON<T>(prompt: string, maxRetries = 2): Promise<T> {
  let lastError: Error | null = null;

  for (let attempt = 0; attempt <= maxRetries; attempt++) {
    try {
      const retryHint = attempt > 0
        ? "\n\nIMPORTANT: You MUST return ONLY valid JSON. No explanations, no markdown, no commentary. Just the JSON object."
        : "";

      const response = await generateAIResponse(prompt + retryHint);
      return parseAIJson<T>(response);
    } catch (error) {
      lastError = error as Error;
      console.log(`JSON parse attempt ${attempt + 1} failed, ${attempt < maxRetries ? "retrying..." : "giving up"}`);
    }
  }

  throw lastError;
}

/**
 * Check if Ollama is available
 */
export async function checkOllamaStatus(): Promise<boolean> {
  try {
    const response = await fetch(`${OLLAMA_BASE_URL}/api/tags`, {
      signal: AbortSignal.timeout(3000),
    });
    return response.ok;
  } catch {
    return false;
  }
}
