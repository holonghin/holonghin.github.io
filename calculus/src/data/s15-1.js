const DR=(f,d)=>r`[[計算二重積分|Evaluate the double integral]] $$\iint_R ${f}\,dA,\qquad ${d}$$`;
D('15.1','矩形區域上的二重積分|Double Integrals over Rectangles',[
[9,'A',r`[[把積分看成立體的體積來計算：|Evaluate by identifying the integral as the volume of a solid:]] $$\iint_R\sqrt2\,dA,\qquad R=[2,6]\times[-1,5]$$`,'',[['','24sqrt(2)']],[r`[[高度固定的長方體。|A box of constant height.]]`]],
[10,'A',r`[[把積分看成立體的體積來計算：|Evaluate by identifying the integral as the volume of a solid:]] $$\iint_R(2x+1)\,dA,\qquad R=[0,2]\times[0,4]$$`,'',[['','24']],[r`[[固定 $y$ 的截面是梯形。|Cross-sections with $y$ fixed are trapezoids.]]`]],
[11,'A',r`[[把積分看成立體的體積來計算：|Evaluate by identifying the integral as the volume of a solid:]] $$\iint_R(4-2y)\,dA,\qquad R=[0,1]\times[0,1]$$`,'',[['','3']],[r`[[高度從 4 線性降到 2。|The height falls linearly from 4 to 2.]]`]],
[13,'A',r`$f(x,y)=x+3x^2y^2$[[。求|. Find]] $\displaystyle\int_0^2f\,dx$, $\displaystyle\int_0^3f\,dy$`,'x y',[[r`\int_0^2f\,dx`,'2+8y^2'],[r`\int_0^3f\,dy`,'3x+27x^2']],[r`[[對 $x$ 積分的結果是 $y$ 的函數。|Integrating in $x$ leaves a function of $y$.]]`]],
[15,'A',EV(r`\int_1^4\int_0^2(6x^2y-2x)\,dy\,dx`),'',[['','222']],[r`[[內層是 $12x^2-4x$。|The inner integral is $12x^2-4x$.]]`]],
[16,'A',EV(r`\int_0^1\int_0^1(x+y)^2\,dx\,dy`),'',[['','7/6']],[r`[[展開或令 $u=x+y$。|Expand, or let $u=x+y$.]]`]],
[17,'A',EV(r`\int_0^1\int_1^2(x+e^{-y})\,dx\,dy`),'',[['','5/2-1/e']],[r`[[內層是 $\frac32+e^{-y}$。|The inner integral is $\frac32+e^{-y}$.]]`]],
[18,'A',EV(r`\int_{-3}^1\int_1^2(x^2+y^{-2})\,dy\,dx`),'',[['','34/3']],[r`$\int y^{-2}dy=-\dfrac1y$`]],
[27,'A',DR(r`x\sec^2y`,r`0\le x\le2,\ 0\le y\le\tfrac\pi4`),'',[['','2']],[r`[[可拆成兩個單變數積分相乘。|It splits into a product of two single integrals.]]`]],
[28,'A',DR(r`(y+xy^{-2})`,r`0\le x\le2,\ 1\le y\le2`),'',[['','4']],[r`[[先對 $x$ 積分。|Integrate in $x$ first.]]`]],
[20,'B',EV(r`\int_1^3\int_1^5\frac{\ln y}{xy}\,dy\,dx`),'',[['','ln(3)(ln(5))^2/2']],[r`[[內層令 $u=\ln y$。|Let $u=\ln y$ in the inner integral.]]`]],
[21,'B',EV(r`\int_1^4\int_1^2\left(\frac xy+\frac yx\right)dy\,dx`),'',[['','21/2 ln(2)']],[r`[[內層是|The inner integral is]] $x\ln2+\dfrac3{2x}$`]],
[23,'B',EV(r`\int_0^3\int_0^{\pi/2}t^2\sin^3\phi\,d\phi\,dt`),'',[['','6']],[r`$\sin^3\phi=(1-\cos^2\phi)\sin\phi$`]],
[29,'B',DR(r`\frac{xy^2}{x^2+1}`,r`0\le x\le1,\ -3\le y\le3`),'',[['','9ln(2)']],[r`[[拆成兩個積分相乘。|Split into a product.]]`]],
[33,'B',DR(r`ye^{-xy}`,r`R=[0,2]\times[0,3]`),'',[['','5/2+e^(-6)/2']],[r`[[先對 $x$ 積分，避免分部積分。|Integrate in $x$ first to avoid parts.]]`]],
[24,'C',EV(r`\int_0^1\int_0^1xy\sqrt{x^2+y^2}\,dy\,dx`),'',[['','2/15(2sqrt(2)-1)']],[r`[[令 $u=x^2+y^2$，$x$ 視為常數。|Let $u=x^2+y^2$ with $x$ held constant.]]`,r`[[內層是|The inner integral is]] $\dfrac x3\left[(x^2+1)^{3/2}-x^3\right]$`]],
[31,'C',DR(r`x\sin(x+y)`,r`R=[0,\tfrac\pi6]\times[0,\tfrac\pi3]`),'',[['','(sqrt(3)-1)/2-pi/12']],[r`[[先對 $y$ 積分。|Integrate in $y$ first.]]`,r`[[再對 $x\left[\cos x-\cos(x+\frac\pi3)\right]$ 分部積分。|Then integrate $x\left[\cos x-\cos(x+\frac\pi3)\right]$ by parts.]]`]],
[32,'C',DR(r`\frac x{1+xy}`,r`R=[0,1]\times[0,1]`),'',[['','2ln(2)-1']],[r`[[先對 $y$ 積分得 $\ln(1+x)$。|Integrating in $y$ first gives $\ln(1+x)$.]]`]]
]);
