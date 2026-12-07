/**
 * Central Business & Deployment Configuration for SEEU Global Exim.
 * Unverified contact channels and external integration endpoints remain
 * configurable via environment variables so zero business data is fabricated.
 */

export interface SiteConfig {
  readonly brandName: string;
  readonly legalName: string;
  readonly tagline: string;
  readonly siteUrl: string;
  readonly tradeDeskHours: string;
  readonly contact: {
    readonly email: string;
    readonly emailVerified: boolean;
    readonly phone: string | null;
    readonly whatsappNumber: string | null;
    readonly officeAddress: string;
    readonly officeAddressVerified: boolean;
  };
  readonly enquiry: {
    readonly endpoint: string | null;
  };
  readonly navigation: ReadonlyArray<{
    readonly label: string;
    readonly href: string;
    readonly sectionId?: string;
  }>;
  readonly socialLinks: ReadonlyArray<{
    readonly label: string;
    readonly href: string | null;
  }>;
}

const rawPhone = import.meta.env.PUBLIC_CONTACT_PHONE?.trim() || '';
const rawWhatsapp = import.meta.env.PUBLIC_WHATSAPP_NUMBER?.trim() || '';
const rawEmail = import.meta.env.PUBLIC_CONTACT_EMAIL?.trim() || '';
const rawAddress = import.meta.env.PUBLIC_OFFICE_ADDRESS?.trim() || '';
const rawEndpoint = import.meta.env.PUBLIC_ENQUIRY_ENDPOINT?.trim() || '';

export const siteConfig: SiteConfig = {
  brandName: 'SEEU Global Exim',
  legalName: 'SEEU Global Exim',
  tagline: 'Precision Global Sourcing & Containerized Export Solutions',
  siteUrl: import.meta.env.PUBLIC_SITE_URL?.trim() || 'https://seeuglobalexim.com',
  tradeDeskHours: 'Mon – Sat · 09:00 – 19:00 IST (Global Desk)',
  contact: {
    email: rawEmail || 'trade@seeuglobalexim.com',
    emailVerified: Boolean(rawEmail),
    phone: rawPhone || null,
    whatsappNumber: rawWhatsapp || null,
    officeAddress:
      rawAddress || 'Registered Export Office Address — Pending Final Confirmation',
    officeAddressVerified: Boolean(rawAddress),
  },
  enquiry: {
    endpoint: rawEndpoint || null,
  },
  navigation: [
    { label: 'Home', href: '/#home', sectionId: 'home' },
    { label: 'About', href: '/#about', sectionId: 'about' },
    { label: 'Products', href: '/#products', sectionId: 'products' },
    { label: 'Capabilities', href: '/#capabilities', sectionId: 'capabilities' },
    { label: 'Global Reach', href: '/#global-reach', sectionId: 'global-reach' },
    { label: 'Contact', href: '/#contact', sectionId: 'contact' },
  ],
  socialLinks: [
    { label: 'LinkedIn', href: null },
    { label: 'WhatsApp Trade Desk', href: rawWhatsapp ? `https://wa.me/${rawWhatsapp.replace(/[^\d]/g, '')}` : null },
  ],
};
