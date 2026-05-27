import React from 'react'
import { render, screen, fireEvent, waitFor } from '@testing-library/react'
import { ConfessionCard } from '../ConfessionCard'
import { ConfigProvider } from '@/contexts/ConfigContext'

// Mock the config context
const mockConfig = {
  MIN_VOTES: 25,
  MAJORITY_PCT: 0.60,
  DISCLAIMER_TEXT: 'Test disclaimer',
  AXIS_LABEL_LEFT: 'Not-So-PLUR',
  AXIS_LABEL_RIGHT: 'PLUR',
  AXIS_EMOJI_LEFT: '😈',
  AXIS_EMOJI_RIGHT: '💖',
  COLOR_LEFT: '#FF0033',
  COLOR_RIGHT: '#FF66FF',
  TAB_LABELS: {
    swing: 'Swing',
    left: 'Not-So-PLUR',
    right: 'PLUR',
  },
}

const mockConfession = {
  id: 'test-id',
  text: 'This is a test confession',
  votesA: 10,
  votesB: 15,
  totalVotes: 25,
  section: 'SWING' as const,
  status: 'LIVE' as const,
  featuredViral: false,
  featuredContent: false,
  createdAt: '2024-01-15T10:30:00Z',
}

const TestWrapper = ({ children }: { children: React.ReactNode }) => (
  <ConfigProvider>
    {children}
  </ConfigProvider>
)

describe('ConfessionCard', () => {
  beforeEach(() => {
    // Mock the config context to return our test config
    jest.spyOn(require('@/contexts/ConfigContext'), 'useConfig').mockReturnValue({
      config: mockConfig,
      loading: false,
      error: null,
      refetch: jest.fn(),
    })
  })

  afterEach(() => {
    jest.restoreAllMocks()
  })

  it('should render confession text and voting information', () => {
    render(
      <TestWrapper>
        <ConfessionCard {...mockConfession} />
      </TestWrapper>
    )

    expect(screen.getByText('This is a test confession')).toBeInTheDocument()
    expect(screen.getByText('25 votes')).toBeInTheDocument()
    expect(screen.getByText('Swing')).toBeInTheDocument()
  })

  it('should show vote buttons for live confessions', () => {
    render(
      <TestWrapper>
        <ConfessionCard {...mockConfession} />
      </TestWrapper>
    )

    expect(screen.getByText('Vote A')).toBeInTheDocument()
    expect(screen.getByText('Vote B')).toBeInTheDocument()
  })

  it('should not show vote buttons for non-live confessions', () => {
    const pendingConfession = { ...mockConfession, status: 'PENDING' as const }
    
    render(
      <TestWrapper>
        <ConfessionCard {...pendingConfession} />
      </TestWrapper>
    )

    expect(screen.queryByText('Vote A')).not.toBeInTheDocument()
    expect(screen.queryByText('Vote B')).not.toBeInTheDocument()
  })

  it('should call onVote when vote button is clicked', async () => {
    const mockOnVote = jest.fn()
    
    render(
      <TestWrapper>
        <ConfessionCard {...mockConfession} onVote={mockOnVote} />
      </TestWrapper>
    )

    fireEvent.click(screen.getByText('Vote A'))
    
    await waitFor(() => {
      expect(mockOnVote).toHaveBeenCalledWith('test-id', 'A')
    })
  })

  it('should show featured badges when confession is featured', () => {
    const featuredConfession = {
      ...mockConfession,
      featuredViral: true,
      featuredContent: true,
    }
    
    render(
      <TestWrapper>
        <ConfessionCard {...featuredConfession} />
      </TestWrapper>
    )

    expect(screen.getByText('🔥 Viral')).toBeInTheDocument()
    expect(screen.getByText('🎥 Featured')).toBeInTheDocument()
  })

  it('should display correct section badge', () => {
    const plurConfession = { ...mockConfession, section: 'RIGHT' as const }
    
    render(
      <TestWrapper>
        <ConfessionCard {...plurConfession} />
      </TestWrapper>
    )

    expect(screen.getByText('PLUR')).toBeInTheDocument()
  })

  it('should show moderation actions when showModActions is true', () => {
    const mockOnFeature = jest.fn()
    
    render(
      <TestWrapper>
        <ConfessionCard 
          {...mockConfession} 
          showModActions={true} 
          onFeature={mockOnFeature}
        />
      </TestWrapper>
    )

    expect(screen.getByText('Feature Viral')).toBeInTheDocument()
    expect(screen.getByText('Feature Content')).toBeInTheDocument()
  })
})
