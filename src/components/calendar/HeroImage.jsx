import React, { useState } from 'react'
import { MONTH_DATA } from '../../data/months'

// Full-bleed hero image with a diagonal clip revealing the calendar paper below
export default function HeroImage({ month, year, accent, accentLight }) {
  const info = MONTH_DATA[month]
  const [loaded, setLoaded] = useState(false)
  const [errored, setErrored] = useState(false)

  return (
    <div className="relative overflow-hidden" style={{ height: 210 }}>

      {/* Shimmer placeholder while image loads */}
      {!loaded && !errored && (
        <div
          className="absolute inset-0 animate-pulse"
          style={{ background: accentLight }}
        />
      )}

      {/* Fallback if image fails */}
      {errored && (
        <div
          className="absolute inset-0 flex items-center justify-center"
          style={{ background: `linear-gradient(135deg, ${accent}44, ${accent}99)` }}
        >
          <span className="font-display text-5xl text-white opacity-30 select-none">
            {info.name[0]}
          </span>
        </div>
      )}

      {/* Hero photo */}
      {!errored && (
        <img
          src={info.image}
          alt={info.label}
          className="absolute inset-0 w-full h-full object-cover transition-opacity duration-700"
          style={{ opacity: loaded ? 1 : 0 }}
          onLoad={() => setLoaded(true)}
          onError={() => setErrored(true)}
        />
      )}

      {/* Diagonal paper cut — exposes the #faf9f7 background beneath */}
      <div
        className="absolute bottom-0 left-0 right-0"
        style={{
          height: 72,
          background: '#faf9f7',
          clipPath: 'polygon(0 55%, 100% 0%, 100% 100%, 0% 100%)',
        }}
      />

      {/* Month + year badge (bottom-right, sits above the cut) */}
      <div className="absolute bottom-[18px] right-4 text-right z-10">
        <div
          className="inline-block px-3 py-1 rounded-sm"
          style={{ background: accent }}
        >
          <p className="font-mono text-[9px] tracking-[3px] text-white/90">{year}</p>
          <p className="font-display font-bold text-base text-white leading-tight">
            {info.name.toUpperCase()}
          </p>
        </div>
      </div>

      {/* Vibe label — top-left */}
      <div className="absolute top-3 left-3 z-10">
        <span
          className="text-[10px] font-body font-medium tracking-wide px-2.5 py-1 rounded-full"
          style={{ background: 'rgba(255,255,255,0.88)', color: accent }}
        >
          {info.label}
        </span>
      </div>
    </div>
  )
}
