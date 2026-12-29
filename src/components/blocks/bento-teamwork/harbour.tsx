/** A line drawing of the quay: masts, stones and the water. It takes the colour of the text. */
export function Harbour(props: React.ComponentProps<"svg">) {
  return (
    <svg aria-hidden viewBox="0 0 200 130" fill="none" stroke="currentColor" strokeWidth="1" {...props}>
      <circle cx="152" cy="26" r="11" />
      <path d="M0 62h200M0 62l22-14h14l10 14M58 62V40l12-9 12 9v22M82 62V46h16v16M64 62V50h8v12M106 62V44l9-7 9 7v18" />
      <path d="M112 62V52h6v10M86 50h3m4 0h3M86 56h3m4 0h3M150 62l6-22 6 22M152 54h8" />
      <path d="M0 74h138v18H0M20 74v9M46 74v9M72 74v9M98 74v9M124 74v9M0 83h138M8 83v9M33 83v9M59 83v9M85 83v9M111 83v9" opacity=".7" />
      <path d="M146 88h42l-7 11h-29ZM166 88V48M166 52l15 30h-15M164 56l-11 26h11" />
      <path d="M0 104h30m8 0h44m8 0h26m44 0h40M12 112h38m10 0h62m8 0h58M0 120h22m12 0h52m14 0h30m10 0h60" opacity=".5" />
      <path d="M34 98c4-3 8-3 12 0M92 97c4-3 8-3 12 0" opacity=".7" />
    </svg>
  )
}
