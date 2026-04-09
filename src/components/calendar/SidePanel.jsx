import React from 'react'
import { MONTH_DATA } from '../../data/months'

// Shown alongside the calendar card on large screens (lg+).
// Displays current month summary, usage tips, and any saved notes.
export default function SidePanel({ month, year, notes, accent, accentLight }) {
  const info = MONTH_DATA[month]
  const savedNotes = Object.entries(notes).filter(([, v]) => v.trim())

  return (
    <aside className="hidden lg:flex flex-col gap-4 ml-8 w-56 pt-2 animate-fade-in">

      {/* Month card */}
      <Card>
        <Label accent={accent}>This Month</Label>
        <h3 className="font-display font-bold text-2xl text-[#1e1b18] leading-tight">
          {info.name}
        </h3>
        <p className="text-xs font-body mt-1 text-[#918878]">{info.label}</p>
        <div
          className="mt-3 h-0.5 rounded-full"
          style={{ background: `linear-gradient(to right, ${accent}, ${accent}44)` }}
        />
      </Card>

      {/* Usage tips */}
      <Card>
        <Label accent={accent}>How to use</Label>
        <ul className="space-y-1.5">
          {TIPS.map((tip, i) => (
            <li key={i} className="flex items-start gap-1.5 text-[11px] font-body text-[#6e6256]">
              <span style={{ color: accent }} className="mt-0.5 flex-shrink-0">·</span>
              {tip}
            </li>
          ))}
        </ul>
      </Card>

      {/* Saved notes — only rendered when there's content */}
      {savedNotes.length > 0 && (
        <Card>
          <Label accent={accent}>Saved Notes</Label>
          <div className="space-y-2">
            {savedNotes.slice(0, 4).map(([key, text]) => (
              <div
                key={key}
                className="rounded-lg p-2"
                style={{ background: accentLight }}
              >
                <p
                  className="font-mono uppercase mb-0.5"
                  style={{ fontSize: '0.55rem', color: `${accent}88` }}
                >
                  {key.startsWith('month-') ? 'Monthly' : 'Range'}
                </p>
                <p className="text-[11px] font-body leading-relaxed text-[#4d4540]">
                  {text.length > 80 ? `${text.slice(0, 80)}…` : text}
                </p>
              </div>
            ))}
          </div>
        </Card>
      )}
    </aside>
  )
}

// ─── Small helpers ────────────────────────────────────────────────────────────

function Card({ children }) {
  return (
    <div className="rounded-2xl p-4 shadow-md" style={{ background: '#faf9f7' }}>
      {children}
    </div>
  )
}

function Label({ accent, children }) {
  return (
    <p
      className="font-mono tracking-[2px] uppercase mb-2"
      style={{ fontSize: '0.6rem', color: accent }}
    >
      {children}
    </p>
  )
}

const TIPS = [
  'Click a date to start a range',
  'Click again to end the range',
  'Hover to preview the range',
  'Add notes below the grid',
  'Notes auto-save on blur',
]
