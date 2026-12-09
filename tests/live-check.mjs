// Manual check of the deployed helper (no token needed here; the Netlify function holds the keys).
// Run:  node tests/live-check.mjs [function-url]
const URL = process.argv[2] || 'https://arwaent.netlify.app/.netlify/functions/interview'
const turns = [
  { role: 'assistant', content: 'ما اسمك، وما اسم نشاطك، وفي أي مدينة؟' }, { role: 'user', content: 'مطعم، سارة، الرياض' },
  { role: 'assistant', content: 'ماذا تستخدم الآن في عملك؟' }, { role: 'user', content: 'تطبيق جوال لزبائني، اسمه طلباتي' },
  { role: 'assistant', content: 'ماذا تتمنى أن ينتقل أو يتزامن بين تطبيقك الحالي وبقية عملك؟' }, { role: 'user', content: 'الطلبات تصل إلى نظامي تلقائياً' },
]
const r = await fetch(URL, { method: 'POST', headers: { 'content-type': 'application/json', origin: 'https://arwaenterprises.com' }, body: JSON.stringify({ mode: 'brief', lang: 'ar', turns }) })
console.log(r.status, JSON.stringify(await r.json(), null, 1))
