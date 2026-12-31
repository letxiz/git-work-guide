import css from './mar.module.css'

const PEIXE = 'M0 12C9 1 27 1 36 12C27 23 9 23 0 12ZM33 12L48 2V22Z'

export function Cardume({ className }: { className?: string }) {
  return (
    <svg className={`${css.bicho} ${className}`} viewBox="0 0 230 120" aria-hidden="true">
      {[
        [10, 40, 1],
        [70, 12, 0.8],
        [78, 58, 1.1],
        [146, 34, 0.9],
        [150, 82, 0.75],
        [22, 88, 0.7]
      ].map(([x, y, escala]) => (
        <path
          key={`${x}-${y}`}
          d={PEIXE}
          transform={`translate(${x} ${y}) scale(${escala})`}
          fill="currentColor"
        />
      ))}
    </svg>
  )
}

export function Baleia({ className }: { className?: string }) {
  return (
    <svg className={`${css.bicho} ${className}`} viewBox="0 0 460 190" aria-hidden="true">
      <path
        d="M8 104C16 58 88 30 170 34C252 38 312 72 366 86C386 78 398 52 392 26C416 34 428 52 428 68C438 56 450 50 458 52C456 84 428 108 396 112C350 138 286 160 206 162C176 184 146 188 126 184C132 176 138 168 140 158C66 152 14 136 8 104Z"
        fill="currentColor"
      />
      <path
        d="M16 116C60 132 110 134 160 126"
        fill="none"
        stroke="#18324e"
        strokeWidth="5"
        strokeLinecap="round"
      />
      <circle cx="78" cy="94" r="6" fill="#18324e" />
    </svg>
  )
}

export function AguaViva({ className }: { className?: string }) {
  return (
    <svg className={`${css.bicho} ${css.pulsa} ${className}`} viewBox="0 0 120 190" aria-hidden="true">
      <path
        d="M10 70C10 30 34 8 60 8C86 8 110 30 110 70C100 80 92 66 84 74C76 82 68 68 60 74C52 82 44 68 36 74C28 82 20 66 10 70Z"
        fill="currentColor"
      />
      <path
        d="M32 82C22 108 42 124 30 160M52 84C44 116 62 132 52 180M72 84C80 112 62 134 74 178M90 82C100 108 82 126 92 156"
        fill="none"
        stroke="currentColor"
        strokeWidth="5"
        strokeLinecap="round"
      />
      <path d="M30 48C34 34 44 26 56 24" fill="none" stroke="#bdcbdb" strokeWidth="5" strokeLinecap="round" />
    </svg>
  )
}

export function PeixeLanterna({ className }: { className?: string }) {
  return (
    <svg className={`${css.bicho} ${className}`} viewBox="0 0 230 170" aria-hidden="true">
      <circle cx="30" cy="42" r="26" fill="#f3bd6b" opacity="0.2" />
      <circle cx="30" cy="42" r="10" fill="#f3bd6b" />
      <path
        d="M36 34C56 4 100 8 112 48"
        fill="none"
        stroke="currentColor"
        strokeWidth="6"
        strokeLinecap="round"
      />
      <path
        d="M48 104C52 66 92 44 134 50C166 54 184 76 194 92L226 66V142L194 116C180 142 152 158 118 156C82 154 58 136 52 122L86 116Z"
        fill="currentColor"
      />
      <path
        d="M58 100L64 112L70 99L77 112L84 98"
        fill="none"
        stroke="#e6e7e4"
        strokeWidth="4"
        strokeLinejoin="round"
      />
      <circle cx="98" cy="80" r="9" fill="#e6e7e4" />
      <circle cx="96" cy="80" r="4" fill="#08121b" />
    </svg>
  )
}

export function Fundo({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 1440 220" preserveAspectRatio="xMidYMax slice" aria-hidden="true">
      <path
        d="M0 150C120 90 190 130 280 110C400 80 440 150 580 140C700 130 760 80 880 100C1010 122 1080 60 1210 84C1310 102 1370 70 1440 90V220H0Z"
        fill="#182e46"
      />
      <g fill="none" stroke="#486484" strokeWidth="9" strokeLinecap="round">
        <path d="M210 176C190 140 226 122 206 78M236 178C250 146 226 130 244 100" />
        <path d="M1150 170C1130 130 1170 110 1148 62M1180 172C1196 136 1172 120 1188 92M1122 172C1112 150 1126 140 1118 122" />
      </g>
      <path
        d="M0 190C160 150 300 186 460 172C640 156 780 190 960 172C1130 156 1290 186 1440 164V220H0Z"
        fill="#0c1927"
      />
    </svg>
  )
}
