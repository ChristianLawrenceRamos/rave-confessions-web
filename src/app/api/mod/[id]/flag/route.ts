import { NextRequest, NextResponse } from 'next/server'
import { prisma } from '@/lib/prisma'
import { requireModerator } from '@/lib/auth'

export async function POST(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const moderator = await requireModerator()(request)
    const { reason } = await request.json()
    const resolvedParams = await params
    const confessionId = resolvedParams.id
    
    // Create flag
    await prisma.flag.create({
      data: {
        confessionId,
        source: 'MODERATOR',
        reason: reason || null
      }
    })
    
    // Record moderation action
    await prisma.moderationAction.create({
      data: {
        confessionId,
        moderatorId: moderator.id,
        action: 'FLAG',
        note: reason
      }
    })
    
    return NextResponse.json({ success: true })
  } catch (error) {
    console.error('Mod flag error:', error)
    
    if (error instanceof Error && error.message.includes('Authentication')) {
      return NextResponse.json(
        { error: 'Authentication required' },
        { status: 401 }
      )
    }
    
    if (error instanceof Error && error.message.includes('permissions')) {
      return NextResponse.json(
        { error: 'Moderator access required' },
        { status: 403 }
      )
    }
    
    return NextResponse.json(
      { error: 'Failed to flag confession' },
      { status: 500 }
    )
  }
}
