/**
 * Returns 42 cells (6 rows × 7 cols) for a Monday-first calendar grid.
 */
export function getCalendarDays(year, month) {
  const firstDay = new Date(year, month, 1)
  // Convert Sunday-based (0) to Monday-based (0=Mon … 6=Sun)
  let startDow = firstDay.getDay()
  startDow = startDow === 0 ? 6 : startDow - 1

  const days = []

  // Pad from previous month
  for (let i = startDow - 1; i >= 0; i--) {
    days.push({ date: new Date(year, month, -i), currentMonth: false })
  }

  // Current month days
  const daysInMonth = new Date(year, month + 1, 0).getDate()
  for (let d = 1; d <= daysInMonth; d++) {
    days.push({ date: new Date(year, month, d), currentMonth: true })
  }

  // Pad with next month days
  let next = 1
  while (days.length < 42) {
    days.push({ date: new Date(year, month + 1, next++), currentMonth: false })
  }

  return days
}

/** Returns "YYYY-MM-DD" string for a date */
export function toKey(date) {
  if (!date) return null
  return [
    date.getFullYear(),
    String(date.getMonth() + 1).padStart(2, '0'),
    String(date.getDate()).padStart(2, '0'),
  ].join('-')
}

/** True if two dates fall on the same calendar day */
export function isSameDay(a, b) {
  if (!a || !b) return false
  return (
    a.getFullYear() === b.getFullYear() &&
    a.getMonth() === b.getMonth() &&
    a.getDate() === b.getDate()
  )
}

/** True if date is between start and end (order-independent, inclusive) */
export function isBetween(date, start, end) {
  if (!start || !end) return false
  const t = date.getTime()
  const s = Math.min(start.getTime(), end.getTime())
  const e = Math.max(start.getTime(), end.getTime())
  return t >= s && t <= e
}

/** True if the date is today */
export function isToday(date) {
  return isSameDay(date, new Date())
}

/** True if date falls on Saturday or Sunday */
export function isWeekend(date) {
  const d = date.getDay()
  return d === 0 || d === 6
}

/** "Jan 1, 2025" */
export function formatDate(date) {
  if (!date) return ''
  return date.toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
  })
}

/** Returns holiday lookup key like "1-1" */
export function getHolidayKey(date) {
  return `${date.getMonth() + 1}-${date.getDate()}`
}

/** Number of days between two dates (inclusive) */
export function daysBetween(a, b) {
  if (!a || !b) return 1
  return Math.round(Math.abs(b - a) / (1000 * 60 * 60 * 24)) + 1
}
