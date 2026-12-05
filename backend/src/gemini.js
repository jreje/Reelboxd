const GEMINI_BASE_URL = 'https://generativelanguage.googleapis.com/v1beta/models'
const DEFAULT_MODEL = 'gemini-3.1-flash-lite'
const GEMINI_TIMEOUT_MS = 30_000

export class GeminiError extends Error {
  constructor(message, status) {
    super(message)
    this.name = 'GeminiError'
    this.status = status
  }
}

export async function generateJson({ instructions, input, schema }) {
  const key = process.env.GEMINI_API_KEY?.trim()
  if (!key) throw new GeminiError('Missing GEMINI_API_KEY.')

  const model = process.env.GEMINI_MODEL?.trim() || DEFAULT_MODEL

  const response = await fetch(`${GEMINI_BASE_URL}/${model}:generateContent`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', 'x-goog-api-key': key },
    body: JSON.stringify({
      systemInstruction: { parts: [{ text: instructions }] },
      contents: [{ role: 'user', parts: [{ text: JSON.stringify(input) }] }],
      generationConfig: {
        responseMimeType: 'application/json',
        responseSchema: schema,
        maxOutputTokens: 4096,
      },
    }),
    signal: AbortSignal.timeout(GEMINI_TIMEOUT_MS),
  })

  const body = await response.json().catch(() => null)
  if (!response.ok) {
    throw new GeminiError(body?.error?.message ?? 'Gemini request failed.', response.status)
  }

  const text = body?.candidates?.[0]?.content?.parts?.map((part) => part.text ?? '').join('')

  try {
    return JSON.parse(text)
  } catch {
    throw new GeminiError('Gemini returned an unreadable response.')
  }
}
