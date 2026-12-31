import { ImageResponse } from 'next/og'
import { Submarino } from '@/components/mar/Submarino'
import { site } from '@/lib/site'

export const alt = `${site.nome}: um submarino descendo no mar. Aprenda Git jogando.`
export const size = { width: 1200, height: 630 }
export const contentType = 'image/png'

/** A imagem que aparece quando alguém compartilha o link. */
export default function ImagemDeCompartilhamento() {
  const { viewBox, children } = Submarino({}).props as { viewBox: string; children: React.ReactNode }

  return new ImageResponse(
    <div
      style={{
        display: 'flex',
        flexDirection: 'column',
        width: '100%',
        height: '100%',
        padding: '80px 90px',
        backgroundImage: 'linear-gradient(#30649c, #18324e 55%, #08121b)',
        color: '#fff'
      }}
    >
      <div style={{ fontSize: 100, fontWeight: 700, letterSpacing: -3 }}>{site.nome}</div>
      <div style={{ marginTop: 12, fontSize: 44, color: '#f3bd6b' }}>Aprenda Git jogando, em português.</div>
      <svg viewBox={viewBox} width="660" height="300" style={{ position: 'absolute', right: 40, bottom: 40 }}>
        {children}
      </svg>
    </div>,
    size
  )
}
