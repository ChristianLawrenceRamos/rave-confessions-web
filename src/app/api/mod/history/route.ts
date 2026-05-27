import { NextRequest, NextResponse } from 'next/server'
import { prisma } from '@/lib/prisma'
import { requireModerator } from '@/lib/auth'

export async function GET(request: NextRequest) {
  try {
    await requireModerator()(request)
    
    const actions = await prisma.moderationAction.findMany({
      include: {
        confession: {
          select: { id: true, text: true }
        },
        moderator: {
          select: { id: true, email: true }
        }
      },
      orderBy: { createdAt: 'desc' },
      take: 100
    })
    
    return NextResponse.json({
      actions: actions.map(action => ({
        id: action.id,
        confessionId: action.confessionId,
        confessionText: action.confession.text.substring(0, 100) + '...',
        moderatorEmail: action.moderator.email,
        action: action.action,
        note: action.note,
        createdAt: action.createdAt
      }))
    })
  } catch (error) {
    console.error('Mod history error:', error)
    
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
      { error: 'Failed to fetch moderation history' },
      { status: 500 }
    )
  }
}
