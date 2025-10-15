import Head from 'next/head';
import { useRouter } from 'next/router';
import { NextSeo } from 'next-seo';

import { AppConfig } from '../utils/AppConfig';

const StructuredData = () => {
  const structuredData = {
    "@context": "https://schema.org",
    "@type": "LocalBusiness",
    "name": "Vinícius Montagem",
    "alternateName": "Montagem de Móveis Aracaju",
    "url": "https://paulomontadormoveis.com.br",
    "logo": "https://paulomontadormoveis.com.br/logo2-white-bg.png",
    "description": "Especializado em montagem, desmontagem e remontagem de móveis residenciais e corporativos em Aracaju-SE",
    "founder": {
      "@type": "Person",
      "name": "Vinícius Montagem"
    },
    "foundingDate": "2020",
    "areaServed": {
      "@type": "Place",
      "name": "Aracaju",
      "addressRegion": "SE",
      "addressCountry": "BR"
    },
    "address": {
      "@type": "PostalAddress",
      "addressLocality": "Aracaju",
      "addressRegion": "SE",
      "addressCountry": "BR"
    },
    "geo": {
      "@type": "GeoCoordinates",
      "latitude": -10.9472,
      "longitude": -37.0731
    },
    "telephone": "(79) 9927-0962",
    "contactPoint": {
      "@type": "ContactPoint",
      "telephone": "(79) 9927-0962",
      "contactType": "customer service",
      "availableLanguage": "Portuguese"
    },
    "openingHours": [
      "Mo-Su 00:00-24:00"
    ],
    "priceRange": "$$",
    "aggregateRating": {
      "@type": "AggregateRating",
      "ratingValue": "5.0",
      "reviewCount": "100"
    },
    "serviceType": [
      "Montagem de móveis",
      "Montagem de móveis residenciais",
      "Montagem de móveis corporativos",
      "Desmontagem e remontagem de móveis"
    ],
    "knowsAbout": [
      "montagem de móveis",
      "montagem de móveis planejados",
      "montagem de móveis modulados",
      "desmontagem e remontagem",
      "móveis corporativos",
      "móveis residenciais"
    ],
    "hasOfferCatalog": {
      "@type": "OfferCatalog",
      "name": "Serviços de Montagem de Móveis",
      "itemListElement": [
        {
          "@type": "Offer",
          "itemOffered": {
            "@type": "Service",
            "name": "Montagem de móveis residenciais",
            "description": "Montagem completa de móveis residenciais planejados e modulados"
          }
        },
        {
          "@type": "Offer",
          "itemOffered": {
            "@type": "Service",
            "name": "Montagem de móveis corporativos",
            "description": "Montagem especializada de móveis para escritórios e empresas"
          }
        },
        {
          "@type": "Offer",
          "itemOffered": {
            "@type": "Service",
            "name": "Desmontagem e remontagem",
            "description": "Serviço de desmontagem e remontagem de móveis para mudanças"
          }
        }
      ]
    },
    "review": [
      {
        "@type": "Review",
        "author": {
          "@type": "Person",
          "name": "Cliente Satisfeito"
        },
        "reviewRating": {
          "@type": "Rating",
          "ratingValue": "5",
          "bestRating": "5"
        },
        "reviewBody": "Excelente serviço de montagem de móveis. Profissional competente e preço justo."
      }
    ]
  };

  return (
    <Head>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(structuredData),
        }}
      />
    </Head>
  );
};

type IMetaProps = {
  title: string;
  description: string;
  canonical?: string;
};

const Meta = (props: IMetaProps) => {
  const router = useRouter();

  return (
    <>
      <StructuredData />
      <Head>
        <meta charSet="UTF-8" key="charset" />
        <meta
          name="viewport"
          content="width=device-width,initial-scale=1"
          key="viewport"
        />
        <link
          rel="apple-touch-icon"
          href={`${router.basePath}/favicon.png`}
          key="apple"
        />
        <link
          rel="icon"
          type="image/png"
          href={`${router.basePath}/favicon.png`}
          key="icon"
        />
        <link
          rel="shortcut icon"
          href={`${router.basePath}/favicon.png`}
          key="shortcut-icon"
        />
        <meta
          property="og:image"
          content={`${router.basePath}/logo2-white-bg.png`}
          key="og-image"
        />
      </Head>
      <NextSeo
        title={props.title}
        description={props.description}
        canonical={props.canonical}
        openGraph={{
          title: props.title,
          description: props.description,
          url: props.canonical,
          locale: AppConfig.locale,
          site_name: AppConfig.site_name,
          images: [
            {
              url: `${router.basePath}/logo2-white-bg.png`,
              width: 200,
              height: 200,
              alt: 'Vinícius Montagem | Montagem e Instalação em Aracaju',
            },
          ],
        }}
        additionalMetaTags={[
          {
            name: 'keywords',
            content: 'montagem de móveis, montador de móveis, montagem de móveis em Aracaju, montador de móveis em Aracaju, móveis planejados, desmontagem e remontagem, móveis residenciais, móveis corporativos, Aracaju, Sergipe'
          },
          {
            name: 'robots',
            content: 'index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1'
          },
          {
            name: 'author',
            content: 'Vinícius Montagem'
          },
          {
            name: 'geo.region',
            content: 'BR-SE'
          },
          {
            name: 'geo.placename',
            content: 'Aracaju'
          },
          {
            name: 'geo.position',
            content: '-10.9472;-37.0731'
          },
          {
            name: 'ICBM',
            content: '-10.9472, -37.0731'
          }
        ]}
      />
    </>
  );
};

export { Meta };
