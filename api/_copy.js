// Hidden copy (BCC) of every email the site sends. Set COPY_TO in Vercel (comma-separated).
// Recipients never see these addresses.
const ok = (s) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(s);
export function withCopy(bcc, ...visible) {
  const seen = new Set([].concat(...visible.map((v) => [].concat(v || []))).map((x) => String(x).toLowerCase()));
  const out = [];
  for (const a of [].concat(bcc || [], String(process.env.COPY_TO || '').split(','))) {
    const e = String(a).trim();
    if (ok(e) && !seen.has(e.toLowerCase())) { seen.add(e.toLowerCase()); out.push(e); }
  }
  return out.length ? out : undefined;
}
