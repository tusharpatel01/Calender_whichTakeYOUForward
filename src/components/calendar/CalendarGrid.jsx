import React from 'react'
import {
  getCalendarDays,
  isSameDay,
  isBetween,
  isToday,
  isWeekend,
  getHolidayKey,
} from '../../utils/calendarUtils'
import { WEEKDAYS, HOLIDAYS } from '../../data/months'

export default function CalendarGrid({
  year,
  month,
  rangeStart,
  rangeEnd,
  hoverDate,
  setHoverDate,
  selecting,
  onDayClick,
  accent,
  accentLight,
}) {
  const days = getCalendarDays(year, month)
  // While mid-selection, preview range with hovered date
  const effectiveEnd = selecting ? hoverDate : rangeEnd

  return (
    <div className="px-4 pb-2">
      {/* Weekday header row */}
      <div className="grid grid-cols-7 mb-1">
        {WEEKDAYS.map((label, i) => (
          <div
            key={label}
            className="text-center py-1 font-mono tracking-widest"
            style={{
              fontSize: '0.6rem',
              color: i >= 5 ? accent : '#918878',
            }}
          >
            {label}
          </div>
        ))}
      </div>

      {/* Day cells */}
      <div className="grid grid-cols-7">
        {days.map((dayObj, idx) => (
          <DayCell
            key={idx}
            dayObj={dayObj}
            rangeStart={rangeStart}
            effectiveEnd={effectiveEnd}
            selecting={selecting}
            onDayClick={onDayClick}
            onHover={setHoverDate}
            accent={accent}
            accentLight={accentLight}
          />
        ))}
      </div>

      {/* Hint text when mid-selection */}
      {selecting && (
        <p
          className="text-center text-[10px] font-body mt-1 animate-fade-in"
          style={{ color: `${accent}99` }}
        >
          Click to set end date
        </p>
      )}
    </div>
  )
}

// ─── Individual day cell ────────────────────────────────────────────────────

function DayCell({
  dayObj,
  rangeStart,
  effectiveEnd,
  selecting,
  onDayClick,
  onHover,
  accent,
  accentLight,
}) {
  const { date, currentMonth } = dayObj

  const isStart = rangeStart && isSameDay(date, rangeStart)
  const isEnd = effectiveEnd && isSameDay(date, effectiveEnd)
  const inRange =
    rangeStart && effectiveEnd && isBetween(date, rangeStart, effectiveEnd)
  const today = isToday(date)
  const weekend = isWeekend(date)
  const holiday = HOLIDAYS[getHolidayKey(date)]

  // Range fill bar stretches full-width behind the circle
  // Start cell: fill from center → right; End cell: fill from left → center
  const showFill = inRange
  const fillLeft = isStart ? '50%' : '0'
  const fillRight = isEnd ? '50%' : '0'

  // Circle background + text color
  let circleBg = 'transparent'
  let circleColor = '#1e1b18'
  let circleBorder = 'none'
  let fontWeight = '400'

  if (isStart || isEnd) {
    circleBg = accent
    circleColor = 'white'
    fontWeight = '600'
  } else if (today) {
    circleBorder = `2px solid ${accent}`
    circleColor = accent
    fontWeight = '600'
  } else if (weekend && currentMonth) {
    circleColor = accent
    fontWeight = '500'
  }

  if (!currentMonth) {
    circleColor = '#b3ab9f'
  }

  const handleClick = () => {
    if (currentMonth) onDayClick(date)
  }

  const handleMouseEnter = () => {
    if (selecting) onHover(date)
  }

  const handleMouseLeave = () => {
    if (selecting) onHover(null)
  }

  return (
    <div className="relative flex items-center justify-center" style={{ height: 34 }}>
      {/* Range highlight bar */}
      {showFill && (
        <div
          className="absolute top-1 bottom-1 z-0"
          style={{
            left: fillLeft,
            right: fillRight,
            background: accent,
            opacity: 0.13,
          }}
        />
      )}

      {/* Day number button */}
      <button
        onClick={handleClick}
        onMouseEnter={handleMouseEnter}
        onMouseLeave={handleMouseLeave}
        disabled={!currentMonth}
        title={holiday || undefined}
        aria-label={`${date.toDateString()}${holiday ? ` — ${holiday}` : ''}`}
        className={[
          'relative z-10 w-7 h-7 flex items-center justify-center rounded-full text-[11px] font-body',
          'transition-transform duration-100',
          currentMonth
            ? 'hover:scale-110 active:scale-95 cursor-pointer'
            : 'cursor-default',
        ].join(' ')}
        style={{
          background: circleBg,
          color: circleColor,
          border: circleBorder,
          fontWeight,
          opacity: currentMonth ? 1 : 0.28,
        }}
      >
        {date.getDate()}

        {/* Holiday indicator dot */}
        {holiday && currentMonth && !isStart && !isEnd && (
          <span
            className="absolute -bottom-0.5 left-1/2 -translate-x-1/2 w-1 h-1 rounded-full"
            style={{ background: accent }}
          />
        )}
      </button>
    </div>
  )
}
