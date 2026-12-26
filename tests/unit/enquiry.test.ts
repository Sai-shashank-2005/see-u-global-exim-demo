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

test('submitEnquiry delivers enquiry when endpoint responds 200', async () => {
  const originalFetch = globalThis.fetch;
  globalThis.fetch = async (input, init) => {
    assert.equal(input, '/api/enquiry');
    assert.equal(init?.method, 'POST');
    return new Response(
      JSON.stringify({
        ok: true,
        referenceId: 'RFQ-TEST-1234',
        message: 'Sent via Resend.',
      }),
      { status: 200, headers: { 'Content-Type': 'application/json' } },
    );
  };

  try {
    const res = await submitEnquiry(validPayload, {
      endpoint: '/api/enquiry',
      recipientEmail: 'seeuglobalexim@gmail.com',
      whatsappNumber: '+91 99943 52535',
    });
    assert.equal(res.status, 'delivered');
    if (res.status === 'delivered') {
      assert.equal(res.referenceId, 'RFQ-TEST-1234');
      assert.equal(res.message, 'Sent via Resend.');
    }
  } finally {
    globalThis.fetch = originalFetch;
  }
});

test('submitEnquiry returns server error message with fallback brief when endpoint fails', async () => {
  const originalFetch = globalThis.fetch;
  globalThis.fetch = async () =>
    new Response(JSON.stringify({ error: 'Email service temporarily unavailable.' }), {
      status: 503,
      headers: { 'Content-Type': 'application/json' },
    });

  try {
    const res = await submitEnquiry(validPayload, {
      endpoint: '/api/enquiry',
      recipientEmail: 'seeuglobalexim@gmail.com',
      whatsappNumber: '+91 99943 52535',
    });
    assert.equal(res.status, 'error');
    if (res.status === 'error') {
      assert.equal(res.message, 'Email service temporarily unavailable.');
      assert.ok(res.formattedBrief?.includes('Meridian Foods Trading LLC'));
      assert.ok(res.mailtoHref?.startsWith('mailto:seeuglobalexim@gmail.com?'));
      assert.ok(res.whatsappHref?.startsWith('https://wa.me/919994352535?text='));
    }
  } finally {
    globalThis.fetch = originalFetch;
  }
});

test('worker delegates non-API requests to ASSETS and enforces POST on /api/enquiry', async () => {
  const worker = (await import('../../worker/index.ts')).default;
  let assetCalled = false;
  const env = {
    ASSETS: {
      fetch: async () => {
        assetCalled = true;
        return new Response('static ok', { status: 200 });
      },
    },
  };

  const assetRes = await worker.fetch(new Request('https://seeuglobalexim.com/products'), env);
  assert.equal(assetCalled, true);
  assert.equal(assetRes.status, 200);

  const methodRes = await worker.fetch(
    new Request('https://seeuglobalexim.com/api/enquiry', { method: 'GET' }),
    env,
  );
  assert.equal(methodRes.status, 405);
  assert.equal(methodRes.headers.get('Allow'), 'POST');
});

test('worker returns 503 when RESEND_API_KEY is missing and 400 for invalid payload', async () => {
  const worker = (await import('../../worker/index.ts')).default;
  const env = {
    ASSETS: {
      fetch: async () => new Response('not used', { status: 404 }),
    },
  };

  const badRes = await worker.fetch(
    new Request('https://seeuglobalexim.com/api/enquiry', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ ...validPayload, website: 'https://bot.example' }),
    }),
    env,
  );
  assert.equal(badRes.status, 400);

  const unconfiguredRes = await worker.fetch(
    new Request('https://seeuglobalexim.com/api/enquiry', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(validPayload),
    }),
    env,
  );
  assert.equal(unconfiguredRes.status, 503);
});

test('worker sends properly escaped email via Resend API with configured addresses', async () => {
  const worker = (await import('../../worker/index.ts')).default;
  const originalFetch = globalThis.fetch;
  let capturedUrl = '';
  let capturedAuth = '';
  let capturedBody: Record<string, unknown> | null = null;

  globalThis.fetch = async (input, init) => {
    capturedUrl = String(input);
    const headers = new Headers(init?.headers);
    capturedAuth = headers.get('Authorization') ?? '';
    capturedBody = JSON.parse(String(init?.body)) as Record<string, unknown>;
    return new Response(JSON.stringify({ id: 'email_123' }), {
      status: 200,
      headers: { 'Content-Type': 'application/json' },
    });
  };

  try {
    const res = await worker.fetch(
      new Request('https://seeuglobalexim.com/api/enquiry', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          ...validPayload,
          message: 'Need <script>alert(1)</script> turmeric fingers\nPacked in 25kg bags.',
        }),
      }),
      {
        ASSETS: { fetch: async () => new Response('not used', { status: 404 }) },
        RESEND_API_KEY: 're_test_key',
        RESEND_FROM_EMAIL: 'contact@qryptex.in',
        ENQUIRY_TO_EMAIL: 'seeuglobalexim@gmail.com',
      },
    );

    assert.equal(res.status, 200);
    const json = (await res.json()) as { ok: boolean; referenceId: string };
    assert.equal(json.ok, true);
    assert.ok(json.referenceId.startsWith('RFQ-'));

    assert.equal(capturedUrl, 'https://api.resend.com/emails');
    assert.equal(capturedAuth, 'Bearer re_test_key');
    assert.ok(capturedBody);
    assert.equal(capturedBody['from'], 'SEEU Global Exim <contact@qryptex.in>');
    assert.deepEqual(capturedBody['to'], ['seeuglobalexim@gmail.com']);
    assert.equal(capturedBody['reply_to'], validPayload.email);
    const html = String(capturedBody['html']);
    assert.equal(html.includes('<script>'), false);
    assert.equal(html.includes('&lt;script&gt;alert(1)&lt;/script&gt;'), true);
    assert.equal(html.includes('Packed in 25kg bags.'), true);
  } finally {
    globalThis.fetch = originalFetch;
  }
});

test('worker returns 502 without leaking details when Resend API responds with error', async () => {
  const worker = (await import('../../worker/index.ts')).default;
  const originalFetch = globalThis.fetch;
  const originalError = console.error;
  console.error = () => {};
  globalThis.fetch = async () =>
    new Response(JSON.stringify({ message: 'internal secret provider error' }), { status: 500 });

  try {
    const res = await worker.fetch(
      new Request('https://seeuglobalexim.com/api/enquiry', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(validPayload),
      }),
      {
        ASSETS: { fetch: async () => new Response('not used', { status: 404 }) },
        RESEND_API_KEY: 're_test_key',
      },
    );
    assert.equal(res.status, 502);
    const bodyText = await res.text();
    assert.equal(bodyText.includes('re_test_key'), false);
    assert.equal(bodyText.includes('internal secret provider error'), false);
  } finally {
    globalThis.fetch = originalFetch;
    console.error = originalError;
  }
});
