import { describe, it, expect, vi, afterEach } from 'vitest'
import {
  formatDate,
  today,
  yesterday,
  lastNDays,
  dayLabel
} from '../src/utils/dateUtils'

describe('formatDate', () => {
  it('formats an ISO date into a short month and day', () => {
    expect(formatDate('2026-12-08')).toBe('Dec 8')
  })
})

describe('today', () => {
  afterEach(() => {
    vi.useRealTimers()
  })

  it('returns the current date in YYYY-MM-DD format', () => {
    vi.useFakeTimers()
    vi.setSystemTime(new Date('2026-12-08T12:00:00Z'))
    expect(today()).toBe('2026-12-08')
  })
})

describe('yesterday', () => {
  afterEach(() => {
    vi.useRealTimers()
  })

  it('returns the previous date', () => {
    vi.useFakeTimers()
    vi.setSystemTime(new Date('2026-12-08T12:00:00Z'))
    expect(yesterday()).toBe('2026-12-07')
  })
})

describe('lastNDays', () => {
  afterEach(() => {
    vi.useRealTimers()
  })

  it('returns the requested number of consecutive dates', () => {
    vi.useFakeTimers()
    vi.setSystemTime(new Date('2026-12-08T12:00:00Z'))

    const result = lastNDays(3)

    expect(result).toHaveLength(3)
    expect(result).toEqual([
      '2026-12-06',
      '2026-12-07',
      '2026-12-08'
    ])
  })

  it('returns an empty array when zero days are requested', () => {
    expect(lastNDays(0)).toEqual([])
  })
})

describe('dayLabel', () => {
  it('returns the short weekday name', () => {
    expect(dayLabel('2026-12-08')).toBe('Tue')
  })
})
