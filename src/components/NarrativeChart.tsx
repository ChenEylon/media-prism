import {
  RadarChart,
  Radar,
  PolarGrid,
  PolarAngleAxis,
  PolarRadiusAxis,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
  ReferenceLine,
} from 'recharts'
import type { Article } from '../types'
import { Card, CardHeader, CardTitle, CardContent } from './ui/card'

const ARTICLE_COLORS = ['#22d3ee', '#a78bfa', '#fbbf24']

interface NarrativeChartProps {
  articles: Article[]
}

export function NarrativeChart({ articles }: NarrativeChartProps) {
  const analyzed = articles.filter((a) => a.analysis !== null)
  if (analyzed.length === 0) return null

  const radarData = [
    { axis: 'Sentiment', ...Object.fromEntries(analyzed.map((a) => [a.label, Math.round((a.analysis!.sentiment + 100) / 2)])) },
    { axis: 'Objectivity', ...Object.fromEntries(analyzed.map((a) => [a.label, a.analysis!.tone === 'Objective' ? 80 : 20])) },
    { axis: 'Low Bias', ...Object.fromEntries(analyzed.map((a) => [a.label, 100 - a.analysis!.bias_score])) },
    {
      axis: 'Political',
      ...Object.fromEntries(analyzed.map((a) => [a.label, a.analysis!.focus === 'Political' ? 85 : 30])),
    },
    {
      axis: 'Economic',
      ...Object.fromEntries(analyzed.map((a) => [a.label, a.analysis!.focus === 'Economic' ? 85 : 30])),
    },
    {
      axis: 'Social',
      ...Object.fromEntries(analyzed.map((a) => [a.label, a.analysis!.focus === 'Social' ? 85 : 30])),
    },
  ]

  const barData = analyzed.map((a) => ({
    name: a.label,
    Sentiment: a.analysis!.sentiment,
  }))

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mt-8">
      <Card>
        <CardHeader>
          <CardTitle>Narrative Profile — Radar</CardTitle>
          <p className="text-xs text-slate-500 pt-1">Multi-dimensional comparison across articles</p>
        </CardHeader>
        <CardContent>
          <ResponsiveContainer width="100%" height={340}>
            <RadarChart data={radarData} margin={{ top: 10, right: 20, bottom: 10, left: 20 }}>
              <PolarGrid stroke="#334155" />
              <PolarAngleAxis dataKey="axis" tick={{ fill: '#94a3b8', fontSize: 12 }} />
              <PolarRadiusAxis domain={[0, 100]} tick={false} axisLine={false} />
              {analyzed.map((a, i) => (
                <Radar
                  key={a.id}
                  name={a.label}
                  dataKey={a.label}
                  stroke={ARTICLE_COLORS[i]}
                  fill={ARTICLE_COLORS[i]}
                  fillOpacity={0.15}
                  strokeWidth={2}
                />
              ))}
              <Legend
                wrapperStyle={{ fontSize: '12px', color: '#94a3b8', paddingTop: '12px' }}
              />
              <Tooltip
                contentStyle={{ backgroundColor: '#1e293b', border: '1px solid #334155', borderRadius: '8px', color: '#f1f5f9', fontSize: '12px' }}
              />
            </RadarChart>
          </ResponsiveContainer>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Sentiment Score — Bar Chart</CardTitle>
          <p className="text-xs text-slate-500 pt-1">Raw sentiment from −100 (negative) to +100 (positive)</p>
        </CardHeader>
        <CardContent>
          <ResponsiveContainer width="100%" height={340}>
            <BarChart data={barData} margin={{ top: 10, right: 20, bottom: 10, left: 0 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="#334155" vertical={false} />
              <XAxis dataKey="name" tick={{ fill: '#94a3b8', fontSize: 12 }} axisLine={false} tickLine={false} />
              <YAxis domain={[-100, 100]} tick={{ fill: '#94a3b8', fontSize: 11 }} axisLine={false} tickLine={false} />
              <ReferenceLine y={0} stroke="#475569" strokeWidth={1} />
              <Tooltip
                contentStyle={{ backgroundColor: '#1e293b', border: '1px solid #334155', borderRadius: '8px', color: '#f1f5f9', fontSize: '12px' }}
                formatter={(value) => {
                  const n = Number(value)
                  return [n > 0 ? `+${n}` : n, 'Sentiment']
                }}
              />
              {analyzed.map((a, i) => (
                <Bar
                  key={a.id}
                  dataKey="Sentiment"
                  name={a.label}
                  fill={ARTICLE_COLORS[i]}
                  radius={[4, 4, 0, 0]}
                  maxBarSize={60}
                />
              ))}
            </BarChart>
          </ResponsiveContainer>
        </CardContent>
      </Card>
    </div>
  )
}
