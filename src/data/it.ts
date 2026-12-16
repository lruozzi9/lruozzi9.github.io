import type { Content, Ui } from './types';

export const content: Content = {
  meta: {
    description:
      'Lorenzo Ruozzi, backend & DevOps engineer. E-commerce su Symfony, Sylius e Shopware, integrazioni, infrastruttura immutabile e open source.',
    cvDescription: 'Curriculum vitae di Lorenzo Ruozzi, backend & DevOps engineer.',
  },
  role: 'Backend & DevOps engineer',
  location: 'Reggio Emilia',
  headline: 'Costruisco e‑commerce su misura con Sylius e Shopware, e contribuisco all’open source su cui girano.',
  intro:
    'Dieci anni di PHP, da Symfony a Sylius e Shopware. Replatforming, integrazioni con ERP e PIM, infrastruttura cloud immutabile e, lungo la strada, tanto open source.',
  questions: {
    what: {
      question: 'Cosa fai?',
      answer: 'Sviluppo il backend di e-commerce B2B e B2C in PHP: da circa dieci anni, in Webgriffe dal 2020.',
      points: [
        'Sylius, Shopware 6 e Symfony.',
        'Replatforming (per esempio da Magento a Shopware) e integrazioni con ERP, PIM, CRM, BI ed email marketing.',
        'Mi occupo io del rapporto con i clienti: call, raccolta dei requisiti e supporto. Su alcuni progetti sono technical lead.',
        'Lavoro attivamente su 3–4 progetti alla volta e ne mantengo circa una decina.',
      ],
    },
    work: {
      question: 'Su cosa hai lavorato?',
      answer: 'Tra i progetti che seguo, tre esempi di lavoro molto diverso: un replatforming, un B2B complesso e un B2C molto integrato.',
    },
    proof: {
      question: 'Dove posso verificarlo?',
      answer: 'Su GitHub: ho contribuito a Sylius core e sono autore o maintainer di diversi plugin open source.',
    },
    beyond: {
      question: 'Cosa sai fare oltre al codice?',
      answer: 'Mi occupo anche di infrastruttura e rilasci: server immutabili, CI/CD e monitoraggio.',
    },
    how: {
      question: 'Come lavori?',
      answer: 'A stretto contatto con i clienti, traducendo le loro richieste in soluzioni concrete, e con gli agenti AI come parte quotidiana del lavoro.',
      points: [
        'Dalla raccolta dei requisiti al supporto in produzione, il cliente ha sempre lo stesso interlocutore.',
        'Metodo agile, flusso a ticket e code review.',
        'Lavoro bene in autonomia e da remoto, in italiano o in inglese.',
        'Uso ogni giorno agenti AI per esplorare, scrivere, testare e revisionare il codice.',
      ],
    },
    curious: {
      question: 'Cosa ti incuriosisce adesso?',
      answer: 'L’AI applicata allo sviluppo software, e tutto quello che sta oltre PHP.',
    },
    personal: {
      question: 'Chi sei lontano dalla tastiera?',
      answer: 'Musica, film, montagna e mare, e una vigna di famiglia nella campagna emiliana, da cui nasce il nostro Lambrusco.',
    },
    contact: {
      question: 'Come ti contatto?',
      answer: 'Scrivimi un’email: rispondo sempre volentieri, anche solo per parlare di codice.',
    },
  },
  architecture:
    'Quando il progetto lo permette seguo il Domain-Driven Design e l’architettura esagonale: il dominio è PHP puro, indipendente dal framework e coperto da unit test, mentre Symfony, Doctrine e i servizi esterni stanno ai margini come adapter. Analisi statica e refactoring automatico lo mantengono così nel tempo.',
  languages: [
    { name: 'Italiano', level: 'Madrelingua' },
    { name: 'Inglese', level: 'Professionale' },
  ],
  caseStudies: [
    {
      client: 'Sun68',
      url: 'https://sun68.com',
      platform: 'Shopware 6',
      sector: 'Moda · B2C',
      summary:
        'Replatforming di un e-commerce di moda internazionale da Magento a Shopware 6, in un team di due sviluppatori backend e uno frontend. Ho adattato la piattaforma ai processi del merchant e ho supportato il porting del tema originale.',
      highlights: [
        'Un plugin riutilizzabile per le promozioni a catalogo, che Shopware non offre nativamente.',
        'Calcolo automatico del prezzo Omnibus, richiesto dalla normativa europea sui prezzi.',
        'Storefront e back office più veloci per gli operatori del merchant.',
      ],
      stack: ['Shopware 6', 'Symfony', 'Messenger'],
    },
    {
      client: 'Tosingraf',
      url: 'https://www.tosingraf.com',
      platform: 'Sylius',
      sector: 'Stampa e dopostampa · B2B',
      summary:
        'Un e-commerce B2B su Sylius costruito attorno a come comprano davvero i clienti business: prezzi negoziati, grandi quantità e ordini ricorrenti.',
      highlights: [
        'Motore prezzi che calcola il prezzo in base al cliente e alla tipologia di prodotto, sopra al listino standard di Sylius.',
        'Tier price: il prezzo unitario scende al crescere della quantità ordinata.',
        'Ordine rapido: decine di articoli aggiunti in un colpo solo inserendo i codici prodotto o caricando un file.',
        'Preventivi personalizzati generati dallo store, per gli ordini che richiedono un’offerta su misura.',
      ],
      stack: ['Sylius', 'Symfony'],
    },
    {
      client: 'Midland Europe',
      url: 'https://www.midlandeurope.com',
      platform: 'Sylius',
      sector: 'Elettronica · B2C',
      summary:
        'Un e-commerce B2C su Sylius al centro di diversi servizi esterni: contenuti, dati di prodotto e ricerca arrivano ciascuno da un sistema dedicato.',
      highlights: [
        'Contenuti editoriali gestiti su Contentful, un CMS headless, e mostrati all’interno dello store.',
        'Catalogo prodotti sincronizzato da Akeneo PIM.',
        'Bundle di prodotti venduti come un unico articolo.',
        'Ricerca e suggerimenti di prodotto basati sugli algoritmi di AI di Clerk.io.',
      ],
      stack: ['Sylius', 'Symfony', 'Contentful', 'Akeneo', 'Clerk.io'],
    },
  ],
  packageDescriptions: {
    'webgriffe/sylius-upgrade-plugin': 'Aiuta ad aggiornare un’applicazione Sylius a una nuova versione.',
    'webgriffe/sylius-table-rate-shipping-plugin': 'Costi di spedizione calcolati da tabelle peso/tariffa.',
    'webgriffe/sylius-akeneo-plugin': 'Importa prodotti e dati di catalogo da Akeneo PIM.',
    'webgriffe/sylius-italian-invoiceable-order-plugin': 'Raccoglie al checkout i dati di fatturazione richiesti in Italia.',
    'webgriffe/sylius-back-in-stock-notification-plugin': 'Avvisi via email quando un prodotto torna disponibile.',
    'webgriffe/sylius-active-campaign-plugin': 'Marketing automation: sincronizza clienti, carrelli e ordini con ActiveCampaign.',
    'webgriffe/sylius-nexi-plugin': 'Integrazione con il gateway di pagamento Nexi.',
    'webgriffe/sylius-clerk-plugin': 'Ricerca e suggerimenti di prodotto con Clerk.io per Sylius.',
    'webgriffe/payum-lock-request-extension': 'Blocca le richieste di pagamento concorrenti in Payum.',
    'webgriffe/sylius-elasticsearch-plugin': 'Ricerca a catalogo basata su Elasticsearch per Sylius.',
    'webgriffe/sylius-klarna-payments-plugin': 'Integrazione del pagamento Klarna al checkout.',
    'webgriffe/sylius-heylight-plugin': 'Integrazione del pagamento rateale HeyLight.',
    'webgriffe/esb': 'Framework Enterprise Service Bus semplice, basato su beanstalkd, per integrazioni in PHP.',
  },
  infrastructure: {
    summary:
      'Ogni progetto gira su macchine cloud immutabili: le immagini vengono costruite, mai modificate sul posto, e l’intero ambiente è descritto nel codice.',
    steps: [
      { title: 'Build', text: 'Packer costruisce immagini server versionate, configurate interamente nel codice.' },
      { title: 'Provisioning', text: 'Terraform crea server, database e rete sul cloud provider.' },
      { title: 'Rilascio', text: 'Una pipeline di CI esegue i test a ogni modifica; lo staging si aggiorna da solo, la produzione si rilascia con un comando.' },
      { title: 'Esercizio', text: 'Web server, database, cache e motore di ricerca dietro una CDN, con monitoraggio delle performance applicative.' },
    ],
  },
  skills: [
    { group: 'Linguaggi', items: ['PHP', 'JavaScript', 'SQL', 'Bash'] },
    { group: 'Framework e piattaforme', items: ['Symfony', 'Sylius', 'Shopware 6', 'API Platform', 'Doctrine', 'Payum', 'Laravel'] },
    { group: 'Infrastruttura', items: ['Terraform', 'Packer', 'Ansible', 'DigitalOcean', 'Cloudflare', 'Caddy', 'Nginx', 'GitHub Actions', 'Deployer', 'New Relic'] },
    { group: 'Dati e ricerca', items: ['MySQL', 'Redis', 'Elasticsearch', 'OpenSearch'] },
    { group: 'Test e qualità', items: ['PHPUnit', 'Behat', 'phpspec', 'PHPStan', 'Psalm', 'Rector', 'ECS'] },
    { group: 'Architettura', items: ['Domain-Driven Design', 'Architettura esagonale'] },
    { group: 'Strumenti di sviluppo', items: ['Castor', 'Composer', 'Git'] },
    { group: 'AI', items: ['Claude Code', 'Agenti AI per lo sviluppo', 'Progettazione di prompt e skill'] },
  ],
  experience: [
    {
      period: '2020 — oggi',
      title: 'Software developer',
      org: 'Webgriffe',
      orgUrl: 'https://www.webgriffe.com',
      summary:
        'Agenzia italiana che realizza e-commerce B2B e B2C su misura.',
      highlights: [
        'Lavoro attivo su 3–4 progetti alla volta, e manutenzione di circa una decina.',
        'Mi occupo del rapporto con i clienti: call, raccolta dei requisiti e aggiornamenti.',
        'Technical lead su alcuni progetti, con la responsabilità dell’architettura e delle scelte tecniche.',
        'Supporto in produzione in orario lavorativo: monitoraggio e gestione degli incidenti.',
        'Metodo agile, con flusso di lavoro a ticket.',
      ],
      stack: [],
    },
    {
      period: '2018 — 2020',
      title: 'Web developer',
      org: 'Multitraccia',
      summary:
        'Piattaforma web che copre l’intero ciclo di smaltimento dei rifiuti speciali in tutta Italia, usata sia dalle aziende che consegnano e ritirano i rifiuti sia dagli amministratori del sistema.',
      highlights: [
        'Uno dei tre sviluppatori in un team di cinque-sei persone.',
        'Ho lavorato su tutto il codice, sviluppando giorno per giorno ciò che serviva ad amministratori e utenti.',
      ],
      stack: ['PHP', 'Laravel', 'CodeIgniter'],
    },
    {
      period: 'Freelance',
      title: 'Sviluppatore freelance',
      org: 'In proprio',
      summary: 'Lavori per clienti miei, su stack diversi da quelli del lavoro principale.',
      highlights: [
        'Un e-commerce con un meccanismo di acquisto collettivo e gamificato, sviluppato in ASP.NET e C#.',
        'Una dashboard in Vue.js che importava gli annunci auto da AutoScout24 nel sito vetrina di un concessionario.',
      ],
      stack: ['C#', 'ASP.NET', 'Vue.js'],
    },
    {
      period: '2012 — 2017',
      title: 'Diploma in Informatica e Telecomunicazioni',
      org: 'I.I.S. Blaise Pascal, Reggio Emilia',
      summary: 'Dove tutto è cominciato: basi di programmazione, reti e sistemi.',
      highlights: [],
      stack: [],
    },
  ],
  now: [
    { title: 'Sviluppo assistito dall’AI', text: 'Lavoro ogni giorno con agenti AI e studio come funzionano i modelli dietro le quinte.' },
    { title: 'FrankenPHP', text: 'Sto provando il worker mode su applicazioni Symfony reali, in attesa del supporto di piattaforme e APM prima di portarlo in produzione.' },
  ],
};

export const ui: Ui = {
  languageName: 'Italiano',
  switchLabel: 'Read in English',
  cvLabel: 'CV',
  cta: { contact: 'Scrivimi', cv: 'Leggi il CV' },
  questionsLabel: 'Domande',
  fullCareer: 'Il percorso completo nel CV',
  photoAlt: 'Lorenzo Ruozzi',
  toolbox: 'Strumenti',
  stats: {
    syliusCore: 'PR accettate in Sylius core',
    phpstan: 'livello PHPStan alzato su Sylius',
    external: 'PR accettate in altri progetti',
    installs: 'installazioni dei pacchetti qui sotto',
  },
  packagesTitle: 'Pacchetti di cui sono autore, maintainer o contributor',
  packagesSubtitle: 'Pubblicati da Webgriffe, usati da progetti Sylius e Payum in tutto il mondo.',
  installs: 'installazioni',
  upstream: 'Contributi ad altri progetti',
  certification: 'Certificazione',
  conferences: 'Conferenze seguite',
  draft: 'bozza',
  roles: {
    author: 'Autore',
    mainAuthor: 'Autore principale',
    maintainer: 'Maintainer',
    coMaintainer: 'Co-maintainer',
    contributor: 'Contributor',
  },
  footer: 'Fatto a Scandiano, tra una tastiera e una vigna.',
  cv: {
    title: 'CV',
    back: '← Torna al sito',
    save: 'Salva come PDF',
    experience: 'Esperienze',
    projects: 'Progetti selezionati',
    openSource: 'Open source',
    openSourceText: (syliusCore, external) =>
      `${syliusCore} PR accettate in Sylius core (PHPStan portato dal livello 2 al 6) e ${external} PR accettate in altri progetti, tra cui Payum, API Platform e symfony-docs.`,
    authorOf: 'Autore o maintainer di',
    skills: 'Competenze',
    certification: 'Certificazione',
    conferences: 'Conferenze',
    languages: 'Lingue',
  },
};
