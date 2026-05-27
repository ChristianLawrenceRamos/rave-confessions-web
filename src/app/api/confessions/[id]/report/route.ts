import { NextRequest, NextResponse } from 'next/server'
import { prisma } from '@/lib/prisma'

export async function POST(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { reason } = await request.json()
    const resolvedParams = await params
    const confessionId = resolvedParams.id
    
    // Check if confession exists
    const confession = await prisma.confession.findUnique({
      where: { id: confessionId }
    })
    
    if (!confession) {
      return NextResponse.json(
        { error: 'Confession not found' },
        { status: 404 }
      )
    }
    
    // Create flag
    await prisma.flag.create({
      data: {
        confessionId,
        source: 'USER',
        reason: reason || null
      }
    })
    
    return NextResponse.json({ success: true })
  } catch (error) {
    console.error('Report error:', error)
    return NextResponse.json(
      { error: 'Failed to report confession' },
      { status: 500 }
    )
  }
}
