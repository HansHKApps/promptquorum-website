import fs from 'fs'
import sharp from 'sharp'
const L={en:['Local AI Engines Compared',['Which engine to use','llama.cpp, MLX, vLLM','Windows, Linux, Mac']],
de:['Lokale KI-Engines im Vergleich',['Welche Engine wofür','llama.cpp, MLX, vLLM','Windows, Linux, macOS']],
es:['Motores de IA local',['Cuál usar y cuándo','llama.cpp, MLX, vLLM','Windows, Linux, Mac']],
fr:['Moteurs d’IA locale',['Lequel choisir et quand','llama.cpp, MLX, vLLM','Windows, Linux, Mac']],
ja:['ローカルAIエンジン比較',['どれをいつ使うか','llama.cpp・MLX','Windows・Mac']],
zh:['本地AI引擎对比',['何时用哪个引擎','llama.cpp、MLX','Windows、Mac']],
pt:['Motores de IA local',['Qual usar e quando','llama.cpp, MLX, vLLM','Windows, Linux, Mac']],
ar:['محركات الذكاء الاصطناعي المحلي',['أي محرك ومتى','llama.cpp, MLX, vLLM','Windows, Linux, Mac']],
ko:['로컬 AI 엔진 비교',['언제 어떤 엔진을 쓸까','llama.cpp, MLX','Windows, Mac']]}
for (const [lang,[title,highlights]] of Object.entries(L)){
  const r=await fetch('http://localhost:'+(process.argv[2]||3612)+'/api/hero-image',{method:'POST',headers:{'content-type':'application/json'},body:JSON.stringify({lang,title,highlights,footer:'PromptQuorum Guide'})})
  if(!r.ok) throw new Error(lang+' '+r.status)
  await sharp(Buffer.from(await r.arrayBuffer())).webp({lossless:true,effort:6}).toFile(`public/images/local-ai-engines-compared-hero-${lang}.webp`)
  console.log(lang)
}
