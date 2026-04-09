import React, { useState, useEffect } from 'react'

// A labelled textarea that saves to parent state on blur.
// Keeps local draft while typing so the parent isn't spammed with updates.
export default function NoteArea({ label, noteKey, savedValue, onSave, accent, placeholder, rows = 3 }) {
  const [draft, setDraft] = useState(savedValue || '')

  // Sync if the key changes (e.g. navigating months)
  useEffect(() => {
    setDraft(savedValue || '')
  }, [noteKey, savedValue])

  const handleBlur = () => {
    onSave(noteKey, draft)
  }

  return (
    <div className="mb-3">
      <label
        className="block font-mono tracking-[2px] uppercase mb-1.5"
        style={{ fontSize: '0.6rem', color: `${accent}cc` }}
      >
        {label}
      </label>

      <textarea
        value={draft}
        onChange={(e) => setDraft(e.target.value)}
        onBlur={handleBlur}
        placeholder={placeholder}
        rows={rows}
        className="w-full text-xs font-body resize-none rounded-lg px-3 py-2 outline-none transition-all focus:ring-2"
        style={{
          background: '#f5f3ef',
          border: `1px solid ${accent}22`,
          color: '#322e2a',
          lineHeight: '1.65',
          // Tailwind doesn't support dynamic ring color — inline style for focus ring
        }}
        onFocus={(e) => {
          e.target.style.borderColor = `${accent}55`
        }}
        onBlurCapture={(e) => {
          e.target.style.borderColor = `${accent}22`
        }}
      />

      {/* Clear button appears only when there is content */}
      {draft.trim() && (
        <button
          onClick={() => { setDraft(''); onSave(noteKey, '') }}
          className="text-[10px] mt-0.5 transition-opacity hover:opacity-60"
          style={{ color: `${accent}88` }}
        >
          clear
        </button>
      )}
    </div>
  )
}
