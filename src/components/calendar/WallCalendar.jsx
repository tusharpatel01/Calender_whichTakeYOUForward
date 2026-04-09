import React from 'react'
import { useCalendar } from '../../hooks/useCalendar'
import { MONTH_DATA } from '../../data/months'
import CalendarHeader from './CalendarHeader'
import HeroImage from './HeroImage'
import CalendarGrid from './CalendarGrid'
import RangeInfo from './RangeInfo'
import NotesPanel from './NotesPanel'
import SidePanel from './SidePanel'

export default function WallCalendar() {
  const cal = useCalendar()
  const { accent, accentLight } = MONTH_DATA[cal.month]

  return (
    <div className="flex items-start justify-center min-h-screen py-10 px-4">
      {/* Calendar card + page-stack decorators */}
      <div className="relative w-full max-w-sm">

        {/* Hanging pin */}
        <div
          className="absolute -top-3 left-1/2 -translate-x-1/2 z-20 w-4 h-4 rounded-full border-2 shadow-md"
          style={{ background: '#b8b0a5', borderColor: '#8a8078' }}
        />

        {/* Page stack shadows */}
        <div
          className="absolute inset-x-2 -bottom-1.5 -z-10 h-full rounded-2xl"
          style={{ background: '#e8e4de', boxShadow: '0 6px 16px rgba(0,0,0,0.08)' }}
        />
        <div
          className="absolute inset-x-4 -bottom-3 -z-20 h-full rounded-2xl"
          style={{ background: '#dedad4' }}
        />

        {/* Main calendar card */}
        <div
          className="rounded-2xl overflow-hidden shadow-2xl transition-all duration-300"
          style={{
            background: '#faf9f7',
            boxShadow: '0 24px 56px rgba(0,0,0,0.18), 0 8px 20px rgba(0,0,0,0.1)',
            opacity: cal.isFlipping ? 0 : 1,
            transform: cal.isFlipping ? 'translateY(4px) scale(0.99)' : 'translateY(0) scale(1)',
          }}
        >
          <CalendarHeader
            year={cal.year}
            month={cal.month}
            onPrev={() => cal.navigate(-1)}
            onNext={() => cal.navigate(1)}
            onToday={cal.goToToday}
            accent={accent}
          />

          <HeroImage
            month={cal.month}
            year={cal.year}
            accent={accent}
            accentLight={accentLight}
          />

          <RangeInfo
            rangeStart={cal.rangeStart}
            rangeEnd={cal.rangeEnd}
            selecting={cal.selecting}
            accent={accent}
            accentLight={accentLight}
          />

          <CalendarGrid
            year={cal.year}
            month={cal.month}
            rangeStart={cal.rangeStart}
            rangeEnd={cal.rangeEnd}
            hoverDate={cal.hoverDate}
            setHoverDate={cal.setHoverDate}
            selecting={cal.selecting}
            onDayClick={cal.handleDayClick}
            accent={accent}
            accentLight={accentLight}
          />

          <NotesPanel
            notes={cal.notes}
            monthNoteKey={cal.monthNoteKey}
            rangeNoteKey={cal.rangeNoteKey}
            rangeStart={cal.rangeStart}
            rangeEnd={cal.rangeEnd}
            onSaveNote={cal.saveNote}
            onClearRange={cal.clearRange}
            accent={accent}
            accentLight={accentLight}
            month={cal.month}
            year={cal.year}
          />

          {/* Subtle accent strip at bottom */}
          <div
            className="h-1"
            style={{
              background: `linear-gradient(to right, ${accent}11, ${accent}33, ${accent}11)`,
            }}
          />
        </div>
      </div>

      {/* Desktop sidebar */}
      <SidePanel
        month={cal.month}
        year={cal.year}
        notes={cal.notes}
        accent={accent}
        accentLight={accentLight}
      />
    </div>
  )
}
