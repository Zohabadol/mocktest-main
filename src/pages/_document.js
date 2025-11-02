import { Html, Head, Main, NextScript } from "next/document";

export default function Document() {
  return (
    <Html lang="en">
      <Head>
          
          {/* favicon */} 
            <link rel="icon" type="image/png" sizes="32x32" href="/images/logo.png" />
            <link rel="icon" type="image/png" sizes="16x16" href="/images/logo.png" />
      </Head>
         <body className="antialiased">
        <Main />
        <NextScript />
       </body>
    </Html>
  );
}
