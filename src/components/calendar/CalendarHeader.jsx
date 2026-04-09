import React from 'react'
import { MONTH_DATA } from '../../data/months'

// Renders the spiral ring bar + month title + prev/next/today controls
export default function CalendarHeader({ year, month, onPrev, onNext, onToday, accent }) {
  const info = MONTH_DATA[month]

  return (
    <div className="relative">
      {/* Spiral ring strip */}
      <div className="rings-bar h-5 w-full rounded-t-2xl" />

      {/* Ring hole dots */}
      <div className="absolute -top-2 left-0 right-0 flex justify-between px-5 pointer-events-none z-10">
        {Array.from({ length: 11 }).map((_, i) => (
          <div
            key={i}
            className="w-3.5 h-3.5 rounded-full border-2"
            style={{ background: '#cdc7c0', borderColor: '#9e9690' }}
          />
        ))}
      </div>

      {/* Navigation bar */}
      <div className="flex items-center justify-between px-5 py-2.5" style={{ background: '#f5f3ef' }}>
        <button
          onClick={onPrev}
          className="w-8 h-8 flex items-center justify-center rounded-full transition-transform hover:scale-110 active:scale-95"
          style={{ background: `${accent}18`, color: accent }}
          aria-label="Previous month"
        >
          <ChevronLeft />
        </button>

        <div className="text-center">
          <p
            className="font-mono text-[10px] tracking-[3px] uppercase"
            style={{ color: accent }}
          >
            {year}
          </p>
          <h2 className="font-display font-bold text-xl leading-none text-[#1e1b18]">
            {info.name}
          </h2>
        </div>

        <button
          onClick={onNext}
          className="w-8 h-8 flex items-center justify-center rounded-full transition-transform hover:scale-110 active:scale-95"
          style={{ background: `${accent}18`, color: accent }}
          aria-label="Next month"
        >
          <ChevronRight />
        </button>

        {/* Today button — floated inside the nav */}
        <button
          onClick={onToday}
          className="absolute right-14 top-[14px] text-[10px] font-medium font-body px-2 py-0.5 rounded-full transition-opacity hover:opacity-75"
          style={{ background: `${accent}20`, color: accent }}
        >
          Today
        </button>
      </div>
    </div>
  )
}

function ChevronLeft() {
  return (
    <svg viewBox="0 0 20 20" fill="currentColor" className="w-4 h-4">
      <path
        fillRule="evenodd"
        d="M12.707 5.293a1 1 0 010 1.414L9.414 10l3.293 3.293a1 1 0 01-1.414 1.414l-4-4a1 1 0 010-1.414l4-4a1 1 0 011.414 0z"
        clipRule="evenodd"
      />
    </svg>
  )
}

function ChevronRight() {
  return (
    <svg viewBox="0 0 20 20" fill="currentColor" className="w-4 h-4">
      <path
        fillRule="evenodd"
        d="M7.293 14.707a1 1 0 010-1.414L10.586 10 7.293 6.707a1 1 0 011.414-1.414l4 4a1 1 0 010 1.414l-4 4a1 1 0 01-1.414 0z"
        clipRule="evenodd"
      />
    </svg>
  )
}
