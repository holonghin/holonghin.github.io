const F1=(no,lv,l,f,ans,h=r`$\dfrac d{dx}\displaystyle\int_a^{u(x)}f(t)\,dt=f(u)\,u'$`,o={})=>{const v=l.slice(-2,-1),[a,b,g,t]=f;CK('ftc',no,a,b,g,t,v,ans);return[no,lv,r`[[求導函數|Find the derivative]] $${l[0]}'(${v})$[[：|:]] $$${l}=\int_{${a}}^{${b}}${g}\,d${t}$$`,v,[[l[0]+"'("+v+')',ans]],[h],o]};
M2('5.1',[
q1(8,'B',r`[[設 $f(x)=1+\cos\dfrac x2$，$-\pi\le x\le\pi$，分成 $n=4$ 等分。求下和與上和。|Let $f(x)=1+\cos\dfrac x2$ on $-\pi\le x\le\pi$, with $n=4$ equal subintervals. Find the lower and upper sums.]]`,'',[[T('下和|Lower'),'pi/2(4+sqrt2)'],[T('上和|Upper'),'pi/2(6+sqrt2)']],r`[[$f$ 在 $x=0$ 左邊遞增、右邊遞減。|$f$ increases to the left of 0 and decreases to the right.]]`),
q1(10,'B',r`[[賽車每 10 秒的時速如表。用 (a) 每段開始的速度、(b) 每段結束的速度估計一分鐘內行駛的距離。|The table gives a race car’s speed every 10 seconds. Estimate the distance traveled in the minute using (a) the speeds at the beginning, (b) the speeds at the end of each interval.]]`,'',[[r`\text{(a)}`,'8579/3600','mi'],[r`\text{(b)}`,'8506/3600','mi']],r`$\Delta t=10\text{ s}=\frac1{360}\text{ h}$`,{tol:.003,tb:[['$t$ (s)','0','10','20','30','40','50','60'],['$v$ (mi/h)','182.9','168.0','106.6','99.8','124.5','176.1','175.6']]}),
q1(12,'B',r`[[太空梭升空後的速度如表，時間間隔不相等。估計升空 62 秒時高度的下估計與上估計。|The table gives the velocity of a space shuttle after launch, at unequal time intervals. Find lower and upper estimates for its height 62 seconds after liftoff.]]`,'',[[T('下估計|Lower'),'9711','m'],[T('上估計|Upper'),'16665','m']],r`$\sum v(t_i)\,\Delta t_i$[[，每段的 $\Delta t_i$ 不同。|, with a different $\Delta t_i$ for each interval.]]`,{tb:[['$t$ (s)','0','10','15','20','32','59','62'],['$v$ (m/s)','0','56','97','136','226','404','440']]}),
q1('P12','B',r`[[求 $f(x)=4-x^2$ 在 $[0,2]$ 上取右端點的 $R_n$ 與 $\lim_{n\to\infty}R_n$。|Find $R_n$ for $f(x)=4-x^2$ on $[0,2]$ with right endpoints, and $\lim_{n\to\infty}R_n$.]]`,'n',[['R_n','8-4(n+1)(2n+1)/(3n^2)'],[r`\lim R_n`,'16/3']],r`$\sum_{i=1}^ni^2=\dfrac{n(n+1)(2n+1)}6$`),
q1('P13','B',r`[[求 $f(x)=x^2$ 在 $[0,1]$ 上取左端點的 $L_n$，以及 $R_n-L_n$。|For $f(x)=x^2$ on $[0,1]$, find the left endpoint sum $L_n$, and find $R_n-L_n$.]]`,'n',[['L_n','(n-1)(2n-1)/(6n^2)'],['R_n-L_n','1/n']],r`$L_n=\dfrac1n\displaystyle\sum_{i=0}^{n-1}\left(\frac in\right)^2$`),
q1('P14','C',r`[[求 $f(x)=e^x$ 在 $[0,1]$ 上取右端點的 $R_n$（化成不含 $\sum$ 的式子），以及 $\lim_{n\to\infty}R_n$。|Find $R_n$ for $f(x)=e^x$ on $[0,1]$ with right endpoints, in closed form without $\sum$, and $\lim_{n\to\infty}R_n$.]]`,'n',[['R_n','e^(1/n)(e-1)/(n(e^(1/n)-1))'],[r`\lim R_n`,'e-1']],['[[等比級數，公比 $e^{1/n}$。|A geometric sum with ratio $e^{1/n}$.]]',r`$\displaystyle\lim_{h\to0}\frac{e^h-1}h=1$`]),
q1('P15','C',r`[[半徑 $r$ 的圓，內接與外切正 $n$ 邊形的面積分別是 $A_n$ 與 $B_n$。用 $n,r$ 表示，並求共同的極限。|A circle has radius $r$. Let $A_n$ and $B_n$ be the areas of the inscribed and circumscribed regular $n$-gons. Express them in terms of $n$ and $r$, and find their common limit.]]`,'n r',[['A_n','n r^2 sin(2pi/n)/2'],['B_n','n r^2 tan(pi/n)'],[r`\lim`,'pi r^2']],[r`[[分成 $n$ 個等腰三角形，頂角 $\frac{2\pi}n$。|Cut into $n$ isosceles triangles with apex angle $\frac{2\pi}n$.]]`,r`$\displaystyle\lim_{\theta\to0}\frac{\sin\theta}\theta=1$`],{env:env({n:[3,12],r:[1,3]})})
]);
M2('5.2',[
q1(4,'B',r`[[設 $f(x)=\dfrac1x$，$1\le x\le2$，分成四等分。求取右端點與取中點的黎曼和。|Let $f(x)=\dfrac1x$, $1\le x\le2$, with four equal subintervals. Find the Riemann sums with right endpoints and with midpoints.]]`,'',[['R_4','1/5+1/6+1/7+1/8'],['M_4','2/9+2/11+2/13+2/15']],r`$\Delta x=\frac14$`),
q1(8,'B',r`[[$f$ 的值如表。用三個等寬子區間估計 $\int_3^9f(x)\,dx$，取 (a) 右端點、(b) 左端點、(c) 中點。|The table gives values of $f$. Estimate $\int_3^9f(x)\,dx$ using three equal subintervals with (a) right endpoints, (b) left endpoints, (c) midpoints.]]`,'',[[r`\text{(a)}`,'4.2'],[r`\text{(b)}`,'-6.2'],[r`\text{(c)}`,'-0.8']],r`$\Delta x=2$`,{tb:[['$x$','3','4','5','6','7','8','9'],['$f(x)$','−3.4','−2.1','−0.6','0.3','0.9','1.4','1.8']]}),
q1(32,'B',r`[[用右端點黎曼和的極限求 $\displaystyle\int_{-1}^2(4x^2+x+2)\,dx$。|Evaluate $\displaystyle\int_{-1}^2(4x^2+x+2)\,dx$ as a limit of right endpoint Riemann sums.]]`,'',[['','39/2']],r`$x_i=-1+\dfrac{3i}n$`),
q1(34,'B',r`[[求 $\displaystyle\int_0^2(2x-x^3)\,dx$ 取右端點的 $R_n$（用 $n$ 表示）與積分值。|For $\displaystyle\int_0^2(2x-x^3)\,dx$, find $R_n$ with right endpoints in terms of $n$, and the value of the integral.]]`,'n',[['R_n','4(n+1)/n-4(n+1)^2/n^2'],['','0']],r`$\sum_{i=1}^ni^3=\left[\dfrac{n(n+1)}2\right]^2$`),
q1('P8','B',r`[[已知|Given]] $\int_0^9f=37,\ \int_0^9g=16$[[，求|, find]] (a) $\int_0^9[2f(x)+3g(x)]\,dx$, (b) $\int_9^0f(x)\,dx$, (c) $\int_0^9[g(x)-x]\,dx$`,'',[[r`\text{(a)}`,'122'],[r`\text{(b)}`,'-37'],[r`\text{(c)}`,'-24.5']],r`[[(c) $\int_0^9x\,dx$ 是三角形面積。|(c) $\int_0^9x\,dx$ is the area of a triangle.]]`),
q1('P9','C',r`[[設 $f(x)=x^3+x$，已知 $\int_0^1x\,dx=\frac12$、$\int_0^1x^3\,dx=\frac14$。用面積求 $\displaystyle\int_0^2f^{-1}(y)\,dy$。|Let $f(x)=x^3+x$. Given $\int_0^1x\,dx=\frac12$ and $\int_0^1x^3\,dx=\frac14$, use areas to find $\displaystyle\int_0^2f^{-1}(y)\,dy$.]]`,'',[['','5/4']],[r`$f(1)=2$`,r`[[兩塊面積拼成 $1\times2$ 的矩形。|The two areas fit together into a $1\times2$ rectangle.]]`]),
q1('P10','C',r`[[求極限|Find the limit]] $$\lim_{n\to\infty}\sum_{i=1}^{4n}\frac1n\left|\frac in-1\right|$$`,'',[['','5']],[r`[[令 $\Delta x=\frac1n$，$i$ 到 $4n$，所以區間是 $[0,4]$。|With $\Delta x=\frac1n$ and $i$ up to $4n$, the interval is $[0,4]$.]]`,r`$\int_0^4|x-1|\,dx$`])
]);
M2('5.3',[
F1(20,'B','y(x)',['1/x','4',r`\sqrt{1+\frac1t}`,'t'],'sqrt(1+x)/x^2',undefined,{env:env({x:[.3,3]})}),
Di(50,'B',1,3,r`\frac{(3x+1)^2}{x^3}`,'9ln(3)+40/9','[[先展開，再逐項除以 $x^3$。|Expand, then divide each term by $x^3$.]]'),
q1(53,'B',r`$$f(x)=\begin{cases}\sin x&0\le x<\pi/2\\\cos x&\pi/2\le x\le\pi\end{cases}$$ [[求 $\int_0^\pi f(x)\,dx$。|Evaluate $\int_0^\pi f(x)\,dx$.]]`,'',[['','0']],r`[[在 $x=\frac\pi2$ 切成兩段。|Split at $x=\frac\pi2$.]]`),
F1(70,'B','F(x)',[r`\sqrt x`,'2x',r`\arctan t`,'t'],'2arctan(2x)-arctan(sqrt(x))/(2sqrt(x))',r`$\int_{\sqrt x}^{2x}=\int_0^{2x}-\int_0^{\sqrt x}$`,{env:env({x:[.2,3]})}),
q1(72,'B',r`[[$f(x)=\displaystyle\int_0^x(1-t^2)e^{t^2}dt$ 在 $a<x<b$ 遞增。求 $a,b$。|$f(x)=\displaystyle\int_0^x(1-t^2)e^{t^2}dt$ is increasing on $a<x<b$. Find $a$ and $b$.]]`,'',[['a','-1'],['b','1']],r`$f'(x)=(1-x^2)e^{x^2}$`),
q1('P4','C',r`[[設 $g(x)=\displaystyle\int_0^x(x-t)\sin(t^2)\,dt$。求 $g'(0)$ 與 $g''(x)$。|Let $g(x)=\displaystyle\int_0^x(x-t)\sin(t^2)\,dt$. Find $g'(0)$ and $g''(x)$.]]`,'x',[["g'(0)",'0'],["g''(x)",'sin(x^2)']],[r`$g(x)=x\displaystyle\int_0^x\sin(t^2)\,dt-\int_0^xt\sin(t^2)\,dt$`]),
q1('P5','C',r`[[求函數 $f$ 與常數 $a$，使得對所有 $x>0$，|Find a function $f$ and a number $a$ such that for all $x>0$,]] $$6+\int_a^x\frac{f(t)}{t^2}\,dt=2\sqrt x$$`,'x',[['f(x)','x^(3/2)'],['a','9']],['[[兩邊對 $x$ 微分。|Differentiate both sides.]]','[[再代 $x=a$。|Then put $x=a$.]]'])
]);
M2('5.4',[
Di(35,'B',1,4,r`\frac{4+6u}{\sqrt u}`,'36',r`$4u^{-1/2}+6u^{1/2}$`,{v:'u'}),
Di(46,'B',0,r`\pi/3`,r`\frac{\sin\theta+\sin\theta\tan^2\theta}{\sec^2\theta}`,'1/2',r`$1+\tan^2\theta=\sec^2\theta$`,{v:r`\theta`}),
Di(53,'B',-1,2,'(x-2|x|)','-7/2','[[在 $x=0$ 切開。|Split at $x=0$.]]'),
q1(57,'B',r`[[求 $y$ 軸右側、拋物線 $x=2y-y^2$ 左側的區域面積。|Find the area of the region to the right of the $y$-axis and to the left of the parabola $x=2y-y^2$.]]`,'',[[T('面積|Area'),'4/3']],r`$\displaystyle\int_0^2(2y-y^2)\,dy$`),
q1(70,'B',r`[[質點速度 $v(t)=t^2-2t-3$ m/s，$2\le t\le4$。求位移與走過的距離。|A particle has velocity $v(t)=t^2-2t-3$ m/s for $2\le t\le4$. Find its displacement and the distance it travels.]]`,'',[[T('位移|Displacement'),'2/3','m'],[T('距離|Distance'),'4','m']],'[[在 $t=3$ 變號。|The sign changes at $t=3$.]]'),
q1('P4','C',r`[[水槽原有 50 公升水，$t$ 分鐘時的淨流量是 $r(t)=t^2-6t+5$（L/min），$0\le t\le6$。求水量 $V(t)$，以及這段時間水量的最小值與最大值。|A tank holds 50 L of water at $t=0$. The net flow rate is $r(t)=t^2-6t+5$ (L/min) for $0\le t\le6$. Find the amount $V(t)$, and its minimum and maximum over this time.]]`,'t',[['V(t)','50+t^3/3-3t^2+5t','L'],[MN,'125/3','L'],[MX,'157/3','L']],[r`$V(t)=50+\displaystyle\int_0^tr(s)\,ds$`,'[[比較 $t=0,1,5,6$。|Compare $t=0,1,5,6$.]]']),
q1('P5','C',r`[[質點速度 $v(t)=\sin t+\sqrt3\cos t$，$0\le t\le\pi$。求位移與走過的距離。|A particle has velocity $v(t)=\sin t+\sqrt3\cos t$ for $0\le t\le\pi$. Find its displacement and the distance it travels.]]`,'',[[T('位移|Displacement'),'2'],[T('距離|Distance'),'4']],r`$\tan t=-\sqrt3$[[ 時變號。| is where the sign changes.]]`)
]);
M2('5.5',[
In(29,'B',r`\left(x-\frac1{x^2}\right)\left(x^2+\frac2x\right)^5`,'(x^2+2/x)^6/12',UU(r`x^2+\frac2x`)),
In(52,'B',r`x^2\sqrt{2+x}`,'2/7(x+2)^(7/2)-8/5(x+2)^(5/2)+8/3(x+2)^(3/2)',[UU('2+x'),'$x^2=(u-2)^2$']),
In(54,'B',r`x^3\sqrt{x^2+1}`,'(x^2+1)^(5/2)/5-(x^2+1)^(3/2)/3',[UU('x^2+1'),'$x^2=u-1$']),
Di(74,'B',0,4,r`\frac x{\sqrt{1+2x}}`,'10/3',UU('1+2x')),
Di(77,'B',0,1,r`\frac{e^z+1}{e^z+z}`,'ln(e+1)',UU('e^z+z'),{v:'z'}),
Di('P2','C',0,r`\pi/2`,r`\frac{\sqrt{\sin x}}{\sqrt{\sin x}+\sqrt{\cos x}}`,'pi/4',[UU(r`\frac\pi2-x`),'[[把新舊兩個積分相加。|Add the new integral to the old one.]]']),
q1('P3','C',r`[[求極限|Find the limit]] $$\lim_{n\to\infty}\sum_{i=1}^n\frac i{n^2}\,e^{i^2/n^2}$$`,'',[['','(e-1)/2']],[r`$\displaystyle\int_0^1xe^{x^2}dx$`,UU('x^2')])
]);
