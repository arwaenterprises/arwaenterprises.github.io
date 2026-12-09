// Manual check against the real Cloudflare model. Not part of `npm test`.
// Run on your own computer:  CLOUDFLARE_AI_TOKEN=... CLOUDFLARE_ACCOUNT_ID=... node tests/live-check.mjs
// Then compare the AI usage in the Cloudflare dashboard before and after to see the Neurons used.
const { default: handler } = await import('../netlify/functions/interview.js')
const call = async (body) => { const r = await handler(new Request('https://x', { method: 'POST', headers: { origin: 'https://arwaenterprises.com', 'content-type': 'application/json' }, body: JSON.stringify(body) })); return [r.status, await r.json()] }
const turns = [
  { role: 'assistant', content: 'مرحباً، ما اسمك وما نوع نشاطك؟' },
  { role: 'user', content: 'اسمي سارة وعندي مطعم صغير في الرياض' },
  { role: 'assistant', content: 'هل لديك تطبيق جوال أو نظام تستخدمه الآن؟' },
  { role: 'user', content: 'عندي تطبيق للزبائن وأبغى شي يربط معاه' },
]
for (const [topic, allowFollowup] of [[2, true], [3, true], [4, false]]) console.log(topic, JSON.stringify(await call({ mode: 'next', lang: 'ar', topic, allowFollowup, turns }), null, 1))
console.log('BRIEF', JSON.stringify(await call({ mode: 'brief', lang: 'ar', turns }), null, 1))
