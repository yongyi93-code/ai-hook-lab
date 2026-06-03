/**
 * @jest-environment node
 */
import { POST } from '@/app/api/generate/route'
import { NextRequest } from 'next/server'

jest.mock('@google/generative-ai', () => ({
  GoogleGenerativeAI: jest.fn().mockImplementation(() => ({
    getGenerativeModel: jest.fn().mockReturnValue({
      generateContent: jest.fn().mockResolvedValue({
        response: {
          text: () =>
            JSON.stringify({
              hooks: Array.from({ length: 10 }, (_, i) => ({
                text: `Hook ${i + 1}`,
                styleTags: ['测试标签'],
                clickScore: 8.0,
                reason: '测试理由',
              })),
            }),
        },
      }),
    }),
  })),
}))

function makeRequest(body: object) {
  return new NextRequest('http://localhost/api/generate', {
    method: 'POST',
    body: JSON.stringify(body),
    headers: { 'Content-Type': 'application/json' },
  })
}

const savedKey = process.env.GEMINI_API_KEY
beforeEach(() => { process.env.GEMINI_API_KEY = 'test-key' })
afterEach(() => {
  if (savedKey !== undefined) process.env.GEMINI_API_KEY = savedKey
  else delete process.env.GEMINI_API_KEY
})

describe('POST /api/generate', () => {
  it('returns 400 MISSING_API_KEY when env var is absent', async () => {
    delete process.env.GEMINI_API_KEY
    const res = await POST(makeRequest({ topic: 'test', platform: '小红书', contentType: '图文' }))
    expect(res.status).toBe(400)
    expect((await res.json()).error).toBe('MISSING_API_KEY')
  })

  it('returns 400 INVALID_INPUT when topic is empty', async () => {
    const res = await POST(makeRequest({ topic: '', platform: '小红书', contentType: '图文' }))
    expect(res.status).toBe(400)
    expect((await res.json()).error).toBe('INVALID_INPUT')
  })

  it('returns 400 INVALID_INPUT when platform is invalid', async () => {
    const res = await POST(makeRequest({ topic: 'test', platform: 'WeChat', contentType: '图文' }))
    expect(res.status).toBe(400)
    expect((await res.json()).error).toBe('INVALID_INPUT')
  })

  it('returns 200 with 10 hooks on valid request', async () => {
    const res = await POST(makeRequest({ topic: '减脂', platform: '小红书', contentType: '图文' }))
    expect(res.status).toBe(200)
    const data = await res.json()
    expect(data.hooks).toHaveLength(10)
    expect(data.hooks[0]).toMatchObject({
      id: expect.any(String),
      text: expect.any(String),
      styleTags: expect.any(Array),
      clickScore: expect.any(Number),
      reason: expect.any(String),
    })
  })
})
