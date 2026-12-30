// «About Afghanistan» AI helper — Pages Function adapter (the
// fallback route): functions/ask.js serves POST /ask on the site's
// own origins (https://raah.dpdns.org/ask, https://raah.pages.dev/ask).
// All logic lives in ../worker/helper-core.js; this file only
// adapts the Pages onRequest signature.
//
// Secret (set by the OWNER in the dashboard, never in code):
//   Workers & Pages → raah → Settings → Environment variables →
//   Production → Add variable → name GEMINI_API_KEY, value the key,
//   marked Encrypt (secret).
import { handleAsk } from '../worker/helper-core.js';

export function onRequest(context) {
  return handleAsk(context.request, context.env, (p) => context.waitUntil(p));
}
