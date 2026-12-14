import { SITE, BUILD_DATE } from '../lib/site.js';
import { CONTACT_EMAIL, WHATSAPP_NUMBER } from '../lib/contact.js';

export function buildSchema(lang, t) {
  const pageUrl = lang === 'ms' ? SITE.msUrl : SITE.enUrl;
  const personId = `${SITE.enUrl}#person`;
  const websiteId = `${SITE.enUrl}#website`;
  const serviceId = `${SITE.enUrl}#service`;

  const address = {
    '@type': 'PostalAddress',
    addressLocality: SITE.location.city,
    addressRegion: SITE.location.state,
    postalCode: SITE.location.postalCode,
    addressCountry: SITE.location.countryCode,
  };

  const serviceOffers = t.services.items.map((svc) => ({
    '@type': 'Offer',
    itemOffered: {
      '@type': 'Service',
      name: svc.title,
      description: svc.outcome,
      areaServed: SITE.location.areasServed,
    },
  }));

  const packageOffers = t.packages.items.map((pkg) => ({
    '@type': 'Offer',
    itemOffered: {
      '@type': 'Service',
      name: pkg.title,
      description: pkg.description,
      areaServed: SITE.location.areasServed,
    },
  }));

  const caseStudyList = {
    '@type': 'ItemList',
    '@id': `${pageUrl}#case-studies`,
    name: `${t.work.titleLead}${t.work.titleHighlight}`,
    itemListElement: t.work.items.map((item, idx) => {
      const workNode = {
        '@type': 'CreativeWork',
        name: item.title,
        abstract: `${item.problem} ${item.solution}`,
        keywords: item.stack.join(', '),
        creator: { '@id': personId },
      };
      if (item.url) {
        workNode.url = item.url;
      }
      if (item.id === 'nazmedan') {
        workNode.about = { '@id': 'https://shop.nazmedanresources.workers.dev/#business' };
      }
      return {
        '@type': 'ListItem',
        position: idx + 1,
        item: workNode,
      };
    }),
  };

  const papers = [
    {
      '@type': 'ScholarlyArticle',
      '@id': `${SITE.enUrl}#paper-flood`,
      name: 'IoT Flood Warning System using Xbee S1 and NXP LPC1768',
      url: SITE.links.ieeeFlood,
      author: { '@id': personId },
      publisher: { '@type': 'Organization', name: 'IEEE Xplore' },
    },
    {
      '@type': 'ScholarlyArticle',
      '@id': `${SITE.enUrl}#paper-chaids`,
      name: 'Compression Header Analyzer Intrusion Detection System (CHA-IDS) for 6LoWPAN Communication Protocol',
      url: SITE.links.ieeeChaIds,
      author: { '@id': personId },
      publisher: { '@type': 'Organization', name: 'IEEE Xplore' },
    },
  ];

  const faqPage = {
    '@type': 'FAQPage',
    '@id': `${pageUrl}#faq`,
    inLanguage: t.htmlLang,
    mainEntity: t.faq.items.map((entry) => ({
      '@type': 'Question',
      name: entry.q,
      acceptedAnswer: {
        '@type': 'Answer',
        text: entry.a,
      },
    })),
  };

  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'WebSite',
        '@id': websiteId,
        url: SITE.enUrl,
        name: SITE.brand,
        inLanguage: ['en', 'ms-MY'],
        publisher: { '@id': personId },
      },
      {
        '@type': 'ProfilePage',
        '@id': `${pageUrl}#webpage`,
        url: pageUrl,
        name: t.meta.title,
        description: t.meta.description,
        inLanguage: t.htmlLang,
        dateModified: BUILD_DATE,
        isPartOf: { '@id': websiteId },
        mainEntity: { '@id': personId },
        primaryImageOfPage: {
          '@type': 'ImageObject',
          url: SITE.ogImageUrl,
          width: 1200,
          height: 630,
        },
      },
      {
        '@type': 'Person',
        '@id': personId,
        name: SITE.brand,
        alternateName: ['Nazrin Napiah', 'Nazrin'],
        jobTitle: lang === 'ms' ? 'Pakar Integrasi Sistem — AI & IoT' : 'System Integrator — AI & IoT',
        description: t.about.inShort,
        url: SITE.enUrl,
        image: SITE.ogImageUrl,
        email: CONTACT_EMAIL,
        telephone: `+${WHATSAPP_NUMBER}`,
        address,
        alumniOf: {
          '@type': 'CollegeOrUniversity',
          name: 'University of Malaya',
          sameAs: 'https://www.um.edu.my/',
        },
        worksFor: {
          '@type': 'Organization',
          name: 'Favoriot Sdn Bhd',
          url: SITE.links.favoriot,
        },
        founder: {
          '@type': 'SoftwareApplication',
          name: 'NZPrintFlow',
          url: SITE.links.nzprintflow,
          applicationCategory: 'BusinessApplication',
        },
        knowsLanguage: ['en', 'ms'],
        knowsAbout: [
          'System Integration',
          'Artificial Intelligence Integration',
          'Model Context Protocol (MCP)',
          'Large Language Models (LLM)',
          'Internet of Things (IoT)',
          'MQTT',
          'CoAP',
          '6LoWPAN',
          'Edge Computer Vision (YOLO)',
          'Full-Stack Web Development',
          'Cloudflare Workers',
          'Technical SEO & GEO',
        ],
        hasCredential: [
          {
            '@type': 'EducationalOccupationalCredential',
            name: 'Master of Computer Science (Research)',
            recognizedBy: { '@type': 'CollegeOrUniversity', name: 'University of Malaya' },
          },
          {
            '@type': 'EducationalOccupationalCredential',
            name: 'Fusionex Artificial Intelligence AI Associate (ID 2359)',
            recognizedBy: { '@type': 'Organization', name: 'Fusionex Group' },
          },
          {
            '@type': 'EducationalOccupationalCredential',
            name: 'Fusionex Data Science Analyst (ID 2335)',
            recognizedBy: { '@type': 'Organization', name: 'Fusionex Group' },
          },
        ],
        sameAs: [
          SITE.links.github,
          SITE.links.linkedin,
          SITE.links.researchgate,
          SITE.links.nzprintflow,
          SITE.links.shop,
        ],
      },
      {
        '@type': 'ProfessionalService',
        '@id': serviceId,
        name: `${SITE.brand} — AI, IoT & Web Integration`,
        url: pageUrl,
        image: SITE.ogImageUrl,
        provider: { '@id': personId },
        telephone: `+${WHATSAPP_NUMBER}`,
        email: CONTACT_EMAIL,
        address,
        geo: {
          '@type': 'GeoCoordinates',
          latitude: SITE.location.lat,
          longitude: SITE.location.lng,
        },
        areaServed: SITE.location.areasServed.map((area) => ({
          '@type': 'Place',
          name: area,
        })),
        hasOfferCatalog: {
          '@type': 'OfferCatalog',
          name: lang === 'ms' ? 'Katalog Servis & Pakej Integrasi' : 'Integration Services & Packages',
          itemListElement: [...serviceOffers, ...packageOffers],
        },
      },
      caseStudyList,
      ...papers,
      faqPage,
    ],
  };
}
