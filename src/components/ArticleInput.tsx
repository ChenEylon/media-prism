import type { Article } from '../types'
import { Card, CardHeader, CardTitle, CardContent } from './ui/card'
import { Textarea } from './ui/textarea'

const ACCENT_COLORS: Record<number, string> = {
  1: '#22d3ee',
  2: '#a78bfa',
  3: '#fbbf24',
}

interface ArticleInputProps {
  article: Article
  onChange: (text: string) => void
}

export function ArticleInput({ article, onChange }: ArticleInputProps) {
  const accent = ACCENT_COLORS[article.id] ?? '#94a3b8'
  const charCount = article.text.length

  return (
    <Card className="flex flex-col h-full">
      <CardHeader>
        <div className="flex items-center gap-2">
          <span
            className="w-2.5 h-2.5 rounded-full flex-shrink-0"
            style={{ backgroundColor: accent }}
          />
          <CardTitle style={{ color: accent }}>{article.label}</CardTitle>
        </div>
        <p className="text-xs text-slate-500 pt-1">Paste article text below</p>
      </CardHeader>
      <CardContent className="flex flex-col flex-1 gap-2">
        <Textarea
          value={article.text}
          onChange={(e) => onChange(e.target.value)}
          placeholder="Paste the full text of your article here..."
          className="flex-1 min-h-[220px]"
        />
        <div className="flex items-center justify-between text-xs text-slate-500">
          <span>{charCount > 0 ? `${charCount.toLocaleString()} characters` : 'Empty'}</span>
          {article.analysis && (
            <span className="text-slate-400">
              Analyzed &mdash; Sentiment:{' '}
              <span
                style={{ color: article.analysis.sentiment >= 0 ? '#4ade80' : '#f87171' }}
                className="font-medium"
              >
                {article.analysis.sentiment > 0 ? '+' : ''}
                {article.analysis.sentiment}
              </span>
            </span>
          )}
        </div>
        {article.analysis && (
          <div className="flex flex-wrap gap-2 pt-1">
            <Badge label="Focus" value={article.analysis.focus} accent={accent} />
            <Badge label="Tone" value={article.analysis.tone} accent={accent} />
            <Badge label="Bias" value={`${article.analysis.bias_score}/100`} accent={accent} />
          </div>
        )}
      </CardContent>
    </Card>
  )
}

function Badge({ label, value, accent }: { label: string; value: string; accent: string }) {
  return (
    <span
      className="inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-xs font-medium border"
      style={{ borderColor: `${accent}40`, color: accent, backgroundColor: `${accent}10` }}
    >
      <span className="text-slate-500">{label}:</span> {value}
    </span>
  )
}
