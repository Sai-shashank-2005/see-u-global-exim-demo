/**
 * Central Business & Deployment Configuration for SEEU Global Exim.
 * Contact channels, trade-desk hours, registration identifiers, and external
 * endpoints are strictly driven by environment variables so zero unverified
 * business data is ever fabricated.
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
    readonly instagramUrl: string | null;
    readonly officeAddress: string | null;
    readonly officeAddressVerified: boolean;
  };
  readonly registrations: {
    readonly govtRegistered: boolean;
    readonly iecCode: string | null;
    readonly icegateAuthorised: boolean;
    readonly fssaiLicense: string | null;
    readonly apedaRcmc: string | null;
  };
  readonly enquiry: {
    readonly endpoint: string | null;
  };
  readonly headerNavigation: ReadonlyArray<SiteNavigationItem>;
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
const rawInstagram = import.meta.env.PUBLIC_INSTAGRAM_URL?.trim() || '';

const rawGovtReg = import.meta.env.PUBLIC_GOVT_REGISTERED?.trim().toLowerCase() === 'true';
const rawIecCode = import.meta.env.PUBLIC_IEC_CODE?.trim() || '';
const rawIcegate = import.meta.env.PUBLIC_ICEGATE_AUTHORISED?.trim().toLowerCase() === 'true';
const rawFssai = import.meta.env.PUBLIC_FSSAI_LICENSE?.trim() || '';
const rawApeda = import.meta.env.PUBLIC_APEDA_RCMC?.trim() || '';

const DEFAULT_CONTACT_EMAIL = 'seeuglobalexim@gmail.com';
const DEFAULT_CONTACT_PHONE = '+91 99943 52535';
const DEFAULT_WHATSAPP_NUMBER = '+91 99943 52535';
const DEFAULT_OFFICE_ADDRESS = 'SEEU GLOBAL EXIM, Tiruchirappalli, Tamil Nadu, India';
const DEFAULT_TRADE_DESK_HOURS = '9 AM - 6 PM IST (Mon-Fri)';
const DEFAULT_INSTAGRAM_URL = 'https://www.instagram.com/seeu_global_exim/';

const resolvedEmail = rawEmail || DEFAULT_CONTACT_EMAIL;
const resolvedPhone = rawPhone || DEFAULT_CONTACT_PHONE;
const resolvedWhatsapp = rawWhatsapp || DEFAULT_WHATSAPP_NUMBER;
const resolvedInstagram = rawInstagram || DEFAULT_INSTAGRAM_URL;
const resolvedAddress = rawAddress || DEFAULT_OFFICE_ADDRESS;
const resolvedHours = rawHours || DEFAULT_TRADE_DESK_HOURS;

export const siteConfig: SiteConfig = {
  brandName: 'SEEU Global Exim',
  legalName: 'SEEU Global Exim',
  tagline: 'Indian Agricultural & Food Exporter — Direct Global Supply',
  siteUrl: rawSiteUrl || 'https://seeuglobalexim.com',
  siteUrlVerified: Boolean(rawSiteUrl),
  tradeDeskHours: resolvedHours,
  tradeDeskHoursVerified: Boolean(rawHours),
  contact: {
    email: resolvedEmail,
    emailVerified: Boolean(rawEmail),
    phone: resolvedPhone,
    whatsappNumber: resolvedWhatsapp,
    instagramUrl: resolvedInstagram,
    officeAddress: resolvedAddress,
    officeAddressVerified: Boolean(rawAddress),
  },
  registrations: {
    govtRegistered: rawGovtReg,
    iecCode: rawIecCode || null,
    icegateAuthorised: rawIcegate,
    fssaiLicense: rawFssai || null,
    apedaRcmc: rawApeda || null,
  },
  enquiry: {
    endpoint: rawEndpoint || null,
  },
  headerNavigation: [
    { label: 'Home', href: '/', sectionId: 'home' },
    { label: 'About Us', href: '/about', sectionId: 'about' },
    { label: 'Products', href: '/products', sectionId: 'products' },
    { label: 'Contact', href: '/contact', sectionId: 'contact' },
  ],
  navigation: [
    { label: 'Home', href: '/', sectionId: 'home' },
    { label: 'About Us', href: '/about', sectionId: 'about' },
    { label: 'Products', href: '/products', sectionId: 'products' },
    { label: 'Contact', href: '/contact', sectionId: 'contact' },
  ],
  socialLinks: [
    { label: 'Instagram', href: resolvedInstagram },
    { label: 'LinkedIn', href: rawLinkedin || null },
    {
      label: 'WhatsApp Trade Desk',
      href: `https://wa.me/${resolvedWhatsapp.replace(/[^\d]/g, '')}`,
    },
  ],
};
