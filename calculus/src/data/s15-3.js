const PO=(f,d)=>r`[[用極座標計算|Use polar coordinates to evaluate]] $\displaystyle\iint_D ${f}\,dA$[[，其中 $D$ |, where $D$ ]]${d}`;
D('15.3','極座標的二重積分|Double Integrals in Polar Coordinates',[
[7,'A',EV(r`\int_{\pi/4}^{3\pi/4}\int_1^2r\,dr\,d\theta`),'',[['','3pi/4']],[r`[[這是四分之一圓環的面積。|This is the area of a quarter ring.]]`]],
[8,'A',EV(r`\int_{\pi/2}^{\pi}\int_0^{2\sin\theta}r\,dr\,d\theta`),'',[['','pi/2']],[r`$\sin^2\theta=\frac12(1-\cos2\theta)$`]],
[9,'A',PO('x^2y',r`[[是以原點為中心、半徑 5 的圓盤上半部|is the top half of the disk with center the origin and radius 5]]`),'',[['','1250/3']],[r`$x^2y=r^3\cos^2\theta\sin\theta$`]],
[10,'A',PO('(2x-y)',r`[[在第一象限，由 $x^2+y^2=4$、$x=0$、$y=x$ 圍成|is the first-quadrant region enclosed by $x^2+y^2=4$, $x=0$, $y=x$]]`),'',[['','16/3-4sqrt(2)']],[r`$\frac\pi4\le\theta\le\frac\pi2$`]],
[11,'A',PO(r`\sin(x^2+y^2)`,r`[[是第一象限中半徑 1 與 3 的兩圓之間|is the first-quadrant region between the circles of radius 1 and 3]]`),'',[['','pi/4(cos(1)-cos(9))']],[r`[[令 $u=r^2$。|Let $u=r^2$.]]`]],
[14,'A',PO(r`\cos\sqrt{x^2+y^2}`,r`[[是以原點為中心、半徑 2 的圓盤|is the disk with center the origin and radius 2]]`),'',[['','2pi(2sin(2)+cos(2)-1)']],[r`[[對 $r\cos r$ 用分部積分。|Integrate $r\cos r$ by parts.]]`]],
[15,'A',PO(r`\arctan\frac yx`,r`$=\{1\le x^2+y^2\le4,\ 0\le y\le x\}$`),'',[['','3pi^2/64']],[r`$\arctan\frac yx=\theta$`]],
[29,'A',r`[[求在拋物面 $z=x^2+y^2$ 之下、圓盤 $x^2+y^2\le25$ 之上的體積。|Find the volume under the paraboloid $z=x^2+y^2$ and above the disk $x^2+y^2\le25$.]]`,'',[['V','625pi/2']],[r`[[被積函數是 $r^2\cdot r$。|The integrand is $r^2\cdot r$.]]`]],
[30,'A',r`[[求在圓錐面 $z=\sqrt{x^2+y^2}$ 之下、圓環 $1\le x^2+y^2\le4$ 之上的體積。|Find the volume below the cone $z=\sqrt{x^2+y^2}$ and above the ring $1\le x^2+y^2\le4$.]]`,'',[['V','14pi/3']],[r`$1\le r\le2$`]],
[39,'A',r`[[改用極座標計算：|Convert to polar coordinates and evaluate:]] $$\int_0^2\int_0^{\sqrt{4-x^2}}e^{-x^2-y^2}\,dy\,dx$$`,'',[['','pi/4(1-e^(-4))']],[r`[[區域是四分之一圓盤。|The region is a quarter disk.]]`]],
[21,'B',r`[[求玫瑰線 $r=\sin3\theta$ 在第一象限那一瓣的面積。|Find the area of the first-quadrant loop of the rose $r=\sin3\theta$.]]`,'',[['A','pi/12']],[r`$0\le\theta\le\frac\pi3$`]],
[22,'B',r`[[求在圓 $(x-1)^2+y^2=1$ 內、圓 $x^2+y^2=1$ 外的面積。|Find the area inside $(x-1)^2+y^2=1$ and outside $x^2+y^2=1$.]]`,'',[['A','pi/3+sqrt(3)/2']],[r`[[第一個圓是 $r=2\cos\theta$，交點在 $\theta=\pm\frac\pi3$。|The first circle is $r=2\cos\theta$. They meet at $\theta=\pm\frac\pi3$.]]`]],
[31,'B',r`[[求在平面 $2x+y+z=4$ 之下、圓盤 $x^2+y^2\le1$ 之上的體積。|Find the volume below the plane $2x+y+z=4$ and above the disk $x^2+y^2\le1$.]]`,'',[['V','4pi']],[r`[[奇函數的部分積分為 0。|The odd parts integrate to 0.]]`]],
[35,'B',r`[[求在圓錐面 $z=\sqrt{x^2+y^2}$ 之上、球面 $x^2+y^2+z^2=1$ 之下的體積。|Find the volume above the cone $z=\sqrt{x^2+y^2}$ and below the sphere $x^2+y^2+z^2=1$.]]`,'',[['V','2pi/3(1-sqrt(2)/2)']],[r`[[兩曲面交在 $r=\frac1{\sqrt2}$。|The surfaces meet at $r=\frac1{\sqrt2}$.]]`]],
[47,'B',r`[[求 $f(x,y)=\dfrac1{\sqrt{x^2+y^2}}$ 在圓環 $a^2\le x^2+y^2\le b^2$（$0<a<b$）上的平均值。|Find the average value of $f(x,y)=\dfrac1{\sqrt{x^2+y^2}}$ on the ring $a^2\le x^2+y^2\le b^2$, where $0<a<b$.]]`,'a b',[[T('平均值|Average'),'2/(a+b)']],[r`[[圓環面積是 $\pi(b^2-a^2)$。|The ring has area $\pi(b^2-a^2)$.]]`]],
[17,'C',r`[[求同時在心臟線 $r=1-\cos\theta$ 與 $r=1+\cos\theta$ 內部的面積。|Find the area inside both cardioids $r=1-\cos\theta$ and $r=1+\cos\theta$.]]`,'',[['A','3pi/2-4']],[r`[[用對稱性，只算第一象限再乘 4。|Use symmetry: 4 times the first-quadrant part.]]`,r`[[第一象限的邊界是 $r=1-\cos\theta$。|In the first quadrant the boundary is $r=1-\cos\theta$.]]`]],
[36,'C',r`[[求由拋物面 $z=6-x^2-y^2$ 與 $z=2x^2+2y^2$ 圍成的體積。|Find the volume bounded by the paraboloids $z=6-x^2-y^2$ and $z=2x^2+2y^2$.]]`,'',[['V','6pi']],[r`[[先求交線的半徑。|Find the radius of the intersection first.]]`,r`$\iint(6-3r^2)\,dA$, $r\le\sqrt2$`]],
[42,'C',r`[[改用極座標計算：|Convert to polar coordinates and evaluate:]] $$\int_0^2\int_0^{\sqrt{2x-x^2}}\sqrt{x^2+y^2}\,dy\,dx$$`,'',[['','16/9']],[r`$y=\sqrt{2x-x^2}$ [[就是|is]] $r=2\cos\theta$, $0\le\theta\le\frac\pi2$`,r`$\int_0^{\pi/2}\cos^3\theta\,d\theta=\frac23$`]]
]);
