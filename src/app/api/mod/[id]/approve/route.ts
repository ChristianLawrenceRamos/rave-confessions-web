import { NextRequest, NextResponse } from 'next/server'
import { prisma } from '@/lib/prisma'
import { requireModerator } from '@/lib/auth'

export async function POST(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const moderator = await requireModerator()(request)
    const resolvedParams = await params
    const confessionId = resolvedParams.id
    
    // Update confession status
    const confession = await prisma.confession.update({
      where: { id: confessionId },
      data: { status: 'LIVE' }
    })
    
    // Record moderation action
    await prisma.moderationAction.create({
      data: {
        confessionId,
        moderatorId: moderator.id,
        action: 'APPROVE'
      }
    })
    
    return NextResponse.json({
      id: confession.id,
      text: confession.text,
      status: confession.status,
      section: confession.section,
      votesA: confession.votesA,
      votesB: confession.votesB,
      totalVotes: confession.totalVotes,
      featuredViral: confession.featuredViral,
      featuredContent: confession.featuredContent,
      createdAt: confession.createdAt
    })
  } catch (error) {
    console.error('Mod approve error:', error)
    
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
      { error: 'Failed to approve confession' },
      { status: 500 }
    )
  }
}
