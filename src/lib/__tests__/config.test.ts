import { recalcSection, getConfig, updateConfig } from '../config'
import { prisma } from '../prisma'

// Mock Prisma
jest.mock('../prisma', () => ({
  prisma: {
    setting: {
      findMany: jest.fn(),
      upsert: jest.fn(),
    },
  },
}))

describe('Config Service', () => {
  beforeEach(() => {
    jest.clearAllMocks()
  })

  describe('recalcSection', () => {
    it('should return SWING when total votes < MIN_VOTES', () => {
      expect(recalcSection(10, 5, 25, 0.6)).toBe('SWING')
      expect(recalcSection(24, 0, 24, 0.6)).toBe('SWING')
    })

    it('should return RIGHT when votesB >= MAJORITY_PCT', () => {
      expect(recalcSection(10, 20, 30, 0.6)).toBe('RIGHT') // 66.7% B
      expect(recalcSection(0, 25, 25, 0.6)).toBe('RIGHT') // 100% B
    })

    it('should return LEFT when votesA >= MAJORITY_PCT', () => {
      expect(recalcSection(20, 10, 30, 0.6)).toBe('LEFT') // 66.7% A
      expect(recalcSection(25, 0, 25, 0.6)).toBe('LEFT') // 100% A
    })

    it('should return SWING when neither side reaches majority', () => {
      expect(recalcSection(15, 15, 30, 0.6)).toBe('SWING') // 50/50
      expect(recalcSection(16, 14, 30, 0.6)).toBe('SWING') // 53.3% A
    })

    it('should handle exactly 60% boundary cases', () => {
      expect(recalcSection(10, 15, 25, 0.6)).toBe('RIGHT') // Exactly 60% B
      expect(recalcSection(15, 10, 25, 0.6)).toBe('LEFT') // Exactly 60% A
    })

    it('should handle exactly 25 votes boundary', () => {
      expect(recalcSection(10, 15, 25, 0.6)).toBe('RIGHT')
      expect(recalcSection(24, 1, 25, 0.6)).toBe('SWING') // Just under threshold
    })
  })

  describe('getConfig', () => {
    it('should return default config when no settings exist', async () => {
      ;(prisma.setting.findMany as jest.Mock).mockResolvedValue([])
      
      const config = await getConfig()
      
      expect(config.MIN_VOTES).toBe(25)
      expect(config.MAJORITY_PCT).toBe(0.60)
      expect(config.AXIS_LABEL_LEFT).toBe('Not-So-PLUR')
      expect(config.AXIS_LABEL_RIGHT).toBe('PLUR')
    })

    it('should merge database settings with defaults', async () => {
      ;(prisma.setting.findMany as jest.Mock).mockResolvedValue([
        { key: 'MIN_VOTES', value: '50' },
        { key: 'AXIS_LABEL_LEFT', value: 'Evil' },
      ])
      
      const config = await getConfig()
      
      expect(config.MIN_VOTES).toBe(50)
      expect(config.MAJORITY_PCT).toBe(0.60) // Default
      expect(config.AXIS_LABEL_LEFT).toBe('Evil')
      expect(config.AXIS_LABEL_RIGHT).toBe('PLUR') // Default
    })
  })

  describe('updateConfig', () => {
    it('should update multiple settings', async () => {
      ;(prisma.setting.upsert as jest.Mock).mockResolvedValue({})
      ;(prisma.setting.findMany as jest.Mock).mockResolvedValue([
        { key: 'MIN_VOTES', value: '50' },
        { key: 'MAJORITY_PCT', value: '0.7' },
      ])
      
      const updates = {
        MIN_VOTES: 50,
        MAJORITY_PCT: 0.7,
      }
      
      await updateConfig(updates)
      
      expect(prisma.setting.upsert).toHaveBeenCalledTimes(2)
      expect(prisma.setting.upsert).toHaveBeenCalledWith({
        where: { key: 'MIN_VOTES' },
        update: { value: '50' },
        create: { key: 'MIN_VOTES', value: '50' },
      })
    })
  })
})
