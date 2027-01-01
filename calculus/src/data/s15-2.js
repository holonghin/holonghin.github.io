const DG=(f,d)=>r`[[計算|Evaluate]] $\displaystyle\iint_D ${f}\,dA$[[，其中 $D$ |, where $D$ ]]${d}`;
D('15.2','一般區域上的二重積分|Double Integrals over General Regions',[
[1,'A',EV(r`\int_1^5\int_0^x(8x-2y)\,dy\,dx`),'',[['','868/3']],[r`[[內層是 $7x^2$。|The inner integral is $7x^2$.]]`]],
[2,'A',EV(r`\int_0^2\int_0^{y^2}x^2y\,dx\,dy`),'',[['','32/3']],[r`[[內層是 $\frac{y^7}3$。|The inner integral is $\frac{y^7}3$.]]`]],
[3,'A',EV(r`\int_0^1\int_0^yxe^{y^3}\,dx\,dy`),'',[['','(e-1)/6']],[r`[[對 $x$ 積分後出現 $y^2$，可令 $u=y^3$。|Integrating in $x$ produces $y^2$. Then let $u=y^3$.]]`]],
[4,'A',EV(r`\int_0^{\pi/2}\int_0^xx\sin y\,dy\,dx`),'',[['','pi^2/8-pi/2+1']],[r`[[內層是 $x-x\cos x$。|The inner integral is $x-x\cos x$.]]`]],
[5,'A',EV(r`\int_0^1\int_0^{s^2}\cos(s^3)\,dt\,ds`),'',[['','sin(1)/3']],[r`[[內層是 $s^2\cos(s^3)$。|The inner integral is $s^2\cos(s^3)$.]]`]],
[6,'A',EV(r`\int_0^1\int_0^{e^v}\sqrt{1+e^v}\,dw\,dv`),'',[['','2/3((1+e)^(3/2)-2^(3/2))']],[r`[[內層是 $e^v\sqrt{1+e^v}$。|The inner integral is $e^v\sqrt{1+e^v}$.]]`]],
[11,'A',DG(r`\frac y{x^2+1}`,r`$=\{0\le x\le4,\ 0\le y\le\sqrt x\}$`),'',[['','ln(17)/4']],[r`[[先對 $y$ 積分得|Integrating in $y$ gives]] $\dfrac x{2(x^2+1)}$`]],
[12,'A',DG(r`(2x+y)`,r`$=\{1\le y\le2,\ y-1\le x\le1\}$`),'',[['','4/3']],[r`[[內層先對 $x$ 積分。|Integrate in $x$ first.]]`]],
[13,'A',DG(r`e^{-y^2}`,r`$=\{0\le y\le3,\ 0\le x\le y\}$`),'',[['','(1-e^(-9))/2']],[r`[[內層是 $ye^{-y^2}$。|The inner integral is $ye^{-y^2}$.]]`]],
[17,'A',DG('x',r`[[由 $y=x$、$y=0$、$x=1$ 圍成|is enclosed by $y=x$, $y=0$, $x=1$]]`),'',[['','1/3']],[r`$0\le x\le1,\ 0\le y\le x$`]],
[19,'B',DG('y',r`[[由 $y=x-2$ 與 $x=y^2$ 圍成|is bounded by $y=x-2$ and $x=y^2$]]`),'',[['','9/4']],[r`[[先對 $x$ 積分，範圍是 $y^2\le x\le y+2$。|Integrate in $x$ first, with $y^2\le x\le y+2$.]]`]],
[23,'B',DG(r`x\cos y`,r`[[由 $y=0$、$y=x^2$、$x=1$ 圍成|is bounded by $y=0$, $y=x^2$, $x=1$]]`),'',[['','(1-cos(1))/2']],[r`[[內層是 $x\sin(x^2)$。|The inner integral is $x\sin(x^2)$.]]`]],
[35,'B',r`[[求由座標平面與平面 $2x+y+z=4$ 圍成的四面體體積。|Find the volume of the tetrahedron enclosed by the coordinate planes and the plane $2x+y+z=4$.]]`,'',[['V','16/3']],[r`$V=\int_0^2\int_0^{4-2x}(4-2x-y)\,dy\,dx$`]],
[57,'B',r`[[交換積分次序：|Change the order of integration:]] $$\int_0^{\pi/2}\int_{\sin x}^1f\,dy\,dx=\int_a^b\int_{g(y)}^{h(y)}f\,dx\,dy$$`,'y',[['a','0'],['b','1'],['g(y)','0'],['h(y)','arcsin(y)']],[r`[[區域是 $\sin x\le y\le1$，畫圖後解出 $x$。|The region is $\sin x\le y\le1$. Sketch it and solve for $x$.]]`]],
[66,'B',r`[[先交換積分次序再計算：|Reverse the order of integration, then evaluate:]] $$\int_0^8\int_{\sqrt[3]y}^2e^{x^4}\,dx\,dy$$`,'',[['','(e^16-1)/4']],[r`$0\le x\le2,\ 0\le y\le x^3$`]],
[65,'C',r`[[先交換積分次序再計算：|Reverse the order of integration, then evaluate:]] $$\int_0^1\int_{\arcsin y}^{\pi/2}\cos x\sqrt{1+\cos^2x}\,dx\,dy$$`,'',[['','(2sqrt(2)-1)/3']],[r`$0\le x\le\frac\pi2,\ 0\le y\le\sin x$`,r`[[再令 $u=1+\cos^2x$。|Then let $u=1+\cos^2x$.]]`]],
[67,'C',DG('x^2',r`[[是正方形 $|x|\le1,|y|\le1$ 去掉菱形 $|x|+|y|<1$|is the square $|x|\le1,|y|\le1$ with the diamond $|x|+|y|<1$ removed]]`),'',[['','1']],[r`[[兩塊積分相減。|Subtract two integrals.]]`,r`[[利用對稱，菱形部分是第一象限的 4 倍。|By symmetry, the diamond is 4 times its first-quadrant part.]]`]],
[71,'C',r`[[求 $f(x,y)=xy$ 在頂點為 $(0,0),(1,0),(1,3)$ 的三角形上的平均值。|Find the average value of $f(x,y)=xy$ over the triangle with vertices $(0,0),(1,0),(1,3)$.]]`,'',[[T('平均值|Average'),'3/4']],[r`[[平均值是|The average is]] $\dfrac1{A(D)}\iint_Df\,dA$`,r`$0\le y\le3x$`]]
]);
