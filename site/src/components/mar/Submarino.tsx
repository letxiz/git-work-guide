import css from './mar.module.css'

/** O personagem do jogo. As cores são fixas: ele aparece igual em qualquer tema. */
export function Submarino({ farol = true, className }: { farol?: boolean; className?: string }) {
  return (
    <svg className={className} viewBox="0 0 330 150" aria-hidden="true">
      <defs>
        <linearGradient id="farol" x1="0" x2="1">
          <stop offset="0" stopColor="#f3bd6b" stopOpacity="0.55" />
          <stop offset="1" stopColor="#f3bd6b" stopOpacity="0" />
        </linearGradient>
      </defs>
      {farol && <path d="M196 82L330 42V138L196 98Z" fill="url(#farol)" />}

      <g className={css.helice}>
        <ellipse cx="17" cy="72" rx="6" ry="17" fill="#9cb1c9" />
        <ellipse cx="17" cy="106" rx="6" ry="17" fill="#7b97b7" />
      </g>
      <path d="M16 84H44V94H16Z" fill="#364b63" />
      <path d="M34 60L62 74V104L34 118Z" fill="#364b63" />

      <path
        d="M112 34V12H130"
        fill="none"
        stroke="#9cb1c9"
        strokeWidth="8"
        strokeLinejoin="round"
        strokeLinecap="round"
      />
      <path d="M86 52L92 32H142L150 52Z" fill="#486484" />

      <path
        d="M44 89C44 60 80 46 124 46C174 46 206 64 206 89C206 114 174 132 124 132C80 132 44 118 44 89Z"
        fill="#7b97b7"
      />
      <path
        d="M45 97C50 119 83 132 124 132C171 132 202 116 206 94C186 106 158 112 122 112C88 112 60 107 45 97Z"
        fill="#5b7da4"
      />
      <path
        d="M72 60C86 54 104 51 124 51C140 51 154 53 166 57"
        fill="none"
        stroke="#bdcbdb"
        strokeWidth="5"
        strokeLinecap="round"
      />

      <circle cx="162" cy="84" r="23" fill="#243242" />
      <circle cx="162" cy="84" r="17" fill="#f3bd6b" />
      <path d="M151 80A13 13 0 0 1 163 71" fill="none" stroke="#fff" strokeWidth="4" strokeLinecap="round" />
      <circle cx="112" cy="86" r="12" fill="#243242" />
      <circle cx="112" cy="86" r="8" fill="#f3bd6b" />
      <circle cx="78" cy="86" r="12" fill="#243242" />
      <circle cx="78" cy="86" r="8" fill="#f3bd6b" />
      <path d="M196 78H206V102H196Z" fill="#243242" />
    </svg>
  )
}
