import { NextRequest, NextResponse } from 'next/server'
import { prisma } from '@/lib/prisma'
import { recalcSection, getConfig } from '@/lib/config'

export async function POST(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { choice, deviceHash } = await request.json()
    const resolvedParams = await params
    const confessionId = resolvedParams.id
    
    if (!choice || !['A', 'B'].includes(choice)) {
      return NextResponse.json(
        { error: 'Valid choice (A or B) is required' },
        { status: 400 }
      )
    }
    
    // Get confession
    const confession = await prisma.confession.findUnique({
      where: { id: confessionId }
    })
    
    if (!confession) {
      return NextResponse.json(
        { error: 'Confession not found' },
        { status: 404 }
      )
    }
    
    if (confession.status !== 'LIVE') {
      return NextResponse.json(
        { error: 'Cannot vote on non-live confession' },
        { status: 400 }
      )
    }
    
    // Check for existing vote (prevent duplicate voting)
    const existingVote = await prisma.vote.findFirst({
      where: {
        confessionId,
        OR: [
          ...(deviceHash ? [{ deviceHash }] : []),
          // In a real app, you'd also check userId if authenticated
        ]
      }
    })
    
    if (existingVote) {
      return NextResponse.json(
        { error: 'Already voted on this confession' },
        { status: 400 }
      )
    }
    
    // Create vote
    await prisma.vote.create({
      data: {
        confessionId,
        choice: choice as 'A' | 'B',
        deviceHash
      }
    })
    
    // Update confession vote counts
    const newVotesA = confession.votesA + (choice === 'A' ? 1 : 0)
    const newVotesB = confession.votesB + (choice === 'B' ? 1 : 0)
    const newTotalVotes = newVotesA + newVotesB
    
    // Get config to recalculate section
    const config = await getConfig()
    const newSection = recalcSection(newVotesA, newVotesB, config.MIN_VOTES, config.MAJORITY_PCT)
    
    const updatedConfession = await prisma.confession.update({
      where: { id: confessionId },
      data: {
        votesA: newVotesA,
        votesB: newVotesB,
        totalVotes: newTotalVotes,
        section: newSection
      }
    })
    
    return NextResponse.json({
      id: updatedConfession.id,
      text: updatedConfession.text,
      status: updatedConfession.status,
      section: updatedConfession.section,
      votesA: updatedConfession.votesA,
      votesB: updatedConfession.votesB,
      totalVotes: updatedConfession.totalVotes,
      featuredViral: updatedConfession.featuredViral,
      featuredContent: updatedConfession.featuredContent,
      createdAt: updatedConfession.createdAt
    })
  } catch (error) {
    console.error('Vote error:', error)
    return NextResponse.json(
      { error: 'Failed to record vote' },
      { status: 500 }
    )
  }
}
