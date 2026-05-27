'use client'

import React, { createContext, useContext, useEffect, useState } from 'react'

export interface AppConfig {
  MIN_VOTES: number
  MAJORITY_PCT: number
  DISCLAIMER_TEXT: string
  AXIS_LABEL_LEFT: string
  AXIS_LABEL_RIGHT: string
  AXIS_EMOJI_LEFT: string
  AXIS_EMOJI_RIGHT: string
  COLOR_LEFT: string
  COLOR_RIGHT: string
  TAB_LABELS: {
    swing: string
    left: string
    right: string
  }
}

interface ConfigContextType {
  config: AppConfig | null
  loading: boolean
  error: string | null
  refetch: () => Promise<void>
}

const ConfigContext = createContext<ConfigContextType | undefined>(undefined)

export function ConfigProvider({ children }: { children: React.ReactNode }) {
  const [config, setConfig] = useState<AppConfig | null>(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  const fetchConfig = async () => {
    try {
      setLoading(true)
      setError(null)
      
      const response = await fetch('/api/config')
      if (!response.ok) {
        throw new Error('Failed to fetch configuration')
      }
      
      const configData = await response.json()
      setConfig(configData)
    } catch (err) {
      console.error('Config fetch error:', err)
      setError(err instanceof Error ? err.message : 'Unknown error')
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    fetchConfig()
  }, [])

  return (
    <ConfigContext.Provider value={{ config, loading, error, refetch: fetchConfig }}>
      {children}
    </ConfigContext.Provider>
  )
}

export function useConfig() {
  const context = useContext(ConfigContext)
  if (context === undefined) {
    throw new Error('useConfig must be used within a ConfigProvider')
  }
  return context
}
