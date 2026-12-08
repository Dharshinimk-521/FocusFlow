import { describe, it, expect } from 'vitest'
import { getBadges, buildBadgeData } from '../src/utils/achievementsUtils'

describe('buildBadgeData', () => {
  it('counts completed tasks and habits', () => {
    const result = buildBadgeData({
      tasks: [
        { completed: true },
        { completed: false },
        { completed: true }
      ],
      habits: [
        { completedToday: true, streak: 3 },
        { completedToday: false, streak: 5 }
      ],
      sessions: 4
    })

    expect(result.completedTasks).toBe(2)
    expect(result.completedHabits).toBe(1)
    expect(result.sessions).toBe(4)
  })

  it('finds the highest habit streak', () => {
    const result = buildBadgeData({
      tasks: [],
      habits: [
        { completedToday: false, streak: 3 },
        { completedToday: true, streak: 12 },
        { completedToday: false, streak: 7 }
      ],
      sessions: 0
    })

    expect(result.bestStreak).toBe(12)
  })

  it('uses zero streak when there are no habits', () => {
    const result = buildBadgeData({
      tasks: [],
      habits: [],
      sessions: 0
    })

    expect(result.bestStreak).toBe(0)
  })

  it('identifies when all habits are completed', () => {
    const result = buildBadgeData({
      tasks: [],
      habits: [
        { completedToday: true, streak: 2 },
        { completedToday: true, streak: 4 }
      ],
      sessions: 0
    })

    expect(result.allHabitsToday).toBe(true)
  })

  it('returns false when at least one habit is incomplete', () => {
    const result = buildBadgeData({
      tasks: [],
      habits: [
        { completedToday: true, streak: 2 },
        { completedToday: false, streak: 4 }
      ],
      sessions: 0
    })

    expect(result.allHabitsToday).toBe(false)
  })

  it('returns false when there are no habits', () => {
    const result = buildBadgeData({
      tasks: [],
      habits: [],
      sessions: 0
    })

    expect(result.allHabitsToday).toBe(false)
  })
})

describe('getBadges', () => {
  it('unlocks the first task badge after one completed task', () => {
    const result = getBadges({
      completedTasks: 1,
      completedHabits: 0,
      bestStreak: 0,
      sessions: 0,
      allHabitsToday: false
    })

    expect(result.unlocked.map(b => b.id)).toContain('first_task')
    expect(result.locked.map(b => b.id)).not.toContain('first_task')
  })

  it('unlocks the 7 day streak badge at the threshold', () => {
    const result = getBadges({
      completedTasks: 0,
      completedHabits: 0,
      bestStreak: 7,
      sessions: 0,
      allHabitsToday: false
    })

    expect(result.unlocked.map(b => b.id)).toContain('streak_7')
  })

  it('unlocks the perfect day badge when all habits are completed', () => {
    const result = getBadges({
      completedTasks: 0,
      completedHabits: 2,
      bestStreak: 0,
      sessions: 0,
      allHabitsToday: true
    })

    expect(result.unlocked.map(b => b.id)).toContain('all_habits')
  })

  it('keeps all badges locked when no conditions are met', () => {
    const result = getBadges({
      completedTasks: 0,
      completedHabits: 0,
      bestStreak: 0,
      sessions: 0,
      allHabitsToday: false
    })

    expect(result.unlocked).toHaveLength(0)
    expect(result.locked).toHaveLength(9)
  })

  it('returns all nine badges between unlocked and locked lists', () => {
    const result = getBadges({
      completedTasks: 5,
      completedHabits: 1,
      bestStreak: 7,
      sessions: 1,
      allHabitsToday: true
    })

    expect(result.unlocked.length + result.locked.length).toBe(9)
  })
})
