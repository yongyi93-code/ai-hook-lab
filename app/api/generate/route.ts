// app/api/generate/route.ts
import { NextRequest, NextResponse } from 'next/server'
import { generateHooks } from '@/lib/gemini'
import type { FormState } from '@/types'

const VALID_PLATFORMS = ['小红书', '抖音', 'Facebook', 'YouTube', 'Instagram', 'X']
const VALID_CONTENT_TYPES = ['视频', '图文', '产品广告', '教程', '观点文']

const ERROR_STATUS: Record<string, number> = {
  CONTENT_BLOCKED: 400,
  RATE_LIMITED: 429,
  PARSE_ERROR: 502,
  TIMEOUT: 504,
}

export async function POST(req: NextRequest) {
  if (!process.env.GEMINI_API_KEY) {
    return NextResponse.json({ error: 'MISSING_API_KEY' }, { status: 400 })
  }

  let body: FormState
  try {
    body = (await req.json()) as FormState
  } catch {
    return NextResponse.json({ error: 'INVALID_INPUT' }, { status: 400 })
  }

  const { topic, platform, contentType } = body

  if (
    !topic?.trim() ||
    !VALID_PLATFORMS.includes(platform) ||
    !VALID_CONTENT_TYPES.includes(contentType)
  ) {
    return NextResponse.json({ error: 'INVALID_INPUT' }, { status: 400 })
  }

  try {
    const rawHooks = await generateHooks({ topic: topic.trim(), platform, contentType })
    const hooks = rawHooks.map(h => ({ ...h, id: crypto.randomUUID() }))
    return NextResponse.json({ hooks })
  } catch (err: unknown) {
    const code = err instanceof Error ? err.message : 'UNKNOWN'
    const status = ERROR_STATUS[code] ?? 500
    return NextResponse.json({ error: code }, { status })
  }
}
