const TS=s=>r`[[三角代換：令 $${s}$。|Trigonometric substitution: let $${s}$.]]`,PF=(...a)=>[r`[[拆成部分分式。|Use partial fractions.]]`,...a];
const IM=(no,lv,a,b,f,ans,h,v='x')=>{CK('def',no,f,v,ans,a,b);return[no,lv,r`[[判斷瑕積分的斂散性，收斂時求值：|Determine whether the integral converges, and evaluate it if it does:]] $$\int_{${a}}^{${b}}${f}\,d${v}$$`,'',ans===null?[[TC,1,CV]]:[[TC,0,CV],[T('值|Value'),ans]],HA(h)]},LI=r`[[改寫成 $\lim_{t\to\infty}$ 的定積分。|Write it as a limit $\lim_{t\to\infty}$ of proper integrals.]]`;
const VO=(no,lv,c,ax,ans,h,o={})=>[no,lv,r`[[把 $${c}$ 圍成的區域繞${ax.split('|')[0]}旋轉，求體積。|Find the volume of the solid obtained by rotating the region bounded by $${c}$ about ${ax.split('|')[1]}.]]`,o.v||'',[['V',ans]],HA(h),o],xa=' x 軸|the x-axis',ya=' y 軸|the y-axis',DK=r`$V=\int\pi R^2\,dx$`,WS=r`$V=\int\pi(R^2-r^2)$`,LN=l=>r`直線 $${l}$ |the line $${l}$`;
const AB2=(no,lv,c,ans,h,o={})=>[no,lv,r`[[求下列曲線圍成的區域面積：|Find the area of the region enclosed by]] $${c}$`,'',[[T('面積|Area'),ans]],HA(h),o],TB=r`[[面積是（上減下）的積分。|The area is the integral of top minus bottom.]]`,RL=r`[[對 $y$ 積分，用右減左。|Integrate with respect to $y$, right minus left.]]`;
const LE=(no,lv,c,I,ans,h=r`$L=\displaystyle\int_a^b\sqrt{1+(y')^2}\,dx$`,o={})=>[no,lv,r`[[求曲線 $${c}$，$${I}$ 的長度。|Find the exact length of $${c}$, $${I}$.]]`,'',[['L',ans]],HA(h),o],PQ=r`[[根號內是完全平方。|The expression under the root is a perfect square.]]`;
const CSU=T('消費者剩餘|Consumer surplus'),PSU=T('生產者剩餘|Producer surplus'),TSU=T('總剩餘|Total surplus'),GN=T('吉尼係數|Gini index'),HCS=r`$CS=\displaystyle\int_0^X[p(x)-P]\,dx$`,HPS=r`$PS=\displaystyle\int_0^X[P-p_S(x)]\,dx$`,HGI=r`$G=1-2\displaystyle\int_0^1L(x)\,dx$`;
const NM=r`[[用計算機或標準常態表，令 $z=\dfrac{x-\mu}\sigma$。|Use a calculator or a normal table with $z=\dfrac{x-\mu}\sigma$.]]`,EXd=r`$f(t)=\dfrac1\mu e^{-t/\mu},\ t\ge0$`;
const SH2=r`$V=\int2\pi x\,f(x)\,dx$`;
M2('7.1',[
In(23,'B',r`e^{2\theta}\sin3\theta`,'e^(2theta)(2sin(3theta)-3cos(3theta))/13','[[分部積分兩次，再解出原積分。|Integrate by parts twice, then solve for the integral.]]',{v:r`\theta`,vs:'theta'}),
In(26,'B',r`(\arcsin x)^2`,'x arcsin(x)^2+2sqrt(1-x^2)arcsin(x)-2x',UV(r`(\arcsin x)^2`,'dx'),{env:env({x:[-.95,.95]})}),
Di(36,'B',1,r`\sqrt3`,r`\arctan\frac1x`,'sqrt(3)pi/6-pi/4+ln(2)/2',[UV(r`\arctan\frac1x`,'dx'),r`$\left(\arctan\frac1x\right)'=-\dfrac1{1+x^2}$`]),
Di(39,'B',0,r`\pi/3`,r`\sin x\ln(\cos x)`,'ln(2)/2-1/2',[UU(r`\cos x`),r`$\int\ln u\,du=u\ln u-u+C$`]),
In(44,'B',r`\cos(\ln x)`,'x(cos(ln(x))+sin(ln(x)))/2',[UU(r`\ln x`),r`$\int e^u\cos u\,du$`]),
VO(67,'C',r`y=\cos\frac{\pi x}2,\ y=0,\ 0\le x\le1`,ya,'4-8/pi',[SH2,UV('x',r`\cos\frac{\pi x}2\,dx`)]),
q1('P3','C',r`[[設 $I_n=\displaystyle\int_1^e(\ln x)^n\,dx$。(a) 寫出 $I_n=e-c\,I_{n-1}$ 的 $c$。(b) 求 $I_3$。|Let $I_n=\displaystyle\int_1^e(\ln x)^n\,dx$. (a) Find $c$ in $I_n=e-c\,I_{n-1}$. (b) Find $I_3$.]]`,'n',[['c','n'],['I_3','6-2e']],[UV(r`(\ln x)^n`,'dx'),'$I_0=e-1$'])
]);
M2('7.2',[
In(13,'B',r`\sqrt{\cos\theta}\sin^3\theta`,'2/7cos(theta)^(7/2)-2/3cos(theta)^(3/2)',[UU(r`\cos\theta`),r`$\sin^2\theta=1-\cos^2\theta$`],{v:r`\theta`,vs:'theta',env:env({theta:[-1.4,1.4]})}),
In(28,'B',r`\tan^5x\sec^3x`,'sec(x)^7/7-2sec(x)^5/5+sec(x)^3/3',[UU(r`\sec x`),r`$\tan^4x=(\sec^2x-1)^2$`]),
Di(35,'B',0,r`\pi/4`,r`\frac{\sin^3x}{\cos x}`,'ln(2)/2-1/4',UU(r`\cos x`)),
Di(45,'B',0,r`\pi/2`,r`\cos5t\cos10t`,'1/15',r`$\cos A\cos B=\frac12[\cos(A-B)+\cos(A+B)]$`,{v:'t'}),
In(51,'B',r`t\sin^2t`,'t^2/4-t sin(2t)/4-cos(2t)/8',[r`$\sin^2t=\frac{1-\cos2t}2$`,'[[再用分部積分。|Then integrate by parts.]]'],{v:'t'}),
VO(72,'C',r`y=\sec x,\ y=\cos x,\ 0\le x\le\frac\pi3`,LN('y=-1'),'pi(2ln(2+sqrt3)-pi/6-sqrt(3)/8)',r`$V=\displaystyle\int\pi\left[(1+\sec x)^2-(1+\cos x)^2\right]dx$`),
Di('P1','C',0,r`\pi`,r`\sqrt{1-\sin x}`,'4sqrt2-4',[r`$1-\sin x=\left(\cos\frac x2-\sin\frac x2\right)^2$`,r`[[在 $x=\frac\pi2$ 變號。|The sign changes at $x=\frac\pi2$.]]`])
]);
M2('7.3',[
q1(21,'B',r`[[設 $a>0$，求|For $a>0$, evaluate]] $$\int_0^ax^2\sqrt{a^2-x^2}\,dx$$`,'a',[['','pi a^4/16']],[TS(r`x=a\sin\theta`),r`$\sin^2\theta\cos^2\theta=\frac14\sin^22\theta$`]),
Di(27,'B',0,'0.6',r`\frac{x^2}{\sqrt{9-25x^2}}`,'9pi/500',TS(r`5x=3\sin\theta`)),
Di(28,'B',0,1,r`\sqrt{x^2+1}`,'(sqrt2+ln(1+sqrt2))/2',[TS(r`x=\tan\theta`),r`$\int\sec^3\theta\,d\theta=\frac12(\sec\theta\tan\theta+\ln|\sec\theta+\tan\theta|)+C$`]),
In(33,'B',r`\sqrt{x^2+2x}`,'(x+1)sqrt(x^2+2x)/2-ln(abs(x+1+sqrt(x^2+2x)))/2',['$x^2+2x=(x+1)^2-1$',TS(r`x+1=\sec\theta`)],{env:env({x:[.2,3]})}),
In(35,'B',r`x\sqrt{1-x^4}`,'arcsin(x^2)/4+x^2sqrt(1-x^4)/4',[UU('x^2'),TS(r`u=\sin\theta`)],{env:env({x:[-.95,.95]})}),
In(34,'C',r`\frac{x^2+1}{(x^2-2x+2)^2}`,'3/2arctan(x-1)+(x-3)/(2(x^2-2x+2))',['$x^2-2x+2=(x-1)^2+1$',TS(r`x-1=\tan\theta`)]),
q1(50,'C',r`[[直徑 10 m 的圓柱形水槽橫放，圓形截面是鉛直的。水深 7 m 時，用了總容量的百分之幾？|A cylindrical tank with diameter 10 m is mounted so that its circular cross-sections are vertical. If the water is 7 m deep, what percentage of the total capacity is used?]]`,'',[['','100(1-(25arccos(0.4)-2sqrt21)/(25pi))','%']],[r`[[沒有水的部分面積是|The empty part has area]] $2\displaystyle\int_2^5\sqrt{25-y^2}\,dy$`,TS(r`y=5\sin\theta`)],{tol:.002})
]);
M2('7.4',[
In(22,'B',r`\frac{3x^2+12x-20}{x^4-8x^2+16}`,'ln(abs(x-2))-1/(x-2)-ln(abs(x+2))+2/(x+2)',PF('$x^4-8x^2+16=(x-2)^2(x+2)^2$')),
In(24,'B',r`\frac{3x^2-x+8}{x^3+4x}`,'2ln(abs(x))+ln(x^2+4)/2-arctan(x/2)/2',PF(r`$\dfrac Ax+\dfrac{Bx+C}{x^2+4}$`)),
In(29,'B',r`\frac{x^3+4x+3}{x^4+5x^2+4}`,'ln(x^2+1)/2+arctan(x)-arctan(x/2)/2',PF('$x^4+5x^2+4=(x^2+1)(x^2+4)$')),
Di(32,'B',0,1,r`\frac x{x^2+4x+13}`,'ln(18/13)/2-pi/6+2/3arctan(2/3)',r`$x=\frac12(2x+4)-2$`),
Di(44,'B',0,1,r`\frac1{1+\sqrt[3]x}`,'3ln(2)-3/2',[UU(r`\sqrt[3]x`),r`$dx=3u^2\,du$`]),
Di(66,'C',r`\pi/3`,r`\pi/2`,r`\frac1{1+\sin x-\cos x}`,'ln((1+sqrt3)/2)',[r`[[令|Let]] $t=\tan\dfrac x2$`,r`$\sin x=\dfrac{2t}{1+t^2},\ \cos x=\dfrac{1-t^2}{1+t^2},\ dx=\dfrac{2\,dt}{1+t^2}$`]),
q1(70,'C',r`[[把 $y=\dfrac1{x^2+3x+2}$ 在 $0\le x\le1$ 下的區域旋轉，求 (a) 繞 $x$ 軸，(b) 繞 $y$ 軸的體積。|The region under $y=\dfrac1{x^2+3x+2}$, $0\le x\le1$, is rotated. Find the volume about (a) the $x$-axis, (b) the $y$-axis.]]`,'',[[r`\text{(a)}`,'pi(2/3+2ln(3/4))'],[r`\text{(b)}`,'2pi ln(9/8)']],[r`$\dfrac1{x^2+3x+2}=\dfrac1{x+1}-\dfrac1{x+2}$`,'[[(a) 圓盤，(b) 圓柱殼。|(a) Disks, (b) shells.]]'])
]);
M2('7.5',[
In(22,'B',r`\ln(1+x^2)`,'x ln(1+x^2)-2x+2arctan(x)',UV(r`\ln(1+x^2)`,'dx')),
Di(31,'B',0,1,r`(1+\sqrt x)^8`,'4097/45',[UU(r`1+\sqrt x`),'$dx=2(u-1)\\,du$']),
Di(34,'B',0,1,r`\frac{3x^2+1}{x^3+x^2+x+1}`,'5/2ln(2)-pi/4',PF('$x^3+x^2+x+1=(x+1)(x^2+1)$')),
In(47,'B',r`\frac{\sec\theta\tan\theta}{\sec^2\theta-\sec\theta}`,'ln(abs(1-cos(theta)))',[UU(r`\sec\theta`),PF()[0]],{v:r`\theta`,vs:'theta'}),
In(51,'B',r`\frac{\sqrt x}{1+x^3}`,'2/3arctan(x^(3/2))',UU('x^{3/2}')),
In(66,'C',r`\frac{x\ln x}{\sqrt{x^2-1}}`,'sqrt(x^2-1)ln(x)-sqrt(x^2-1)+arctan(sqrt(x^2-1))',[UV(r`\ln x`,r`\dfrac x{\sqrt{x^2-1}}dx`),TS(r`x=\sec\theta`)],{env:env({x:[1.1,4]})}),
Di('P1','C',0,r`\pi/4`,r`\ln(1+\tan x)`,'pi ln(2)/8',[UU(r`\frac\pi4-x`),r`$1+\tan\left(\frac\pi4-x\right)=\dfrac2{1+\tan x}$`])
]);
M2('7.8',[
IM(26,'B',2,r`\infty`,r`\frac1{v^2+2v-3}`,'ln(5)/4',PF('$v^2+2v-3=(v+3)(v-1)$'),'v'),
IM(33,'B',0,r`\infty`,r`e^{-\sqrt y}`,'2',[UU(r`\sqrt y`),'[[再用分部積分。|Then integrate by parts.]]'],'y'),
IM(34,'B',1,r`\infty`,r`\frac1{\sqrt x+x\sqrt x}`,'pi/2',UU(r`\sqrt x`)),
IM(38,'B',-1,2,r`\frac x{(x+1)^2}`,null,r`[[瑕點在 $x=-1$，|There is an infinite discontinuity at $-1$, and]] $\dfrac x{(x+1)^2}=\dfrac1{x+1}-\dfrac1{(x+1)^2}$`),
IM(47,'B',-1,0,r`\frac{e^{1/x}}{x^3}`,'-2/e',[UU('1/x'),r`$u\to-\infty$[[ 當| as ]]$x\to0^-$`]),
q1('P3','C',r`[[$\displaystyle\int_0^1x^p\ln x\,dx$ 在 $p>K$ 時收斂。求 $K$，以及收斂時的值（用 $p$ 表示）。|$\displaystyle\int_0^1x^p\ln x\,dx$ converges for $p>K$. Find $K$ and the value in terms of $p$ when it converges.]]`,'p',[['K','-1'],[T('值|Value'),'-1/(p+1)^2']],[UV(r`\ln x`,'x^p\\,dx'),r`[[$q>0$ 時 $\lim_{t\to0^+}t^q\ln t=0$。|$\lim_{t\to0^+}t^q\ln t=0$ for $q>0$.]]`],{env:env({p:[-.7,3]})}),
q1('P4','C',r`[[求使積分收斂的常數 $C$，以及這時的積分值。|Find the constant $C$ for which the integral converges, and its value then.]] $$\int_1^\infty\left(\frac x{x^2+1}-\frac C{3x+1}\right)dx$$`,'',[['C','3'],[T('值|Value'),'3/2ln(2)-ln(3)']],r`$\ln\dfrac{\sqrt{x^2+1}}{(3x+1)^{C/3}}$[[ 在 $x\to\infty$ 時要有有限的極限。| needs a finite limit as $x\to\infty$.]]`)
]);
M2('8.1',[
LE(20,'B',r`y=3+\frac12\cosh2x`,r`0\le x\le1`,'(e^2-e^(-2))/4',r`$1+\sinh^22x=\cosh^22x$`),
q1(22,'B',r`[[求曲線 $y=\sqrt{x-x^2}+\arcsin\sqrt x$ 的全長。|Find the exact length of the curve $y=\sqrt{x-x^2}+\arcsin\sqrt x$.]]`,'',[['L','2']],[r`[[定義域是 $0\le x\le1$。|The domain is $0\le x\le1$.]]`,r`$y'=\sqrt{\dfrac{1-x}x}$`]),
LE(25,'B',r`y=\frac12x^2`,r`-1\le x\le1`,'sqrt2+ln(1+sqrt2)',[r`$L=2\displaystyle\int_0^1\sqrt{1+x^2}\,dx$`,TS(r`x=\tan\theta`)]),
q1(26,'B',r`[[求曲線 $x^2=(y-4)^3$ 從 $P(1,5)$ 到 $Q(8,8)$ 的長度。|Find the length of the arc of $x^2=(y-4)^3$ from $P(1,5)$ to $Q(8,8)$.]]`,'',[['L','(80sqrt10-13sqrt13)/27']],r`$x=(y-4)^{3/2},\ L=\displaystyle\int_5^8\sqrt{1+(dx/dy)^2}\,dy$`),
q1(45,'B',r`[[老鷹在 180 m 高處以 15 m/s 飛行時掉落獵物，獵物的路徑是 $y=180-\dfrac{x^2}{45}$，直到落地。求獵物走過的距離。|A hawk flying at 15 m/s at an altitude of 180 m drops its prey, whose path is $y=180-\dfrac{x^2}{45}$ until it hits the ground. Find the distance traveled by the prey.]]`,'',[['L','45sqrt(17)+45/4ln(4+sqrt17)','m']],[r`[[落地時 $x=90$。|It lands at $x=90$.]]`,r`[[令 $u=\frac{2x}{45}$。|Let $u=\frac{2x}{45}$.]]`],{tol:.002}),
q1(42,'C',r`[[求曲線 $y=\ln(\sin x)$（$0<x<\pi$）以 $\left(\frac\pi2,0\right)$ 為起點的弧長函數 $s(x)$。|Find the arc length function $s(x)$ for $y=\ln(\sin x)$, $0<x<\pi$, with starting point $\left(\frac\pi2,0\right)$.]]`,'x',[['s(x)','ln(tan(x/2))']],[r`$s(x)=\displaystyle\int_{\pi/2}^x\csc t\,dt$`,r`$\int\csc t\,dt=\ln|\csc t-\cot t|+C$`],{env:env({x:[.3,2.8]})}),
q1(44,'C',r`[[遞增函數 $f$ 的弧長函數是 $s(x)=\displaystyle\int_0^x\sqrt{3t+5}\,dt$，$y$ 截距是 2。(a) 求 $f(x)$。(b) 沿曲線從 $y$ 截距走 3 單位時的 $x$ 座標是多少？|The arc length function of an increasing function $f$ is $s(x)=\displaystyle\int_0^x\sqrt{3t+5}\,dt$, and $f$ has $y$-intercept 2. (a) Find $f(x)$. (b) Find the $x$-coordinate of the point 3 units along the curve from the $y$-intercept.]]`,'x',[['f(x)','2/9(3x+4)^(3/2)+2/9'],['x','((13.5+5^1.5)^(2/3)-5)/3','',.002]],[r`$1+[f'(x)]^2=3x+5$`,r`$s(x)=\frac29\left[(3x+5)^{3/2}-5^{3/2}\right]=3$`])
]);
M2('8.4',[
q1(5,'B',r`[[微波爐的需求函數是 $p(x)=870e^{-0.03x}$，$x$ 以千台計。求銷量 45,000 台時的消費者剩餘（千元）。|The demand function for a microwave oven is $p(x)=870e^{-0.03x}$, with $x$ in thousands. Find the consumer surplus, in thousands of dollars, when the sales level is 45,000.]]`,'',[[CSU,'29000(1-e^(-1.35))-39150e^(-1.35)']],HCS,{tol:.002}),
q1(16,'B',r`[[收益以每年 $f(t)=9000\sqrt{1+2t}$ 元流入公司，$t$ 以年計。求前四年的總收益。|Revenue flows into a company at $f(t)=9000\sqrt{1+2t}$ dollars per year, $t$ in years. Find the total revenue in the first four years.]]`,'',[['','78000']],UU('1+2t')),
q1(18,'B',r`[[收入以每年 $f(t)=8000e^{0.04t}$ 元連續流入 6 年，年利率 6.2% 連續複利。求這筆收入流的現值。|Income flows in at $f(t)=8000e^{0.04t}$ dollars per year for 6 years, with interest at 6.2% compounded continuously. Find the present value of this income stream.]]`,'',[['','8000(1-e^(-0.132))/0.022']],r`$\displaystyle\int_0^Tf(t)e^{-rt}dt$`,{tol:.002}),
q1('P6','B',r`[[Lorenz 曲線 $L(x)=ax^2+(1-a)x$ 的吉尼係數是 0.3。(a) 求 $a$。(b) 最窮的 20% 人口占總收入的比例是多少？|The Lorenz curve $L(x)=ax^2+(1-a)x$ has Gini index 0.3. (a) Find $a$. (b) What fraction of total income goes to the poorest 20%?]]`,'',[['a','0.9'],[r`\text{(b)}`,'0.056']],HGI),
q1('P7','B',r`[[需求 $p=100-2q$，供給 $p=10+q$。政府對每單位課稅 15。求課稅後的成交量、稅收，以及總剩餘的無謂損失。|Demand is $p=100-2q$ and supply is $p=10+q$. A tax of 15 per unit is imposed. Find the quantity sold, the tax revenue, and the deadweight loss of total surplus.]]`,'',[['q','25'],[T('稅收|Tax revenue'),'375'],[T('無謂損失|Deadweight loss'),'37.5']],[r`$100-2q=10+q+15$`,r`$\displaystyle\int_{25}^{30}(90-3q)\,dq$`]),
q1('P8','C',r`[[需求 $p=120-2q$，邊際成本 $MC=20+q$。獨占廠商選擇利潤最大的產量。求 (a) 產量與價格，(b) 消費者剩餘，(c) 與完全競爭（價格等於邊際成本）相比，總剩餘少了多少。|Demand is $p=120-2q$ and marginal cost is $MC=20+q$. A monopolist chooses the output that maximizes profit. Find (a) the output and price, (b) the consumer surplus, (c) the loss of total surplus compared with perfect competition, where price equals marginal cost.]]`,'',[['q','20'],['p','80'],[CSU,'400'],[T('損失|Loss'),'800/3']],[r`$MR=120-4q$`,r`$\displaystyle\int_{20}^{100/3}(100-3q)\,dq$`]),
q1('P9','C',r`[[一項資產 $t$ 年後每年帶來 $20+2t$ 萬元的連續收入，持續到永遠，利率 5% 連續複利。(a) 求現值（萬元）。(b) 利率改為 10% 時，現值是多少？|An asset yields a continuous income of $20+2t$ thousand dollars per year, forever, and interest is 5% compounded continuously. (a) Find the present value in thousands. (b) What is it if the rate is 10%?]]`,'',[[r`\text{(a)}`,'1200'],[r`\text{(b)}`,'400']],[r`$\displaystyle\int_0^\infty(20+2t)e^{-rt}dt=\frac{20}r+\frac2{r^2}$`])
]);
M2('8.5',[
q1(12,'B',r`[[鏈球菌喉炎從感染到出現症狀的時間 $T$（小時）密度約為 $f(t)=\dfrac1{15676}t^2e^{-0.05t}$（$0\le t\le150$），其他為 0。求 (a) 48 小時內出現症狀，(b) 36 小時後才出現症狀的機率。|The time $T$ in hours from infection to symptoms for strep throat has density approximately $f(t)=\dfrac1{15676}t^2e^{-0.05t}$ for $0\le t\le150$ and 0 elsewhere. Find the probability that symptoms appear (a) within 48 hours, (b) only after 36 hours.]]`,'',[[r`\text{(a)}`,'(16000-100480e^(-2.4))/15676'],[r`\text{(b)}`,'(70720e^(-1.8)-586000e^(-7.5))/15676']],r`[[分部積分兩次。|Integrate by parts twice.]]`,{tol:.005}),
q1(15,'B',r`[[家庭每週丟棄的紙類重量服從平均 4.3 kg、標準差 1.9 kg 的常態分布。每週丟棄至少 5 kg 的家庭占多少比例？|The weight of paper discarded by households per week is normal with mean 4.3 kg and standard deviation 1.9 kg. What fraction of households discard at least 5 kg a week?]]`,'',[['','0.3563']],NM,{tol:.01,s:'$0.356$'}),
q1(16,'B',r`[[標示 500 g 的麥片盒，裝填重量服從標準差 12 g 的常態分布。(a) 目標重量是 500 g 時，少於 480 g 的機率是多少？(b) 法律規定少於 500 g 的盒子不得超過 5%，目標重量應設為多少？|Cereal boxes are labeled 500 g, and the filling weights are normal with standard deviation 12 g. (a) If the target weight is 500 g, what is the probability of a box under 480 g? (b) By law at most 5% of boxes may weigh less than 500 g. What should the target weight be?]]`,'',[[r`\text{(a)}`,'0.0478','',.03],[r`\text{(b)}`,'519.74','g',.001]],[NM,r`$P(Z<-1.645)\approx0.05$`],{s:r`(a) $0.0478$[[，|, ]](b) $519.7$ g`}),
q1(17,'B',r`[[高速公路速限 100 km/h，車速服從平均 112、標準差 8 km/h 的常態分布。(a) 求未超速的機率。(b) 車速 125 km/h 以上會被開單，占多少比例？|On a highway with speed limit 100 km/h, speeds are normal with mean 112 and standard deviation 8 km/h. (a) Find the probability that a vehicle is within the limit. (b) Motorists at 125 km/h or more are ticketed. What fraction is that?]]`,'',[[r`\text{(a)}`,'0.0668'],[r`\text{(b)}`,'0.0521']],NM,{tol:.02,s:'(a) $0.0668$，(b) $0.0521$'}),
q1('P7','B',r`[[$X$ 的密度是 $f(x)=2x$（$0\le x\le1$，其他為 0）。求中位數、$E(X)$ 與變異數。|The density of $X$ is $f(x)=2x$ for $0\le x\le1$ and 0 elsewhere. Find the median, $E(X)$ and the variance.]]`,'',[['m','1/sqrt2'],['E(X)','2/3'],[r`\text{Var}(X)`,'1/18']],r`$\displaystyle\int_0^m2x\,dx=\frac12$`),
q1(21,'C',r`[[氫原子基態中，電子與原子核距離 $r$ 的密度是 $p(r)=\dfrac4{a^3}r^2e^{-2r/a}$（$r\ge0$），$a$ 是波耳半徑。求 (a) $p(r)$ 最大時的 $r$，(b) 電子在半徑 $4a$ 的球內的機率，(c) 平均距離。|In the ground state of hydrogen, the distance $r$ of the electron from the nucleus has density $p(r)=\dfrac4{a^3}r^2e^{-2r/a}$ for $r\ge0$, where $a$ is the Bohr radius. Find (a) the $r$ at which $p(r)$ is largest, (b) the probability that the electron is within the sphere of radius $4a$, (c) the mean distance.]]`,'a',[[r`\text{(a)}`,'a'],[r`\text{(b)}`,'1-41e^(-8)','',.0005],[r`\text{(c)}`,'3a/2']],[r`[[令 $u=\frac{2r}a$。|Let $u=\frac{2r}a$.]]`,r`$\displaystyle\int_0^\infty u^3e^{-u}du=6$`]),
q1('P8','C',r`[[報紙每份進價 3 元、售價 5 元，賣剩的沒有價值。需求量 $X$ 在 $[0,100]$ 上均勻分布。進貨 $q$ 份（$0\le q\le100$）時，求期望利潤 $\pi(q)$、使它最大的 $q$ 與最大期望利潤。|A newspaper costs 3 and sells for 5, and unsold copies are worthless. Demand $X$ is uniform on $[0,100]$. If $q$ copies are stocked ($0\le q\le100$), find the expected profit $\pi(q)$, the $q$ that maximizes it, and the maximum.]]`,'q',[[r`\pi(q)`,'2q-q^2/40'],['q','40'],[MX,'40']],[r`[[期望銷量是|Expected sales are]] $\displaystyle\int_0^q\frac x{100}dx+\int_q^{100}\frac q{100}dx$`])
]);
