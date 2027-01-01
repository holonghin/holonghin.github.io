const AB2=(no,lv,c,ans,h,o={})=>[no,lv,r`[[求下列曲線圍成的區域面積：|Find the area of the region enclosed by]] $${c}$`,'',[[T('面積|Area'),ans]],HA(h),o],TB=r`[[面積是（上減下）的積分。|The area is the integral of top minus bottom.]]`,RL=r`[[對 $y$ 積分，用右減左。|Integrate with respect to $y$, right minus left.]]`;
const VO=(no,lv,c,ax,ans,h,o={})=>[no,lv,r`[[把 $${c}$ 圍成的區域繞${ax.split('|')[0]}旋轉，求體積。|Find the volume of the solid obtained by rotating the region bounded by $${c}$ about ${ax.split('|')[1]}.]]`,o.v||'',[['V',ans]],HA(h),o],xa=' x 軸|the x-axis',ya=' y 軸|the y-axis',DK=r`$V=\int\pi R^2\,dx$`,WS=r`$V=\int\pi(R^2-r^2)$`,LN=l=>r`直線 $${l}$ |the line $${l}$`;
const SH=r`$V=\int2\pi x\,f(x)\,dx$`,SY=r`$V=\int2\pi y\,g(y)\,dy$`;
const AV=(no,lv,f,a,b,ans,o={})=>{CK('avg',no,f,o.v||'x',ans,a,b);return[no,lv,r`[[求 $${f}$ 在 $[${a},${b}]$ 上的平均值。|Find the average value of $${f}$ on $[${a},${b}]$.]]`,'',[[r`f_{\text{avg}}`,ans]],[r`$f_{\text{avg}}=\dfrac1{b-a}\displaystyle\int_a^bf$`]]};
M2('6.1',[
AB2(30,'B','y=x^4-3x^2,\\ y=x^2','128/15',r`[[交點在 $x=0,\pm2$。|They meet at $x=0,\pm2$.]]`),
AB2(32,'B',r`y=x^2,\ y=\frac{32}{x^2+4}`,'8pi-16/3',r`[[交點在 $x=\pm2$。|They meet at $x=\pm2$.]]`),
AB2(36,'B',r`y=\frac14x^2,\ y=2x^2,\ x+y=3,\ x\ge0`,'3/2','[[在 $x=1$ 切開。|Split at $x=1$.]]'),
AB2(38,'B',r`y=\frac x{\sqrt{1+x^2}},\ y=\frac x{\sqrt{9-x^2}},\ x\ge0`,'2sqrt5-4','[[交點在 $x=0,2$。|They meet at $x=0,2$.]]'),
AB2(39,'B',r`y=\frac x{1+x^2},\ y=\frac{x^2}{1+x^3}`,'ln(2)/6','[[交點在 $x=0,1$。|They meet at $x=0,1$.]]'),
q1('P4','C',r`[[區域由 $y=\dfrac1{x^2}$、$y=0$、$x=1$、$x=2$ 圍成。(a) 直線 $x=a$ 平分面積，求 $a$。(b) 直線 $y=b$ 平分面積，求 $b$。|A region is bounded by $y=\dfrac1{x^2}$, $y=0$, $x=1$ and $x=2$. (a) The line $x=a$ bisects the area. Find $a$. (b) The line $y=b$ bisects the area. Find $b$.]]`,'',[['a','4/3'],['b','1/4']],['[[總面積是 $\\frac12$。|The total area is $\\frac12$.]]',r`$\displaystyle\int_b^1\left(\frac1{\sqrt y}-1\right)dy$`]),
q1('P5','C',r`[[$a>0$。曲線 $y=x^3$ 在 $x=a$ 的切線與曲線再交於 $x=c$。求 $c$ 與切線和曲線圍成的面積。|Let $a>0$. The tangent line to $y=x^3$ at $x=a$ meets the curve again at $x=c$. Find $c$ and the area enclosed by the line and the curve.]]`,'a',[['c','-2a'],[T('面積|Area'),'27a^4/4']],r`$x^3-3a^2x+2a^3=(x-a)^2(x+2a)$`)
]);
M2('6.2',[
VO(23,'B',r`y=1+\sec x,\ y=3`,LN('y=1'),'pi(8pi/3-2sqrt3)',r`[[外半徑 2，內半徑 $\sec x$，$|x|\le\frac\pi3$。|Outer radius 2, inner radius $\sec x$, $|x|\le\frac\pi3$.]]`),
VO(24,'B',r`y=\sin x,\ y=\cos x,\ 0\le x\le\frac\pi4`,LN('y=-1'),'pi(2sqrt2-3/2)',r`$R=1+\cos x,\ r=1+\sin x$`),
VO(27,'B','x=y^2,\\ x=1-y^2',LN('x=3'),'10sqrt(2)pi/3',r`$R=3-y^2,\ r=2+y^2$`),
VO(28,'B',r`y=x,\ y=0,\ x=2,\ x=4`,LN('x=1'),'76pi/3',r`[[對 $y$ 積分要分成 $0\le y\le2$ 與 $2\le y\le4$。|Integrate in $y$ over $0\le y\le2$ and $2\le y\le4$ separately.]]`),
q1(60,'B',r`[[求高 $h$、下底半徑 $R$、上底半徑 $r$ 的圓錐台體積。|Find the volume of a frustum of a right circular cone with height $h$, lower base radius $R$ and top radius $r$.]]`,'r R h',[['V','pi h(R^2+R r+r^2)/3']],r`[[高度 $y$ 處的半徑是 $R-\frac{R-r}hy$。|The radius at height $y$ is $R-\frac{R-r}hy$.]]`),
q1('P3','C',r`[[立體的底面是橢圓 $\dfrac{x^2}9+\dfrac{y^2}4=1$，垂直於 $x$ 軸的截面都是斜邊在底面上的等腰直角三角形。求體積。|The base of a solid is the ellipse $\dfrac{x^2}9+\dfrac{y^2}4=1$. Cross-sections perpendicular to the $x$-axis are isosceles right triangles with hypotenuse in the base. Find the volume.]]`,'',[['V','16']],[r`[[斜邊長 $2y$ 時，面積是 $y^2$。|With hypotenuse $2y$ the area is $y^2$.]]`]),
q1('P4','C',r`[[在半徑 $R$ 的球上，沿直徑鑽一個圓柱形的洞，剩下的環高度是 $h$。求剩餘體積。|A cylindrical hole is drilled through the center of a ball of radius $R$. The remaining ring has height $h$. Find the volume that remains.]]`,'h R',[['V','pi h^3/6']],[r`[[洞的半徑滿足 $a^2=R^2-\frac{h^2}4$。|The hole’s radius satisfies $a^2=R^2-\frac{h^2}4$.]]`,'[[答案與 $R$ 無關。|The answer does not depend on $R$.]]'])
]);
M2('6.3',[
VO(20,'B',r`x+y=4,\ x=y^2-4y+4`,xa,'27pi/2',[SY,'[[交點在 $y=0,3$。|They meet at $y=0,3$.]]']),
VO(24,'B',r`y=\sqrt x,\ y=x^3`,LN('y=-1'),'25pi/21','[[殼半徑是 $y+1$，殼高是 $y^{1/3}-y^2$。|The shell radius is $y+1$ and the height is $y^{1/3}-y^2$.]]'),
VO(26,'B',r`y=4-2x,\ y=0,\ x=0`,LN('x=-1'),'40pi/3','[[殼半徑是 $x+1$。|The shell radius is $x+1$.]]'),
VO(28,'B',r`y=\sqrt x,\ x=2y`,LN('x=5'),'136pi/15','[[殼半徑是 $5-x$，$0\\le x\\le4$。|The shell radius is $5-x$, with $0\\le x\\le4$.]]'),
VO(30,'B','x=2y^2,\\ x=y^2+1',LN('y=-2'),'16pi/3','[[殼半徑是 $y+2$，$-1\\le y\\le1$。|The shell radius is $y+2$, with $-1\\le y\\le1$.]]'),
q1('P4','C',r`[[$f(x)=\dfrac{\sin x}x$（$f(0)=1$）。把 $0\le x\le\pi$、$0\le y\le f(x)$ 的區域繞 $y$ 軸旋轉，求體積 $V$；再求 $c$，使 $0\le x\le c$ 的部分剛好占體積的一半。|Let $f(x)=\dfrac{\sin x}x$ with $f(0)=1$. The region $0\le x\le\pi$, $0\le y\le f(x)$ is rotated about the $y$-axis. Find the volume $V$, and the $c$ for which the part $0\le x\le c$ gives exactly half of it.]]`,'',[['V','4pi'],['c','pi/2']],SH),
q1('P5','C',r`[[$t>1$，區域由 $y=\dfrac1{x^2}$、$y=0$、$x=1$、$x=t$ 圍成。(a) 求繞 $y$ 軸的體積 $V(t)$。(b) 求繞 $x$ 軸的體積 $W(t)$。(c) 求 $\displaystyle\lim_{t\to\infty}W(t)$。|For $t>1$, a region is bounded by $y=\dfrac1{x^2}$, $y=0$, $x=1$ and $x=t$. (a) Find the volume $V(t)$ when it is rotated about the $y$-axis. (b) Find the volume $W(t)$ when it is rotated about the $x$-axis. (c) Find $\displaystyle\lim_{t\to\infty}W(t)$.]]`,'t',[['V(t)','2pi ln(t)'],['W(t)','pi/3(1-1/t^3)'],[r`\lim W`,'pi/3']],['[[(a) 用圓柱殼，(b) 用圓盤。|(a) Use shells. (b) Use disks.]]'],{env:env({t:[1.2,5]})})
]);
M2('6.5',[
AV(11,'B',r`(2\sin x-\sin2x)`,'0',r`\pi`,'4/pi'),
q1(20,'B',r`[[血管中距中心軸 $r$ 處的血流速度是 $v(r)=\dfrac P{4\eta l}(R^2-r^2)$，$0\le r\le R$。平均速度（對 $r$）是最大速度的幾倍？|The velocity of blood at distance $r$ from the axis of a vessel is $v(r)=\dfrac P{4\eta l}(R^2-r^2)$ for $0\le r\le R$. What fraction of the maximum velocity is the average velocity (with respect to $r$)?]]`,'',[[r`v_{\text{avg}}/v_{\max}`,'2/3']],r`$\dfrac1R\displaystyle\int_0^R(R^2-r^2)\,dr$`),
q1(21,'B',r`[[二十世紀後半的世界人口（百萬）用 $P(t)=2560e^{0.017185t}$ 描述，$t$ 是 1950 年後的年數。估計 1950 到 2000 年的平均人口。|World population in the second half of the 20th century is modeled by $P(t)=2560e^{0.017185t}$ million, with $t$ in years after 1950. Estimate the average population from 1950 to 2000.]]`,'',[['','2560(e^0.85925-1)/0.85925','[[百萬|million]]']],r`$\dfrac1{50}\displaystyle\int_0^{50}P(t)\,dt$`,{tol:.003}),
AV('P5','B',r`\sqrt{4-x^2}`,'-2','2','pi/2'),
AV('P6','B',r`x\sqrt{x^2+9}`,'0','4','49/6'),
q1(24,'C',r`[[物體從靜止自由落下，位移 $s=\frac12gt^2$，時間 $T$ 時的速度是 $v_T$。用 $v$ 代表 $v_T$，求 (a) 對時間 $t$ 平均的速度，(b) 對位移 $s$ 平均的速度。|A body falls from rest with displacement $s=\frac12gt^2$, and its velocity at time $T$ is $v_T$. Writing $v$ for $v_T$, find the average velocity (a) with respect to $t$, (b) with respect to $s$.]]`,'v',[[r`\text{(a)}`,'v/2'],[r`\text{(b)}`,'2v/3']],r`$v=gt=\sqrt{2gs}$`),
q1('P7','C',r`[[半圓 $f(x)=\sqrt{r^2-x^2}$，$-r\le x\le r$。求平均高度，以及使 $f(c)=f_{\text{avg}}$ 的 $c>0$。|For the semicircle $f(x)=\sqrt{r^2-x^2}$, $-r\le x\le r$, find the average height and the $c>0$ with $f(c)=f_{\text{avg}}$.]]`,'r',[[r`f_{\text{avg}}`,'pi r/4'],['c','r sqrt(1-pi^2/16)']],'[[半圓面積除以 $2r$。|Divide the area of the half disk by $2r$.]]')
]);
