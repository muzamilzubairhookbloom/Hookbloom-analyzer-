export default {
  async fetch(request, env, ctx) {
    const url = new URL(request.url);

    // CORS headers
    const corsHeaders = {
      'Access-Control-Allow-Origin': '*',
      'Access-Control-Allow-Methods': 'GET, POST, OPTIONS',
      'Access-Control-Allow-Headers': 'Content-Type',
    };

    if (request.method === 'OPTIONS') {
      return new Response(null, { headers: corsHeaders });
    }

    // Serve main HTML page
    if (url.pathname === '/' || url.pathname === '') {
      return new Response(getHTML(), {
        headers: { 'Content-Type': 'text/html;charset=UTF-8', ...corsHeaders }
      });
    }

    // API proxy endpoint
    if (url.pathname === '/analyze' && request.method === 'POST') {
      const body = await request.json();
      const apiKey = env.ANTHROPIC_API_KEY;

      const response = await fetch('https://api.anthropic.com/v1/messages', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'x-api-key': apiKey,
          'anthropic-version': '2023-06-01',
        },
        body: JSON.stringify({
          model: 'claude-sonnet-4-6',
          max_tokens: 1000,
          messages: body.messages,
        }),
      });

      const data = await response.json();
      return new Response(JSON.stringify(data), {
        headers: { 'Content-Type': 'application/json', ...corsHeaders }
      });
    }

    return new Response('Not found', { status: 404 });
  }
};

function getHTML() {
  return `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0, maximum-scale=1.0">
<title>HookBloom Print Analyzer</title>
<style>
*{box-sizing:border-box;margin:0;padding:0}
body{background:#0F1923;color:#F0EDE6;font-family:'Segoe UI',system-ui,sans-serif;min-height:100vh}
.bg{background-image:url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' stroke='%23C9A84C' stroke-width='0.5' opacity='0.15'%3E%3Cpolygon points='30,2 58,16 58,44 30,58 2,44 2,16'/%3E%3Cpolygon points='30,10 50,20 50,40 30,50 10,40 10,20'/%3E%3C/g%3E%3C/svg%3E")}
.header{background:linear-gradient(135deg,#0a1218,#1a2a3a);border-bottom:2px solid rgba(201,168,76,0.3);padding:18px 16px}
.header-inner{display:flex;align-items:center;gap:12px}
.logo{width:44px;height:44px;background:linear-gradient(135deg,#C9A84C,#E8C96A);border-radius:50%;display:flex;align-items:center;justify-content:center;font-size:20px;flex-shrink:0}
.title{font-size:18px;font-weight:800;color:#C9A84C}
.subtitle{font-size:11px;color:#8A9BB0;margin-top:2px}
.badge{background:rgba(45,122,79,0.2);color:#3A9E66;border:1px solid #3A9E66;border-radius:20px;padding:3px 10px;font-size:11px;font-weight:700}
.main{padding:16px;max-width:600px;margin:0 auto}
.upload-zone{border:2px dashed rgba(201,168,76,0.5);border-radius:14px;padding:30px 16px;text-align:center;cursor:pointer;background:#1C2B3A;margin-bottom:16px}
.upload-zone:active{background:rgba(201,168,76,0.1)}
.upload-zone img{max-height:180px;max-width:100%;border-radius:8px;margin-bottom:10px;border:2px solid rgba(201,168,76,0.3)}
.upload-icon{font-size:44px;margin-bottom:10px}
.upload-title{color:#C9A84C;font-weight:700;font-size:16px;margin-bottom:6px}
.upload-sub{color:#8A9BB0;font-size:13px}
#fileInput{display:none}
.btn-analyze{width:100%;padding:14px;border-radius:10px;border:none;cursor:pointer;background:linear-gradient(135deg,#C9A84C,#E8C96A);color:#0F1923;font-weight:800;font-size:15px;margin-bottom:16px;display:none}
.btn-new{width:100%;padding:12px;border-radius:8px;border:1px solid rgba(201,168,76,0.4);background:transparent;color:#C9A84C;cursor:pointer;font-weight:700;font-size:14px;margin-top:12px}
.loading{text-align:center;padding:40px 20px;display:none}
.loading-icon{font-size:36px;margin-bottom:10px;animation:spin 2s linear infinite;display:inline-block}
@keyframes spin{0%{transform:rotate(0deg)}100%{transform:rotate(360deg)}}
.loading-title{font-weight:700;font-size:15px;color:#C9A84C}
.loading-sub{color:#8A9BB0;font-size:13px;margin-top:6px}
.rejected{background:rgba(192,57,43,0.15);border:2px solid #C0392B;border-radius:12px;padding:24px 16px;text-align:center;display:none;margin-bottom:16px}
.rejected-icon{font-size:40px;margin-bottom:10px}
.rejected-title{color:#C0392B;font-weight:800;font-size:18px;margin-bottom:8px}
.rejected-msg{color:#e07070;font-size:14px;margin-bottom:12px}
.report{display:none}
.compliance-pass{display:flex;align-items:center;gap:12px;background:rgba(45,122,79,0.15);border:1px solid rgba(45,122,79,0.4);border-radius:10px;padding:12px 14px;margin-bottom:14px}
.comp-text{font-size:14px;color:#3A9E66;font-weight:700}
.comp-sub{font-size:12px;color:#8A9BB0}
.grid2{display:grid;grid-template-columns:1fr 1fr;gap:12px;margin-bottom:12px}
.card{background:#1C2B3A;border:1px solid rgba(201,168,76,0.2);border-left:3px solid #C9A84C;border-radius:10px;padding:16px 14px;margin-bottom:12px}
.card-green{border-left-color:#2D7A4F;border-color:rgba(45,122,79,0.2)}
.card-title{color:#C9A84C;font-weight:700;font-size:12px;letter-spacing:1.5px;margin-bottom:10px;text-transform:uppercase}
.card-title-green{color:#3A9E66}
.row{display:flex;justify-content:space-between;align-items:center;padding:5px 0;border-bottom:1px solid rgba(255,255,255,0.05);font-size:13px}
.row:last-child{border-bottom:none}
.rl{color:#8A9BB0}.rv{font-weight:600;color:#F0EDE6}.rg{color:#C9A84C}.rgr{color:#3A9E66}.rr{color:#C0392B}
.score-wrap{margin-bottom:8px}
.score-header{display:flex;justify-content:space-between;margin-bottom:4px;font-size:12px}
.score-label{color:#8A9BB0}
.score-bar-bg{background:#0a1520;border-radius:6px;height:7px;overflow:hidden}
.score-bar{height:100%;border-radius:6px;transition:width 0.8s ease}
.scores-grid{display:grid;grid-template-columns:1fr 1fr;gap:8px 20px}
.print-table{width:100%;border-collapse:collapse;font-size:12px}
.print-table th{padding:8px;text-align:left;color:#C9A84C;font-weight:700;font-size:11px;border-bottom:1px solid rgba(201,168,76,0.2)}
.print-table td{padding:6px 8px;border-bottom:1px solid rgba(255,255,255,0.04)}
.fp{color:#3A9E66;font-weight:600}.fm{color:#C9A84C;font-weight:600}.fj{color:#C0392B;font-weight:600}
.etsy-status{display:flex;align-items:center;gap:12px;margin-bottom:12px;flex-wrap:wrap}
.etsy-badge{padding:8px 16px;border-radius:8px;font-weight:800;font-size:14px}
.etsy-yes{background:rgba(45,122,79,0.2);color:#3A9E66;border:1px solid #3A9E66}
.etsy-no{background:rgba(201,168,76,0.15);color:#C9A84C;border:1px solid #C9A84C}
.rg2{display:grid;grid-template-columns:1fr 1fr;gap:10px;margin-top:10px}
.master{background:linear-gradient(135deg,#0a1520,#162030);border:2px solid rgba(201,168,76,0.35);border-radius:14px;padding:20px 16px;margin-bottom:12px}
.master-title{color:#C9A84C;font-weight:800;font-size:14px;letter-spacing:2px;margin-bottom:14px;text-align:center}
.mgrid{display:grid;grid-template-columns:1fr 1fr;gap:4px 20px;margin-bottom:14px}
.frec{background:rgba(201,168,76,0.12);border:1px solid rgba(201,168,76,0.3);border-radius:8px;padding:12px;margin-bottom:14px}
.frec-title{font-size:11px;color:#C9A84C;font-weight:700;margin-bottom:6px}
.frec-text{font-size:13px;color:#F0EDE6;line-height:1.6}
.mstats{display:flex;justify-content:center;gap:24px}
.stat-box{text-align:center}
.stat-label{font-size:10px;color:#8A9BB0;margin-bottom:4px}
.error-box{background:rgba(192,57,43,0.15);border:1px solid #C0392B;border-radius:10px;padding:20px;text-align:center;color:#e07070;display:none}
</style>
</head>
<body class="bg">
<div class="header">
  <div class="header-inner">
    <div class="logo">🖨️</div>
    <div>
      <div class="title">HookBloom Print Analyzer</div>
      <div class="subtitle">Islamic-Compliant · Etsy Optimized · Print Quality Expert</div>
    </div>
    <div style="margin-left:auto"><div class="badge">🕌 HALAL MODE ON</div></div>
  </div>
</div>
<div class="main">
  <div class="upload-zone" id="uploadZone" onclick="document.getElementById('fileInput').click()">
    <div id="uploadPlaceholder">
      <div class="upload-icon">📁</div>
      <div class="upload-title">Image Upload Karein</div>
      <div class="upload-sub">Tap karein · JPG, PNG, WEBP</div>
    </div>
    <div id="uploadPreview" style="display:none">
      <img id="previewImg" src="" alt="preview">
      <div id="previewInfo" style="color:#B0C0D0;font-size:12px"></div>
      <div style="color:#8A9BB0;font-size:11px;margin-top:4px">Tap to change</div>
    </div>
  </div>
  <input type="file" id="fileInput" accept="image/*">
  <button class="btn-analyze" id="btnAnalyze" onclick="analyze()">🔍 ANALYZE — Full Print & Etsy Report</button>
  <div class="loading" id="loading">
    <div class="loading-icon">⚙️</div>
    <div class="loading-title">AI Analysis chal rahi hai...</div>
    <div class="loading-sub">Compliance check · Quality scan · Print calculation</div>
  </div>
  <div class="rejected" id="rejected">
    <div class="rejected-icon">🚫</div>
    <div class="rejected-title">Image Rejected</div>
    <div class="rejected-msg" id="rejectedMsg"></div>
    <div style="color:#8A9BB0;font-size:12px;line-height:1.7">Ye tool sirf non-facial Islamic-compliant content ke liye hai.</div>
    <button class="btn-new" onclick="resetApp()">Naya Image Upload Karein</button>
  </div>
  <div class="error-box" id="errorBox"></div>
  <div class="report" id="report">
    <div class="compliance-pass">
      <span style="font-size:22px">✅</span>
      <div><div class="comp-text">Islamic Compliance: PASSED</div><div class="comp-sub">Halal content — analysis proceed</div></div>
      <div id="starsDisplay" style="margin-left:auto;color:#C9A84C;font-size:18px"></div>
    </div>
    <div class="grid2">
      <div class="card">
        <div class="card-title">📸 BEFORE</div>
        <div class="row"><span class="rl">Resolution</span><span class="rv rg" id="r_res"></span></div>
        <div class="row"><span class="rl">Ratio</span><span class="rv" id="r_ratio"></span></div>
        <div class="row"><span class="rl">DPI</span><span class="rv rg">72 screen</span></div>
        <div class="row"><span class="rl">Max Print</span><span class="rv rg" id="r_maxprint"></span></div>
        <div class="row"><span class="rl">Quality</span><span class="rv" id="r_qb"></span></div>
      </div>
      <div class="card card-green">
        <div class="card-title card-title-green">⬆️ AFTER</div>
        <div class="row"><span class="rl">Upscale</span><span class="rv rg" id="r_up"></span></div>
        <div class="row"><span class="rl">Resolution</span><span class="rv rg" id="r_newres"></span></div>
        <div class="row"><span class="rl">DPI</span><span class="rv rgr">300 print</span></div>
        <div class="row"><span class="rl">Improve</span><span class="rv rgr" id="r_imp"></span></div>
        <div class="row"><span class="rl">Quality</span><span class="rv rgr" id="r_qa"></span></div>
      </div>
    </div>
    <div class="card">
      <div class="card-title">📊 Quality Scores</div>
      <div class="scores-grid" id="scoresGrid"></div>
    </div>
    <div class="card">
      <div class="card-title">🖨️ Print Size Calculator (300 DPI)</div>
      <div style="overflow-x:auto"><table class="print-table"><thead><tr><th>Size</th><th>Pixels</th><th>Status</th></tr></thead><tbody id="printTbl"></tbody></table></div>
    </div>
    <div class="card">
      <div class="card-title">🛒 Etsy Readiness</div>
      <div class="etsy-status">
        <div class="etsy-badge" id="etsyBadge"></div>
        <div><div style="font-size:11px;color:#8A9BB0">CTR</div><div style="font-weight:700" id="r_ctr"></div></div>
        <div style="margin-left:auto;text-align:right"><div style="font-size:11px;color:#8A9BB0">Market</div><div style="font-weight:700;color:#C9A84C" id="r_mkt"></div></div>
      </div>
      <div class="rg2">
        <div><div style="font-size:11px;font-weight:700;color:#3A9E66;margin-bottom:5px">✓ Strengths</div><div id="boosts"></div></div>
        <div><div style="font-size:11px;font-weight:700;color:#C0392B;margin-bottom:5px">✗ Risks</div><div id="risks"></div></div>
      </div>
    </div>
    <div class="grid2">
      <div class="card"><div class="card-title">🎯 Best Use</div><div id="bestUse"></div></div>
      <div class="card"><div class="card-title">🖼️ Large Format</div><div id="largeFmt"></div></div>
    </div>
    <div class="card">
      <div class="card-title">📤 Export Settings</div>
      <div class="row"><span class="rl">Etsy Listing</span><span class="rv rg" id="r_etsy_exp" style="font-size:11px;text-align:right;max-width:60%"></span></div>
      <div class="row"><span class="rl">Printable DL</span><span class="rv" id="r_print_exp" style="font-size:11px;text-align:right;max-width:60%"></span></div>
      <div class="row"><span class="rl">SEO Filename</span><span class="rv rg" id="r_fname" style="font-size:11px;text-align:right;max-width:60%"></span></div>
    </div>
    <div class="master bg">
      <div class="master-title">══ ETSY MASTER REPORT ══</div>
      <div class="mgrid" id="masterGrid"></div>
      <div class="frec"><div class="frec-title">⚡ FINAL RECOMMENDATION</div><div class="frec-text" id="r_finalrec"></div></div>
      <div class="mstats">
        <div class="stat-box"><div class="stat-label">GRADE</div><div style="font-weight:900;font-size:28px;color:#C9A84C" id="r_grade"></div></div>
        <div class="stat-box"><div class="stat-label">RATING</div><div style="font-size:18px;color:#C9A84C" id="r_stars2"></div></div>
        <div class="stat-box"><div class="stat-label">IMPROVEMENT</div><div style="font-weight:900;font-size:22px;color:#3A9E66" id="r_imp2"></div></div>
        <div class="stat-box"><div class="stat-label">CONFIDENCE</div><div style="font-weight:900;font-size:18px;color:#C9A84C" id="r_conf"></div></div>
      </div>
    </div>
    <button class="btn-new" onclick="resetApp()">+ Naya Image Analyze Karein</button>
  </div>
</div>
<script>
let iW=0,iH=0,iN='',iT='',iS=0;
document.getElementById('fileInput').addEventListener('change',function(e){
  const f=e.target.files[0];if(!f)return;
  const url=URL.createObjectURL(f);
  const img=new Image();
  img.onload=function(){
    iW=img.width;iH=img.height;iN=f.name;iT=f.type;iS=f.size;
    document.getElementById('previewImg').src=url;
    document.getElementById('previewInfo').textContent=f.name+' · '+img.width+'×'+img.height+'px · '+Math.round(f.size/1024)+'KB';
    document.getElementById('uploadPlaceholder').style.display='none';
    document.getElementById('uploadPreview').style.display='block';
    document.getElementById('btnAnalyze').style.display='block';
    hide('report');hide('rejected');hide('errorBox');
  };img.src=url;
});
function show(id){document.getElementById(id).style.display='block';}
function hide(id){document.getElementById(id).style.display='none';}
function sc(s){return s>=80?'#3A9E66':s>=60?'#C9A84C':'#C0392B';}
function stars(n){return'★'.repeat(n)+'☆'.repeat(5-n);}
function fc(f){if(!f)return'';if(f.includes('Perfect'))return'fp';if(f.includes('Minor'))return'fm';return'fj';}
function resetApp(){
  hide('report');hide('rejected');hide('errorBox');hide('loading');
  document.getElementById('uploadPlaceholder').style.display='block';
  document.getElementById('uploadPreview').style.display='none';
  document.getElementById('btnAnalyze').style.display='none';
  document.getElementById('fileInput').value='';iW=0;iH=0;
}
async function analyze(){
  if(!iW)return;
  hide('report');hide('rejected');hide('errorBox');
  show('loading');
  document.getElementById('btnAnalyze').style.display='none';
  const prompt=\`You are a strict Print Quality Analyzer for an Islamic-compliant Etsy shop called HookBloom.
IMAGE: Width:\${iW}px Height:\${iH}px File:\${iN} Format:\${iT} Size:\${Math.round(iS/1024)}KB
COMPLIANCE: Check for human faces, portraits, nudity, adult content. ALLOW crochet amigurumi toys.
If non-compliant: {"rejected":true,"reason":"one sentence"}
If compliant respond ONLY with JSON (no markdown):
{"rejected":false,"resolution":"\${iW}×\${iH}px","aspectRatio":"X:Y","qualityScore":75,"printQualityScore":70,"thumbnailScore":72,"mobileScore":74,"commercialScore":68,"sharpnessScore":70,"detailScore":72,"conversionScore":65,"etsyReady":\${iW>=3000&&iH>=2400},"maxPrintSizeNow":"calculated from \${iW}x\${iH} at 300dpi","recommendedUpscale":"2× or 4× or 8× based on resolution","recommendedResolution":"\${iW*4}×\${iH*4}px","improvementPct":60,"stars":3,"grade":"B","ctrPrediction":"Medium","bestUse":["Etsy Listing"],"conversionRisks":["issue1"],"conversionBoosts":["strength1"],"finalRecommendation":"one clear action","seoFilename":"hookbloom-product.jpg","printSizes":[{"size":"5×7 in","pxW":1500,"pxH":2100,"fit":"Perfect Fit"},{"size":"8×10 in","pxW":2400,"pxH":3000,"fit":"Minor Crop"},{"size":"11×14 in","pxW":3300,"pxH":4200,"fit":"Major Crop"},{"size":"16×20 in","pxW":4800,"pxH":6000,"fit":"Major Crop"},{"size":"18×24 in","pxW":5400,"pxH":7200,"fit":"Major Crop"},{"size":"24×36 in","pxW":7200,"pxH":10800,"fit":"Major Crop"},{"size":"A4","pxW":2480,"pxH":3508,"fit":"Minor Crop"},{"size":"A3","pxW":3508,"pxH":4961,"fit":"Major Crop"},{"size":"A2","pxW":4961,"pxH":7016,"fit":"Major Crop"},{"size":"A1","pxW":7016,"pxH":9933,"fit":"Major Crop"}],"exportSettings":{"etsyListing":"3000×2400px, 300 DPI, sRGB, JPEG 100%","printableDownload":"\${iW*4}×\${iH*4}px, 300 DPI, PNG"},"largeFormat":{"canvas":false,"poster":false,"framedArt":false,"largeWall":false},"priceSuggestion":"$4.99–$6.99","marketPosition":"Mid Market","confidenceLevel":82}
IMPORTANT: Replace ALL values with accurate calculations based on actual \${iW}×\${iH} dimensions.\`;
  try{
    const res=await fetch('/analyze',{
      method:'POST',
      headers:{'Content-Type':'application/json'},
      body:JSON.stringify({messages:[{role:'user',content:prompt}]})
    });
    const data=await res.json();
    const text=(data.content||[]).map(b=>b.text||'').join('');
    const clean=text.replace(/\`\`\`json|\`\`\`/g,'').trim();
    const d=JSON.parse(clean);
    hide('loading');
    if(d.rejected){document.getElementById('rejectedMsg').textContent=d.reason;show('rejected');document.getElementById('btnAnalyze').style.display='block';return;}
    document.getElementById('r_res').textContent=d.resolution;
    document.getElementById('r_ratio').textContent=d.aspectRatio;
    document.getElementById('r_maxprint').textContent=d.maxPrintSizeNow;
    document.getElementById('r_qb').textContent=d.qualityScore+'/100';document.getElementById('r_qb').style.color=sc(d.qualityScore);
    document.getElementById('r_up').textContent=d.recommendedUpscale;
    document.getElementById('r_newres').textContent=d.recommendedResolution;
    document.getElementById('r_imp').textContent='+'+d.improvementPct+'%';
    document.getElementById('r_qa').textContent=Math.min(100,d.qualityScore+15)+'/100';
    document.getElementById('starsDisplay').textContent=stars(d.stars);
    document.getElementById('r_ctr').textContent=d.ctrPrediction+' CTR';document.getElementById('r_ctr').style.color=d.ctrPrediction==='High'?'#3A9E66':d.ctrPrediction==='Medium'?'#C9A84C':'#C0392B';
    document.getElementById('r_mkt').textContent=d.marketPosition;
    document.getElementById('r_etsy_exp').textContent=d.exportSettings.etsyListing;
    document.getElementById('r_print_exp').textContent=d.exportSettings.printableDownload;
    document.getElementById('r_fname').textContent=d.seoFilename;
    document.getElementById('r_finalrec').textContent=d.finalRecommendation;
    document.getElementById('r_grade').textContent=d.grade;
    document.getElementById('r_stars2').textContent=stars(d.stars);
    document.getElementById('r_imp2').textContent='+'+d.improvementPct+'%';
    document.getElementById('r_conf').textContent=d.confidenceLevel+'%';
    const eb=document.getElementById('etsyBadge');
    if(d.etsyReady){eb.textContent='✅ ETSY READY';eb.className='etsy-badge etsy-yes';}else{eb.textContent='⚠️ UPSCALE NEEDED';eb.className='etsy-badge etsy-no';}
    const sn=[['Image Quality',d.qualityScore],['Print Quality',d.printQualityScore],['Thumbnail',d.thumbnailScore],['Mobile',d.mobileScore],['Commercial',d.commercialScore],['Sharpness',d.sharpnessScore],['Detail',d.detailScore],['Conversion',d.conversionScore]];
    document.getElementById('scoresGrid').innerHTML=sn.map(([l,s])=>\`<div class="score-wrap"><div class="score-header"><span class="score-label">\${l}</span><span style="font-size:12px;font-weight:700;color:\${sc(s)}">\${s}/100</span></div><div class="score-bar-bg"><div class="score-bar" style="width:\${s}%;background:\${sc(s)}"></div></div></div>\`).join('');
    document.getElementById('printTbl').innerHTML=(d.printSizes||[]).map(r=>\`<tr><td style="color:#F0EDE6;font-weight:600;padding:6px 8px">\${r.size}</td><td style="color:#B0C0D0;font-family:monospace;padding:6px 8px;font-size:11px">\${r.pxW}×\${r.pxH}</td><td style="padding:6px 8px"><span class="\${fc(r.fit)}">\${r.fit?.includes('Perfect')?'✓':r.fit?.includes('Minor')?'⚠':'✗'} \${r.fit}</span></td></tr>\`).join('');
    document.getElementById('boosts').innerHTML=(d.conversionBoosts||[]).map(b=>\`<div style="font-size:12px;color:#B0C0D0">✓ \${b}</div>\`).join('');
    document.getElementById('risks').innerHTML=(d.conversionRisks||[]).map(r=>\`<div style="font-size:12px;color:#e07070">✗ \${r}</div>\`).join('');
    document.getElementById('bestUse').innerHTML=(d.bestUse||[]).map(u=>\`<div style="color:#B0C0D0;font-size:13px;padding:3px 0">✓ \${u}</div>\`).join('');
    const lf=[['Canvas',d.largeFormat?.canvas],['Poster',d.largeFormat?.poster],['Framed Art',d.largeFormat?.framedArt],['Large Wall',d.largeFormat?.largeWall]];
    document.getElementById('largeFmt').innerHTML=lf.map(([l,v])=>\`<div style="display:flex;justify-content:space-between;font-size:13px;padding:3px 0"><span style="color:#8A9BB0">\${l}</span><span style="color:\${v?'#3A9E66':'#C0392B'}">\${v?'✓ Yes':'✗ No'}</span></div>\`).join('');
    document.getElementById('masterGrid').innerHTML=[['Resolution',d.resolution,''],['Aspect Ratio',d.aspectRatio,''],['DPI','300 DPI recommended','rg'],['Grade',d.grade,'rg'],['Upscale',d.recommendedUpscale,'rg'],['Etsy Ready',d.etsyReady?'YES ✅':'NO ⚠️',d.etsyReady?'rgr':'rg'],['Price',d.priceSuggestion,'rgr'],['Confidence',d.confidenceLevel+'%','rgr']].map(([l,v,c])=>\`<div class="row"><span class="rl">\${l}</span><span class="rv \${c}">\${v}</span></div>\`).join('');
    show('report');
    document.getElementById('report').scrollIntoView({behavior:'smooth'});
  }catch(err){
    hide('loading');
    document.getElementById('errorBox').textContent='Error: '+err.message+'. Dobara try karein.';
    show('errorBox');
    document.getElementById('btnAnalyze').style.display='block';
  }
}
</script>
</body>
</html>`;
}
