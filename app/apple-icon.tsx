import { ImageResponse } from 'next/og';

export const size = {
  width: 180,
  height: 180,
};

export const contentType = 'image/png';

export default function AppleIcon() {
  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          background: '#161614',
        }}
      >
        <svg
          width="180"
          height="180"
          viewBox="0 0 32 32"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <rect width="32" height="32" fill="#161614" />
          <rect x="6" y="6" width="4.5" height="20" fill="#f1efe9" />
          <polygon points="10.5,15 17.8,6 22.8,6 14.2,16.2 10.5,16.2" fill="#f1efe9" />
          <polygon points="10.5,15.2 14,15.2 19.6,26 14.6,26" fill="#f1efe9" />
          <rect x="21.5" y="20.5" width="5.5" height="5.5" fill="#e03c14" />
        </svg>
      </div>
    ),
    {
      ...size,
    }
  );
}
