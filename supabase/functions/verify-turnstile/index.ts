// verify-turnstile — server-side check of a Cloudflare Turnstile token.
//
// The widget in the browser gives the passenger a one-time token
// after Cloudflare's bot check. That token means nothing until a
// server asks Cloudflare "was this real?" using the SECRET key —
// and the secret lives only here (project secret
// TURNSTILE_SECRET_KEY, set by the owner in the dashboard), never
// in the app. Returns { success: boolean }; the checkout refuses
// to create a booking unless success is true.
//
// JWT verification stays ON for this function (config.toml), so
// only signed-in RAAH users can call it at all.

const corsHeaders = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Headers':
    'authorization, x-client-info, apikey, content-type',
};

function reply(success: boolean, status = 200): Response {
  return new Response(JSON.stringify({ success }), {
    status,
    headers: { ...corsHeaders, 'Content-Type': 'application/json' },
  });
}

Deno.serve(async (req) => {
  if (req.method === 'OPTIONS') {
    return new Response('ok', { headers: corsHeaders });
  }
  try {
    const { token } = await req.json();
    if (!token || typeof token !== 'string') return reply(false, 400);

    const secret = Deno.env.get('TURNSTILE_SECRET_KEY');
    if (!secret) return reply(false, 500);

    const form = new FormData();
    form.append('secret', secret);
    form.append('response', token);
    const remoteIp = req.headers.get('CF-Connecting-IP');
    if (remoteIp) form.append('remoteip', remoteIp);

    const res = await fetch(
      'https://challenges.cloudflare.com/turnstile/v0/siteverify',
      { method: 'POST', body: form },
    );
    const outcome = await res.json();
    return reply(outcome.success === true);
  } catch {
    return reply(false, 500);
  }
});
