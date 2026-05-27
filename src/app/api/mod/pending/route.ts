import { NextRequest, NextResponse } from 'next/server'
import { prisma } from '@/lib/prisma'
import { requireModerator } from '@/lib/auth'

export async function GET(request: NextRequest) {
  try {
    await requireModerator()(request)
    
    const confessions = await prisma.confession.findMany({
      where: { status: 'PENDING' },
      orderBy: { createdAt: 'asc' }
    })
    
    return NextResponse.json({
      confessions: confessions.map(confession => ({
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
      }))
    })
  } catch (error) {
    console.error('Mod pending error:', error)
    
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
      { error: 'Failed to fetch pending confessions' },
      { status: 500 }
    )
  }
}
