import { NextRequest, NextResponse } from 'next/server'
import { prisma } from '@/lib/prisma'
import { requireAdmin } from '@/lib/auth'

export async function GET(request: NextRequest) {
  try {
    await requireAdmin()(request)
    
    const flags = await prisma.flag.findMany({
      include: {
        confession: {
          select: { id: true, text: true }
        }
      },
      orderBy: { createdAt: 'desc' },
      take: 100
    })
    
    return NextResponse.json({
      flags: flags.map(flag => ({
        id: flag.id,
        confessionId: flag.confessionId,
        confessionText: flag.confession.text.substring(0, 100) + '...',
        source: flag.source,
        reason: flag.reason,
        createdAt: flag.createdAt
      }))
    })
  } catch (error) {
    console.error('Admin flags error:', error)
    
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
      { error: 'Failed to fetch flags' },
      { status: 500 }
    )
  }
}
