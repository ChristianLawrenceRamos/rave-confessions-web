import { NextRequest, NextResponse } from 'next/server'
import { prisma } from '@/lib/prisma'
import { requireAdmin } from '@/lib/auth'

export async function GET(request: NextRequest) {
  try {
    await requireAdmin()(request)
    
    const logs = await prisma.moderationAction.findMany({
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
      logs: logs.map(log => ({
        id: log.id,
        confessionId: log.confessionId,
        confessionText: log.confession.text.substring(0, 100) + '...',
        moderatorEmail: log.moderator.email,
        action: log.action,
        note: log.note,
        createdAt: log.createdAt
      }))
    })
  } catch (error) {
    console.error('Admin logs error:', error)
    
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
      { error: 'Failed to fetch logs' },
      { status: 500 }
    )
  }
}
