export const metadata = {
  title: 'BugZapper 3000',
  description: 'A hilarious bug-zapping game',
  icons: {
    icon: '/favicon.svg',
  },
}

import type { ReactNode } from 'react';

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  )
}