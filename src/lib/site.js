export const SITE = {
  brand: 'Mohamad Nazrin Napiah',
  shortBrand: 'Nazrin Napiah',
  initials: 'MN',
  origin: 'https://naz23.github.io',
  basePath: '/portfolio/',
  get baseUrl() {
    return `${this.origin}${this.basePath}`;
  },
  get enUrl() {
    return this.baseUrl;
  },
  get msUrl() {
    return `${this.baseUrl}ms/`;
  },
  get ogImageUrl() {
    return `${this.baseUrl}og-image.png`;
  },
  // Add your Google Search Console verification token for naz23.github.io/portfolio/ once created
  googleSiteVerification: '',
  location: {
    city: 'Shah Alam',
    state: 'Selangor',
    postalCode: '40000',
    countryCode: 'MY',
    countryName: 'Malaysia',
    regionCode: 'MY-10',
    lat: '3.0733',
    lng: '101.5185',
    areasServed: [
      'Shah Alam',
      'Klang Valley',
      'Kuala Lumpur',
      'Selangor',
      'Malaysia',
      'Remote Worldwide',
    ],
  },
  links: {
    github: 'https://github.com/naz23',
    linkedin: 'https://www.linkedin.com/in/mohamadnazrinnapiah',
    researchgate: 'https://www.researchgate.net/profile/Mohamad-Napiah',
    shop: 'https://shop.nazmedanresources.workers.dev/',
    nzprintflow: 'https://www.nzprintflow.my/',
    favoriot: 'https://favoriot.com/',
    ieeeFlood: 'https://ieeexplore.ieee.org/document/8075343',
    ieeeChaIds: 'https://ieeexplore.ieee.org/document/8270652/',
    datathon: 'https://www.datasciencesociety.net/prediction-cryptocurrencies-using-hybridization-machine-learning/',
  },
};

export const BUILD_DATE = typeof __BUILD_DATE__ !== 'undefined' ? __BUILD_DATE__ : '2026-12-14';
export const BUILD_YEAR = Number(BUILD_DATE.slice(0, 4));
