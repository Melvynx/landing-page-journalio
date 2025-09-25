import { Metadata } from 'next'

export const siteConfig = {
  name: 'journallio.mi',
  title: 'journallio.mi — AI-assisted daily journaling that actually sticks',
  description: 'Type one thought, get three smart follow-ups, and a clean daily note—every day.',
  url: 'https://journallio.mi',
  ogImage: '/og.jpg',
  creator: '@journallio',
}

export function generateMetadata({
  title,
  description,
  image,
  url,
  type = 'website',
}: {
  title?: string
  description?: string
  image?: string
  url?: string
  type?: 'website' | 'article'
} = {}): Metadata {
  const metaTitle = title ? `${title} | ${siteConfig.name}` : siteConfig.title
  const metaDescription = description || siteConfig.description
  const metaImage = image || siteConfig.ogImage
  const metaUrl = url ? `${siteConfig.url}${url}` : siteConfig.url

  return {
    title: metaTitle,
    description: metaDescription,
    keywords: [
      'journaling',
      'AI journal',
      'daily reflection',
      'guided journaling',
      'mental health',
      'mindfulness',
      'personal growth',
      'self-reflection',
    ],
    authors: [
      {
        name: siteConfig.name,
        url: siteConfig.url,
      },
    ],
    creator: siteConfig.creator,
    openGraph: {
      type,
      locale: 'en_US',
      url: metaUrl,
      title: metaTitle,
      description: metaDescription,
      siteName: siteConfig.name,
      images: [
        {
          url: metaImage,
          width: 1200,
          height: 630,
          alt: metaTitle,
        },
      ],
    },
    twitter: {
      card: 'summary_large_image',
      title: metaTitle,
      description: metaDescription,
      images: [metaImage],
      creator: siteConfig.creator,
    },
    icons: {
      icon: '/favicon.ico',
      shortcut: '/favicon-16x16.png',
      apple: '/apple-touch-icon.png',
    },
    manifest: '/manifest.json',
    alternates: {
      canonical: metaUrl,
    },
  }
}

export const jsonLd = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'WebSite',
      '@id': `${siteConfig.url}/#website`,
      url: siteConfig.url,
      name: siteConfig.name,
      description: siteConfig.description,
      publisher: {
        '@id': `${siteConfig.url}/#organization`,
      },
    },
    {
      '@type': 'Organization',
      '@id': `${siteConfig.url}/#organization`,
      name: siteConfig.name,
      url: siteConfig.url,
      logo: {
        '@type': 'ImageObject',
        url: `${siteConfig.url}/logo.png`,
      },
    },
    {
      '@type': 'Product',
      name: siteConfig.name,
      description: siteConfig.description,
      brand: {
        '@type': 'Brand',
        name: siteConfig.name,
      },
      offers: {
        '@type': 'Offer',
        price: '0',
        priceCurrency: 'USD',
        availability: 'https://schema.org/PreOrder',
        description: 'Free early access',
      },
    },
  ],
}