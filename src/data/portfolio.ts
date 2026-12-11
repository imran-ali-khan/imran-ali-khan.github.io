// Content for the home page. Search engines and AI answer engines read the same text,
// so keep every line true, specific and understandable on its own.

const play = (id: string) => `https://play.google.com/store/apps/details?id=${id}`;
const ios = (path: string) => `https://apps.apple.com/${path}`;
const fan = (slug: string, n: number[] = [1, 2, 3]) => n.map((i) => `apps/fan/${slug}-${i}.webp`);

const sheraa = [
  'apps/store/alshiraa-1.jpg',
  'apps/store/alshiraa-2.jpg',
  'apps/store/alshiraa-3.jpg',
];

export type Link = { label: string; url: string };

export const facts = [
  { value: '4.5+', label: 'years building apps' },
  { value: '25+', label: 'apps worked on' },
  { value: '17+', label: 'apps shipped to the stores' },
  { value: '3', label: 'companies, full time' },
];

export const featured: { name: string; kind: string; text: string; tech: string; shots: string[]; links: Link[] }[] = [
  {
    name: 'TRPL Arena',
    kind: 'Sports academy and tournament app',
    text: 'People find a gym or academy, enter tournaments and buy gear, in English or Arabic. Formerly RRR Arena. I built the belt system, from the app screens to the API.',
    tech: 'Flutter, Riverpod, Firebase, Google Places',
    shots: fan('rrr-arena', [2, 1, 3]),
    links: [
      { label: 'App Store', url: ios('us/app/trplarena/id6749176887') },
      { label: 'Google Play', url: play('com.vga.rrrarena') },
    ],
  },
  {
    name: 'Rabt',
    kind: 'Shared expenses and savings circle app',
    text: 'Groups pool money and see who has paid and whose turn it is. I worked on both the Flutter app and its FastAPI and PostgreSQL backend, in a small team.',
    tech: 'Flutter, FastAPI, PostgreSQL, Firebase Auth',
    shots: ['apps/rabt/rabt-3.jpg', 'apps/rabt/rabt-1.jpg', 'apps/rabt/rabt-2.jpg'],
    links: [{ label: 'App Store', url: ios('us/app/rabt-app/id6807757410') }],
  },
  {
    name: 'Alshiraa',
    kind: 'Shipment tracking app for Iraq',
    text: 'Shoppers get warehouse addresses abroad, estimate shipping costs and follow every parcel step. I built the sign-in flow, onboarding and notifications.',
    tech: 'Flutter, Provider, Dio, Firebase',
    shots: sheraa,
    links: [
      { label: 'App Store', url: ios('us/app/alshiraa-%D8%A7%D9%84%D8%B4%D8%B1%D8%A7%D8%B9/id6792312156') },
      { label: 'Google Play', url: play('com.vga.sheraa') },
    ],
  },
  {
    name: 'CarHelp',
    kind: 'Car services marketplace app',
    text: 'Drivers compare service vendors, order what they need and follow the job.',
    tech: 'Flutter, Firebase, REST API',
    shots: fan('carhelp', [2, 1, 3]),
    links: [
      { label: 'App Store', url: ios('us/app/car-help-%D9%83%D8%A7%D8%B1-%D9%87%D9%8A%D9%84%D8%A8/id6755152556') },
      { label: 'Google Play', url: play('com.vga.carhelp') },
    ],
  },
  {
    name: 'Hunt & Harris RE',
    kind: 'Real estate CRM app, Dubai',
    text: 'Agents manage leads, listings, viewings, tasks and their calendar behind one login, and see only what their role allows.',
    tech: 'Flutter, Provider, MVVM, push notifications',
    shots: ['apps/hh-dashboard.webp', 'apps/hh-listings.webp', 'apps/fan/stanford-properties-crm-3.webp'],
    links: [
      { label: 'App Store', url: ios('us/app/hunt-and-harris-re/id6468483431') },
      { label: 'Google Play', url: play('com.huntandharrisre.erpapp') },
    ],
  },
];

// Screenshots that drift across the page: [app name, image]
export const stripTop: [string, string][] = [
  ['TRPL Arena', 'apps/fan/rrr-arena-2.webp'],
  ['Rabt', 'apps/rabt/rabt-3.jpg'],
  ['CarHelp', 'apps/fan/carhelp-2.webp'],
  ['Alshiraa', sheraa[1]],
  ['Hunt & Harris RE', 'apps/hh-listings.webp'],
  ['TRPL Arena', 'apps/fan/rrr-arena-1.webp'],
  ['Stanford Properties CRM', 'apps/fan/stanford-properties-crm-2.webp'],
  ['CarHelp', 'apps/fan/carhelp-1.webp'],
];

export const stripBottom: [string, string][] = [
  ['Creative Homes CRM', 'apps/fan/creative-homes-crm-3.webp'],
  ['Alshiraa', sheraa[2]],
  ['Rabt', 'apps/rabt/rabt-1.jpg'],
  ['TRPL Arena', 'apps/fan/rrr-arena-3.webp'],
  ['CarHelp', 'apps/fan/carhelp-3.webp'],
  ['Hunt & Harris RE', 'apps/hh-dashboard.webp'],
  ['Alshiraa', sheraa[0]],
  ['Stanford Properties CRM', 'apps/fan/stanford-properties-crm-3.webp'],
];

export const services = [
  { title: 'Mobile apps', text: 'Flutter apps for Android and iOS, in English and Arabic with right-to-left layouts.' },
  { title: 'APIs and databases', text: 'REST APIs in Laravel and FastAPI on MySQL and PostgreSQL, with sign-in, payments and notifications.' },
  { title: 'Admin panels', text: 'Web dashboards and vendor portals, so the business can run its app itself.' },
  { title: 'Releases', text: 'Google Play, App Store and TestFlight releases, with Shorebird for quick updates.' },
];

// How one order moves through Atta (checked against the project's code).
export const flow = {
  nodes: [
    { name: 'Customer app', tech: 'Flutter' },
    { name: 'API', tech: 'Laravel' },
    { name: 'Database', tech: 'orders, payments' },
    { name: 'Vendor portal', tech: 'web' },
    { name: 'Admin panel', tech: 'web' },
  ],
  steps: [
    'A customer checks out in the app.',
    'The API checks the delivery address and creates the order.',
    'The order and its payment are saved, then marked paid.',
    'The vendor moves the order forward, and the customer is notified.',
    'The admin pays the vendor and records the payout.',
  ],
};

// [name, what it is, stack, store link, preview image]
// Projects without screenshots here. ReloRadar is no longer on either store, so it has no link.
export const moreProjects = [
  {
    name: 'Stovoo',
    kind: 'Food delivery app',
    text: 'One app for customers, riders and restaurants. I built the ordering, live rider tracking and restaurant order screens.',
    tech: 'Flutter, GetX, Google Maps, REST APIs',
    links: [
      { label: 'App Store', url: ios('us/app/stovoo/id6443545690') },
      { label: 'Google Play', url: play('com.mightysofts.stovoo') },
    ],
  },
  {
    name: 'ReloRadar',
    kind: 'US real estate app',
    text: 'Buyers search for homes, send direct mail and book tours of several homes with agents.',
    tech: 'Flutter, BLoC, Dio, Google Maps, Mixpanel, Firebase',
    links: [],
  },
  {
    name: 'Windows to Android migration',
    kind: 'BJS Soft Solutions',
    text: 'Helped move an older Windows system to Flutter on Android, using Platform Channels to control the hardware directly.',
    tech: 'Flutter, Platform Channels, BLoC',
    links: [],
  },
  {
    name: 'E-learning and certification',
    kind: 'BJS Soft Solutions',
    text: 'Training and certification tracking inside workforce apps, so managers can follow what each person has completed.',
    tech: 'Flutter, REST APIs, role-based access',
    links: [],
  },
  {
    name: 'Safety Tracker',
    kind: 'Safety app',
    text: 'A safety tracking app that I worked on in Flutter.',
    tech: 'Flutter',
    links: [],
  },
];

export const apps: [string, string, string, string, string][] = [
  ['TRPL Arena', 'Sports academies and tournaments', 'Flutter', play('com.vga.rrrarena'), 'apps/fan/rrr-arena-2.webp'],
  ['Rabt', 'Shared expenses and savings circles', 'Flutter, FastAPI', ios('us/app/rabt-app/id6807757410'), 'apps/rabt/rabt-3.jpg'],
  ['Bodinar', 'Online shop with rewards and referrals', 'Flutter', play('com.tocaan.bodinar'), 'apps/fan/bodinar-1.webp'],
  ['DeliveriX', 'Courier delivery, customer and driver apps', 'Flutter', ios('us/app/deliverix-user/id6748141981'), 'apps/fan/deliverix-user-3.webp'],
  ['AMR', 'Home and event services booking', 'Flutter', play('com.vga.amr'), 'apps/fan/amr-2.webp'],
  ['Hunt & Harris RE', 'Real estate CRM, Dubai', 'Flutter', play('com.huntandharrisre.erpapp'), 'apps/hh-listings.webp'],
  ['Alshiraa', 'Shipment tracking for Iraq', 'Flutter', play('com.vga.sheraa'), sheraa[1]],
  ['Disciplan', 'Fitness and nutrition subscriptions', 'Flutter, Laravel', play('com.vga.disciplan'), 'apps/store/disciplan.jpg'],
  ['Clinics', 'Clinic appointment booking', 'Flutter', ios('kw/app/clinics-app/id6751814812'), 'apps/store/clinics.jpg'],
  ['Tijori+', 'Documents and expiry reminders', 'Flutter', play('com.vga.tijori'), 'apps/store/tijori.png'],
  ['CarHelp', 'Car services marketplace', 'Flutter', play('com.vga.carhelp'), 'apps/fan/carhelp-2.webp'],
  ['Sure CRM', 'Real estate CRM', 'Flutter', play('com.app.sureCrm'), 'apps/fan/sure-crm-2.webp'],
  ['Creative Homes CRM', 'Real estate CRM', 'Flutter', play('com.creativehomes.crmapp'), 'apps/fan/creative-homes-crm-3.webp'],
  ['GPG Global CRM', 'Real estate CRM', 'Flutter', play('com.app.gpgGlobalCrm'), 'apps/fan/gpg-global-crm-2.webp'],
  ['Stanford Properties CRM', 'Real estate CRM', 'Flutter', play('com.stanford.crmapp.stanford_properties_crm_mobile'), 'apps/fan/stanford-properties-crm-2.webp'],
  ['Doted Driver', 'Haulage jobs, signatures and tracking', 'Flutter', play('com.dotedco.dotedDriver'), 'apps/fan/doted-driver-2.webp'],
  ['AllOut', 'Travel and activities in the UAE', 'Flutter', play('com.AllOut.app'), 'apps/fan/allout-1.webp'],
  ['Fire Kirin Guide', 'Game guide', 'Flutter', play('com.firekirin.guide'), 'apps/fan/fire-kirin-guide-3.webp'],
  ['Atta', 'Gifts marketplace with admin and vendor portal', 'Flutter, Laravel', '', ''],
  ['MNTEN', 'Cashback and loyalty', 'Flutter', '', ''],
  ['PixUp', 'Group food orders and bill splitting', 'Flutter', '', ''],
  ['Azemti', 'Event venue and catering booking', 'Flutter', '', ''],
  ['ISKAAN SaaS', 'SaaS product started from an empty project', 'Flutter', '', ''],
  ['BJS Workforce', 'Windows system moved to Flutter on Android', 'Flutter', '', ''],
  ['Safety Tracker', 'Safety tracking app', 'Flutter', '', ''],
  ['E-learning', 'Staff training and certification tracking', 'Flutter', '', ''],
  ['Stovoo', 'Food delivery with customer, rider and restaurant roles', 'Flutter', play('com.mightysofts.stovoo'), ''],
  ['ReloRadar', 'US property search and tour scheduling', 'Flutter', '', ''],
];

export const about = {
  question: 'Who is Imran Ali Khan?',
  answer:
    'Imran Ali Khan is a Flutter and full stack developer from Lahore, Pakistan, with 4.5+ years of experience. He builds Android and iOS apps in Flutter and backends in Laravel and FastAPI. He has shipped 17+ apps to Google Play and the App Store, and works remotely worldwide or onsite in Pakistan, the UAE and Saudi Arabia.',
  facts: [
    ['Role', 'Flutter and full stack developer'],
    ['Based in', 'Lahore, Pakistan'],
    ['Experience', '4.5+ years'],
    ['Mobile', 'Flutter, Dart (Android and iOS)'],
    ['Backend', 'Laravel, FastAPI, PostgreSQL, MySQL'],
    ['Education', 'BS (Hons.) Software Engineering, The University of Haripur'],
    ['Availability', 'Available immediately, remote or onsite'],
  ],
};

export const jobs = [
  {
    company: 'ISKAAN Tech',
    when: 'March 2025 to 2026',
    points: ['Built a new SaaS product from an empty project and shipped it', 'Redesigned live real estate CRM apps and upgraded their Flutter versions'],
  },
  {
    company: 'Senarios',
    when: 'February 2023 to March 2025',
    points: ['Built offline storage and two-way contact sync', 'Added real-time chat over MQTT, social sign-in and analytics'],
  },
  {
    company: 'BJS Soft Solutions',
    when: 'January 2022 to February 2023',
    points: ['Moved a Windows product to Flutter, with hardware control in native code', 'Led a team of two developers'],
  },
];

export const skills = [
  ['Mobile', 'Flutter, Dart, Riverpod, BLoC, Provider, GetX, Platform Channels'],
  ['Backend', 'Laravel, PHP, FastAPI, Python, REST APIs, WebSockets, MQTT'],
  ['Databases', 'PostgreSQL, MySQL, Firestore, offline storage'],
  ['Web', 'Laravel Livewire dashboards and portals, Flutter Web'],
  ['Integrations', 'Firebase, Google Maps, payment gateways, RevenueCat, Stripe, AppsFlyer, Mixpanel'],
  ['AI tools', 'Claude Code and Cursor for AI-assisted development, prompt engineering'],
  ['Release', 'Google Play, App Store, TestFlight, Shorebird, Git'],
];

export const how = [
  { title: 'Requirements first', text: 'I learn how the work happens in real life before I write the spec.' },
  { title: 'Clean structure', text: 'Screens, rules and data stay apart, so a backend change does not break the whole app.' },
  { title: 'Works offline', text: 'Where it matters, the app keeps working without a connection and syncs later.' },
  { title: 'Releases are my job', text: 'Store submissions, crash reports and quick fixes are part of the work.' },
];

export const ownApps = {
  logic: play('com.handyhive.logicdaily'),
  kiddo: play('com.handyhive.kiddocanvas'),
  kiddoShots: fan('kiddocanvas'),
};
