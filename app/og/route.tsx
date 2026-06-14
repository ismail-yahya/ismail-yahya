import { ImageResponse } from 'next/og';

export const runtime = 'edge';

export function GET(): Response {
  return new ImageResponse(
    <div
      style={{
        fontSize: 60,
        color: '#F97316',
        background: '#111110',
        width: '100%',
        height: '100%',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        fontFamily: 'sans-serif',
      }}
    >
      <div style={{ fontWeight: 'bold' }}>İsmail Yahya</div>
      <div style={{ fontSize: 24, color: '#A39F95', marginTop: 20 }}>
        Full Stack Developer &amp; AI Engineer
      </div>
    </div>,
    {
      width: 1200,
      height: 630,
    },
  );
}
