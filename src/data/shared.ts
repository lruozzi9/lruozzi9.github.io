export const person = {
  name: 'Lorenzo Ruozzi',
  email: 'lruozzi@outlook.it',
  github: 'lruozzi9',
  links: {
    github: 'https://github.com/lruozzi9',
    linkedin: 'https://www.linkedin.com/in/lruozzi/',
  },
};

export type PackageRole = 'author' | 'mainAuthor' | 'maintainer' | 'coMaintainer' | 'contributor';

export type Package = {
  name: string;
  repo: string;
  packagist: string;
  role: PackageRole;
};

export const packages: Package[] = [
  { name: 'Sylius Upgrade Plugin', repo: 'webgriffe/SyliusUpgradePlugin', packagist: 'webgriffe/sylius-upgrade-plugin', role: 'contributor' },
  { name: 'Sylius Table Rate Shipping', repo: 'webgriffe/WebgriffeSyliusTableRateShippingPlugin', packagist: 'webgriffe/sylius-table-rate-shipping-plugin', role: 'contributor' },
  { name: 'Sylius Akeneo Plugin', repo: 'webgriffe/SyliusAkeneoPlugin', packagist: 'webgriffe/sylius-akeneo-plugin', role: 'maintainer' },
  { name: 'Sylius Italian Invoiceable Order', repo: 'webgriffe/SyliusItalianInvoiceableOrderPlugin', packagist: 'webgriffe/sylius-italian-invoiceable-order-plugin', role: 'contributor' },
  { name: 'Sylius Back In Stock Notification', repo: 'webgriffe/SyliusBackInStockNotificationPlugin', packagist: 'webgriffe/sylius-back-in-stock-notification-plugin', role: 'contributor' },
  { name: 'Sylius ActiveCampaign Plugin', repo: 'webgriffe/SyliusActiveCampaignPlugin', packagist: 'webgriffe/sylius-active-campaign-plugin', role: 'mainAuthor' },
  { name: 'Sylius Nexi Plugin', repo: 'webgriffe/SyliusNexiPlugin', packagist: 'webgriffe/sylius-nexi-plugin', role: 'mainAuthor' },
  { name: 'Sylius Clerk Plugin', repo: 'webgriffe/SyliusClerkPlugin', packagist: 'webgriffe/sylius-clerk-plugin', role: 'coMaintainer' },
  { name: 'Payum Lock Request Extension', repo: 'webgriffe/PayumLockRequestExtension', packagist: 'webgriffe/payum-lock-request-extension', role: 'author' },
  { name: 'Sylius Elasticsearch Plugin', repo: 'webgriffe/SyliusElasticsearchPlugin', packagist: 'webgriffe/sylius-elasticsearch-plugin', role: 'mainAuthor' },
  { name: 'Sylius Klarna Payments Plugin', repo: 'webgriffe/SyliusKlarnaPaymentsPlugin', packagist: 'webgriffe/sylius-klarna-payments-plugin', role: 'author' },
  { name: 'Sylius HeyLight Plugin', repo: 'webgriffe/SyliusHeyLightPlugin', packagist: 'webgriffe/sylius-heylight-plugin', role: 'author' },
  { name: 'ESB', repo: 'webgriffe/esb', packagist: 'webgriffe/esb', role: 'contributor' },
];

export const certifications = ['Shopware Certified Backend Developer'];

export const conferences = ['phpday', 'SymfonyCon', 'SyliusCon'];
