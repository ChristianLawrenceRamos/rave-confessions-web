import { POST, GET } from '../confessions/route'
import { NextRequest } from 'next/server'

// Mock Prisma
jest.mock('@/lib/prisma', () => ({
  prisma: {
    confession: {
      create: jest.fn(),
      findMany: jest.fn(),
    },
  },
}))

// Mock config
jest.mock('@/lib/config', () => ({
  recalcSection: jest.fn(),
  getConfig: jest.fn(),
}))

import { prisma } from '@/lib/prisma'
import { recalcSection } from '@/lib/config'

describe('/api/confessions', () => {
  beforeEach(() => {
    jest.clearAllMocks()
  })

  describe('POST /api/confessions', () => {
    it('should create a confession with PENDING status and SWING section', async () => {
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

      ;(prisma.confession.create as jest.Mock).mockResolvedValue(mockConfession)

      const request = new NextRequest('http://localhost:3000/api/confessions', {
        method: 'POST',
        body: JSON.stringify({ text: 'Test confession' }),
        headers: { 'Content-Type': 'application/json' },
      })

      const response = await POST(request)
      const data = await response.json()

      expect(response.status).toBe(201)
      expect(data.text).toBe('Test confession')
      expect(data.status).toBe('PENDING')
      expect(data.section).toBe('SWING')
      expect(prisma.confession.create).toHaveBeenCalledWith({
        data: {
          text: 'Test confession',
          status: 'PENDING',
          section: 'SWING',
          votesA: 0,
          votesB: 0,
          totalVotes: 0,
        },
      })
    })

    it('should reject empty text', async () => {
      const request = new NextRequest('http://localhost:3000/api/confessions', {
        method: 'POST',
        body: JSON.stringify({ text: '' }),
        headers: { 'Content-Type': 'application/json' },
      })

      const response = await POST(request)
      const data = await response.json()

      expect(response.status).toBe(400)
      expect(data.error).toBe('Confession text is required')
    })

    it('should reject text over 1000 characters', async () => {
      const longText = 'a'.repeat(1001)
      
      const request = new NextRequest('http://localhost:3000/api/confessions', {
        method: 'POST',
        body: JSON.stringify({ text: longText }),
        headers: { 'Content-Type': 'application/json' },
      })

      const response = await POST(request)
      const data = await response.json()

      expect(response.status).toBe(400)
      expect(data.error).toBe('Confession text must be less than 1000 characters')
    })
  })

  describe('GET /api/confessions', () => {
    it('should fetch confessions with default parameters', async () => {
      const mockConfessions = [
        {
          id: '1',
          text: 'Test confession 1',
          status: 'LIVE',
          section: 'SWING',
          votesA: 10,
          votesB: 15,
          totalVotes: 25,
          featuredViral: false,
          featuredContent: false,
          createdAt: new Date(),
        },
      ]

      ;(prisma.confession.findMany as jest.Mock).mockResolvedValue(mockConfessions)

      const request = new NextRequest('http://localhost:3000/api/confessions')

      const response = await GET(request)
      const data = await response.json()

      expect(response.status).toBe(200)
      expect(data.confessions).toHaveLength(1)
      expect(data.confessions[0].text).toBe('Test confession 1')
      expect(prisma.confession.findMany).toHaveBeenCalledWith({
        where: { status: 'LIVE' },
        orderBy: { createdAt: 'desc' },
        take: 21, // limit + 1
      })
    })

    it('should filter by section when provided', async () => {
      ;(prisma.confession.findMany as jest.Mock).mockResolvedValue([])

      const request = new NextRequest('http://localhost:3000/api/confessions?section=PLUR')

      await GET(request)

      expect(prisma.confession.findMany).toHaveBeenCalledWith({
        where: { section: 'PLUR', status: 'LIVE' },
        orderBy: { createdAt: 'desc' },
        take: 21,
      })
    })
  })
})
