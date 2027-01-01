const TR=(f,e)=>r`[[計算|Evaluate]] $\displaystyle\iiint_E ${f}\,dV$[[，其中 $E$ |, where $E$ ]]${e}`,VO=s=>r`[[用三重積分求體積：|Use a triple integral to find the volume of the solid ]]${s}`;
D('15.6','三重積分|Triple Integrals',[
[2,'A',TR('(xy+z^2)',r`$=\{0\le x\le2,\ 0\le y\le1,\ 0\le z\le3\}$`),'',[['','21']],[r`[[六種積分次序的答案相同。|All six orders give the same answer.]]`]],
[3,'A',EV(r`\int_0^2\int_0^{z^2}\int_0^{y-z}(2x-y)\,dx\,dy\,dz`),'',[['','16/15']],[r`[[內層是 $z^2-yz$。|The inner integral is $z^2-yz$.]]`]],
[4,'A',EV(r`\int_0^1\int_y^{2y}\int_0^{x+y}6xy\,dz\,dx\,dy`),'',[['','23/5']],[r`[[內層是 $6xy(x+y)$。|The inner integral is $6xy(x+y)$.]]`]],
[5,'A',EV(r`\int_1^2\int_0^{2z}\int_0^{\ln x}xe^{-y}\,dy\,dx\,dz`),'',[['','5/3']],[r`$e^{-\ln x}=\dfrac1x$`]],
[6,'A',EV(r`\int_0^{\pi/2}\int_0^{2x}\int_0^{x+z}\cos(x-2y+z)\,dy\,dz\,dx`),'',[['','4/3']],[r`[[內層是 $\sin(x+z)$。|The inner integral is $\sin(x+z)$.]]`]],
[8,'A',EV(r`\int_0^1\int_0^1\int_0^{2-x^2-y^2}xye^z\,dz\,dy\,dx`),'',[['','(e^2-2e)/4']],[r`[[內層是|The inner integral is]] $xy(e^{2-x^2-y^2}-1)$`]],
[13,'A',TR('y',r`$=\{0\le x\le3,\ 0\le y\le x,\ x-y\le z\le x+y\}$`),'',[['','27/2']],[r`[[內層是 $2y^2$。|The inner integral is $2y^2$.]]`]],
[14,'A',TR('e^{z/y}',r`$=\{0\le y\le1,\ y\le x\le1,\ 0\le z\le xy\}$`),'',[['','e/2-7/6']],[r`[[內層是 $y(e^x-1)$。|The inner integral is $y(e^x-1)$.]]`]],
[15,'A',TR(r`\frac1{x^3}`,r`$=\{0\le y\le1,\ 0\le z\le y^2,\ 1\le x\le z+1\}$`),'',[['','pi/8-1/3']],[r`$\int x^{-3}dx=-\dfrac1{2x^2}$`]],
[17,'A',TR('6xy',r`[[在平面 $z=1+x+y$ 之下，底是 $xy$ 平面上由 $y=\sqrt x$、$y=0$、$x=1$ 圍成的區域|lies under the plane $z=1+x+y$ and above the region bounded by $y=\sqrt x$, $y=0$, $x=1$]]`),'',[['','65/28']],[r`$0\le x\le1,\ 0\le y\le\sqrt x$`]],
[18,'B',TR('(x-y)',r`[[由 $z=x^2-1$、$z=1-x^2$、$y=0$、$y=2$ 圍成|is enclosed by $z=x^2-1$, $z=1-x^2$, $y=0$, $y=2$]]`),'',[['','-16/3']],[r`[[含 $x$ 的部分由對稱為 0。|The $x$ part vanishes by symmetry.]]`]],
[19,'B',TR('y^2',r`[[是頂點為 $(0,0,0),(2,0,0),(0,2,0),(0,0,2)$ 的四面體|is the tetrahedron with vertices $(0,0,0),(2,0,0),(0,2,0),(0,0,2)$]]`),'',[['','8/15']],[r`[[斜面是 $x+y+z=2$。|The slanted face is $x+y+z=2$.]]`]],
[21,'B',TR('x',r`[[由拋物面 $x=4y^2+4z^2$ 與平面 $x=4$ 圍成|is bounded by the paraboloid $x=4y^2+4z^2$ and the plane $x=4$]]`),'',[['','16pi/3']],[r`[[先對 $x$ 積分，再在 $yz$ 平面用極座標。|Integrate in $x$ first, then use polar coordinates in the $yz$-plane.]]`]],
[23,'B',VO(r`[[由座標平面與平面 $2x+y+z=4$ 圍成的四面體。|enclosed by the coordinate planes and the plane $2x+y+z=4$.]]`),'',[['V','16/3']],[r`$0\le x\le2,\ 0\le y\le4-2x$`]],
[25,'B',VO(r`[[由柱面 $y=x^2$ 與平面 $z=0$、$y+z=1$ 圍成。|enclosed by the cylinder $y=x^2$ and the planes $z=0$ and $y+z=1$.]]`),'',[['V','8/15']],[r`$-1\le x\le1,\ x^2\le y\le1,\ 0\le z\le1-y$`]],
[22,'C',TR('z',r`[[在第一卦限，由柱面 $y^2+z^2=9$ 與平面 $x=0$、$y=3x$、$z=0$ 圍成|is the first-octant solid bounded by the cylinder $y^2+z^2=9$ and the planes $x=0$, $y=3x$, $z=0$]]`),'',[['','27/8']],[r`$0\le x\le1,\ 3x\le y\le3,\ 0\le z\le\sqrt{9-y^2}$`]],
[39,'C',r`[[改寫積分次序：|Rewrite in the order $dx\,dy\,dz$:]] $$\int_0^1\int_y^1\int_0^yf\,dz\,dx\,dy=\int_0^1\int_{a(z)}^{b(z)}\int_{c(y)}^{d(y)}f\,dx\,dy\,dz$$`,'y z',[['a(z)','z'],['b(z)','1'],['c(y)','y'],['d(y)','1']],[r`[[區域是 $0\le z\le y\le x\le1$。|The region is $0\le z\le y\le x\le1$.]]`]],
[43,'C',r`[[立體在 $xy$ 平面之上、拋物面 $z=1-x^2-y^2$ 之下，密度 $\rho=3$。求質量與質心的 $\bar z$。|A solid lies above the $xy$-plane and below $z=1-x^2-y^2$, with density $\rho=3$. Find its mass and $\bar z$ of the center of mass.]]`,'',[['m','3pi/2'],[r`\bar z`,'1/3']],[r`$\bar z=\dfrac1m\iiint z\rho\,dV$`,r`[[先對 $z$ 積分，再用極座標。|Integrate in $z$ first, then use polar coordinates.]]`],{c:5}],
[55,'C',r`$X,Y,Z$ [[的聯合密度為|have joint density]] $f=Cxyz$, $0\le x,y,z\le2$[[。求|. Find]] (a) $C$, (b) $P(X\le1,Y\le1,Z\le1)$, (c) $P(X+Y+Z\le1)$`,'',[['C','1/8'],[r`\text{(b)}`,'1/64'],[r`\text{(c)}`,'1/5760']],[r`[[總機率為 1。|The total probability is 1.]]`,r`[[(c) 在四面體 $x+y+z\le1$ 上積分。|For (c), integrate over the tetrahedron $x+y+z\le1$.]]`],{c:10,tol:.002}]
]);
