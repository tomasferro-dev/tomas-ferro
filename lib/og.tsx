import { ImageResponse } from 'next/og';

export const size = { width: 1200, height: 630 };

export function card(kicker: string, title: string, subtitle: string) {
  return new ImageResponse(
    (
      <div style={{ width: '100%', height: '100%', display: 'flex', flexDirection: 'column', justifyContent: 'space-between', background: '#0b0c0e', color: '#f2f1ec', padding: 72, border: '14px solid #ff6a2b' }}>
        <div style={{ display: 'flex', fontSize: 28, color: '#a2a4ad', letterSpacing: 4, textTransform: 'uppercase' }}>{kicker}</div>
        <div style={{ display: 'flex', flexDirection: 'column' }}>
          <div style={{ display: 'flex', fontSize: 92, fontWeight: 700, lineHeight: 1.05 }}>{title}</div>
          <div style={{ display: 'flex', fontSize: 36, marginTop: 28, color: '#a2a4ad' }}>{subtitle}</div>
        </div>
        <div style={{ display: 'flex', fontSize: 28, color: '#ff6a2b' }}>Next.js · TypeScript · PostgreSQL</div>
      </div>
    ),
    size,
  );
}
