import { prisma } from './prisma'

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

const DEFAULT_CONFIG: AppConfig = {
  MIN_VOTES: 25,
  MAJORITY_PCT: 0.60,
  DISCLAIMER_TEXT: "Rave Confessions contains both PLUR ✨ and Not-So-PLUR 😈 content. You may encounter shocking, offensive, or explicit material. By continuing, you understand this is for entertainment purposes only, all posts are anonymous, and moderation is limited. Viewer discretion advised.",
  AXIS_LABEL_LEFT: "Not-So-PLUR",
  AXIS_LABEL_RIGHT: "PLUR",
  AXIS_EMOJI_LEFT: "😈",
  AXIS_EMOJI_RIGHT: "💖",
  COLOR_LEFT: "#FF0033",
  COLOR_RIGHT: "#FF66FF",
  TAB_LABELS: {
    swing: "Swing",
    left: "Not-So-PLUR",
    right: "PLUR"
  }
}

export async function getConfig(): Promise<AppConfig> {
  try {
    const settings = await prisma.setting.findMany()
    const config: Partial<AppConfig> = {}
    
    for (const setting of settings) {
      const key = setting.key as keyof AppConfig
      if (key === 'TAB_LABELS') {
        config[key] = JSON.parse(setting.value)
      } else if (key === 'MIN_VOTES' || key === 'MAJORITY_PCT') {
        config[key] = parseFloat(setting.value)
      } else {
        config[key] = setting.value as any
      }
    }
    
    return { ...DEFAULT_CONFIG, ...config }
  } catch (error) {
    console.error('Error loading config:', error)
    return DEFAULT_CONFIG
  }
}

export async function updateConfig(updates: Partial<AppConfig>): Promise<AppConfig> {
  try {
    const updatePromises = Object.entries(updates).map(([key, value]) => {
      const stringValue = key === 'TAB_LABELS' ? JSON.stringify(value) : String(value)
      return prisma.setting.upsert({
        where: { key },
        update: { value: stringValue },
        create: { key, value: stringValue }
      })
    })
    
    await Promise.all(updatePromises)
    return await getConfig()
  } catch (error) {
    console.error('Error updating config:', error)
    throw new Error('Failed to update configuration')
  }
}

export async function initializeConfig(): Promise<void> {
  try {
    const existingSettings = await prisma.setting.count()
    if (existingSettings === 0) {
      console.log('Initializing default configuration...')
      await updateConfig(DEFAULT_CONFIG)
    }
  } catch (error) {
    console.error('Error initializing config:', error)
  }
}

export function recalcSection(votesA: number, votesB: number, minVotes: number, majorityPct: number): 'SWING' | 'LEFT' | 'RIGHT' {
  const total = votesA + votesB
  
  if (total < minVotes) {
    return 'SWING'
  }
  
  const votesBPct = votesB / total
  const votesAPct = votesA / total
  
  if (votesBPct >= majorityPct) {
    return 'RIGHT'
  } else if (votesAPct >= majorityPct) {
    return 'LEFT'
  } else {
    return 'SWING'
  }
}
