import { Html, Head, Main, NextScript } from 'next/document';

/**
 * Custom Document Component
 * Sets up HTML structure, fonts, and global head elements
 */
export default function Document() {
  return (
    <Html lang="en">
      <Head>
        {/* Preconnect to Google Fonts */}
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />

        {/* Favicon */}
        <link rel="icon" href="/favicon.ico" />
        <link rel="apple-touch-icon" sizes="180x180" href="/apple-touch-icon.png" />

        {/* Theme Color */}
        <meta name="theme-color" content="#B8860B" />

        {/* Disable phone number detection on iOS */}
        <meta name="format-detection" content="telephone=no" />
      </Head>
      <body className="antialiased">
        <Main />
        <NextScript />

        {/* 
          Google Analytics Setup (Uncomment and add your GA4 ID)
          
          <script
            async
            src={`https://www.googletagmanager.com/gtag/js?id=${process.env.NEXT_PUBLIC_GA_ID}`}
          />
          <script
            dangerouslySetInnerHTML={{
              __html: `
                window.dataLayer = window.dataLayer || [];
                function gtag(){dataLayer.push(arguments);}
                gtag('js', new Date());
                gtag('config', '${process.env.NEXT_PUBLIC_GA_ID}', {
                  page_path: window.location.pathname,
                });
              `,
            }}
          />
        */}

        {/* 
          Vercel Analytics (Auto-enabled on Vercel deployment)
          Install: npm install @vercel/analytics
          
          import { Analytics } from '@vercel/analytics/react';
          Then add <Analytics /> inside <body>
        */}
      </body>
    </Html>
  );
}
