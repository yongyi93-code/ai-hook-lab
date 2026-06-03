import { buildPrompt } from '@/lib/prompt'
import type { FormState } from '@/types'

const base: FormState = { topic: '减脂控制食欲', platform: '小红书', contentType: '图文' }

describe('buildPrompt', () => {
  it('includes topic', () => {
    expect(buildPrompt(base)).toContain('减脂控制食欲')
  })

  it('includes platform', () => {
    expect(buildPrompt(base)).toContain('小红书')
  })

  it('includes contentType', () => {
    expect(buildPrompt(base)).toContain('图文')
  })

  it('requests JSON format with "hooks" array key', () => {
    const prompt = buildPrompt(base)
    expect(prompt).toContain('"hooks"')
    expect(prompt.toLowerCase()).toContain('json')
  })

  it('requests exactly 10 hooks', () => {
    expect(buildPrompt(base)).toContain('10')
  })

  it('specifies all required hook fields', () => {
    const prompt = buildPrompt(base)
    expect(prompt).toContain('styleTags')
    expect(prompt).toContain('clickScore')
    expect(prompt).toContain('reason')
  })
})
