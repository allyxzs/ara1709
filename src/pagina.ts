// pagina.ts — trilingual page for ARA 1709 (EN default, PT, ES), pool lane lines.
export const I18N = {
en:{title:"Swimming Stroke Lab",subtitle:"Pool lanes with pace per 100 m, stroke count, SWOLF and a drill plan per set — private and offline.",sets:"Sets in the pool",try:"Analyze your sets",tryhint:"Paste JSON like the example ({\"sets\":[...]}) with distance, time, strokes per length and pool length.",analyze:"Analyze sets",limits:"Honest limits: a notebook over numbers you time yourself; SWOLF only compares within the same pool length. It does not replace a coach, lifeguard supervision or medical guidance — never swim alone in open water.",pace:"Pace /100 m",swolf:"SWOLF",dps:"Distance / stroke",rate:"Strokes / min",drills:"Drill plan",best:"Best SWOLF",total:"Total distance",catch_up:"Catch-up drill — lengthen the stroke",fingertip_drag:"Fingertip drag — high elbow recovery",pull_buoy:"Pull buoy — feel the catch without kicking",kick_board:"Kick board set — build the kick",build_pace:"Build pace each length, keep SWOLF steady",keep_rhythm:"Keep this rhythm and log the next session",ok:"Sets analyzed.",err:"Invalid JSON or sets out of range."},
pt:{title:"Laboratório de Braçada na Natação",subtitle:"Raias da piscina com ritmo por 100 m, contagem de braçadas, SWOLF e plano de educativos por série — privado e offline.",sets:"Séries na piscina",try:"Analise suas séries",tryhint:"Cole JSON como o exemplo ({\"sets\":[...]}) com distância, tempo, braçadas por piscina e tamanho da piscina.",analyze:"Analisar séries",limits:"Limites honestos: caderno sobre números que você mesmo cronometra; SWOLF só compara na mesma piscina. Não substitui técnico, supervisão de salva-vidas nem orientação médica — nunca nade sozinho em águas abertas.",pace:"Ritmo /100 m",swolf:"SWOLF",dps:"Distância / braçada",rate:"Braçadas / min",drills:"Plano de educativos",best:"Melhor SWOLF",total:"Distância total",catch_up:"Catch-up — alongue a braçada",fingertip_drag:"Fingertip drag — recuperação com cotovelo alto",pull_buoy:"Pull buoy — sinta a pegada sem pernada",kick_board:"Série de pernada com prancha — fortaleça a pernada",build_pace:"Acelere a cada piscina mantendo o SWOLF",keep_rhythm:"Mantenha este ritmo e registre a próxima sessão",ok:"Séries analisadas.",err:"JSON inválido ou séries fora da faixa."},
es:{title:"Laboratorio de Brazada en Natación",subtitle:"Calles de piscina con ritmo por 100 m, conteo de brazadas, SWOLF y plan de ejercicios por serie — privado y sin conexión.",sets:"Series en la piscina",try:"Analiza tus series",tryhint:"Pega JSON como el ejemplo ({\"sets\":[...]}) con distancia, tiempo, brazadas por largo y tamaño de la piscina.",analyze:"Analizar series",limits:"Límites honestos: cuaderno sobre números que cronometras tú; el SWOLF solo compara en la misma piscina. No sustituye a un entrenador, la supervisión de socorristas ni la orientación médica — nunca nades solo en aguas abiertas.",pace:"Ritmo /100 m",swolf:"SWOLF",dps:"Distancia / brazada",rate:"Brazadas / min",drills:"Plan de ejercicios",best:"Mejor SWOLF",total:"Distancia total",catch_up:"Catch-up — alarga la brazada",fingertip_drag:"Fingertip drag — recobro con codo alto",pull_buoy:"Pull buoy — siente el agarre sin patada",kick_board:"Serie de patada con tabla — fortalece la patada",build_pace:"Acelera cada largo manteniendo el SWOLF",keep_rhythm:"Mantén este ritmo y registra la próxima sesión",ok:"Series analizadas.",err:"JSON no válido o series fuera de rango."}};
export function paginaHtml(): string {
  return `<!doctype html>
<html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>ARA 1709 — Swimming Stroke Lab</title>
<style>
*{box-sizing:border-box}body{margin:0;font-family:system-ui,sans-serif;background:radial-gradient(900px 500px at 10% -10%,#365314,transparent),radial-gradient(800px 500px at 110% 110%,#1a2e05,transparent),#0a1408;color:#fefce8}
.wrap{max-width:1180px;margin:auto;padding:22px}header{display:flex;flex-wrap:wrap;gap:14px;align-items:center;justify-content:space-between}
.pill{display:inline-flex;gap:6px;background:rgba(255,255,255,.08);border:1px solid rgba(255,255,255,.16);border-radius:999px;padding:6px;backdrop-filter:blur(12px);flex-wrap:wrap}
.pill button{border:0;border-radius:999px;padding:8px 16px;background:transparent;color:#fef9c3;font-weight:700;cursor:pointer}
.pill button.on{background:linear-gradient(90deg,#facc15,#a3e635);color:#1a2e05}
h1{font-size:clamp(30px,5vw,54px);margin:18px 0 4px}.sub{color:#fde68a;max-width:760px;line-height:1.55}
.card{background:rgba(255,255,255,.06);border:1px solid rgba(255,255,255,.13);border-radius:28px;padding:24px;margin-top:18px;backdrop-filter:blur(14px)}
.stats{display:grid;grid-template-columns:repeat(auto-fit,minmax(180px,1fr));gap:14px}
.stat{background:rgba(255,255,255,.07);border:1px solid rgba(255,255,255,.13);border-radius:22px;padding:18px}
.stat span{color:#fde047;font-size:13px;font-weight:800;letter-spacing:.08em;text-transform:uppercase}
.stat b{display:block;font-size:40px;margin-top:6px}
.lane{position:relative;border:2px solid rgba(250,204,21,.45);border-radius:20px;padding:18px;margin-top:14px;background:repeating-linear-gradient(90deg,rgba(250,204,21,.16) 0 26px,transparent 26px 52px),rgba(255,255,255,.05);cursor:pointer}
.lane.sel{border-color:#facc15;box-shadow:0 0 24px rgba(250,204,21,.35)}
.lane .num{position:absolute;top:-14px;left:18px;background:#facc15;color:#1a2e05;font-weight:800;border-radius:999px;padding:2px 14px}
.lane h3{margin:6px 0 8px;font-size:24px}
.metrics{display:flex;flex-wrap:wrap;gap:16px;color:#fef9c3}
.metrics b{font-size:22px;color:#fff}
textarea{width:100%;min-height:130px;border-radius:16px;border:1px solid rgba(255,255,255,.2);background:#0d1a06;color:#fefce8;padding:14px;font-family:monospace}
.btn{border:0;border-radius:999px;padding:13px 26px;font-weight:800;background:linear-gradient(90deg,#facc15,#a3e635);color:#1a2e05;cursor:pointer;margin-top:12px}
.note{color:#fde68a;font-size:14px;line-height:1.55;margin-top:16px}
ul{line-height:1.8}
</style></head><body><div class="wrap">
<header><div class="pill"><strong style="padding:8px 10px">ARA 1709</strong></div>
<nav class="pill"><button data-lang="en">EN</button><button data-lang="pt">PT</button><button data-lang="es">ES</button></nav></header>
<h1 data-i18n="title"></h1><p class="sub" data-i18n="subtitle"></p>
<section class="card"><div class="stats">
<div class="stat"><span data-i18n="best"></span><b id="best">–</b></div>
<div class="stat"><span data-i18n="pace"></span><b id="meanpace">–</b></div>
<div class="stat"><span data-i18n="total"></span><b id="total">–</b></div>
</div>
<h2 data-i18n="sets"></h2><div id="lanes"></div>
<h3 data-i18n="drills"></h3><ul id="drills"></ul>
</section>
<section class="card"><h2 data-i18n="try"></h2><p class="note" data-i18n="tryhint"></p>
<textarea id="input"></textarea><br><button class="btn" id="run" data-i18n="analyze"></button><p id="msg" class="note"></p></section>
<p class="note" data-i18n="limits"></p></div>
<script>
const I18N=${JSON.stringify(I18N)};
let lang=localStorage.getItem("ara1709-lang")||"en"; if(!I18N[lang])lang="en";
let data=null,sel=0;
function pace(s){const m=Math.floor(s/60);return m+":"+String(Math.round(s%60)).padStart(2,"0");}
function apply(){document.documentElement.lang=lang==="pt"?"pt-BR":lang;
 document.querySelectorAll("[data-i18n]").forEach(e=>e.textContent=I18N[lang][e.dataset.i18n]);
 document.querySelectorAll("[data-lang]").forEach(b=>b.classList.toggle("on",b.dataset.lang===lang));
 if(data)render();}
function render(){const t=I18N[lang];
 document.getElementById("best").textContent=data.best_swolf_set;
 document.getElementById("meanpace").textContent=pace(data.mean_pace_s_per_100m);
 document.getElementById("total").textContent=data.total_distance_m+" m";
 document.getElementById("lanes").innerHTML=data.reports.map((r,i)=>'<div class="lane'+(i===sel?" sel":"")+'" data-i="'+i+'"><span class="num">'+(i+1)+'</span><h3>'+r.name+" · "+r.distance_m+' m</h3><div class="metrics"><span>'+t.pace+" <b>"+pace(r.pace_s_per_100m)+'</b></span><span>'+t.swolf+" <b>"+r.swolf.toFixed(0)+'</b></span><span>'+t.dps+" <b>"+r.distance_per_stroke_m.toFixed(2)+' m</b></span><span>'+t.rate+" <b>"+r.stroke_rate_spm.toFixed(0)+"</b></span></div></div>").join("");
 document.getElementById("drills").innerHTML=data.reports[sel].drills.map(x=>"<li>"+t[x]+"</li>").join("");
 document.querySelectorAll("[data-i]").forEach(e=>e.onclick=()=>{sel=+e.dataset.i;render();});}
document.querySelectorAll("[data-lang]").forEach(b=>b.onclick=()=>{lang=b.dataset.lang;localStorage.setItem("ara1709-lang",lang);apply();});
document.getElementById("run").onclick=async()=>{try{const r=await fetch("/api/analyze",{method:"POST",headers:{"Content-Type":"application/json"},body:document.getElementById("input").value});
 if(!r.ok)throw 0; data=await r.json(); sel=0; render(); document.getElementById("msg").textContent=I18N[lang].ok;}
 catch(e){document.getElementById("msg").textContent=I18N[lang].err;}};
fetch("/api/demo").then(r=>r.json()).then(d=>{data=d;apply();});
document.getElementById("input").value=JSON.stringify({sets:[{name:"Warm-up",distance_m:400,time_s:400,strokes_per_length:21,pool_m:25}]},null,2);
apply();
</script></body></html>
`;
}
