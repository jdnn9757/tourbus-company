import '@mantine/core/styles.css';

import React from 'react';
import { ColorSchemeScript, mantineHtmlProps, MantineProvider } from '@mantine/core';
import BottomBar from '@/bottombar/bottombar';
import SocialLinks from '@/components/wbutton';
import Headers from '@/navbar/header';
import { theme } from '../theme';

export const metadata = {
  title: '廣東長虹旅游巴士有限公司',
  description: '廣東長虹旅游巴士有限公司',
};

export default function RootLayout({ children }: { children: any }) {
  return (
    <html lang="en" {...mantineHtmlProps}>
      <head>
        <ColorSchemeScript />
        <link rel="shortcut icon" href="/1.png" />
        <meta
          name="viewport"
          content="minimum-scale=1, initial-scale=1, width=device-width, user-scalable=no"
        />
      </head>
      <body>
        <MantineProvider theme={theme}>
          <Headers />
          {children}
          <SocialLinks />
          <BottomBar />
        </MantineProvider>
      </body>
    </html>
  );
}
