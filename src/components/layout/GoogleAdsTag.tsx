import Script from 'next/script'

export function GoogleAdsTag() {
  const tagId = process.env.GOOGLE_ADS_TAG_ID?.trim()
  if (!tagId || !/^AW-\d+$/.test(tagId)) return null

  return <>
    <Script id="google-ads-init" strategy="afterInteractive">{`
      window.dataLayer = window.dataLayer || [];
      function gtag(){dataLayer.push(arguments);}
      gtag('js', new Date());
      gtag('config', '${tagId}');
    `}</Script>
    <Script src={`https://www.googletagmanager.com/gtag/js?id=${tagId}`} strategy="afterInteractive" />
  </>
}
