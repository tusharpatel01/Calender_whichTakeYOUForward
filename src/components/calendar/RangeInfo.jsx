import React from 'react'
import { formatDate, daysBetween, isSameDay } from '../../utils/calendarUtils'

// Shows a compact banner with the selected range and day count.
// Appears only when a range is being selected or has been set.
export default function RangeInfo({ rangeStart, rangeEnd, selecting, accent, accentLight }) {
  if (!rangeStart && !selecting) return null

  const count = daysBetween(rangeStart, rangeEnd)
  const singleDay = rangeEnd && isSameDay(rangeStart, rangeEnd)

  return (
    <div
      className="mx-4 mb-3 px-3 py-2 rounded-xl flex items-center justify-between animate-slide-up"
      style={{ background: accentLight, border: `1px solid ${accent}22` }}
    >
      <div className="flex items-center gap-2">
        {/* Pulsing dot */}
        <span
          className="w-2 h-2 rounded-full animate-pulse-dot flex-shrink-0"
          style={{ background: accent }}
        />
        <span className="text-[11px] font-body text-[#4d4540]">
          {selecting
            ? 'Select end date…'
            : singleDay
            ? formatDate(rangeStart)
            : `${formatDate(rangeStart)} → ${formatDate(rangeEnd)}`}
        </span>
      </div>

      {/* Day count badge */}
      {!selecting && rangeEnd && !singleDay && (
        <span
          className="text-[10px] font-mono font-medium px-2 py-0.5 rounded-full flex-shrink-0"
          style={{ background: accent, color: 'white' }}
        >
          {count}d
        </span>
      )}
    </div>
  )
}
