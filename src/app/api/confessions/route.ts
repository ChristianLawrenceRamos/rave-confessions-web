import { NextRequest, NextResponse } from 'next/server'
import { prisma } from '@/lib/prisma'

export async function POST(request: NextRequest) {
  try {
    const { text } = await request.json()
    
    if (!text || typeof text !== 'string' || text.trim().length === 0) {
      return NextResponse.json(
        { error: 'Confession text is required' },
        { status: 400 }
      )
    }
    
    if (text.length > 1000) {
      return NextResponse.json(
        { error: 'Confession text must be less than 1000 characters' },
        { status: 400 }
      )
    }
    
    const confession = await prisma.confession.create({
      data: {
        text: text.trim(),
        status: 'PENDING',
        section: 'SWING',
        votesA: 0,
        votesB: 0,
        totalVotes: 0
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
    }, { status: 201 })
  } catch (error) {
    console.error('Confession creation error:', error)
    return NextResponse.json(
      { error: 'Failed to create confession' },
      { status: 500 }
    )
  }
}

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url)
    const section = searchParams.get('section') as 'SWING' | 'LEFT' | 'RIGHT' | null
    const cursor = searchParams.get('cursor')
    const limit = parseInt(searchParams.get('limit') || '20')
    
    const where = section ? { section, status: 'LIVE' as const } : { status: 'LIVE' as const }
    
    const confessions = await prisma.confession.findMany({
      where,
      orderBy: { createdAt: 'desc' },
      take: limit + 1,
      ...(cursor && {
        cursor: { id: cursor },
        skip: 1
      })
    })
    
    const hasNextPage = confessions.length > limit
    const data = hasNextPage ? confessions.slice(0, -1) : confessions
    
    return NextResponse.json({
      confessions: data.map(confession => ({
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
      })),
      nextCursor: hasNextPage ? data[data.length - 1]?.id : null
    })
  } catch (error) {
    console.error('Confessions fetch error:', error)
    return NextResponse.json(
      { error: 'Failed to fetch confessions' },
      { status: 500 }
    )
  }
}
