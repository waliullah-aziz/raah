// raah-helper — standalone Cloudflare Worker adapter for the
// «About Afghanistan» AI helper endpoint (the preferred route).
// All logic lives in ./helper-core.js; this file only adapts the
// module-worker fetch signature.
//
// Deploy (API): PUT /accounts/<id>/workers/scripts/raah-helper as a
// multipart module upload (metadata main_module = "raah-helper.js",
// compatibility_date 2024-11-01), then enable the script's
// workers.dev subdomain. Public URL once live:
//   https://raah-helper.<account>.workers.dev/ask
// Secret (set by the OWNER in the dashboard, never in code):
//   Workers & Pages → raah-helper → Settings → Variables and
//   Secrets → Add → type Secret, name GEMINI_API_KEY.
import { handleAsk } from './helper-core.js';

export default {
  fetch(request, env, ctx) {
    return handleAsk(request, env, (p) => ctx.waitUntil(p));
  },
};
