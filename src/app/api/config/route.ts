import { NextRequest, NextResponse } from 'next/server'
import { getConfig, updateConfig } from '@/lib/config'
import { requireAdmin } from '@/lib/auth'

export async function GET() {
  try {
    const config = await getConfig()
    return NextResponse.json(config)
  } catch (error) {
    console.error('Config GET error:', error)
    return NextResponse.json(
      { error: 'Failed to load configuration' },
      { status: 500 }
    )
  }
}

export async function POST(request: NextRequest) {
  try {
    const user = await requireAdmin()(request)
    const updates = await request.json()
    
    // Validate the updates
    const allowedKeys = [
      'MIN_VOTES', 'MAJORITY_PCT', 'DISCLAIMER_TEXT',
      'AXIS_LABEL_LEFT', 'AXIS_LABEL_RIGHT',
      'AXIS_EMOJI_LEFT', 'AXIS_EMOJI_RIGHT',
      'COLOR_LEFT', 'COLOR_RIGHT', 'TAB_LABELS'
    ]
    
    const filteredUpdates = Object.fromEntries(
      Object.entries(updates).filter(([key]) => allowedKeys.includes(key))
    )
    
    // Validate types
    if (filteredUpdates.MIN_VOTES && (typeof filteredUpdates.MIN_VOTES !== 'number' || filteredUpdates.MIN_VOTES < 1)) {
      return NextResponse.json(
        { error: 'MIN_VOTES must be a positive number' },
        { status: 400 }
      )
    }
    
    if (filteredUpdates.MAJORITY_PCT && (typeof filteredUpdates.MAJORITY_PCT !== 'number' || filteredUpdates.MAJORITY_PCT < 0 || filteredUpdates.MAJORITY_PCT > 1)) {
      return NextResponse.json(
        { error: 'MAJORITY_PCT must be between 0 and 1' },
        { status: 400 }
      )
    }
    
    const updatedConfig = await updateConfig(filteredUpdates)
    
    return NextResponse.json(updatedConfig)
  } catch (error) {
    console.error('Config POST error:', error)
    
    if (error instanceof Error && error.message.includes('Authentication')) {
      return NextResponse.json(
        { error: 'Authentication required' },
        { status: 401 }
      )
    }
    
    if (error instanceof Error && error.message.includes('permissions')) {
      return NextResponse.json(
        { error: 'Admin access required' },
        { status: 403 }
      )
    }
    
    return NextResponse.json(
      { error: 'Failed to update configuration' },
      { status: 500 }
    )
  }
}
