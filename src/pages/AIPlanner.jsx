import React from 'react'
import { useSearchParams } from 'react-router-dom'
import AIAssistant from '../components/AIAssistant'

export default function AIPlanner() {
  const [params] = useSearchParams()
  const query = params.get('query') ||
    (params.get('from') ? `Help me travel from ${params.get('from')} to ${params.get('to')} by ${params.get('type') || 'any transport'}. Compare all options with costs.` : '')

  return (
    <div className="pt-16 h-screen">
      <AIAssistant initialQuery={query} />
    </div>
  )
}
