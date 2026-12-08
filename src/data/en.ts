import type { Content, Ui } from './types';

export const content: Content = {
  meta: {
    description:
      'Lorenzo Ruozzi, backend & DevOps engineer. E-commerce on Symfony, Sylius and Shopware, integrations, immutable infrastructure and open source.',
    cvDescription: 'Curriculum vitae of Lorenzo Ruozzi, backend & DevOps engineer.',
  },
  role: 'Backend & DevOps engineer',
  location: 'Reggio Emilia, Italy',
  headline: 'I build e‑commerce that is fast, integrated and easy to run.',
  intro:
    'Ten years of PHP, from Symfony to Sylius and Shopware. Replatforming, ERP and PIM integrations, immutable cloud infrastructure — and a steady stream of open source along the way.',
  about: [
    'I’m a software developer at Webgriffe, an Italian agency building tailored B2B and B2C e-commerce. I move old stores to modern platforms, connect them to the systems around them — ERP, PIM, CRM, BI, email marketing — and take care of the infrastructure they run on.',
    'I care about how code is shaped. Where the project allows it I follow Domain-Driven Design and a hexagonal architecture: the domain is plain PHP, independent from any framework and covered by unit tests, while Symfony, Doctrine and external services live at the edges as adapters. Static analysis and automated refactoring keep it that way over time.',
    'I like pragmatic choices: the simplest tool that solves the problem, measured and maintainable. These days AI coding agents are part of my daily work, and applied AI is where I want to grow next.',
    'I do my best work in teams built on trust and results rather than on counting hours. Remote or hybrid, in Italian or English.',
  ],
  personal:
    'Off the keyboard: music, films, mountains and sea — and a family vineyard in the Emilian countryside, where our Lambrusco comes from.',
  languages: [
    { name: 'Italian', level: 'Native' },
    { name: 'English', level: 'Professional working proficiency' },
  ],
  caseStudies: [
    {
      client: 'Sun68',
      url: 'https://sun68.com',
      platform: 'Shopware 6',
      sector: 'Fashion · B2C',
      summary:
        'Replatforming of an international fashion store from Magento to Shopware 6, in a team of two backend and one frontend developer. I adapted the platform to the merchant’s workflows and helped port the original theme.',
      highlights: [
        'Built a reusable catalog-promotion plugin — a feature Shopware lacks natively — on top of the Rule Builder. A hash of the active promotions lets a frequent cron skip work when nothing changed; repricing runs asynchronously in batches on Symfony Messenger.',
        'Automatic Omnibus price calculation, required by EU pricing rules.',
        'Faster storefront and back office for the merchant’s operators.',
      ],
      stack: ['Shopware 6', 'Symfony', 'Messenger'],
    },
    {
      client: 'Tosingraf',
      url: 'https://www.tosingraf.com',
      platform: 'Sylius',
      sector: 'Printing supplies · B2B',
      summary:
        'A B2B store on Sylius built around how business customers actually buy: negotiated prices, large quantities and repeat orders.',
      highlights: [
        'Pricing engine that resolves the price per customer and per product type, on top of Sylius’ standard channel pricing.',
        'Tier prices: the unit price drops as the ordered quantity grows.',
        'Quick order: customers add dozens of items at once by typing product codes or uploading a file.',
        'Personalised quotes generated from the store, for orders that need a tailored offer.',
      ],
      stack: ['Sylius', 'Symfony'],
    },
    {
      client: 'Midland Europe',
      url: 'https://www.midlandeurope.com',
      platform: 'Sylius',
      sector: 'Electronics · B2C',
      summary:
        'A consumer store on Sylius that sits at the centre of several external services: content, product data and search each come from a dedicated system.',
      highlights: [
        'Editorial content managed in Contentful, a headless CMS, and rendered inside the store.',
        'Product catalog synchronised from Akeneo PIM.',
        'Product bundles sold as a single item.',
        'Search and product recommendations powered by Clerk.io’s AI algorithms.',
      ],
      stack: ['Sylius', 'Symfony', 'Contentful', 'Akeneo', 'Clerk.io'],
    },
  ],
  packageDescriptions: {
    'webgriffe/sylius-upgrade-plugin': 'Helps upgrade a Sylius app to a new version.',
    'webgriffe/sylius-table-rate-shipping-plugin': 'Shipping rates from weight/rate tables.',
    'webgriffe/sylius-akeneo-plugin': 'Imports products and catalog data from Akeneo PIM.',
    'webgriffe/sylius-italian-invoiceable-order-plugin': 'Collects the invoice data Italian merchants need at checkout.',
    'webgriffe/sylius-back-in-stock-notification-plugin': 'Email alerts when a product is back in stock.',
    'webgriffe/sylius-active-campaign-plugin': 'Marketing automation: syncs customers, carts and orders with ActiveCampaign.',
    'webgriffe/sylius-nexi-plugin': 'Nexi payment gateway integration.',
    'webgriffe/sylius-clerk-plugin': 'Clerk.io search and recommendations for Sylius.',
    'webgriffe/payum-lock-request-extension': 'Locks concurrent payment requests in Payum.',
    'webgriffe/sylius-elasticsearch-plugin': 'Elasticsearch-powered catalog search for Sylius.',
    'webgriffe/sylius-klarna-payments-plugin': 'Klarna checkout payment integration.',
    'webgriffe/sylius-heylight-plugin': 'HeyLight buy-now-pay-later payment integration.',
    'webgriffe/esb': 'Simple, beanstalkd-powered Enterprise Service Bus framework for PHP integrations.',
  },
  infrastructure: {
    summary:
      'Every project runs on immutable cloud machines: images are baked, never patched in place, and the whole environment is described in code.',
    steps: [
      { title: 'Build', text: 'Packer bakes versioned server images, fully provisioned in code.' },
      { title: 'Provision', text: 'Terraform creates servers, databases and networking on the cloud provider.' },
      { title: 'Ship', text: 'A CI pipeline runs the test suite on every change; staging deploys automatically, production releases with one command.' },
      { title: 'Run', text: 'Web server, database, cache and search engine behind a CDN, with application performance monitoring.' },
    ],
  },
  skills: [
    { group: 'Languages', items: ['PHP', 'JavaScript', 'SQL', 'Bash'] },
    { group: 'Frameworks & platforms', items: ['Symfony', 'Sylius', 'Shopware 6', 'API Platform', 'Doctrine', 'Payum', 'Laravel'] },
    { group: 'Infrastructure', items: ['Terraform', 'Packer', 'Ansible', 'DigitalOcean', 'Cloudflare', 'Caddy', 'Nginx', 'GitHub Actions', 'Deployer', 'New Relic'] },
    { group: 'Data & search', items: ['MySQL', 'Redis', 'Elasticsearch', 'OpenSearch'] },
    { group: 'Testing & quality', items: ['PHPUnit', 'Behat', 'phpspec', 'PHPStan', 'Psalm', 'Rector', 'ECS'] },
    { group: 'Architecture', items: ['Domain-Driven Design', 'Hexagonal architecture'] },
    { group: 'Developer tooling', items: ['Castor', 'Composer', 'Git'] },
    { group: 'AI', items: ['Claude Code', 'AI coding agents', 'Prompt & skill design'] },
  ],
  experience: [
    {
      period: '2020 — now',
      title: 'Software developer',
      org: 'Webgriffe',
      orgUrl: 'https://www.webgriffe.com',
      summary:
        'Italian agency building tailored B2B and B2C e-commerce. There are no project managers: developers own the relationship with the client, from the first call to production.',
      highlights: [
        '10–15 e-commerce projects over the years, several of them followed in parallel.',
        'Main point of contact for clients: calls, requirements and follow-ups.',
        'Technical lead on some projects, responsible for architecture and technical decisions.',
        'Production support during business hours: monitoring and incident response.',
        'Agile, ticket-based workflow.',
      ],
      stack: [],
    },
    {
      period: '2018 — 2020',
      title: 'Web developer',
      org: 'Multitraccia',
      summary:
        'Web platform covering the full lifecycle of special-waste disposal across Italy, used both by companies delivering and collecting waste and by the system administrators.',
      highlights: [
        'One of three developers in a team of five to six people.',
        'Worked across the whole codebase, building what administrators and users needed day by day.',
      ],
      stack: ['PHP', 'Laravel', 'CodeIgniter'],
    },
    {
      period: 'Freelance',
      title: 'Freelance developer',
      org: 'Independent',
      summary: 'Side work for my own clients, on stacks different from my day job.',
      highlights: [
        'An e-commerce with a gamified, crowd-funded purchase mechanic, built on ASP.NET and C#.',
        'A Vue.js dashboard that imported car listings from AutoScout24 into a dealer’s showcase website.',
      ],
      stack: ['C#', 'ASP.NET', 'Vue.js'],
    },
    {
      period: '2012 — 2017',
      title: 'Diploma in IT & telecommunications',
      org: 'I.I.S. Blaise Pascal, Reggio Emilia',
      summary: 'Where it all started: programming fundamentals, networks and systems.',
      highlights: [],
      stack: [],
    },
  ],
  now: [
    { title: 'AI-assisted development', text: 'Working with coding agents every day, and learning how models work under the hood.' },
    { title: 'FrankenPHP', text: 'Testing worker mode on real Symfony apps, waiting for platform and APM support before production.' },
  ],
};

export const ui: Ui = {
  languageName: 'English',
  switchLabel: 'Leggi in italiano',
  nav: { work: 'Work', openSource: 'Open source', experience: 'Experience', cv: 'CV' },
  cta: { contact: 'Get in touch', work: 'See my work' },
  sections: {
    about: 'About',
    workEyebrow: 'Case studies',
    work: 'Selected work',
    openSourceEyebrow: 'Open source',
    openSource: 'Code anyone can read',
    infrastructureEyebrow: 'Infrastructure',
    infrastructure: 'Servers as code',
    experienceEyebrow: 'Career',
    experience: 'Experience',
    toolbox: 'Toolbox',
    now: 'Now',
    contact: 'Have a project or a team I’d fit in? Let’s talk.',
  },
  stats: {
    syliusCore: 'merged PRs to Sylius core',
    phpstan: 'PHPStan level raised on Sylius',
    external: 'merged PRs to other projects',
    installs: 'installs of the packages below',
  },
  packagesTitle: 'Packages I author, maintain or contribute to',
  packagesSubtitle: 'Published by Webgriffe, used by Sylius and Payum projects worldwide.',
  installs: 'installs',
  upstream: 'Contributions upstream',
  certification: 'Certification',
  conferences: 'Conferences attended',
  draft: 'draft',
  roles: {
    author: 'Author',
    mainAuthor: 'Main author',
    maintainer: 'Maintainer',
    coMaintainer: 'Co-maintainer',
    contributor: 'Contributor',
  },
  footer: 'Made in Scandiano, between a keyboard and a vineyard.',
  cv: {
    title: 'CV',
    back: '← Back to site',
    save: 'Save as PDF',
    experience: 'Experience',
    projects: 'Selected projects',
    openSource: 'Open source',
    openSourceText: (syliusCore, external) =>
      `${syliusCore} merged PRs to Sylius core (PHPStan raised from level 2 to 6) and ${external} merged PRs to other projects, including Payum, API Platform and symfony-docs.`,
    authorOf: 'Author or maintainer of',
    skills: 'Skills',
    certification: 'Certification',
    conferences: 'Conferences',
    languages: 'Languages',
  },
};
