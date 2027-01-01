// 星號、錯題本、成就。都存在 S.m：st 星號、er 錯題本、ok 曾經全對、u 看過 Hint 或簡答、got 已解鎖的成就
const EMPTY={st:{},er:{},ok:{},u:{},got:{},lg:{},fg:{},w:0,neg:0,run:0,best:0,fix:0,old:0,stub:0,days:0,day:''};
const me=()=>{const m=S.m;if(m&&m.v===1)return m;S.m={v:1,...clone(EMPTY),...(m&&typeof m==='object'?m:{})};S.m.v=1;for(const k in EMPTY)if(typeof S.m[k]!==typeof EMPTY[k]||S.m[k]===null)S.m[k]=clone(EMPTY[k]);return S.m};
const secOf=id=>id.slice(0,id.lastIndexOf('-')),cOf=id=>crs(secOf(id))??crs(secOf(id),Object.keys(SECS).find(k=>k!==S.set)),okd=id=>!!me().ok[id];
const allOf=(set,c)=>CRS[set][c].flatMap(k=>list(k,set)),nOk=()=>Object.keys(me().ok).filter(i=>Q[i]).length;
const best=A=>A.reduce((p,q)=>q[0]/q[1]>p[0]/p[1]?q:p),part=L=>[L.filter(okd).length,L.length];
const secPairs=()=>Object.keys(SECS).flatMap(s=>SECS[s].map(k=>list(k,s))),secDone=()=>new Set(Object.keys(SECS).flatMap(s=>SECS[s].filter(k=>list(k,s).every(okd)))).size;
const course=c=>()=>best(Object.keys(CRS).filter(s=>CRS[s][c]).map(s=>part(allOf(s,c)))),notes=()=>Object.values(me().er).filter(e=>e.n?.trim()).length,lv=l=>Object.keys(me().ok).filter(i=>Q[i]?.lv===l).length;
// [代號, 分類, 等級 1–3, 圖示, 名稱, 條件, 目前進度 → [做到, 需要], 是否隱藏]
const ACH=[
['first',0,1,'1','第一步|First step','答對第一題|Solve your first problem',()=>[nOk(),1]],
['n10',0,1,'10','暖身完畢|Warmed up','答對 10 題|Solve 10 problems',()=>[nOk(),10]],
['n100',0,1,'10^2','漸入佳境|Getting into it','答對 100 題|Solve 100 problems',()=>[nOk(),100]],
['n500',0,2,'500','停不下來|Cannot stop','答對 500 題|Solve 500 problems',()=>[nOk(),500]],
['n1000',0,3,'10^3','千題不倦|A thousand and counting','答對 1000 題|Solve 1000 problems',()=>[nOk(),1000]],
['sec',0,1,'\\S','整節通關|Section cleared','把任何一節的題目全部答對|Solve every problem in any section',()=>best(secPairs().map(part))],
['sec10',0,2,'10\\S','十節達成|Ten sections down','完成 10 節|Clear 10 sections',()=>[secDone(),10]],
['tour',0,1,'1\\text{–}4','全科巡禮|Grand tour','微積分 1、2、3、4 各答對至少一題|Solve at least one problem in each of Calculus 1, 2, 3 and 4',()=>[new Set(Object.keys(me().ok).filter(i=>Q[i]).map(cOf)).size,4]],
['c1',0,2,'\\lim','趨近完美|Approaching perfection','完成一個班群的微積分 1|Finish Calculus 1 for one class group',course(1)],
['c2',0,2,'\\int','積少成多|It all adds up','完成一個班群的微積分 2|Finish Calculus 2 for one class group',course(2)],
['c3',0,2,'\\nabla','最陡的那條路|The steepest path','完成一個班群的微積分 3|Finish Calculus 3 for one class group',course(3)],
['c4',0,2,'\\oint','繞一圈回來|Full circle','完成一個班群的微積分 4|Finish Calculus 4 for one class group',course(4)],
['end',0,3,'\\blacksquare','結束了？|The end?','把一個班群的微積分題目全部做完|Finish every calculus problem for one class group',()=>best(Object.keys(CRS).map(s=>part([...new Set(Object.keys(CRS[s]).flatMap(c=>allOf(s,c)))])))],
['cfirst',1,1,'C','敢碰 C 級|Brave enough','答對第一題 C 級|Solve your first level C problem',()=>[lv('C'),1]],
['c50',1,3,'C^{50}','C 級常客|Level C regular','答對 50 題 C 級|Solve 50 level C problems',()=>[lv('C'),50]],
['run10',1,2,'\\tfrac{10}{10}','一次就對|Right the first time','連續 10 題第一次作答就全對，而且沒看 Hint 和簡答|Get 10 problems in a row right on the first try, without hints or answers',()=>[me().best,10]],
['solo',1,3,'\\varnothing','全憑實力|On your own','完成一整節，而且每題都沒看 Hint 和簡答|Clear a section without opening any hint or answer',()=>best(secPairs().map(L=>[L.filter(i=>okd(i)&&!me().u[i]).length,L.length]))],
['stub',1,2,'\\to\\infty','不屈不撓|Never give up','同一題答錯至少 5 次，最後答對|Solve a problem after at least 5 wrong tries',()=>[me().stub,1]],
['w10',2,1,'\\times','繳學費|Tuition paid','累計答錯 10 次|Give 10 wrong answers',()=>[me().w,10]],
['w100',2,2,'\\times^{100}','失敗為成功之母|Failure is the mother of success','累計答錯 100 次|Give 100 wrong answers',()=>[me().w,100]],
['fix',2,1,'\\checkmark','知錯能改|Lesson learned','把錯題本裡的一題訂正到全對|Correct a problem in your mistake notebook',()=>[me().fix,1]],
['fix30',2,3,'\\checkmark^{30}','錯題剋星|Mistake hunter','訂正 30 題|Correct 30 problems',()=>[me().fix,30]],
['note',2,1,'\\because','找出原因|Know the cause','寫下第一個錯誤原因|Write down the cause of a mistake',()=>[notes(),1]],
['note20',2,2,'\\therefore','以錯為師|Taught by mistakes','寫下 20 題的錯誤原因|Write down the causes of 20 mistakes',()=>[notes(),20]],
['star',3,1,'\\star','摘下一顆星|Pick a star','第一次標記星號|Star a problem',()=>[Object.keys(me().st).length,1]],
['figs',3,1,'\\mathbb R^3','換個角度看|Another angle','打開 10 題的圖形|Open the figures of 10 problems',()=>[Object.keys(me().fg).length,10]],
['two',3,1,'x=x','雙語通|Bilingual','中文版和英文版各答對一題|Solve a problem in Chinese and another in English',()=>[Object.keys(me().lg).length,2]],
['d7',3,2,'7d','持之以恆|Keep it up','在 7 個不同的日子答對題目|Solve problems on 7 different days',()=>[me().days,7]],
['d30',3,3,'30d','習慣成自然|Second nature','在 30 個不同的日子答對題目|Solve problems on 30 different days',()=>[me().days,30]],
['old',3,2,'f^{-1}','溫故知新|Old problem, new insight','答錯的題目隔 7 天以上再答對|Solve a problem at least 7 days after getting it wrong',()=>[me().old,1]],
['neg',2,1,'-1','只差一個負號|So close','累計 10 次只錯在正負號|Miss only the sign 10 times',()=>[me().neg,10],1],
['peek',3,1,'?','先看一眼|Just a peek','第一次打開簡答|Open a short answer for the first time',()=>[me().peek?1:0,1],1],
['all',0,3,'\\text{QED}','證明完畢|Quod erat demonstrandum','解鎖其他所有成就|Unlock every other achievement',()=>[ACH.filter(a=>a[0]!=='all'&&me().got[a[0]]).length,ACH.length-1],1]];
const GRP=['進度|Progress','實力|Skill','錯誤與訂正|Mistakes and corrections','習慣與探索|Habits and discovery'],badge=(a,on)=>`<span class="bg t${a[2]}${on?' on':''}" aria-hidden="true">${K(a[3])}</span>`;
function award(quiet){ // 檢查新解鎖的成就並跳出通知
  const m=me(),N=[];for(const a of ACH)if(!m.got[a[0]]){const[h,n]=a[6]();if(h>=n&&n){m.got[a[0]]=Date.now();N.push(a)}}
  if(!N.length)return;save();quiet&&N.length>2?toast(null,N.length):N.forEach(a=>toast(a));nav();if(VIEW==='badges')view()}
const TQ=[];let tOn=0;
function toast(a,n){TQ.push([a,n]);if(!tOn)nextToast()}
function nextToast(){const x=TQ.shift();if(!x){tOn=0;return}tOn=1;const[a,n]=x;let w=$('toast');if(!w){w=document.createElement('div');w.id='toast';w.setAttribute('role','status');document.body.append(w)}
  w.innerHTML=`<button type="button" data-x="badges" class="${a?'t'+a[2]:''}">${a?badge(a,1):`<span class="bg on" aria-hidden="true">${K('+'+n)}</span>`}<span><small>${a?(a[2]===3?tt('解鎖高難度成就','Rare achievement unlocked'):tt('解鎖成就','Achievement unlocked')):tt('依照之前的作答紀錄','From your earlier work')}</small><b>${a?esc(pick(a[4])):tt(`解鎖 ${n} 個成就`,`${n} achievements unlocked`)}</b>${a?`<small>${esc(pick(a[5]))}</small>`:''}</span></button>`;
  clearTimeout(tT);tT=setTimeout(()=>{w.innerHTML='';setTimeout(nextToast,300)},a?.[2]===3?9000:5500)}
let tT=0;
// 每次對答案後記錄
function track(id){if(teach())return;const r=rec(id),m=me(),q=Q[id],bad=r.r.filter(x=>!x.ok&&['no','neg','sign','w'].includes(x.m[0])),e=m.er[id];
  if(r.r.every(x=>x.ok)){const d=new Date().toLocaleDateString('sv');if(d!==m.day){m.day=d;m.days++}m.lg[S.lang]=1;
    if(e?.t&&!e.fx){e.fx=Date.now();m.fix++;if(e.t>=5)m.stub=1;if(e.fx-e.at>=7*864e5)m.old=1}
    if(!m.ok[id]){if(!e?.t&&!m.u[id])m.best=Math.max(m.best,++m.run);m.ok[id]=1}}
  else if(bad.length){const v=q.in.map((_,i)=>r.r[i].ok?null:r.v[i]||'');if(e?.t&&!e.fx&&JSON.stringify(e.v)===JSON.stringify(v))return; // 同一個錯誤答案連按不重複計算
    m.w++;m.run=0;if(bad.some(x=>x.m[0]==='neg'))m.neg++;const o=m.er[id]??={n:'',t:0};o.t++;o.at=Date.now();o.v=v;delete o.fx}
  save();award()}
const used=(id,a)=>{if(teach())return;const m=me();m.u[id]=1;if(a)m.peek=1;award()};
function seed(){const m=me();for(const id in S.q){if(!Q[id])continue;const r=S.q[id];if(r.h||r.a)m.u[id]=1;if(!r.r?.length)continue;if(done(id))m.ok[id]=1;else if(!m.er[id]&&r.r.some(x=>x&&!x.ok&&['no','neg','sign','w'].includes(x.m?.[0])))m.er[id]={n:'',t:1,at:Date.now(),v:Q[id].in.map((_,i)=>r.r[i]?.ok?null:r.v[i]||'')}}}
// 題目卡片上的星號與錯誤原因
const STAR='<svg width="24" height="24" viewBox="0 0 24 24" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round" aria-hidden="true"><path d="M12 2.8l2.8 5.9 6.4.9-4.7 4.5 1.2 6.4L12 17.4l-5.7 3.1 1.2-6.4L2.8 9.6l6.4-.9z"/></svg>';
const noteOn=new Map;
const starBtn=id=>`<button class="sb" type="button" data-x="star" data-k="${id}">${STAR}</button>`;
const noteBox=(id,n)=>`<label class="nl"><span>${tt('錯誤原因','What went wrong')}</span><textarea data-nt="${id}" rows="2" maxlength="1000" placeholder="${tt('例如：忘記乘內層的導數','For example: forgot the inner derivative')}">${esc(n||'')}</textarea></label>`;
function marks(id,el){const m=me(),e=m.er[id],s=!!m.st[id],b=el.querySelector('.sb'),n=el.querySelector('[data-x=note]'),w=el.querySelector('.nb');if(!b)return;
  b.setAttribute('aria-pressed',s);b.title=s?tt('取消星號','Remove star'):tt('標記星號','Star this problem');b.setAttribute('aria-label',b.title);
  const open=!!e&&(noteOn.get(id)??!!e.n);n.textContent=!e?tt('加入錯題本','Add to mistakes'):open?tt('收起錯誤原因','Hide my note'):e.n?tt('看錯誤原因','Show my note'):tt('寫錯誤原因','Write what went wrong');n.setAttribute('aria-expanded',open);
  w.hidden=!open;if(open&&!w.firstChild)w.innerHTML=noteBox(id,e.n)+`<button type="button" data-x="drop" data-k="${id}">${tt('移出錯題本','Remove from mistakes')}</button>`;if(!open)w.innerHTML=''}
// 星號題目、錯題本、成就三個頁面
let VIEW='',fC=0,fS='',shown=40;
const VIEWS=['starred','mistakes','badges'];
function nav(){const m=me(),L=[['',tt('練習','Practice')],['starred',tt('星號題目','Starred')+' '+Object.keys(m.st).filter(i=>Q[i]).length],['mistakes',tt('錯題本','Mistakes')+' '+Object.keys(m.er).filter(i=>Q[i]).length],['badges',tt('成就','Achievements')+` ${ACH.filter(a=>m.got[a[0]]).length}/${ACH.length}`]];
  $('nav').setAttribute('aria-label',tt('頁面','Pages'));const w=$('nav');if(!w.firstChild)w.innerHTML=L.map(([k])=>`<button type="button" data-x="view" data-view="${k}"></button>`).join('');
  L.forEach(([k,t],i)=>{w.children[i].textContent=t;w.children[i].setAttribute('aria-pressed',k===VIEW)})} // 不重建按鈕，免得按到一半時點擊失效
const wrongTex=(id,e)=>Q[id].in.map((b,i)=>{const v=e.v?.[i];if(!v)return'';if(b.sel)return b.sel[+v]?K(label(b))+' '+esc(pickQ(b.sel[+v])):'';try{return K(label(b)+' '+tex(parse(v,vars(Q[id]),1)))}catch{return''}}).filter(Boolean).join(en()?', ':'，');
function item(id){const m=me(),e=m.er[id],q=Q[id],M0=VIEW==='mistakes',t=en()?`${secName(secOf(id))} #${q.no}`:`${secName(secOf(id))} 第 ${q.no} 題`,w=M0&&wrongTex(id,e);
  return`<li><h3>${t}</h3><p class="tag">${U().cn(cOf(id))}${en()?', ':'，'}${U().lv(q.lv)}${M0?`${en()?', ':'，'}${e.t?tt(`答錯 ${e.t} 次`,`wrong ${e.t} ${e.t>1?'times':'time'}`):tt('自己加入','added by you')}${e.fx?`${en()?', ':'，'}<b class="fx">${tt('已訂正','corrected')}</b>`:''}`:okd(id)?`${en()?', ':'，'}<b class="fx">${tt('已答對','solved')}</b>`:''}</p><p lang="en">${M(tx.p(id))}</p>${w?`<p class="wa">${tt('上次的錯誤答案：','Last wrong answer: ')}${w}</p>`:''}${M0?noteBox(id,e.n):''}<div class="act"><button type="button" class="go" data-x="goto" data-k="${id}">${M0&&!e.fx?tt('再做一次','Try again'):tt('前往這題','Go to problem')}</button><button type="button" data-x="${M0?'drop':'star'}" data-k="${id}">${M0?tt('移出錯題本','Remove from mistakes'):tt('取消星號','Remove star')}</button></div></li>`}
function view(){nav();const w=$('vw');if(!VIEW){delete document.body.dataset.view;w.innerHTML='';return}document.body.dataset.view=VIEW;$('h1').textContent=tt('微積分練習','Calculus practice');const m=me();
  if(VIEW==='badges'){const on=ACH.filter(a=>m.got[a[0]]),hid=ACH.filter(a=>a[7]&&!m.got[a[0]]).length,day=t=>new Date(t).toLocaleDateString(en()?'en-US':'zh-TW',{year:'numeric',month:'long',day:'numeric'});
    w.innerHTML=`<h2 tabindex="-1">${tt('成就','Achievements')}</h2><p>${tt(`已解鎖 ${on.length} / ${ACH.length} 個。`,`${on.length} of ${ACH.length} unlocked.`)}</p><progress max="${ACH.length}" value="${on.length}" aria-label="${tt('成就進度','Achievement progress')}"></progress>`+GRP.map((g,i)=>{const L=ACH.filter(a=>a[1]===i&&(!a[7]||m.got[a[0]]));return`<h3>${pick(g)}</h3><ul class="ach">${L.map(a=>{const t=m.got[a[0]],[h,n]=a[6]();return`<li class="${t?'on':''}">${badge(a,t)}<div><b>${esc(pick(a[4]))}</b><p>${esc(pick(a[5]))}</p>${t?`<small>${tt(`${day(t)} 解鎖`,`Unlocked ${day(t)}`)}</small>`:n>1?`<progress max="${n}" value="${Math.min(h,n)}" aria-label="${esc(pick(a[4]))}"></progress><small>${Math.min(h,n)} / ${n}</small>`:`<small>${tt('還沒解鎖','Locked')}</small>`}</div></li>`}).join('')}</ul>`}).join('')+(hid?`<p class="hid">${tt(`還有 ${hid} 個隱藏成就，解鎖後才會出現。`,`${hid} hidden ${hid>1?'achievements appear':'achievement appears'} here once unlocked.`)}</p>`:'');return}
  const M0=VIEW==='mistakes',ord=Object.fromEntries(Object.keys(Q).map((k,i)=>[k,i])),all=Object.keys(M0?m.er:m.st).filter(i=>Q[i]),fx=i=>M0?!!m.er[i].fx:okd(i),L=all.filter(i=>(!fC||cOf(i)===fC)&&(!fS||(fS==='y')===fx(i))).sort((a,b)=>M0?(fx(a)-fx(b)||(m.er[b].at||0)-(m.er[a].at||0)):ord[a]-ord[b]);
  const sel=(id,l,O,v)=>`<label>${l}<select data-vf="${id}">${O.map(([k,t])=>`<option value="${k}" ${String(k)===String(v)?'selected':''}>${t}</option>`).join('')}</select></label>`;
  w.innerHTML=`<h2 tabindex="-1">${M0?tt('錯題本','Mistake notebook'):tt('星號題目','Starred problems')}</h2><p>${M0?tt('答錯的題目會自動放進來，也可以在題目下方按「加入錯題本」。','Problems you get wrong are added automatically. You can also add one from the button below it.'):tt('按題號旁的星號，題目就會出現在這裡。','Press the star beside a problem number to keep it here.')}</p>`+(all.length?`<div class="flt">${sel('c',tt('課程','Course'),[[0,tt('全部','All')],...[1,2,3,4].map(c=>[c,U().cn(c)])],fC)}${sel('s',tt('狀態','Status'),[['',tt('全部','All')],['n',M0?tt('還沒訂正','Not corrected'):tt('還沒答對','Not solved')],['y',M0?tt('已訂正','Corrected'):tt('已答對','Solved')]],fS)}</div>`:'')+
   (L.length?`<ul class="its">${L.slice(0,shown).map(item).join('')}</ul>${L.length>shown?`<button type="button" data-x="more">${tt(`再顯示 40 題（共 ${L.length} 題）`,`Show 40 more (${L.length} in total)`)}</button>`:''}`:`<p class="box">${all.length?tt('沒有符合條件的題目。','No problems match.'):M0?tt('目前沒有錯題。','No mistakes yet.'):tt('還沒有標記星號的題目。','No starred problems yet.')}</p>`)}
const hash=()=>history.replaceState(null,'',VIEW?'#'+VIEW:`#${S.set}/s${S.sec.replace('.','-')}`);
function show(v){if(blocked())return;VIEW=v;shown=40;cur=null;pad();hash();if(v)view();else draw();scrollTo(0,0);(v?$('vw').querySelector('h2'):$('nav').querySelector('[aria-pressed=true]')).focus({preventScroll:true})}
function jump(id){if(blocked())return;const s=secOf(id),fits=c=>SECS[c].includes(s)&&list(s,c).includes(id);if(!fits(S.set))S.set=Object.keys(SECS).find(fits)||S.set;S.sec=s;VIEW='';go();const a=$('q'+id);if(!a)return;a.scrollIntoView();if(!TOUCH)a.querySelector('math-field,select')?.focus({preventScroll:true})}
function xClick(b){const k=b.dataset.k||b.closest('article')?.dataset.q,m=me(),x=b.dataset.x;
  if(x==='view')return show(b.dataset.view);if(x==='badges'){clearTimeout(tT);$('toast').innerHTML='';setTimeout(nextToast,300);return show('badges')}
  if(x==='goto')return jump(k);if(x==='more'){const y=scrollY;shown+=40;view();scrollTo(0,y);return}
  if(x==='star'){if(m.st[k])delete m.st[k];else m.st[k]=Date.now()}
  if(x==='note'){if(!m.er[k]){m.er[k]={n:'',t:0,at:Date.now()};noteOn.set(k,true)}else noteOn.set(k,b.getAttribute('aria-expanded')!=='true')}
  if(x==='drop'){if(m.er[k]?.n?.trim()&&!b.dataset.sure){b.dataset.sure=1;b.textContent=tt('再按一次就刪除這則筆記','Press again to delete the note');return}delete m.er[k];noteOn.delete(k)}
  save();if(VIEW){const L=[...document.querySelectorAll('.its>li')],i=L.indexOf(b.closest('li')),y=scrollY;view();scrollTo(0,y);const N=document.querySelectorAll('.its>li');(N[Math.min(i,N.length-1)]?.querySelector('.go')||$('vw').querySelector('h2')).focus({preventScroll:true})}
  else{paint(k);tree();nav();if(x==='note'&&noteOn.get(k))$('q'+k).querySelector('.nb textarea').focus();if(x==='drop')$('q'+k).querySelector('[data-x=note]').focus()}
  if(!teach())award()}
document.addEventListener('input',e=>{const k=e.target.dataset?.nt;if(k&&me().er[k]){me().er[k].n=e.target.value;if(e.target.value)noteOn.set(k,true);save()}});
document.addEventListener('change',e=>{const d=e.target.dataset||{};if(d.nt&&!teach())award();if(d.vf){if(d.vf==='c')fC=+e.target.value;else fS=e.target.value;shown=40;view();$('vw').querySelector(`[data-vf=${d.vf}]`).focus()}});
