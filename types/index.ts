export type Platform =
  | '小红书'
  | '抖音'
  | 'Facebook'
  | 'YouTube'
  | 'Instagram'
  | 'X'

export type ContentType =
  | '视频'
  | '图文'
  | '产品广告'
  | '教程'
  | '观点文'

export interface FormState {
  topic: string
  platform: Platform
  contentType: ContentType
}

export interface Hook {
  id: string
  text: string
  styleTags: string[]
  clickScore: number
  reason: string
}

export interface HistoryItem {
  id: string
  createdAt: number
  formState: FormState
  hooks: Hook[]
  favorites: string[]
}

export type GenerateErrorCode =
  | 'MISSING_API_KEY'
  | 'INVALID_INPUT'
  | 'CONTENT_BLOCKED'
  | 'RATE_LIMITED'
  | 'PARSE_ERROR'
  | 'TIMEOUT'
  | 'NETWORK_ERROR'
