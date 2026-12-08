import { describe, it, expect, vi, afterEach } from 'vitest'
import { formatTime, randomFrom, toPercent, clamp } from '../src/utils/helpers'

describe('formatTime', () => {
  it('formats seconds into minutes and seconds', () => {
    expect(formatTime(1500)).toBe('25:00')
  })

  it('pads single-digit minutes and seconds', () => {
    expect(formatTime(65)).toBe('01:05')
  })

  it('formats zero correctly', () => {
    expect(formatTime(0)).toBe('00:00')
  })
})

describe('randomFrom', () => {
  afterEach(() => {
    vi.restoreAllMocks()
  })

  it('returns the item at the randomly selected index', () => {
    vi.spyOn(Math, 'random').mockReturnValue(0.5)
    expect(randomFrom(['a', 'b', 'c', 'd'])).toBe('c')
  })

  it('returns the first item when the random value is zero', () => {
    vi.spyOn(Math, 'random').mockReturnValue(0)
    expect(randomFrom(['a', 'b', 'c'])).toBe('a')
  })
})

describe('toPercent', () => {
  it('converts a decimal into a percentage', () => {
    expect(toPercent(0.756)).toBe('76%')
  })

  it('handles zero', () => {
    expect(toPercent(0)).toBe('0%')
  })

  it('rounds percentages correctly', () => {
    expect(toPercent(0.555)).toBe('56%')
  })
})

describe('clamp', () => {
  it('keeps a value within the range', () => {
    expect(clamp(5, 0, 10)).toBe(5)
  })

  it('returns the minimum when the value is too low', () => {
    expect(clamp(-5, 0, 10)).toBe(0)
  })

  it('returns the maximum when the value is too high', () => {
    expect(clamp(15, 0, 10)).toBe(10)
  })

  it('handles a value equal to a boundary', () => {
    expect(clamp(0, 0, 10)).toBe(0)
  })
})
