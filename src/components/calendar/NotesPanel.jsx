import React from 'react'
import NoteArea from './NoteArea'
import { formatDate, isSameDay } from '../../utils/calendarUtils'
import { MONTH_DATA } from '../../data/months'

export default function NotesPanel({
  notes,
  monthNoteKey,
  rangeNoteKey,
  rangeStart,
  rangeEnd,
  onSaveNote,
  onClearRange,
  accent,
  accentLight,
  month,
  year,
}) {
  const monthName = MONTH_DATA[month].name
  const hasRange = !!rangeStart
  const singleDay = rangeEnd && isSameDay(rangeStart, rangeEnd)

  return (
    <div className="px-4 pb-5">
      {/* Section divider */}
      <div className="flex items-center gap-2 mb-3">
        <div className="flex-1 h-px" style={{ background: `${accent}22` }} />
        <span
          className="font-mono tracking-[3px] text-[9px] uppercase"
          style={{ color: `${accent}88` }}
        >
          Notes
        </span>
        <div className="flex-1 h-px" style={{ background: `${accent}22` }} />
      </div>

      {/* Monthly note */}
      <NoteArea
        label={`${monthName} ${year}`}
        noteKey={monthNoteKey}
        savedValue={notes[monthNoteKey]}
        onSave={onSaveNote}
        accent={accent}
        placeholder="Jot down plans for this month…"
      />

      {/* Range note — visible only after a range is selected */}
      {hasRange ? (
        <div
          className="rounded-xl p-3 animate-slide-up"
          style={{ background: accentLight, border: `1px solid ${accent}22` }}
        >
          {/* Range header */}
          <div className="flex items-start justify-between mb-2.5">
            <div>
              <p
                className="font-mono tracking-[2px] text-[9px] uppercase"
                style={{ color: accent }}
              >
                Selected Range
              </p>
              <p className="text-[11px] font-body mt-0.5 text-[#4d4540]">
                {formatDate(rangeStart)}
                {rangeEnd && !singleDay && (
                  <> &rarr; {formatDate(rangeEnd)}</>
                )}
              </p>
            </div>

            <button
              onClick={onClearRange}
              className="text-[10px] font-body px-2 py-0.5 rounded-full transition-opacity hover:opacity-70 flex-shrink-0"
              style={{ background: `${accent}22`, color: accent }}
            >
              ✕ clear
            </button>
          </div>

          {rangeNoteKey && (
            <NoteArea
              label="Range note"
              noteKey={rangeNoteKey}
              savedValue={notes[rangeNoteKey]}
              onSave={onSaveNote}
              accent={accent}
              placeholder="Add a note for this date range…"
              rows={2}
            />
          )}
        </div>
      ) : (
        <p className="text-center text-[11px] font-body py-1" style={{ color: '#b3ab9f' }}>
          Click any date to start selecting a range
        </p>
      )}
    </div>
  )
}
