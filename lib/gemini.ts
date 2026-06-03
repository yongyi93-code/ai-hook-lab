// lib/gemini.ts
import { GoogleGenerativeAI } from '@google/generative-ai'
import { buildPrompt } from './prompt'
import type { FormState, Hook } from '@/types'

type HookData = Omit<Hook, 'id'>

export async function generateHooks(formState: FormState): Promise<HookData[]> {
  const apiKey = process.env.GEMINI_API_KEY
  if (!apiKey) throw new Error('MISSING_API_KEY')

  const genAI = new GoogleGenerativeAI(apiKey)
  const model = genAI.getGenerativeModel({
    model: 'gemini-2.0-flash',
    generationConfig: { responseMimeType: 'application/json' },
  })

  const prompt = buildPrompt(formState)

  let result
  try {
    result = await model.generateContent(prompt)
  } catch (err: unknown) {
    const msg = err instanceof Error ? err.message : String(err)
    if (msg.includes('SAFETY') || msg.includes('blocked')) throw new Error('CONTENT_BLOCKED')
    if (msg.includes('429') || msg.includes('quota')) throw new Error('RATE_LIMITED')
    throw new Error('TIMEOUT')
  }

  const text = result.response.text()

  let parsed: { hooks: HookData[] }
  try {
    parsed = JSON.parse(text) as { hooks: HookData[] }
  } catch {
    throw new Error('PARSE_ERROR')
  }

  if (!Array.isArray(parsed.hooks) || parsed.hooks.length === 0) {
    throw new Error('PARSE_ERROR')
  }

  const isValidHook = (h: unknown): h is HookData =>
    typeof h === 'object' &&
    h !== null &&
    typeof (h as HookData).text === 'string' &&
    Array.isArray((h as HookData).styleTags) &&
    typeof (h as HookData).clickScore === 'number' &&
    typeof (h as HookData).reason === 'string'

  if (!parsed.hooks.every(isValidHook)) {
    throw new Error('PARSE_ERROR')
  }

  return parsed.hooks
}
