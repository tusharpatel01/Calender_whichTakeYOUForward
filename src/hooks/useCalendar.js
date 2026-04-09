import { useState, useCallback } from 'react'
import { toKey, isSameDay } from '../utils/calendarUtils'

const STORAGE_NOTES = 'wc_notes_v1'
const STORAGE_RANGE = 'wc_range_v1'

function readNotes() {
  try {
    return JSON.parse(localStorage.getItem(STORAGE_NOTES) || '{}')
  } catch {
    return {}
  }
}

function readRange() {
  try {
    const raw = JSON.parse(localStorage.getItem(STORAGE_RANGE) || 'null')
    if (!raw) return { start: null, end: null }
    return {
      start: raw.start ? new Date(raw.start) : null,
      end: raw.end ? new Date(raw.end) : null,
    }
  } catch {
    return { start: null, end: null }
  }
}

export function useCalendar() {
  const today = new Date()

  const [year, setYear] = useState(today.getFullYear())
  const [month, setMonth] = useState(today.getMonth())

  const saved = readRange()
  const [rangeStart, setRangeStart] = useState(saved.start)
  const [rangeEnd, setRangeEnd] = useState(saved.end)
  const [hoverDate, setHoverDate] = useState(null)
  const [selecting, setSelecting] = useState(false)

  const [notes, setNotes] = useState(readNotes)

  const [isFlipping, setIsFlipping] = useState(false)

  // Navigate to prev/next month with a brief flip animation
  const navigate = useCallback((dir) => {
    setIsFlipping(true)
    setTimeout(() => {
      setMonth((m) => {
        const next = m + dir
        if (next > 11) { setYear((y) => y + 1); return 0 }
        if (next < 0) { setYear((y) => y - 1); return 11 }
        return next
      })
      setIsFlipping(false)
    }, 280)
  }, [])

  const goToToday = useCallback(() => {
    setYear(today.getFullYear())
    setMonth(today.getMonth())
  }, [today])

  // Two-click range selection
  const handleDayClick = useCallback(
    (date) => {
      if (!selecting) {
        setRangeStart(date)
        setRangeEnd(null)
        setSelecting(true)
      } else {
        const end = isSameDay(date, rangeStart) ? date : date
        setRangeEnd(end)
        setSelecting(false)
        localStorage.setItem(
          STORAGE_RANGE,
          JSON.stringify({ start: rangeStart?.toISOString(), end: end.toISOString() })
        )
      }
    },
    [selecting, rangeStart]
  )

  const clearRange = useCallback(() => {
    setRangeStart(null)
    setRangeEnd(null)
    setSelecting(false)
    setHoverDate(null)
    localStorage.removeItem(STORAGE_RANGE)
  }, [])

  const saveNote = useCallback((key, text) => {
    setNotes((prev) => {
      const next = { ...prev }
      if (text.trim()) {
        next[key] = text
      } else {
        delete next[key]
      }
      localStorage.setItem(STORAGE_NOTES, JSON.stringify(next))
      return next
    })
  }, [])

  // Stable keys for note storage
  const monthNoteKey = `month-${year}-${month}`
  const rangeNoteKey = rangeStart
    ? `range-${toKey(rangeStart)}-${toKey(rangeEnd || rangeStart)}`
    : null

  return {
    year,
    month,
    rangeStart,
    rangeEnd,
    hoverDate,
    setHoverDate,
    selecting,
    notes,
    isFlipping,
    navigate,
    goToToday,
    handleDayClick,
    clearRange,
    saveNote,
    monthNoteKey,
    rangeNoteKey,
  }
}
