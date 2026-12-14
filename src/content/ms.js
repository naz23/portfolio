import { SITE } from '../lib/site.js';

const ms = {
  lang: 'ms',
  htmlLang: 'ms-MY',
  ogLocale: 'ms_MY',
  meta: {
    title: 'Integrasi Sistem AI & IoT Malaysia | Nazrin Napiah',
    description:
      'Pakar integrasi sistem di Shah Alam, Selangor. Menyatukan peranti IoT, data & AI ke dalam sistem kerja, serta aplikasi web & laman web SEO.',
    keywords:
      'integrasi sistem Malaysia, pakar IoT Shah Alam, integrasi AI Selangor, pembangunan aplikasi web, buat laman web SEO Malaysia, analitik CCTV AI, MQTT CoAP, pelayan MCP, NZPrintFlow',
    ogTitle: 'Pakar Integrasi Sistem AI & IoT Malaysia | Mohamad Nazrin Napiah',
    ogDescription:
      'Menyatukan peranti IoT, perkakasan sedia ada, dan aliran kerja AI menjadi sistem produksi — serta membina aplikasi web dan laman web SEO.',
  },
  nav: {
    skipToContent: 'Langkau ke kandungan utama',
    brandRole: 'Integrasi AI & IoT',
    links: [
      { label: 'Servis', href: '#services' },
      { label: 'Kajian Kes', href: '#work' },
      { label: 'Pakej', href: '#packages' },
      { label: 'Proses', href: '#process' },
      { label: 'Profil', href: '#about' },
      { label: 'Soalan Lazim', href: '#faq' },
    ],
    cta: 'Minta Sebutharga',
    langSwitchLabel: 'EN',
    langSwitchTitle: 'Switch to English',
    themeToggleDark: 'Tukar ke tema cerah',
    themeToggleLight: 'Tukar ke tema gelap',
    menuOpen: 'Buka menu navigasi',
    menuClose: 'Tutup menu navigasi',
  },
  hero: {
    eyebrow: 'Terbuka untuk projek terpilih · Shah Alam, Selangor',
    titleLead: 'Saya menyatukan peranti, data & AI anda menjadi satu sistem yang berfungsi — ',
    titleHighlight: 'serta membina aplikasi web untuk pasukan dan pelanggan anda.',
    subtitle:
      'Saya Mohamad Nazrin Napiah, Pakar Integrasi Sistem (AI & IoT) dan Pembangun Web Penuh di Malaysia. Daripada sensor kilang, analitik CCTV, dan aliran kerja LLM hingga laman web SEO dan SaaS berbilang penyewa.',
    pillars: [
      { id: 'ai', label: 'Integrasi AI' },
      { id: 'iot', label: 'Integrasi IoT' },
      { id: 'web', label: 'Aplikasi Web & Laman Web' },
    ],
    primaryCta: 'Minta Sebutharga',
    secondaryCta: 'Lihat Kajian Kes',
    diagram: {
      header: 'SYS // SENI BINA INTEGRASI',
      status: 'TOPOLOGI RUJUKAN',
      nodes: [
        { code: '01', title: 'Sumber Edge & Legasi', sub: 'Sensor · PLC · CCTV IP · Kedai Web', tone: 'amber' },
        { code: '02', title: 'Gerbang & Jambatan API', sub: 'MQTT · CoAP · REST · WebSocket · MCP', tone: 'cyan' },
        { code: '03', title: 'Enjin AI & Data', sub: 'Aliran Kerja LLM · Visi YOLO · Saluran ML', tone: 'signal' },
        { code: '04', title: 'Aplikasi Web & Kawalan', sub: 'SaaS · Papan Pemuka · WhatsApp', tone: 'signal' },
      ],
      footerLeft: 'TANPA TUKAR PERKAKASAN LAMA',
      footerRight: 'PEMILIKAN PENUH',
    },
  },
  proof: {
    label: 'Pengalaman, Produk & Kelayakan Berwasit',
    items: [
      {
        id: 'favoriot',
        name: 'Favoriot',
        detail: 'Pembangun IoT Kanan (2019–Kini)',
        url: SITE.links.favoriot,
      },
      {
        id: 'nzprintflow',
        name: 'NZPrintFlow',
        detail: 'Pengasas · 20+ Kedai Cetak Aktif',
        url: SITE.links.nzprintflow,
      },
      {
        id: 'um',
        name: 'Universiti Malaya',
        detail: 'Sarjana (Penyelidikan) & Sarjana Muda Sains Komputer',
        url: SITE.links.researchgate,
        urlLabel: 'Lihat ResearchGate',
      },
      {
        id: 'ieee',
        name: 'IEEE Xplore',
        detail: '2 Kertas Kajian IoT & Keselamatan',
        url: SITE.links.ieeeChaIds,
        urlLabel: 'Baca Kertas IEEE',
      },
    ],
  },
  services: {
    badge: 'Kepakaran Teras',
    titleLead: 'Tiga tunggak bersepadu, ',
    titleHighlight: 'dibina untuk berfungsi bersama',
    subtitle:
      'Kebanyakan vendor hanya mengurus satu lapisan—perkakasan, model AI, atau laman web. Saya menghubungkan semuanya menjadi satu aliran kerja yang mantap.',
    items: [
      {
        id: 'ai',
        code: 'TUNGGAK 01',
        title: 'Integrasi AI',
        outcome: 'Automasi operasi berulang dan ekstrak maklumat masa nyata daripada kamera serta data perniagaan.',
        deliverables: [
          'Pelayan MCP (Model Context Protocol) khas untuk menyambungkan pembantu AI secara selamat ke sistem ERP, CRM, pangkalan data, dan API sedia ada',
          'Automasi LLM & aliran kerja AI yang disambung kepada peraturan perniagaan sebenar tanpa mengganti perisian lama',
          'Visi Komputer Edge (YOLO) pada kamera IP/CCTV sedia ada tanpa perlu mengganti kamera',
          'Analisis data penerokaan (EDA), pengesanan anomali & model ramalan ML',
        ],
        stack: ['Pelayan MCP Khas', 'LLM & Ejen AI', 'Jambatan API Legasi', 'Visi YOLO', 'Python ML'],
      },
      {
        id: 'iot',
        code: 'TUNGGAK 02',
        title: 'Integrasi IoT',
        outcome: 'Sambungkan sensor lapangan, gerbang, dan peralatan industri lama ke awan dengan selamat.',
        deliverables: [
          'Enjin pemprosesan data masa nyata menyokong MQTT, CoAP, REST, WebSocket, dan telemetri LoRa',
          'Penterjemahan protokol PLC & SCADA legasi tanpa menghentikan atau mengganti mesin sedia ada',
          'Gerbang Bluetooth (BLE), rangkaian mesh Xbee/6LoWPAN & perisian tegar mikropengawal',
          'Storan telemetri peranti ke awan, saluran penjejakan lokasi & amaran ambang automatik',
        ],
        stack: ['MQTT / CoAP', 'WebSocket', 'BLE / LoRa', '6LoWPAN / Zigbee', 'Node.js / Go'],
      },
      {
        id: 'web',
        code: 'TUNGGAK 03',
        title: 'Aplikasi Web & Laman Web',
        outcome: 'Hasilkan platform SaaS yang pantas dan laman web SEO yang disambung terus ke operasi anda.',
        deliverables: [
          'Aplikasi SaaS berbilang penyewa, portal pentadbir & papan pemuka telemetri masa nyata',
          'Laman pendaratan perniagaan berkelajuan tinggi yang dioptimumkan untuk Google SEO & Carian AI (GEO)',
          'Kalkulator sebutharga segera terbenam, galeri Google Drive & tangkapan prospek WhatsApp',
          'Integrasi gerbang pembayaran, SMS, notifikasi tolak & penjejakan lokasi (geotracking)',
        ],
        stack: ['React / Vite', 'Node.js', 'Cloudflare Workers', 'Firebase', 'SQL / NoSQL', 'SEO & GEO'],
      },
    ],
    secondaryLabel: 'Kepakaran sokongan:',
    secondary: [
      'Pelayan MCP untuk Sistem Sedia Ada',
      'Analitik Data & Papan Pemuka',
      'Perisian Tengah API & Pembayaran',
      'Latihan Korporat AIoT',
    ],
  },
  work: {
    badge: 'Bukti Pelaksanaan',
    titleLead: 'Sistem Terpilih & ',
    titleHighlight: 'Kajian Kes',
    subtitle:
      'Platform produksi, kedai web bersepadu, dan seni bina terbitan yang merangkumi aplikasi web, AI, dan IoT.',
    filters: [
      { id: 'all', label: 'Semua Projek' },
      { id: 'ai', label: 'Integrasi AI' },
      { id: 'iot', label: 'Integrasi IoT' },
      { id: 'web', label: 'Aplikasi & Laman Web' },
    ],
    labels: {
      problem: 'Masalah',
      solution: 'Seni Bina & Integrasi',
      result: 'Hasil',
      visitLive: 'Lihat Laman',
      readPaper: 'Baca Kertas',
      visitPlatform: 'Lawat Platform',
    },
    items: [
      {
        id: 'nazmedan',
        categories: ['web'],
        schematicType: 'shop-integration',
        context: 'Perniagaan Cetak Sendiri · Ujian Produksi Langsung',
        title: 'Naz Medan Resources — Laman Web + Integrasi NZPrintFlow',
        problem:
          'Pelanggan baju custom sering berlalu pergi apabila pengiraan harga memerlukan perbualan WhatsApp yang lambat, manakala laman statik biasa sukar difahami enjin carian dan AI.',
        solution:
          'Membina laman Bahasa Malaysia di Cloudflare Workers lengkap dengan Schema.org @graph SEO/GEO (LocalBusiness, OfferCatalog, FAQPage), kalkulator sebutharga segera NZPrintFlow melalui iframe, pratonton galeri Google Drive, dan pautan WhatsApp ber konteks.',
        stack: ['Cloudflare Workers', 'Integrasi NZPrintFlow', 'Schema.org JSON-LD', 'SEO & GEO', 'Aliran WhatsApp'],
        result:
          'Kedai produksi aktif yang mengesahkan aliran sebutharga pelanggan sebenar serta penerimaan tempahan WhatsApp segera.',
        url: SITE.links.shop,
        ctaLabel: 'visitLive',
      },
      {
        id: 'nzprintflow',
        categories: ['web'],
        schematicType: 'saas-platform',
        context: 'Pengasas · SaaS Awan Berbilang Penyewa',
        title: 'NZPrintFlow — Platform SaaS Kedai Cetak Pakaian',
        problem:
          'Kedai cetak pakaian di Malaysia (sublimation, DTF, silkscreen, sulaman) kehilangan margin akibat sebutharga manual tidak konsisten, ralat pengiraan kos, dan rekod tempahan/stok yang bersepah.',
        solution:
          'Mereka bentuk platform SaaS penuh dari awal—portal sebutharga segera bagi setiap kedai (boleh dibenamkan melalui iframe), logik pengiraan kos/stok kilang TrueCost/TrueStock, serta aliran pengurusan tempahan.',
        stack: ['SaaS Penuh', 'Seni Bina Multi-Tenant', 'Enjin Sebutharga Terbenam', 'Logik Kos & Stok', 'Pelancaran Awan'],
        result:
          'Digunakan secara aktif oleh 20+ kedai cetak pakaian di seluruh Malaysia dan disambungkan terus ke laman seperti Naz Medan Resources.',
        url: SITE.links.nzprintflow,
        ctaLabel: 'visitLive',
      },
      {
        id: 'favoriot',
        categories: ['iot', 'ai', 'web'],
        schematicType: 'aiot-platform',
        context: 'Pembangun IoT Kanan · 2019–Kini',
        title: 'Platform IoT Favoriot — Seni Bina AIoT Perusahaan',
        problem:
          'Organisasi yang menghubungkan pelbagai jenis sensor dan aplikasi perusahaan memerlukan satu tulang belakang yang stabil merentas protokol, analitik, dan sistem amaran.',
        solution:
          'Bertindak sebagai Arkitek Penyelesaian dan Pembangun Backend bagi enjin pemprosesan masa nyata (REST, MQTT, CoAP, WebSocket, MCP)—termasuk saluran ML/EDA, automasi LLM, gerbang BLE, integrasi SMS/pembayaran, dan latihan AIoT.',
        stack: ['MQTT / CoAP / REST', 'WebSocket / MCP', 'Python ML & EDA', 'Automasi LLM', 'Gerbang BLE'],
        result:
          'Seni bina platform IoT perusahaan yang menyokong projek komersial, akademik, dan infrastruktur pintar.',
        url: SITE.links.favoriot,
        ctaLabel: 'visitPlatform',
      },
      {
        id: 'cctv-yolo',
        categories: ['ai', 'iot'],
        schematicType: 'cctv-yolo',
        context: 'Visi Komputer Edge · Inisiatif Favoriot',
        title: 'Analitik Video AI pada Kamera IP/CCTV Sedia Ada',
        problem:
          'Menambah pengesanan automatik di premis komersial atau kilang sering tertangguh apabila pembekal memaksa penukaran semua kamera CCTV lama yang masih elok.',
        solution:
          'Membina saluran pengkomputeran visual berasaskan YOLO yang menyambung terus ke aliran kamera IP/CCTV sedia ada untuk pengesanan masa nyata dan log peristiwa.',
        stack: ['YOLO', 'RTSP / IP CCTV', 'Inferens Edge AI', 'Webhook Peristiwa'],
        result:
          'Menambah keupayaan analitik visual automatik pada infrastruktur kamera sedia ada tanpa kos penukaran perkakasan.',
        url: '',
        ctaLabel: '',
      },
      {
        id: 'dscover',
        categories: ['web', 'iot'],
        schematicType: 'geotracking',
        context: 'Seni Bina Backend & Lokasi Mudah Alih',
        title: "Aplikasi D'scover — Penjejakan Lokasi Masa Nyata & Notifikasi",
        problem:
          'Aplikasi penjejakan lapangan mudah perlahan apabila kemas kini lokasi serentak, pencetus kawasan, dan penghantaran notifikasi berkongsi laluan yang sesak.',
        solution:
          'Mereka bentuk perkhidmatan backend berdaya tahan untuk penjejakan geografi berterusan, pencetus berasaskan lokasi, dan penghantaran notifikasi tolak pantas.',
        stack: ['API Geotracking', 'Notifikasi Tolak', 'Backend Masa Nyata', 'Servis Lokasi'],
        result:
          'Infrastruktur penjejakan aset dan pengguna yang stabil dengan amaran mudah alih serta-merta.',
        url: '',
        ctaLabel: '',
      },
      {
        id: 'flood-chaids',
        categories: ['iot'],
        schematicType: 'mesh-security',
        context: 'Universiti Malaya · IEEE Xplore',
        title: 'Sistem Amaran Banjir IoT & CHA-IDS untuk 6LoWPAN',
        problem:
          'Rangkaian sensor alam sekitar berkuasa rendah perlu kekal stabil dalam bajet tenaga terhad sambil menangkis serangan lapisan penghalaan seperti sinkhole dan wormhole.',
        solution:
          'Membina rangkaian mesh telemetri banjir menggunakan Xbee S1 & NXP LPC1768 ke aplikasi amaran mudah alih, serta membangunkan CHA-IDS untuk keselamatan 6LoWPAN.',
        stack: ['6LoWPAN', 'Xbee S1 / NXP LPC1768', 'Keselamatan CHA-IDS', 'Perisian Tegar'],
        result:
          'Dua kertas penyelidikan berwasit diterbitkan di IEEE Xplore yang membuktikan kebolehpercayaan telemetri dan pengesanan pencerobohan.',
        url: SITE.links.ieeeChaIds,
        ctaLabel: 'readPaper',
      },
    ],
  },
  packages: {
    badge: 'Pakej Kerjasama',
    titleLead: 'Pilihan cara untuk ',
    titleHighlight: 'bekerjasama',
    subtitle:
      'Diskopkan mengikut seni bina sistem dan matlamat perniagaan anda. Setiap pakej disertakan senarai hasil kerja yang jelas—minta sebutharga untuk cadangan khusus.',
    ctaLabel: 'Minta Sebutharga',
    formFallbackLabel: 'Atau guna borang sebutharga',
    waTemplate:
      'Hai Nazrin, saya berminat untuk meminta sebutharga bagi pakej "{package}". Berikut ialah maklumat ringkas projek saya:',
    items: [
      {
        id: 'discovery',
        tag: 'MULA DI SINI',
        title: 'Audit & Penemuan Integrasi',
        forWho: 'Pasukan yang merancang IoT, AI, atau pemodenan sistem lama',
        description:
          'Semakan teknikal berfokus terhadap perkakasan, aliran data, dan kekangan operasi sebelum pembangunan bermula.',
        deliverables: [
          'Pelan seni bina sistem & protokol komunikasi',
          'Penilaian kebolehlaksanaan & risiko AI / IoT',
          'Skop pembangunan berfasa & anggaran pelaksanaan',
        ],
      },
      {
        id: 'website',
        tag: 'KEHADIRAN WEB',
        title: 'Laman Web Perniagaan / Landing Page',
        forWho: 'PKS & perniagaan servis yang mahukan prospek dan carian tempatan',
        description:
          'Laman web pantas berfokuskan jualan seperti Naz Medan Resources—lengkap dengan SEO, GEO (carian AI), dan integrasi WhatsApp.',
        deliverables: [
          'Reka bentuk responsif (BM, EN, atau dwibahasa)',
          'Schema.org JSON-LD, GEO tempatan & kesediaan carian AI',
          'Aliran prospek WhatsApp / borang & integrasi kalkulator',
        ],
      },
      {
        id: 'webapp',
        tag: 'BINA PRODUK',
        title: 'Aplikasi Web / SaaS MVP',
        forWho: 'Pengasas & pasukan operasi yang mendigitalkan proses kerja',
        description:
          'Aplikasi web penuh dari awal hingga akhir—daripada papan pemuka dalaman dan portal sebutharga hingga produk SaaS berbilang penyewa.',
        deliverables: [
          'Antara muka hadapan, API backend & skema pangkalan data',
          'Log masuk pengguna, peranan & sambungan API / pembayaran',
          'Pelancaran awan (Cloudflare / Firebase / Node)',
        ],
      },
      {
        id: 'aiot',
        tag: 'UTAMA',
        title: 'Projek Integrasi AIoT Penuh',
        forWho: 'Kilang, premis & perusahaan yang menggabungkan perkakasan + AI',
        description:
          'Pelaksanaan berfasa dari PoC ke Pilot ke Produksi: menghubungkan sensor, PLC, atau CCTV kepada papan pemuka awan, LLM, atau ejen MCP.',
        deliverables: [
          'Jambatan gerbang / protokol (MQTT, CoAP, BLE, RTSP, REST)',
          'Saluran AI (pelayan MCP khas untuk sistem sedia ada, aliran LLM, atau visi YOLO)',
          'Papan pemuka masa nyata, amaran & dokumentasi serahan',
        ],
      },
      {
        id: 'retainer',
        tag: 'BERTERUSAN',
        title: 'Sokongan & Pengoptimuman Bulanan',
        forWho: 'Platform aktif yang memerlukan penyelenggaraan berterusan',
        description:
          'Pemantauan berkala, penyelenggaraan awan, penalaan model/prompt AI, dan penambahan ciri mengikut keutamaan selepas pelancaran.',
        deliverables: [
          'Semakan kesihatan sistem & kemas kini keselamatan',
          'Penyelenggaraan integrasi & titik akhir API',
          'Jam penambahbaikan bulanan & sokongan WhatsApp keutamaan',
        ],
      },
    ],
  },
  process: {
    badge: 'Aliran Kerja',
    titleLead: 'Daripada keperluan yang rumit kepada ',
    titleHighlight: 'sistem yang beroperasi',
    subtitle: 'Proses kejuruteraan 4 fasa yang telus supaya anda sentiasa tahu apa yang sedang dibina dan mengapa.',
    steps: [
      {
        num: '01',
        title: 'Penemuan',
        description:
          'Memetakan perkakasan, perisian sedia ada, masalah operasi, dan matlamat komersial—mengesahkan format data sebenar dari awal.',
        deliverable: 'Senarai semak keperluan & antara muka',
      },
      {
        num: '02',
        title: 'Seni Bina',
        description:
          'Mereka bentuk protokol, model data, kawalan AI/LLM, sempadan keselamatan, dan topologi awan sebelum penulisan kod berat.',
        deliverable: 'Pelan induk sistem & jadual pencapaian',
      },
      {
        num: '03',
        title: 'Bina & Integrasi',
        description:
          'Membangunkan jambatan perkakasan, enjin backend, saluran MCP/AI, dan antara muka web secara berperingkat dan boleh diuji.',
        deliverable: 'Demo ujian & pengesahan integrasi hujung-ke-hujung',
      },
      {
        num: '04',
        title: 'Lancar & Sokong',
        description:
          'Melancarkan ke produksi dengan dokumentasi penuh, serahan kod sumber, pemantauan, dan pilihan sokongan berterusan.',
        deliverable: 'Sistem langsung, pemilikan kod & latihan',
      },
    ],
  },
  about: {
    badge: 'Profil Jurutera',
    titleLead: 'Latar Belakang & ',
    titleHighlight: 'Kelayakan',
    inShortLabel: 'RINGKASNYA',
    inShort:
      'Mohamad Nazrin Napiah ialah pakar integrasi sistem di Shah Alam, Selangor yang memfokuskan integrasi AI, telemetri IoT, dan pembangunan aplikasi web penuh. Beliau berkhidmat sebagai Pembangun IoT Kanan di Favoriot sejak 2019, memiliki Sarjana Sains Komputer (Penyelidikan) dari Universiti Malaya, dan mengasaskan NZPrintFlow—platform SaaS yang digunakan oleh 20+ kedai cetak.',
    facts: [
      { label: 'Lokasi & Liputan Servis', value: 'Shah Alam, Selangor · Seluruh Malaysia & Jarak Jauh' },
      { label: 'IoT & AI Perusahaan', value: 'Pembangun IoT Kanan di Favoriot (2019–Kini)' },
      { label: 'Produk SaaS Dibina', value: 'Pengasas NZPrintFlow (20+ Kedai Cetak Aktif)' },
      { label: 'Pendidikan', value: 'Sarjana (Penyelidikan) & Sarjana Muda Sains Komputer, UM' },
      { label: 'Penerbitan Kajian', value: '2 Kertas Berwasit di IEEE Xplore' },
      { label: 'Bahasa Kerja', value: 'Bahasa Malaysia & Bahasa Inggeris' },
    ],
    experienceTitle: 'Pengalaman',
    experience: [
      {
        role: 'Pengasas & Arkitek Sistem Penuh',
        org: 'NZPrintFlow & Naz Medan Resources',
        period: 'Produk & Ujian Langsung',
        url: SITE.links.nzprintflow,
        points: [
          'Membina NZPrintFlow, SaaS awan berbilang penyewa yang digunakan 20+ kedai cetak pakaian di Malaysia untuk sebutharga pantas dan kawalan kos/stok kilang.',
          'Mengendalikan Naz Medan Resources (shop.nazmedanresources.workers.dev) di Cloudflare Workers sebagai tapak ujian sebenar untuk SEO/GEO, sebutharga terbenam, dan WhatsApp.',
        ],
      },
      {
        role: 'Pembangun IoT Kanan',
        org: 'Favoriot Sdn Bhd',
        period: '2019 – Kini',
        url: SITE.links.favoriot,
        points: [
          'Arkitek Penyelesaian & Pembangun Backend bagi saluran data masa nyata merentas REST, MQTT, CoAP, WebSocket, dan MCP.',
          'Membina saluran EDA/ML untuk pengesanan anomali, automasi LLM, dan analitik video YOLO pada aliran CCTV sedia ada.',
          'Mereka bentuk gerbang BLE, perisian tegar mikropengawal, integrasi SMS/gerbang pembayaran, serta menyampaikan latihan AIoT korporat dan akademik.',
          "Membina infrastruktur penjejakan geografi masa nyata dan notifikasi tolak bagi aplikasi D'scover.",
        ],
      },
    ],
    educationTitle: 'Pendidikan, Pensijilan & Penyelidikan',
    credentials: [
      {
        title: 'Sarjana Sains Komputer (Penyelidikan)',
        issuer: 'Universiti Malaya · 2016–2018',
        detail: 'Tesis: Compression Header Analyzer Intrusion Detection System (CHA-IDS) untuk 6LoWPAN.',
        url: SITE.links.ieeeChaIds,
        urlLabel: 'Baca Kertas IEEE',
      },
      {
        title: 'Sarjana Muda Sains Komputer (Rangkaian)',
        issuer: 'Universiti Malaya · 2012–2016',
        detail: 'Pengkhususan Sistem Komputer dan Rangkaian, FSKTM.',
        url: '',
        urlLabel: '',
      },
      {
        title: 'Fusionex AI Associate & Data Science Analyst',
        issuer: 'Fusionex Group · Dikeluarkan Okt 2023',
        detail: 'ID Kelayakan 2359 & 2335 — Deep Neural Networks, CNN, Python & Pembelajaran Mesin.',
        url: '',
        urlLabel: '',
      },
      {
        title: 'Penerbitan Berwasit & Global Datathon',
        issuer: 'IEEE Xplore & Data Science Society',
        detail: 'Sistem Amaran Banjir IoT (IEEE 8075343), CHA-IDS 6LoWPAN (IEEE 8270652), dan wakil Malaysia ke Global Datathon 2018.',
        url: SITE.links.researchgate,
        urlLabel: 'Lihat ResearchGate',
      },
    ],
  },
  faq: {
    badge: 'Soalan & Jawapan',
    titleLead: 'Soalan ',
    titleHighlight: 'Lazim',
    subtitle: 'Maklumat praktikal mengenai skop kerja, keserasian perkakasan, tempoh siap, dan cara bekerjasama.',
    items: [
      {
        q: 'Siapa yang menyediakan servis integrasi sensor IoT, perkakasan lama, dan AI ke dalam sistem web di Malaysia?',
        a: 'Saya menyediakan servis integrasi AI, IoT, dan aplikasi web hujung-ke-hujung dari Shah Alam, Selangor—berkhidmat untuk PKS, kilang, dan syarikat pemula di Lembah Klang, seluruh Malaysia, serta secara jarak jauh. Ini merangkumi sambungan sensor/PLC melalui MQTT/CoAP/REST, aliran kerja LLM/MCP atau visi YOLO, serta pembangunan papan pemuka atau laman web.',
      },
      {
        q: 'Bolehkah AI atau telemetri awan ditambah pada kamera CCTV dan PLC kilang sedia ada tanpa menukar perkakasan?',
        a: 'Boleh. Teras kerja integrasi saya ialah membina gerbang protokol dan penyesuai perisian di pinggir rangkaian (edge)—contohnya menjalankan pengesanan objek YOLO pada aliran RTSP kamera IP/CCTV sedia ada atau menterjemah data PLC lama ke MQTT/REST—supaya anda tidak perlu menanggung kos penukaran perkakasan.',
      },
      {
        q: 'Bolehkah anda membina laman web perniagaan yang disambung dengan kalkulator sebutharga segera dan WhatsApp seperti Naz Medan Resources?',
        a: 'Ya. Untuk Naz Medan Resources, saya menggabungkan laman pantas di Cloudflare Workers, SEO tempatan dan data berstruktur carian AI (Schema.org JSON-LD), kalkulator sebutharga NZPrintFlow yang dibenamkan terus, serta pautan WhatsApp berisikan butiran pelanggan. Pendekatan sama sesuai untuk bisnes percetakan, pembuatan, klinik, dan servis B2B.',
      },
      {
        q: 'Berapa lama masa diperlukan untuk membina laman web, aplikasi web, atau projek integrasi AIoT?',
        a: 'Laman web pendaratan SEO/GEO biasanya siap dalam 1 hingga 2 minggu. Aplikasi web MVP atau integrasi API/AI khas mengambil masa 3 hingga 6 minggu, manakala projek rintis IoT industri bergantung kepada kesediaan perkakasan dan ujian tapak. Audit & Penemuan Integrasi akan menetapkan jadual pencapaian yang jelas sebelum kerja bermula.',
      },
      {
        q: 'Adakah anda menerima kerja di tapak sekitar Shah Alam / Lembah Klang atau secara jarak jauh?',
        a: 'Kedua-duanya. Saya berpangkalan di Shah Alam, Selangor dan boleh hadir ke tapak untuk semakan perkakasan/CCTV atau pentauliahan sekitar Lembah Klang dan Kuala Lumpur, manakala seni bina perisian, aplikasi web, dan integrasi awan boleh dijalankan secara jarak jauh untuk pelanggan di seluruh Malaysia dan luar negara.',
      },
      {
        q: 'Adakah saya memiliki kod sumber dan dokumentasi selepas projek selesai?',
        a: 'Ya. Serahan projek merangkumi repositori Git yang kemas, persediaan pelancaran di akaun anda sendiri (seperti Cloudflare, GitHub, Firebase, atau pelayan anda), serta dokumentasi seni bina supaya pasukan anda tidak terikat.',
      },
      {
        q: 'Apakah bahasa yang disokong untuk laman web, sistem, dan komunikasi projek?',
        a: 'Saya fasih dalam Bahasa Malaysia dan Bahasa Inggeris, dan boleh membina laman web, papan pemuka, serta sistem sebutharga dwibahasa (BM/EN) yang sesuai untuk pasaran Malaysia mahupun antarabangsa.',
      },
    ],
  },
  contact: {
    badge: 'Mulakan Projek',
    titleLead: 'Beritahu saya apa yang ingin ',
    titleHighlight: 'disambung atau dibina',
    subtitle:
      'Isi ringkasan ringkas untuk menjana mesej permintaan sebutharga berstruktur—hantar terus ke WhatsApp atau E-mel.',
    waGreeting: 'Hai Nazrin, saya ingin berbincang mengenai projek / meminta sebutharga:',
    emailSubjectPrefix: 'Pertanyaan Projek / Sebutharga',
    fields: {
      name: { label: 'Nama Anda', placeholder: 'cth. Ahmad / Sarah' },
      company: { label: 'Syarikat / Perniagaan (Pilihan)', placeholder: 'cth. Syarikat Pembuatan Sdn Bhd' },
      service: {
        label: 'Keperluan Utama',
        options: [
          'Integrasi AI (LLM, Pelayan MCP Sistem Sedia Ada, Visi CCTV)',
          'Integrasi IoT (Sensor, Gerbang, PLC Legasi)',
          'Aplikasi Web / Platform SaaS',
          'Laman Web Perniagaan SEO & GEO',
          'Sistem Lengkap (AIoT + Aplikasi Web)',
          'Audit & Penemuan Integrasi',
        ],
      },
      timeline: {
        label: 'Sasaran Tempoh',
        options: [
          'Segera (2–4 minggu)',
          'Standard (1–3 bulan)',
          'Fleksibel / Pelaksanaan berfasa',
          'Melihat pilihan dahulu',
        ],
      },
      message: {
        label: 'Ringkasan Projek',
        placeholder: 'Terangkan secara ringkas sistem sedia ada, masalah, atau apa yang ingin dibina...',
      },
    },
    validation: {
      nameRequired: 'Sila masukkan nama anda sebelum menghantar.',
      messageRequired: 'Sila sertakan ringkasan projek yang ringkas.',
    },
    actions: {
      whatsapp: 'Hantar melalui WhatsApp',
      email: 'Hantar melalui E-mel',
      copy: 'Salin Ringkasan',
      copied: 'Disalin ke papan keratan',
    },
    directTitle: 'Saluran Terus',
    directNote: 'Lebih selesa mesej terus? Hubungi bila-bila masa—biasanya membalas pada hari bekerja yang sama.',
    locationLabel: 'Pangkalan & Liputan',
    locationValue: 'Shah Alam, Selangor · Seluruh Malaysia & Jarak Jauh',
  },
  footer: {
    tagline: 'Integrasi Sistem (AI & IoT) · Aplikasi Web & Laman Web SEO · Shah Alam, Malaysia',
    builtWith: 'Dibina dengan React + Vite · Dihoskan di GitHub Pages',
    updatedLabel: 'Kemas kini terakhir',
    llmsLabel: 'llms.txt (Indeks AI)',
    switchLangLabel: 'English Version',
  },
};

export default ms;
