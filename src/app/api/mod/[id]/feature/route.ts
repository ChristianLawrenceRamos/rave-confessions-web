import { NextRequest, NextResponse } from 'next/server'
import { prisma } from '@/lib/prisma'
import { requireModerator } from '@/lib/auth'

export async function POST(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const moderator = await requireModerator()(request)
    const { type } = await request.json()
    const resolvedParams = await params
    const confessionId = resolvedParams.id
    
    if (!type || !['viral', 'content'].includes(type)) {
      return NextResponse.json(
        { error: 'Valid type (viral or content) is required' },
        { status: 400 }
      )
    }
    
    // Update confession features
    const updateData: any = {}
    if (type === 'viral') {
      updateData.featuredViral = true
    } else {
      updateData.featuredContent = true
    }
    
    const confession = await prisma.confession.update({
      where: { id: confessionId },
      data: updateData
    })
    
    // Record moderation action
    await prisma.moderationAction.create({
      data: {
        confessionId,
        moderatorId: moderator.id,
        action: type === 'viral' ? 'FEATURE_VIRAL' : 'FEATURE_CONTENT'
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
    console.error('Mod feature error:', error)
    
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
      { error: 'Failed to feature confession' },
      { status: 500 }
    )
  }
}
