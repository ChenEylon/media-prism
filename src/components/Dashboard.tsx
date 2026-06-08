import { useState } from 'react'
import { ScanText, Zap } from 'lucide-react'
import type { Article } from '../types'
import { analyzeMock } from '../lib/analysis'
import { ArticleInput } from './ArticleInput'
import { NarrativeChart } from './NarrativeChart'
import { Button } from './ui/button'

const INITIAL_ARTICLES: Article[] = [
  { id: 1, label: 'Article 1', text: '', analysis: null },
  { id: 2, label: 'Article 2', text: '', analysis: null },
  { id: 3, label: 'Article 3', text: '', analysis: null },
]

export function Dashboard() {
  const [articles, setArticles] = useState<Article[]>(INITIAL_ARTICLES)
  const [isAnalyzing, setIsAnalyzing] = useState(false)

  const hasContent = articles.some((a) => a.text.trim().length > 0)
  const hasAnalysis = articles.some((a) => a.analysis !== null)

  function handleChange(id: number, text: string) {
    setArticles((prev) =>
      prev.map((a) => (a.id === id ? { ...a, text, analysis: null } : a))
    )
  }

  function handleAnalyze() {
    setIsAnalyzing(true)
    setTimeout(() => {
      setArticles((prev) =>
        prev.map((a) => ({
          ...a,
          analysis: a.text.trim() ? analyzeMock(a.text) : null,
        }))
      )
      setIsAnalyzing(false)
    }, 600)
  }

  function handleReset() {
    setArticles(INITIAL_ARTICLES)
  }

  return (
    <div className="min-h-screen px-4 py-8 sm:px-8 lg:px-12">
      <header className="mb-10">
        <div className="flex items-center gap-3 mb-2">
          <div className="p-2 rounded-lg bg-cyan-400/10 border border-cyan-400/20">
            <ScanText className="w-6 h-6 text-cyan-400" />
          </div>
          <h1
            className="text-3xl font-bold tracking-tight"
            style={{ background: 'linear-gradient(90deg, #22d3ee, #a78bfa)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}
          >
            MediaPrism
          </h1>
        </div>
        <p className="text-slate-400 text-sm max-w-xl ml-14">
          Paste up to three news articles to compare their narrative framing, sentiment, and bias across key dimensions.
        </p>
      </header>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
        {articles.map((article) => (
          <ArticleInput
            key={article.id}
            article={article}
            onChange={(text) => handleChange(article.id, text)}
          />
        ))}
      </div>

      <div className="flex items-center gap-3 mt-6">
        <Button
          size="lg"
          onClick={handleAnalyze}
          disabled={!hasContent || isAnalyzing}
          className="gap-2"
        >
          <Zap className={`w-4 h-4 ${isAnalyzing ? 'animate-pulse' : ''}`} />
          {isAnalyzing ? 'Analyzing…' : 'Analyze Narratives'}
        </Button>
        {hasAnalysis && (
          <Button variant="ghost" onClick={handleReset}>
            Reset
          </Button>
        )}
      </div>

      {hasAnalysis && <NarrativeChart articles={articles} />}

      {!hasAnalysis && (
        <div className="mt-16 text-center text-slate-600 text-sm">
          <p>Paste article content above, then click <span className="text-slate-400">Analyze Narratives</span> to generate visualizations.</p>
        </div>
      )}
    </div>
  )
}
