import type { FormState } from '@/types'

const PLATFORM_HINTS: Record<string, string> = {
  '小红书': '口语化、情感共鸣、生活方式感强，适合女性向内容',
  '抖音': '快节奏、冲击感强、悬念感、口语化',
  'YouTube': '价值驱动、搜索意图清晰，可中英双语',
  'Instagram': '视觉感强、lifestyle 情绪化',
  'Facebook': '故事感、中长文、情感共鸣',
  'X': '观点犀利、简短有力、话题性强',
}

export function buildPrompt(formState: FormState): string {
  const { topic, platform, contentType } = formState
  const hint = PLATFORM_HINTS[platform] ?? ''

  return `你是一名专业的内容营销文案专家，擅长为社交媒体创作高点击率的开场 Hook。

任务：为以下内容生成 10 个不同风格的爆款 Hook 开头，风格必须各不相同。

主题：${topic}
目标平台：${platform}（特性：${hint}）
内容类型：${contentType}

请严格按以下 JSON 格式返回，不要包含任何额外文字或 markdown 代码块：
{
  "hooks": [
    {
      "text": "hook 文案正文（适合该平台的语气和长度）",
      "styleTags": ["风格标签1", "风格标签2"],
      "clickScore": 8.5,
      "reason": "推荐理由，1-2句话说明为何这个开头有效"
    }
  ]
}

风格标签参考（从中选择或自创）：情绪共鸣、痛点直击、悬念开场、数字冲击、反常识、故事引入、提问式、实用干货、冲突感、权威背书

确保返回完整的 10 条 hook，每条风格差异明显。`
}
