import { ImageResponse } from 'next/og';
import { NextRequest } from 'next/server';

export const runtime = 'edge';

export function GET(request: NextRequest): Response {
  try {
    const { searchParams } = new URL(request.url);

    // Dynamic title and subtitle
    const title = searchParams.get('title') || 'İsmail Yahya';
    const subtitle = searchParams.get('subtitle') || 'Full Stack Developer & AI Engineer';

    return new ImageResponse(
      <div
        style={{
          height: '100%',
          width: '100%',
          display: 'flex',
          flexDirection: 'column',
          backgroundColor: '#181c19',
          border: '12px solid #222723',
          padding: '60px 80px',
          boxSizing: 'border-box',
        }}
      >
        {/* Terminal Title Bar */}
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            width: '100%',
            borderBottom: '1px solid #2e3830',
            paddingBottom: '24px',
          }}
        >
          <div style={{ display: 'flex', gap: '8px' }}>
            <div
              style={{
                width: '12px',
                height: '12px',
                borderRadius: '50%',
                backgroundColor: '#FF5F56',
              }}
            />
            <div
              style={{
                width: '12px',
                height: '12px',
                borderRadius: '50%',
                backgroundColor: '#FFBD2E',
              }}
            />
            <div
              style={{
                width: '12px',
                height: '12px',
                borderRadius: '50%',
                backgroundColor: '#27C93F',
              }}
            />
          </div>
          <div
            style={{
              marginLeft: '20px',
              fontSize: '18px',
              fontFamily: 'monospace',
              color: '#a3b18a',
            }}
          >
            ismail-yahya ~ cli
          </div>
        </div>

        {/* Main Content Area */}
        <div
          style={{
            display: 'flex',
            flexDirection: 'column',
            marginTop: '40px',
            flexGrow: 1,
          }}
        >
          {/* Terminal Command Line */}
          <div
            style={{
              display: 'flex',
              fontSize: '22px',
              fontFamily: 'monospace',
              color: '#a3b18a',
              marginBottom: '20px',
            }}
          >
            <span style={{ color: '#588157', marginRight: '10px' }}>ismail-yahya</span>
            <span style={{ color: '#555', marginRight: '10px' }}>$</span>
            <span style={{ color: '#dad7cd' }}>cat post.md</span>
          </div>

          {/* Dynamic Title */}
          <div
            style={{
              fontSize: '56px',
              fontWeight: 'bold',
              fontFamily: 'sans-serif',
              color: '#dad7cd',
              lineHeight: '1.2',
              marginBottom: '20px',
              maxWidth: '1000px',
            }}
          >
            {title}
          </div>

          {/* Dynamic Subtitle/Excerpt */}
          <div
            style={{
              fontSize: '24px',
              fontFamily: 'sans-serif',
              color: '#a3b18a',
              lineHeight: '1.5',
              maxWidth: '900px',
            }}
          >
            {subtitle}
          </div>
        </div>

        {/* Footer Bar */}
        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            borderTop: '1px solid #2e3830',
            paddingTop: '24px',
            marginTop: 'auto',
            width: '100%',
          }}
        >
          <div
            style={{
              fontSize: '22px',
              fontFamily: 'monospace',
              color: '#588157',
              fontWeight: 'bold',
            }}
          >
            ismailyahya.dev
          </div>
          <div
            style={{
              fontSize: '18px',
              fontFamily: 'monospace',
              color: '#a3b18a',
              letterSpacing: '2px',
            }}
          >
            [FULL STACK & AI]
          </div>
        </div>
      </div>,
      {
        width: 1200,
        height: 630,
      },
    );
  } catch (error: unknown) {
    const errorMessage = error instanceof Error ? error.message : 'Unknown error';
    return new Response(`Failed to generate image: ${errorMessage}`, {
      status: 500,
    });
  }
}
