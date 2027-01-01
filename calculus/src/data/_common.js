// 題庫共用工具。文字用 [[中文|English]] 標示雙語，$...$ 是 LaTeX。
// 每題：[題號, 等級, 題目, 可用變數, 作答欄, 提示, 其他]
//   作答欄：[標籤, 正解, 單位] 為輸入題；[標籤, 選項編號, 選項清單] 為選擇題。標籤空白時顯示「答案」。
//   其他：c 只給某班群（5 或 10）、s 自訂簡答、tol 相對誤差、tb 表格
const r=String.raw,BANK={};
const D=(sec,title,items)=>{BANK[sec]={title,items:items.map(([no,lv,p,v,ins,h,o={}])=>({no:String(no),lv,p,v,in:ins.map(([l,a,x,tol])=>Array.isArray(x)?{l,a:String(a),sel:x}:{l,a:String(a),u:x||'',tol}),h:h||[],...(sec.startsWith('11.')&&/\bn\b/.test(v)?{env:nEnv(v)}:{}),...o}))}};
const nEnv=v=>()=>Object.fromEntries(v.split(' ').map(k=>[k,k==='n'?1+Math.floor(R(0,6)):R(.4,1.9)]));
const T=s=>`\\text{[[${s}]]}`;
const EV=(m,z='')=>`[[計算積分|Evaluate the integral]]${z} $$${m}$$`;
const SURF=['橢球面|ellipsoid','橢圓拋物面|elliptic paraboloid','雙曲拋物面|hyperbolic paraboloid','錐面|cone','單葉雙曲面|hyperboloid of one sheet','雙葉雙曲面|hyperboloid of two sheets','柱面|cylinder'];
const AX=['x 軸|x-axis','y 軸|y-axis','z 軸|z-axis'],CL=['局部極大|local maximum','局部極小|local minimum','鞍點|saddle point','無法判定|cannot tell'];
const DIRN=['順時針|clockwise','逆時針|counterclockwise'],EX=['存在|exists','不存在|does not exist'],YN=['是|yes','否|no'];
const TY=T('曲面種類|Surface'),AL=T('對稱軸|Axis'),MX=T('最大值|Maximum'),MN=T('最小值|Minimum');
// 微積分 4 用。第 11 章的變數 n 一律取正整數檢查
const CV=['收斂|converges','發散|diverges'],AB=['絕對收斂|absolutely convergent','條件收斂|conditionally convergent','發散|divergent'],INC=['兩端都不含|neither endpoint','只含左端點|left endpoint only','只含右端點|right endpoint only','兩端都含|both endpoints'],CO=['是保守場|conservative','不是保守場|not conservative'];
const TC=T('斂散性|Behavior'),TI=T('含端點|Endpoints included'),TL=T('左端點|Left endpoint'),TR=T('右端點|Right endpoint'),TN=T('第 n 項|nth term'),TS4=T('和|Sum');
const SG=(f,a='n=1')=>r`\displaystyle\sum_{${a}}^{\infty}${f}`;
// 微積分 1、2 用的題目產生器。CHK 只在驗算時存在
const CK=(...a)=>{if(globalThis.CHK)globalThis.CHK.push(a)},IP=a=>Array.isArray(a)?a:[['',a]],HA=h=>Array.isArray(h)?h:[h];
const Lm=(no,lv,a,f,ans,h,o={})=>{const{v='x',...z}=o,p=/[a-z]/.test(a.replace(/\\[a-z]+/g,''))?a.match(/[a-z]/g).join(' '):'';CK('lim',no,a,f,v,ans);return[no,lv,r`[[求極限|Find the limit]] $$\lim_{${v}\to ${a}}${f}$$`,z.vs??p,IP(ans),HA(h),z]};
const Df=(no,lv,f,ans,h,o={})=>{const{v='x',l='y',...z}=o;CK('der',no,f,v,ans);return[no,lv,r`[[求導函數|Find the derivative]] $${l}'$[[：|:]] $$${l}=${f}$$`,z.vs??v,IP(ans),HA(h),z]};
const In=(no,lv,f,ans,h,o={})=>{const{v='x',...z}=o;CK('int',no,f,v,ans);return[no,lv,r`[[求不定積分|Evaluate the integral]] $$\int ${f}\,d${v}$$`,z.vs??v,[['',ans,'$+\\,C$']],HA(h),z]};
const Di=(no,lv,a,b,f,ans,h,o={})=>{const{v='x',...z}=o;CK('def',no,f,v,ans,a,b);return[no,lv,r`[[求定積分|Evaluate the integral]] $$\int_{${a}}^{${b}}${f}\,d${v}$$`,z.vs??'',IP(ans),HA(h),z]};
const Tg=(no,lv,f,p,ans,h,o={})=>{CK('tan',no,f,p,ans);return[no,lv,r`[[求曲線 $y=${f}$ 在點 $${p}$ 的切線方程式。|Find an equation of the tangent line to $y=${f}$ at $${p}$.]]`,'x',[['y',ans]],HA(h),o]};
// 隱函數題的檢查點要落在曲線 F(x,y)=0 上
const onC=(F,a,b,c,d)=>()=>{for(let k=0;k<200;k++){const x=R(a,b);let s=c;const u=F(x,s);for(let i=1;i<=40;i++){let t=c+(d-c)*i/40;if(u*F(x,t)<0){for(let j=0;j<60;j++){const m=(s+t)/2;if(u*F(x,m)<0)t=m;else s=m}return{x,y:s}}s=t}}return{x:NaN,y:NaN}};
const env=(o)=>()=>Object.fromEntries(Object.entries(o).map(([k,[a,b]])=>[k,R(a,b)]));
const HC='[[乘上共軛根式。|Multiply by the conjugate.]]',HF='[[先因式分解再約分。|Factor, then cancel.]]',HP='[[用乘法法則。|Use the Product Rule.]]',HQ='[[用除法法則。|Use the Quotient Rule.]]',HR='[[用連鎖律，由外往內微分。|Use the Chain Rule, working from the outside in.]]',HI='[[兩邊對 $x$ 微分，$y$ 是 $x$ 的函數。|Differentiate both sides with respect to $x$, treating $y$ as a function of $x$.]]',HL='[[兩邊取 $\\ln$ 再微分。|Take $\\ln$ of both sides, then differentiate.]]',HD='[[分子、分母同除以最高次項。|Divide top and bottom by the highest power.]]',HO='[[檢查型式是不是 $\\frac00$ 或 $\\frac\\infty\\infty$，再用 l’Hospital 法則。|Check that the form is $\\frac00$ or $\\frac\\infty\\infty$, then use l’Hospital’s Rule.]]';
const LF=T('左極限|Left limit'),RG=T('右極限|Right limit'),TT=T('雙邊極限|Two-sided limit'),SL=T('斜率|Slope'),TT2=T('切線|Tangent')+' y',NN=T('法線|Normal')+' y';
const UU=u=>r`[[令 $u=${u}$。|Let $u=${u}$.]]`;
const UV=(u,v)=>r`$u=${u},\ dv=${v}$`,tv={v:r`\theta`,vs:'theta'};
// 在已有的節後面加題
const M2=(sec,items)=>{const o=BANK[sec];D(sec,o.title,items);BANK[sec].items=[...o.items,...BANK[sec].items]};
const q1=(no,lv,p,v,a,h,o)=>[no,lv,p,v,Array.isArray(a)?a:[['',a]],HA(h),o];
const EP=(no,lv,s,ans,h,o)=>[no,lv,r`[[要用 $\varepsilon$–$\delta$ 定義證明 $${s}$。用 $\varepsilon$ 寫出最大可用的 $\delta$。|To prove $${s}$ from the $\varepsilon$–$\delta$ definition, write the largest $\delta$ that works in terms of $\varepsilon$.]]`,'epsilon',[[r`\delta`,ans]],HA(h),o];
