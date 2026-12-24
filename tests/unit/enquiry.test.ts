import test from 'node:test';
import assert from 'node:assert/strict';
import {
  CUSTOM_MULTI_PRODUCT_OPTION,
  enquiryProductGroups,
  enquirySchema,
  formatEnquiryBrief,
  resolveEnquiryProductValue,
  submitEnquiry,
} from '../../src/lib/enquiry.ts';

const validPayload = {
  fullName: 'Arjun Menon',
  companyName: 'Meridian Foods Trading LLC',
  email: 'procurement@meridian.example',
  country: 'United Arab Emirates',
  phone: '+971 50 555 0199',
  productDivision: 'Agricultural & Spice Commodities',
  estimatedQuantity: '1x 20ft FCL',
  destinationPort: 'Port of Jebel Ali',
  incoterm: 'CIF' as const,
  message: 'Requesting export-grade whole turmeric fingers packed in 25kg PP woven bags.',
  website: '',
};

test('enquirySchema accepts valid international buyer RFQ payload', () => {
  const parsed = enquirySchema.safeParse(validPayload);
  assert.equal(parsed.success, true);
});

test('enquirySchema rejects honeypot bot submissions', () => {
  const parsed = enquirySchema.safeParse({ ...validPayload, website: 'https://spam.example' });
  assert.equal(parsed.success, false);
});

test('formatEnquiryBrief formats all RFQ fields deterministically', () => {
  const brief = formatEnquiryBrief(validPayload);
  assert.match(brief, /SEEU GLOBAL EXIM/);
  assert.match(brief, /Meridian Foods Trading LLC/);
  assert.match(brief, /Port of Jebel Ali/);
});

test('submitEnquiry returns honest handoff_required when endpoint is unconfigured', async () => {
  const res = await submitEnquiry(validPayload, {
    endpoint: null,
    recipientEmail: 'trade@seeuglobalexim.com',
    whatsappNumber: null,
  });
  assert.equal(res.status, 'handoff_required');
  if (res.status === 'handoff_required') {
    assert.ok(res.mailtoHref?.startsWith('mailto:trade@seeuglobalexim.com?'));
    assert.equal(res.whatsappHref, null);
  }
});

test('submitEnquiry omits mailtoHref when recipientEmail is unconfigured', async () => {
  const res = await submitEnquiry(validPayload, {
    endpoint: null,
    recipientEmail: null,
    whatsappNumber: null,
  });
  assert.equal(res.status, 'handoff_required');
  if (res.status === 'handoff_required') {
    assert.equal(res.mailtoHref, null);
    assert.equal(res.whatsappHref, null);
  }
});

test('submitEnquiry generates WhatsApp handoff link when verified number is configured', async () => {
  const res = await submitEnquiry(validPayload, {
    endpoint: null,
    recipientEmail: 'trade@seeuglobalexim.com',
    whatsappNumber: '+91 98765 43210',
  });
  assert.equal(res.status, 'handoff_required');
  if (res.status === 'handoff_required') {
    assert.ok(res.whatsappHref?.startsWith('https://wa.me/919876543210?text='));
  }
});

test('enquiryProductGroups covers all 2 categories and 5 supplied products', () => {
  assert.equal(enquiryProductGroups.length, 2);
  const totalItems = enquiryProductGroups.reduce((sum, group) => sum + group.items.length, 0);
  assert.equal(totalItems, 5);
});

test('resolveEnquiryProductValue resolves product slugs, category slugs, names, and custom option', () => {
  assert.equal(resolveEnquiryProductValue('dried-red-chillies'), 'Dried Red Chillies');
  assert.equal(resolveEnquiryProductValue('COCONUT-PRODUCTS'), 'Coconut Products');
  assert.equal(resolveEnquiryProductValue('agro-products'), 'Agro Products');
  assert.equal(resolveEnquiryProductValue('Spices'), 'Spices');
  assert.equal(
    resolveEnquiryProductValue('confused? select this option.'),
    CUSTOM_MULTI_PRODUCT_OPTION,
  );
  assert.equal(resolveEnquiryProductValue('   '), null);
  assert.equal(resolveEnquiryProductValue(null), null);
});
