/**
 * Central Business & Deployment Configuration for SEEU Global Exim.
 * Contact channels, trade-desk hours, and external endpoints are strictly
 * driven by environment variables so zero unverified business data is shown.
 */

export interface SiteNavigationItem {
  readonly label: string;
  readonly href: string;
  readonly sectionId?: string;
}

export interface SiteSocialLink {
  readonly label: string;
  readonly href: string | null;
}

export interface SiteConfig {
  readonly brandName: string;
  readonly legalName: string;
  readonly tagline: string;
  readonly siteUrl: string;
  readonly siteUrlVerified: boolean;
  readonly tradeDeskHours: string | null;
  readonly tradeDeskHoursVerified: boolean;
  readonly contact: {
    readonly email: string | null;
    readonly emailVerified: boolean;
    readonly phone: string | null;
    readonly whatsappNumber: string | null;
    readonly officeAddress: string | null;
    readonly officeAddressVerified: boolean;
  };
  readonly enquiry: {
    readonly endpoint: string | null;
  };
  readonly navigation: ReadonlyArray<SiteNavigationItem>;
  readonly socialLinks: ReadonlyArray<SiteSocialLink>;
}

const rawSiteUrl = import.meta.env.PUBLIC_SITE_URL?.trim() || '';
const rawHours = import.meta.env.PUBLIC_TRADE_DESK_HOURS?.trim() || '';
const rawPhone = import.meta.env.PUBLIC_CONTACT_PHONE?.trim() || '';
const rawWhatsapp = import.meta.env.PUBLIC_WHATSAPP_NUMBER?.trim() || '';
const rawEmail = import.meta.env.PUBLIC_CONTACT_EMAIL?.trim() || '';
const rawAddress = import.meta.env.PUBLIC_OFFICE_ADDRESS?.trim() || '';
const rawEndpoint = import.meta.env.PUBLIC_ENQUIRY_ENDPOINT?.trim() || '';
const rawLinkedin = import.meta.env.PUBLIC_LINKEDIN_URL?.trim() || '';

export const siteConfig: SiteConfig = {
  brandName: 'SEEU Global Exim',
  legalName: 'SEEU Global Exim',
  tagline: 'Agricultural & Food Products Export Trade — Direct B2B Sourcing & Enquiry Desk',
  siteUrl: rawSiteUrl || 'https://seeuglobalexim.com',
  siteUrlVerified: Boolean(rawSiteUrl),
  tradeDeskHours: rawHours || null,
  tradeDeskHoursVerified: Boolean(rawHours),
  contact: {
    email: rawEmail || null,
    emailVerified: Boolean(rawEmail),
    phone: rawPhone || null,
    whatsappNumber: rawWhatsapp || null,
    officeAddress: rawAddress || null,
    officeAddressVerified: Boolean(rawAddress),
  },
  enquiry: {
    endpoint: rawEndpoint || null,
  },
  navigation: [
    { label: 'Home', href: '/#home', sectionId: 'home' },
    { label: 'About', href: '/#about', sectionId: 'about' },
    { label: 'Products', href: '/products', sectionId: 'products' },
    { label: 'Capabilities', href: '/#capabilities', sectionId: 'capabilities' },
    { label: 'Process', href: '/#process', sectionId: 'process' },
    { label: 'Global Reach', href: '/#global-reach', sectionId: 'global-reach' },
    { label: 'Contact', href: '/#contact', sectionId: 'contact' },
  ],
  socialLinks: [
    { label: 'LinkedIn', href: rawLinkedin || null },
    {
      label: 'WhatsApp Trade Desk',
      href: rawWhatsapp ? `https://wa.me/${rawWhatsapp.replace(/[^\d]/g, '')}` : null,
    },
  ],
};
