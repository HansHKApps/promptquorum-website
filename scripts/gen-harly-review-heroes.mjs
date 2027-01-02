// Small WebP hero posters for the Harly review, all 9 locales: 1200x675, quality 80.
import sharp from 'sharp'
import fs from 'fs'
const a={name:"Harly",colors:["#0F172A","#14532D"],chips:["Self-hosted","MIT","v0.7.0"],head:{"en":["Hiring on your","own server"],"de":["Recruiting auf dem","eigenen Server"],"fr":["Recruter depuis","votre serveur"],"es":["Selección en tu","propio servidor"],"pt":["Recrutamento no seu","próprio servidor"],"ja":["自社サーバーで","採用管理"],"zh":["在自己的服务器上","管理招聘"],"ar":["التوظيف على","خادمك الخاص"],"ko":["내 서버에서","채용 관리"]}}
const FONT="'Helvetica Neue', Helvetica, 'Hiragino Sans', 'PingFang SC', 'Apple SD Gothic Neo', 'Geeza Pro', Arial, sans-serif"
const esc=s=>s.replace(/&/g,'&amp;').replace(/</g,'&lt;')
for(const [lang,lines] of Object.entries(a.head)){
  const rtl=lang==='ar', x=rtl?1128:72, dir=rtl?' direction="rtl" text-anchor="start"':''
  const len=Math.max(...lines.map(l=>l.length)), size=len>24?64:len>20?70:80
  const head=lines.map((l,i)=>`<text x="${x}" y="${300+i*100}" font-size="${size}" font-weight="700" fill="#FFFFFF"${dir}>${esc(l)}</text>`).join('')
  let cx=72
  const chips=a.chips.map(f=>{const w=f.length*19+48;const c=`<rect x="${cx}" y="500" width="${w}" height="64" rx="32" fill="#FBBF24"/><text x="${cx+w/2}" y="543" text-anchor="middle" font-size="32" font-weight="700" fill="#111827">${f}</text>`;cx+=w+20;return c}).join('')
  const svg=`<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="675" font-family="${FONT}"><defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="${a.colors[0]}"/><stop offset="1" stop-color="${a.colors[1]}"/></linearGradient></defs><rect width="1200" height="675" fill="url(#g)"/><text x="72" y="140" font-size="46" font-weight="700" fill="#FBBF24">${a.name}</text>${head}${chips}<text x="1128" y="640" text-anchor="end" font-size="24" fill="#CBD5E1">promptquorum.com</text></svg>`
  const out=`public/images/harly-review-hero-${lang}.webp`
  await sharp(Buffer.from(svg)).webp({quality:80,effort:5}).toFile(out)
  console.log(out,Math.round(fs.statSync(out).size/1024),'KB')
}
