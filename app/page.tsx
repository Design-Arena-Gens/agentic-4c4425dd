'use client'

import { useState } from 'react'

interface ShortContent {
  script: string
  title: string
  description: string
  tags: string[]
  imagePrompt: string
  videoUrl?: string
  imageUrl?: string
}

export default function Home() {
  const [topic, setTopic] = useState('')
  const [niche, setNiche] = useState('general')
  const [loading, setLoading] = useState(false)
  const [content, setContent] = useState<ShortContent | null>(null)
  const [generating, setGenerating] = useState('')
  const [error, setError] = useState('')

  const niches = [
    'general',
    'motivation',
    'tech',
    'business',
    'fitness',
    'cooking',
    'gaming',
    'education',
    'comedy',
    'travel'
  ]

  const generateShort = async () => {
    if (!topic.trim()) {
      setError('Please enter a topic')
      return
    }

    setLoading(true)
    setError('')
    setContent(null)
    setGenerating('Generating script...')

    try {
      const response = await fetch('/api/generate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ topic, niche })
      })

      if (!response.ok) {
        throw new Error('Generation failed')
      }

      const data = await response.json()
      setContent(data)
      setGenerating('')
    } catch (err) {
      setError('Failed to generate content. Please try again.')
      setGenerating('')
    } finally {
      setLoading(false)
    }
  }

  const downloadScript = () => {
    if (!content) return
    const blob = new Blob([content.script], { type: 'text/plain' })
    const url = URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url
    a.download = 'short-script.txt'
    a.click()
  }

  return (
    <main className="min-h-screen p-8 bg-gradient-to-br from-purple-50 to-blue-50 dark:from-gray-900 dark:to-gray-800">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-12">
          <h1 className="text-5xl font-bold mb-4 bg-gradient-to-r from-purple-600 to-blue-600 bg-clip-text text-transparent">
            AI YouTube Shorts Automation
          </h1>
          <p className="text-gray-600 dark:text-gray-300 text-lg">
            Generate viral-ready YouTube Shorts scripts, titles, and visuals with AI
          </p>
        </div>

        <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-2xl p-8 mb-8">
          <div className="mb-6">
            <label className="block text-sm font-semibold mb-2 text-gray-700 dark:text-gray-200">
              Topic/Idea
            </label>
            <input
              type="text"
              value={topic}
              onChange={(e) => setTopic(e.target.value)}
              placeholder="e.g., '5 morning habits of successful people'"
              className="w-full px-4 py-3 rounded-lg border-2 border-gray-200 dark:border-gray-600 bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:border-purple-500 focus:outline-none transition"
            />
          </div>

          <div className="mb-6">
            <label className="block text-sm font-semibold mb-2 text-gray-700 dark:text-gray-200">
              Niche
            </label>
            <select
              value={niche}
              onChange={(e) => setNiche(e.target.value)}
              className="w-full px-4 py-3 rounded-lg border-2 border-gray-200 dark:border-gray-600 bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:border-purple-500 focus:outline-none transition"
            >
              {niches.map(n => (
                <option key={n} value={n}>{n.charAt(0).toUpperCase() + n.slice(1)}</option>
              ))}
            </select>
          </div>

          {error && (
            <div className="mb-6 p-4 bg-red-100 dark:bg-red-900/30 border border-red-400 text-red-700 dark:text-red-400 rounded-lg">
              {error}
            </div>
          )}

          <button
            onClick={generateShort}
            disabled={loading}
            className="w-full py-4 bg-gradient-to-r from-purple-600 to-blue-600 text-white font-bold rounded-lg hover:from-purple-700 hover:to-blue-700 disabled:opacity-50 disabled:cursor-not-allowed transition transform hover:scale-105 active:scale-95"
          >
            {loading ? 'Generating...' : 'Generate YouTube Short'}
          </button>

          {generating && (
            <div className="mt-4 text-center text-purple-600 dark:text-purple-400 font-medium animate-pulse">
              {generating}
            </div>
          )}
        </div>

        {content && (
          <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-2xl p-8 space-y-6">
            <div>
              <h2 className="text-2xl font-bold mb-2 text-gray-800 dark:text-white">Title</h2>
              <p className="text-lg text-gray-700 dark:text-gray-300 bg-purple-50 dark:bg-purple-900/30 p-4 rounded-lg">
                {content.title}
              </p>
            </div>

            <div>
              <h2 className="text-2xl font-bold mb-2 text-gray-800 dark:text-white">Script</h2>
              <div className="bg-gray-50 dark:bg-gray-900 p-6 rounded-lg border-2 border-gray-200 dark:border-gray-700">
                <pre className="whitespace-pre-wrap text-gray-800 dark:text-gray-200 font-mono text-sm leading-relaxed">
                  {content.script}
                </pre>
              </div>
              <button
                onClick={downloadScript}
                className="mt-3 px-6 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition"
              >
                Download Script
              </button>
            </div>

            <div>
              <h2 className="text-2xl font-bold mb-2 text-gray-800 dark:text-white">Description</h2>
              <p className="text-gray-700 dark:text-gray-300 bg-blue-50 dark:bg-blue-900/30 p-4 rounded-lg">
                {content.description}
              </p>
            </div>

            <div>
              <h2 className="text-2xl font-bold mb-2 text-gray-800 dark:text-white">Tags</h2>
              <div className="flex flex-wrap gap-2">
                {content.tags.map((tag, idx) => (
                  <span key={idx} className="px-4 py-2 bg-purple-100 dark:bg-purple-900/50 text-purple-800 dark:text-purple-300 rounded-full text-sm font-medium">
                    #{tag}
                  </span>
                ))}
              </div>
            </div>

            <div>
              <h2 className="text-2xl font-bold mb-2 text-gray-800 dark:text-white">Visual Prompt</h2>
              <p className="text-gray-700 dark:text-gray-300 bg-yellow-50 dark:bg-yellow-900/30 p-4 rounded-lg italic">
                {content.imagePrompt}
              </p>
              <p className="mt-2 text-sm text-gray-600 dark:text-gray-400">
                Use this prompt with image/video generation tools like Midjourney, DALL-E, or Runway ML
              </p>
            </div>
          </div>
        )}

        <div className="mt-12 bg-gradient-to-r from-purple-100 to-blue-100 dark:from-purple-900/30 dark:to-blue-900/30 rounded-2xl p-6">
          <h3 className="text-xl font-bold mb-4 text-gray-800 dark:text-white">📋 Next Steps</h3>
          <ol className="space-y-2 text-gray-700 dark:text-gray-300">
            <li><strong>1.</strong> Generate your content above</li>
            <li><strong>2.</strong> Copy the script and record your video (or use text-to-speech)</li>
            <li><strong>3.</strong> Use the visual prompt with AI image/video generators</li>
            <li><strong>4.</strong> Edit your short in CapCut, Premiere Pro, or similar</li>
            <li><strong>5.</strong> Upload to YouTube with the generated title, description, and tags</li>
          </ol>
        </div>
      </div>
    </main>
  )
}
