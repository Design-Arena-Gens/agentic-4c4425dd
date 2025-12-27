import { NextResponse } from 'next/server'

export async function POST(request: Request) {
  try {
    const { topic, niche } = await request.json()

    if (!topic) {
      return NextResponse.json({ error: 'Topic is required' }, { status: 400 })
    }

    // Generate script with Claude-style content
    const script = generateScript(topic, niche)
    const title = generateTitle(topic, niche)
    const description = generateDescription(topic, title)
    const tags = generateTags(topic, niche)
    const imagePrompt = generateImagePrompt(topic, niche)

    return NextResponse.json({
      script,
      title,
      description,
      tags,
      imagePrompt
    })
  } catch (error) {
    console.error('Generation error:', error)
    return NextResponse.json({ error: 'Generation failed' }, { status: 500 })
  }
}

function generateScript(topic: string, niche: string): string {
  const hooks = [
    "Wait, this will blow your mind...",
    "Stop scrolling! This is game-changing...",
    "Nobody talks about this, but...",
    "Here's what the experts don't tell you...",
    "This changed everything for me..."
  ]

  const transitions = [
    "Here's the thing:",
    "But wait, there's more:",
    "Now, here's the best part:",
    "Let me break it down:",
    "And this is crucial:"
  ]

  const ctas = [
    "Follow for more tips like this!",
    "Save this for later!",
    "Share this with someone who needs to see it!",
    "Comment if you agree!",
    "Hit that follow button for daily content!"
  ]

  const hook = hooks[Math.floor(Math.random() * hooks.length)]
  const transition = transitions[Math.floor(Math.random() * transitions.length)]
  const cta = ctas[Math.floor(Math.random() * ctas.length)]

  let content = ''

  if (niche === 'motivation') {
    content = `Your mindset is everything. When you face challenges, remember that every successful person started exactly where you are. The difference? They didn't give up.\n\n${transition}\n\nSuccess isn't about being perfect. It's about showing up every single day, even when you don't feel like it. That's what separates dreamers from achievers.`
  } else if (niche === 'tech') {
    content = `The tech industry is evolving faster than ever. ${topic} is revolutionizing how we work and live.\n\n${transition}\n\nCompanies are already implementing this at scale. If you're not learning about it now, you're falling behind. The future belongs to those who adapt.`
  } else if (niche === 'business') {
    content = `Want to know the secret to ${topic}? It's simpler than you think. Most entrepreneurs overcomplicate everything.\n\n${transition}\n\nFocus on solving real problems. Build something people actually want. Everything else is just noise. That's how billion-dollar companies are built.`
  } else if (niche === 'fitness') {
    content = `The truth about ${topic} might surprise you. Your body is capable of incredible things when you treat it right.\n\n${transition}\n\nConsistency beats intensity every time. Small daily actions compound into massive results. That's the real secret to transformation.`
  } else {
    content = `Let's talk about ${topic}. This is something that can make a real difference.\n\n${transition}\n\nThe key is understanding the fundamentals and applying them consistently. Most people skip the basics and wonder why they fail.`
  }

  return `${hook}\n\n${content}\n\n${cta}`
}

function generateTitle(topic: string, niche: string): string {
  const templates = [
    `The Truth About ${topic} 😱`,
    `${topic} - What Nobody Tells You`,
    `How ${topic} Changed My Life`,
    `${topic}: The Ultimate Guide`,
    `Why Everyone Is Talking About ${topic}`,
    `${topic} Explained in 60 Seconds`,
    `The ${topic} Secret They Don't Want You To Know`
  ]

  return templates[Math.floor(Math.random() * templates.length)]
}

function generateDescription(topic: string, title: string): string {
  return `${title}

In this short, I break down everything you need to know about ${topic}. This is a complete game-changer!

🔥 Key Takeaways:
• Actionable insights you can use today
• Proven strategies that actually work
• Real-world examples and applications

💡 Want more content like this? Follow for daily tips and insights!

📌 Save this video to come back to later!

👥 Tag someone who needs to see this!

#shorts #viral #trending

---
This content is for educational and entertainment purposes. Always do your own research and consult professionals when needed.`
}

function generateTags(topic: string, niche: string): string[] {
  const commonTags = ['shorts', 'viral', 'trending', 'fyp', 'foryou']

  const nicheTags: Record<string, string[]> = {
    motivation: ['motivation', 'inspiration', 'success', 'mindset', 'goals'],
    tech: ['technology', 'ai', 'innovation', 'future', 'tech'],
    business: ['business', 'entrepreneur', 'startup', 'money', 'success'],
    fitness: ['fitness', 'workout', 'health', 'gym', 'wellness'],
    cooking: ['cooking', 'recipe', 'food', 'chef', 'kitchen'],
    gaming: ['gaming', 'gamer', 'gameplay', 'videogames', 'esports'],
    education: ['education', 'learning', 'knowledge', 'study', 'tutorial'],
    comedy: ['comedy', 'funny', 'humor', 'laugh', 'memes'],
    travel: ['travel', 'adventure', 'explore', 'wanderlust', 'vacation']
  }

  const tags = [...commonTags, ...(nicheTags[niche] || ['tips', 'advice', 'howto', 'guide', 'facts'])]

  return tags.slice(0, 10)
}

function generateImagePrompt(topic: string, niche: string): string {
  const styles = [
    'cinematic, dramatic lighting, high quality',
    'vibrant colors, eye-catching, professional',
    'minimalist, clean, modern aesthetic',
    'bold typography, gradient background, sleek',
    'dynamic composition, energetic, attention-grabbing'
  ]

  const style = styles[Math.floor(Math.random() * styles.length)]

  const nicheVisuals: Record<string, string> = {
    motivation: 'person at mountain peak at sunrise, inspirational atmosphere',
    tech: 'futuristic digital interface, glowing elements, high-tech environment',
    business: 'modern office, professional setting, success imagery',
    fitness: 'athletic person working out, gym environment, energetic',
    cooking: 'professional kitchen, delicious food, appetizing presentation',
    gaming: 'gaming setup with RGB lights, intense gameplay moment',
    education: 'clean study space, books, learning environment',
    comedy: 'colorful, playful elements, fun and engaging',
    travel: 'stunning destination, adventure vibes, wanderlust'
  }

  const visual = nicheVisuals[niche] || 'professional setting, engaging visual'

  return `Create a vertical 9:16 YouTube Short thumbnail about ${topic}. ${visual}. ${style}. Text overlay with bold, readable font. Design should grab attention in first 2 seconds of scrolling.`
}
