import type { AnalysisResult } from '../types'

const POLITICAL_KEYWORDS = ['government', 'president', 'election', 'policy', 'congress', 'senate', 'vote', 'democrat', 'republican', 'political', 'legislation', 'administration']
const ECONOMIC_KEYWORDS = ['economy', 'market', 'inflation', 'gdp', 'trade', 'tariff', 'stock', 'financial', 'bank', 'investment', 'jobs', 'unemployment', 'growth', 'recession']
const SOCIAL_KEYWORDS = ['community', 'society', 'culture', 'education', 'health', 'family', 'rights', 'protest', 'people', 'public', 'social', 'diversity', 'religion']
const SENSATIONAL_KEYWORDS = ['shocking', 'explosive', 'outrage', 'chaos', 'crisis', 'disaster', 'scandal', 'bombshell', 'breaking', 'urgent', 'alarming', 'devastating', 'unprecedented', 'unbelievable']

function countKeywords(text: string, keywords: string[]): number {
  const lower = text.toLowerCase()
  return keywords.reduce((count, kw) => count + (lower.split(kw).length - 1), 0)
}

function simpleHash(text: string): number {
  let hash = 0
  for (let i = 0; i < text.length; i++) {
    hash = ((hash << 5) - hash + text.charCodeAt(i)) | 0
  }
  return Math.abs(hash)
}

export function analyzeMock(text: string): AnalysisResult {
  if (!text.trim()) {
    return { sentiment: 0, focus: 'Social', tone: 'Objective', bias_score: 0 }
  }

  const words = text.trim().split(/\s+/).length
  const sentences = text.split(/[.!?]+/).filter(Boolean).length
  const exclamations = (text.match(/!/g) || []).length
  const caps = (text.match(/\b[A-Z]{2,}\b/g) || []).length

  const politicalScore = countKeywords(text, POLITICAL_KEYWORDS)
  const economicScore = countKeywords(text, ECONOMIC_KEYWORDS)
  const socialScore = countKeywords(text, SOCIAL_KEYWORDS)
  const sensationalScore = countKeywords(text, SENSATIONAL_KEYWORDS)

  const focusScores = { Political: politicalScore, Economic: economicScore, Social: socialScore }
  const focus = (Object.keys(focusScores) as Array<keyof typeof focusScores>).reduce(
    (a, b) => (focusScores[a] >= focusScores[b] ? a : b),
    'Social' as keyof typeof focusScores
  )

  const sensationalismRatio = (exclamations + caps * 0.5 + sensationalScore * 2) / Math.max(sentences, 1)
  const tone: 'Sensationalist' | 'Objective' = sensationalismRatio > 0.8 ? 'Sensationalist' : 'Objective'

  const hash = simpleHash(text.slice(0, 200))
  const baseVariance = (hash % 40) - 20
  const negativity = sensationalScore * 3
  const positivityHints = (text.match(/\b(improve|success|growth|progress|gain|benefit)\b/gi) || []).length
  const rawSentiment = baseVariance - negativity + positivityHints * 5
  const sentiment = Math.max(-100, Math.min(100, rawSentiment))

  const wordDiversityFactor = Math.min(1, words / 300)
  const bias_score = Math.min(100, Math.round(
    (sensationalScore * 8 + (exclamations / Math.max(sentences, 1)) * 20 + caps * 3) * wordDiversityFactor + (hash % 15)
  ))

  return { sentiment, focus, tone, bias_score }
}
