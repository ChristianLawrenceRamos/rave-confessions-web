// Basic test to verify Jest setup
describe('Basic Setup', () => {
  it('should pass a simple test', () => {
    expect(1 + 1).toBe(2)
  })

  it('should handle string operations', () => {
    const str = 'Hello, World!'
    expect(str.toLowerCase()).toBe('hello, world!')
  })

  it('should handle array operations', () => {
    const arr = [1, 2, 3]
    expect(arr.length).toBe(3)
    expect(arr.includes(2)).toBe(true)
  })
})

// Test the recalcSection function logic without dependencies
function recalcSection(votesA: number, votesB: number, minVotes: number, majorityPct: number): 'SWING' | 'LEFT' | 'RIGHT' {
  const total = votesA + votesB
  
  if (total < minVotes) {
    return 'SWING'
  }
  
  const votesBPct = votesB / total
  const votesAPct = votesA / total
  
  if (votesBPct >= majorityPct) {
    return 'RIGHT'
  } else if (votesAPct >= majorityPct) {
    return 'LEFT'
  } else {
    return 'SWING'
  }
}

describe('Section Calculation Logic', () => {
  it('should return SWING when total votes < MIN_VOTES', () => {
    expect(recalcSection(10, 5, 25, 0.6)).toBe('SWING')
    expect(recalcSection(24, 0, 25, 0.6)).toBe('SWING')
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
    expect(recalcSection(24, 1, 25, 0.6)).toBe('LEFT') // 96% A votes - above threshold
    expect(recalcSection(12, 12, 24, 0.6)).toBe('SWING') // Just under threshold
  })
})
