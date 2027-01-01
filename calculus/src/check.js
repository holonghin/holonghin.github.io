// 檢查全部題目：node src/check.js（先執行 python3 src/build.py）。要連 LaTeX 一起檢查，先執行 npm install --no-save katex@0.16.11
const fs=require('fs'),path=require('path'),P=fs.readFileSync(path.join(__dirname,'../index.html'),'utf8');
const a=P.indexOf('const R=(a,b)=>'),b=P.indexOf('const hasFig='),ed=/id="edits">(.*?)<\/script>/s.exec(P)[1];
const{Q,CRS,SUM,BANK,BAKED,list,judge,okEdit,put,loc,pick,at}=new Function('matchMedia','navigator','document',P.slice(a,b)+';return{Q,CRS,SUM,BANK,BAKED,list,judge,okEdit,put,loc,pick,at}')(()=>({matches:false}),{language:'zh'},{getElementById:()=>({textContent:ed})});
let katex=null;try{katex=require('katex')}catch{}
const bad=[],C=/[\u3400-\u9fff]/,en=(s,f=loc)=>at(s||'','en',f),zh=(s,f=loc)=>at(s||'','zh',f),say=(k,m)=>bad.push(k+'：'+m);
for(const k in BAKED)if(okEdit(k,BAKED[k]))put(k,BAKED[k]);else say(k,'edits.json 的格式不對');
const math=(k,s)=>{const L=s.match(/\$\$[^$]+\$\$|(?<!\\)\$(?:\\\$|[^$])+\$/g)||[];if(/(?<!\\)\$/.test(s.replace(/\$\$[^$]+\$\$|(?<!\\)\$(?:\\\$|[^$])+\$/g,'')))say(k,'$ 沒有成對：'+s.slice(0,80));if(katex)for(const m of L)try{katex.renderToString(m.replace(/^\$+|\$+$/g,''),{strict:false})}catch(e){say(k,'LaTeX 錯誤：'+e.message.slice(0,120))}};
const both=(k,s)=>{if(C.test(en(s)))say(k,'缺少英文：'+en(s).slice(0,80));math(k,en(s));math(k,zh(s))};
for(const k in Q){const q=Q[k];if(!'ABC'.includes(q.lv))say(k,'等級要是 A、B 或 C');both(k,q.p);if(q.s)both(k,q.s);if(!q.h.length)say(k,'沒有 Hint');q.h.forEach(h=>both(k,h));(q.tb||[]).flat().forEach(c=>both(k,c));
 q.in.forEach((x,i)=>{if(C.test(en(x.l)))say(k,'作答欄標示缺少英文');(x.sel||[]).forEach(o=>{if(C.test(en(o,pick)))say(k,'選項缺少英文：'+(o.zh||o))});let ok=0;try{ok=judge(k,i,String(x.a)).ok}catch{}if(!ok)say(k,`第 ${i+1} 個作答欄的正確答案判不對：${x.a}`)})}
for(const s in CRS)for(const c in CRS[s])for(const k of CRS[s][c]){const L=list(k,s);if(L.length!==25)console.log(`提醒：${s} ${k} 有 ${L.length} 題（目標 A 10、B 10、C 5）`);if(new Set(L).size<L.length)say(k,'題號重複');if(!SUM[k])say(k,'沒有重點整理')}
console.log(`檢查了 ${Object.keys(Q).length} 題${katex?'':'（沒有安裝 katex，略過 LaTeX 檢查）'}`);if(bad.length){console.log(bad.join('\n'));process.exit(1)}console.log('沒有發現問題');
