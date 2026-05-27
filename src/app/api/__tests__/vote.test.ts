import { POST } from '../confessions/[id]/vote/route'
import { NextRequest } from 'next/server'

// Mock Prisma
jest.mock('@/lib/prisma', () => ({
  prisma: {
    confession: {
      findUnique: jest.fn(),
      update: jest.fn(),
    },
    vote: {
      findFirst: jest.fn(),
      create: jest.fn(),
    },
  },
}))

// Mock config
jest.mock('@/lib/config', () => ({
  recalcSection: jest.fn(),
  getConfig: jest.fn(),
}))

import { prisma } from '@/lib/prisma'
import { recalcSection, getConfig } from '@/lib/config'

describe('/api/confessions/[id]/vote', () => {
  beforeEach(() => {
    jest.clearAllMocks()
  })

  describe('POST /api/confessions/[id]/vote', () => {
    it('should record a vote and update confession counts', async () => {
      const mockConfession = {
        id: 'test-id',
        text: 'Test confession',
        status: 'LIVE',
        section: 'SWING',
        votesA: 10,
        votesB: 15,
        totalVotes: 25,
        featuredViral: false,
        featuredContent: false,
        createdAt: new Date(),
      }

      const updatedConfession = {
        ...mockConfession,
        votesA: 11,
        votesB: 15,
        totalVotes: 26,
        section: 'SWING',
      }

      ;(prisma.confession.findUnique as jest.Mock).mockResolvedValue(mockConfession)
      ;(prisma.vote.findFirst as jest.Mock).mockResolvedValue(null) // No existing vote
      ;(prisma.vote.create as jest.Mock).mockResolvedValue({})
      ;(prisma.confession.update as jest.Mock).mockResolvedValue(updatedConfession)
      ;(getConfig as jest.Mock).mockResolvedValue({
        MIN_VOTES: 25,
        MAJORITY_PCT: 0.6,
      })
      ;(recalcSection as jest.Mock).mockReturnValue('SWING')

      const request = new NextRequest('http://localhost:3000/api/confessions/test-id/vote', {
        method: 'POST',
        body: JSON.stringify({ choice: 'A' }),
        headers: { 'Content-Type': 'application/json' },
      })

      const response = await POST(request, { params: { id: 'test-id' } })
      const data = await response.json()

      expect(response.status).toBe(200)
      expect(data.votesA).toBe(11)
      expect(data.votesB).toBe(15)
      expect(data.totalVotes).toBe(26)
      expect(prisma.vote.create).toHaveBeenCalledWith({
        data: {
          confessionId: 'test-id',
          choice: 'A',
          deviceHash: undefined,
        },
      })
    })

    it('should prevent duplicate voting', async () => {
      const mockConfession = {
        id: 'test-id',
        text: 'Test confession',
        status: 'LIVE',
        section: 'SWING',
        votesA: 10,
        votesB: 15,
        totalVotes: 25,
        featuredViral: false,
        featuredContent: false,
        createdAt: new Date(),
      }

      ;(prisma.confession.findUnique as jest.Mock).mockResolvedValue(mockConfession)
      ;(prisma.vote.findFirst as jest.Mock).mockResolvedValue({ id: 'existing-vote' }) // Existing vote found

      const request = new NextRequest('http://localhost:3000/api/confessions/test-id/vote', {
        method: 'POST',
        body: JSON.stringify({ choice: 'A' }),
        headers: { 'Content-Type': 'application/json' },
      })

      const response = await POST(request, { params: { id: 'test-id' } })
      const data = await response.json()

      expect(response.status).toBe(400)
      expect(data.error).toBe('Already voted on this confession')
    })

    it('should reject invalid vote choice', async () => {
      const request = new NextRequest('http://localhost:3000/api/confessions/test-id/vote', {
        method: 'POST',
        body: JSON.stringify({ choice: 'INVALID' }),
        headers: { 'Content-Type': 'application/json' },
      })

      const response = await POST(request, { params: { id: 'test-id' } })
      const data = await response.json()

      expect(response.status).toBe(400)
      expect(data.error).toBe('Valid choice (A or B) is required')
    })

    it('should reject voting on non-live confession', async () => {
      const mockConfession = {
        id: 'test-id',
        text: 'Test confession',
        status: 'PENDING',
        section: 'SWING',
        votesA: 0,
        votesB: 0,
        totalVotes: 0,
        featuredViral: false,
        featuredContent: false,
        createdAt: new Date(),
      }

      ;(prisma.confession.findUnique as jest.Mock).mockResolvedValue(mockConfession)

      const request = new NextRequest('http://localhost:3000/api/confessions/test-id/vote', {
        method: 'POST',
        body: JSON.stringify({ choice: 'A' }),
        headers: { 'Content-Type': 'application/json' },
      })

      const response = await POST(request, { params: { id: 'test-id' } })
      const data = await response.json()

      expect(response.status).toBe(400)
      expect(data.error).toBe('Cannot vote on non-live confession')
    })
  })
})
