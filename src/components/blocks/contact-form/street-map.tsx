/** The last few hundred metres to the door. Drawn, so it loads at once and tracks nobody. */
export function StreetMap() {
  return (
    <svg
      viewBox="0 0 400 180"
      role="img"
      aria-label="Map: the workshop is on Tannery Row, one street north of the canal and five minutes' walk from the station"
      className="block h-auto w-full bg-muted"
    >
      {/* Water */}
      <path
        d="M-10 158C60 150 120 166 190 152S330 120 410 132"
        className="fill-none stroke-brand/20 stroke-[16]"
      />
      {/* Railway */}
      <g className="fill-none stroke-foreground/25">
        <path d="M318-10C312 50 330 110 352 190" className="stroke-2" />
        <path
          d="M318-10C312 50 330 110 352 190"
          strokeDasharray="1.5 7"
          className="stroke-8"
        />
      </g>
      {/* Streets */}
      <g className="fill-none stroke-card" strokeLinecap="round">
        <path d="M-10 58 410 34" className="stroke-[11]" />
        <path d="M-10 112C80 106 220 104 332 82" className="stroke-[7]" />
        <path
          d="M64-10 84 190M176-10 188 190M262-10 270 96M124 54 130 108M224 46 230 100"
          className="stroke-[7]"
        />
      </g>
      <g className="fill-muted-foreground text-[11px]">
        <text x="14" y="51" transform="rotate(-3.4 14 51)">
          Mill Road
        </text>
        <text x="24" y="146">
          Canal
        </text>
        <text x="338" y="72">
          Station
        </text>
      </g>
      {/* The door */}
      <circle cx="209" cy="103" r="13" className="fill-foreground/10" />
      <circle
        cx="209"
        cy="103"
        r="6"
        className="fill-foreground stroke-background stroke-2"
      />
      <text
        x="209"
        y="128"
        textAnchor="middle"
        className="fill-foreground stroke-muted stroke-4 text-[12px] font-medium [paint-order:stroke]"
      >
        Tilewright
      </text>
    </svg>
  )
}
