import Head from 'next/head';
import { useRouter } from 'next/router';
import { NextSeo } from 'next-seo';

import { AppConfig } from '../utils/AppConfig';

const StructuredData = () => {
  const structuredData = {
    "@context": "https://schema.org",
    "@type": "LocalBusiness",
    "name": "Paulo Montador de Móveis",
    "alternateName": "Montagem de Móveis Ribeirão Preto",
    "url": "https://paulomontadormoveis.com.br",
    "logo": "https://paulomontadormoveis.com.br/logo2-white-bg.png",
    "description": "Especializado em montagem de móveis residenciais e corporativos, camas hospitalares, conserto de móveis, desmontagem para mudanças, instalação de cortinas, varais, coifas, exaustores, chuveiro, troca de tomadas e ventilador de teto em Ribeirão Preto-SP",
    "founder": {
      "@type": "Person",
      "name": "Paulo Sérgio Braz"
    },
    "foundingDate": "2020",
    "areaServed": {
      "@type": "Place",
      "name": "Ribeirão Preto",
      "addressRegion": "SP",
      "addressCountry": "BR"
    },
    "address": {
      "@type": "PostalAddress",
      "addressLocality": "Ribeirão Preto",
      "addressRegion": "SP",
      "addressCountry": "BR"
    },
    "geo": {
      "@type": "GeoCoordinates",
      "latitude": -21.1767,
      "longitude": -47.8208
    },
    "telephone": "(16) 98875-0863",
    "contactPoint": {
      "@type": "ContactPoint",
      "telephone": "(16) 98875-0863",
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
      "Montagem de camas hospitalares",
      "Desmontagem para mudanças",
      "Instalação de cortinas",
      "Instalação de varais",
      "Instalação de coifas e exaustores",
      "Instalação de chuveiro",
      "Troca de tomadas",
      "Instalação de ventilador de teto"
    ],
    "knowsAbout": [
      "montagem de móveis",
      "montagem de móveis planejados",
      "montagem de móveis modulados",
      "camas hospitalares",
      "desmontagem e remontagem",
      "instalação de cortinas",
      "instalação de varais",
      "instalação de coifas",
      "móveis corporativos",
      "instalação de chuveiro",
      "troca de tomadas",
      "ventilador de teto"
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
            "name": "Montagem de camas hospitalares",
            "description": "Montagem especializada de camas hospitalares"
          }
        },
        {
          "@type": "Offer",
          "itemOffered": {
            "@type": "Service",
            "name": "Desmontagem e remontagem",
            "description": "Serviço de desmontagem e remontagem de móveis para mudanças"
          }
        },
        {
          "@type": "Offer",
          "itemOffered": {
            "@type": "Service",
            "name": "Instalação de cortinas e varais",
            "description": "Instalação profissional de cortinas, varais, coifas e exaustores"
          }
        },
        {
          "@type": "Offer",
          "itemOffered": {
            "@type": "Service",
            "name": "Instalação de chuveiro",
            "description": "Instalação profissional de chuveiros elétricos e eletrônicos"
          }
        },
        {
          "@type": "Offer",
          "itemOffered": {
            "@type": "Service",
            "name": "Troca de tomadas",
            "description": "Troca e instalação de tomadas e interruptores com segurança"
          }
        },
        {
          "@type": "Offer",
          "itemOffered": {
            "@type": "Service",
            "name": "Instalação de ventilador de teto",
            "description": "Instalação de ventiladores de teto com qualidade e precisão"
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
              alt: 'Paulo Montador de Móveis | Montagem e Instalação em Ribeirão Preto',
            },
          ],
        }}
        additionalMetaTags={[
          {
            name: 'keywords',
            content: 'montagem de móveis, montador de móveis, montagem de móveis em Ribeirão Preto, montador de móveis em Ribeirão Preto, móveis planejados, montagem de camas hospitalares, desmontagem e remontagem, instalação de cortinas, instalação de varais, instalação de chuveiro, troca de tomadas, ventilador de teto, Ribeirão Preto, São Paulo'
          },
          {
            name: 'robots',
            content: 'index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1'
          },
          {
            name: 'author',
            content: 'Paulo Montador de Móveis - Paulo Sérgio Braz'
          },
          {
            name: 'geo.region',
            content: 'BR-SP'
          },
          {
            name: 'geo.placename',
            content: 'Ribeirão Preto'
          },
          {
            name: 'geo.position',
            content: '-21.1767;-47.8208'
          },
          {
            name: 'ICBM',
            content: '-21.1767, -47.8208'
          }
        ]}
      />
    </>
  );
};

export { Meta };
