const LG=(f,g)=>r`[[用 Lagrange 乘數求 $${f}$ 在條件 $${g}$ 下的最大值與最小值。|Use Lagrange multipliers to find the maximum and minimum of $${f}$ subject to $${g}$.]]`,EM=(a,b)=>[[MX,a],[MN,b]];
D('14.8','Lagrange 乘數|Lagrange Multipliers',[
[3,'A',LG('f(x,y)=x^2-y^2','x^2+y^2=1'),'',EM('1','-1'),[r`$2x=2\lambda x,\ -2y=2\lambda y$`]],
[4,'A',LG('f(x,y)=x^2y','x^2+y^4=5'),'',EM('4','-4'),[r`$2xy=2\lambda x,\ x^2=4\lambda y^3$`]],
[5,'A',LG('f(x,y)=xy','4x^2+y^2=8'),'',EM('2','-2'),[r`[[得到|You get]] $y^2=4x^2$`]],
[6,'A',LG('f(x,y)=xe^y','x^2+y^2=2'),'',EM('e','-e'),[r`[[兩式相除得|Dividing the equations gives]] $y=x^2$`]],
[8,'A',LG('f(x,y)=xye^{-x^2-y^2}','2x-y=0'),'',EM('2/(5e)','0'),[r`[[也可以直接代入 $y=2x$ 檢查。|You can check by substituting $y=2x$.]]`]],
[9,'A',LG('f(x,y,z)=2x+2y+z','x^2+y^2+z^2=9'),'',EM('9','-9'),[r`$(x,y,z)$ [[與 $\langle2,2,1\rangle$ 平行。|is parallel to $\langle2,2,1\rangle$.]]`]],
[11,'A',LG('f(x,y,z)=xy^2z','x^2+y^2+z^2=4'),'',EM('2','-2'),[r`$y^2=2x^2=2z^2$`]],
[12,'A',LG('f(x,y,z)=x^2+y^2+z^2','x^2+y^2+z^2+xy=12'),'',EM('24','8'),[r`[[極值出現在 $z=0$、$y=\pm x$。|The extremes occur at $z=0$, $y=\pm x$.]]`]],
[13,'A',LG('f(x,y,z)=x^2+y^2+z^2','x^4+y^4+z^4=1'),'',EM('sqrt(3)','1'),[r`[[分別考慮有幾個變數為 0。|Consider how many variables are 0.]]`]],
[15,'A',LG('f(x,y,z,t)=x+y+z+t','x^2+y^2+z^2+t^2=1'),'',EM('2','-2'),[r`[[四個變數必須相等。|All four variables must be equal.]]`]],
[23,'B',r`[[求 $f(x,y)=x^2+y^2$ 在 $xy=1$ 下的最小值。最大值存在嗎？|Find the minimum of $f(x,y)=x^2+y^2$ subject to $xy=1$. Is there a maximum?]]`,'',[[MN,'2'],[MX,1,EX]],[r`[[$x\to\infty$ 時 $y=\frac1x$ 仍滿足條件。|As $x\to\infty$, $y=\frac1x$ still satisfies the constraint.]]`]],
[25,'B',r`[[求 $f(x,y)=e^{xy}$ 在 $x^3+y^3=16$ 下的最大值。|Find the maximum of $f(x,y)=e^{xy}$ subject to $x^3+y^3=16$.]]`,'',[[MX,'e^4']],[r`[[得到 $x^3=y^3$。|You get $x^3=y^3$.]]`]],
[26,'B',r`[[求 $f(x,y,z)=4x+2y+z$ 在 $x^2+y+z^2=1$ 下的最大值。|Find the maximum of $f(x,y,z)=4x+2y+z$ subject to $x^2+y+z^2=1$.]]`,'',[[MX,'33/8']],[r`$\lambda=2$`]],
[27,'B',r`[[求 $f(x,y)=x^2+y^2+4x-4y$ 在 $x^2+y^2\le9$ 上的最大值與最小值。|Find the maximum and minimum of $f(x,y)=x^2+y^2+4x-4y$ on $x^2+y^2\le9$.]]`,'',EM('9+12sqrt(2)','-8'),[r`[[內部用臨界點，邊界用 Lagrange 乘數。|Use critical points inside and Lagrange multipliers on the boundary.]]`]],
[29,'B',r`[[求 $f(x,y)=e^{-xy}$ 在 $x^2+4y^2\le1$ 上的最大值與最小值。|Find the maximum and minimum of $f(x,y)=e^{-xy}$ on $x^2+4y^2\le1$.]]`,'',EM('e^(1/4)','e^(-1/4)'),[r`[[邊界上 $x^2=4y^2$。|On the boundary $x^2=4y^2$.]]`]],
[31,'C',r`[[求 $f=x+y+z$ 在兩條件 $x^2+z^2=2$、$x+y=1$ 下的最大值與最小值。|Find the maximum and minimum of $f=x+y+z$ subject to $x^2+z^2=2$ and $x+y=1$.]]`,'',EM('1+sqrt(2)','1-sqrt(2)'),[r`$\nabla f=\lambda\nabla g+\mu\nabla h$`,r`[[由條件二，$f=1+z$。|By the second constraint, $f=1+z$.]]`]],
[30,'C',r`[[求 $f=z$ 在兩條件 $x^2+y^2=z^2$、$x+y+z=24$ 下的最大值與最小值。|Find the maximum and minimum of $f=z$ subject to $x^2+y^2=z^2$ and $x+y+z=24$.]]`,'',EM('24(sqrt(2)-1)','-24(sqrt(2)+1)'),[r`[[得到 $x=y$，所以 $z=\pm\sqrt2x$。|You get $x=y$, so $z=\pm\sqrt2x$.]]`],{c:5}],
[56,'C',r`[[長方體表面積 1500 cm²，所有邊長總和 200 cm。求最大與最小體積。|A rectangular box has surface area 1500 cm² and total edge length 200 cm. Find its maximum and minimum volume.]]`,'',[[MX,'(87500+2500sqrt(10))/27','cm³'],[MN,'(87500-2500sqrt(10))/27','cm³']],[r`$x+y+z=50,\ xy+yz+zx=750$`,r`[[極值時有兩邊相等，令 $y=x$。|At an extreme two edges are equal. Set $y=x$.]]`],{c:5}],
[37,'C',r`[[產量 $P=bL^\alpha K^{1-\alpha}$（$b>0$，$0<\alpha<1$），預算條件 $mL+nK=p$。求使產量最大的 $L$ 與 $K$。|Production is $P=bL^\alpha K^{1-\alpha}$ with $b>0$ and $0<\alpha<1$, and the budget is $mL+nK=p$. Find the $L$ and $K$ that maximize production.]]`,'alpha m n p',[['L','alpha p/m'],['K','(1-alpha)p/n']],[r`[[兩個 Lagrange 方程式相除，消去 $\lambda$ 與 $b$。|Divide the two Lagrange equations to remove $\lambda$ and $b$.]]`,r`$\dfrac{\alpha K}{(1-\alpha)L}=\dfrac mn$`],{c:10}],
[61,'C',r`[[求 $f(x,y)=3x^2+y^2$ 在 $x^2+y^2=4y$ 下的最大值與最小值。最小值對應的 $\lambda$ 是多少？|Find the maximum and minimum of $f(x,y)=3x^2+y^2$ subject to $x^2+y^2=4y$. What is $\lambda$ at the minimum?]]`,'',[[MX,'18'],[MN,'0'],[r`\lambda`,'0']],[r`$6x=2\lambda x,\ 2y=\lambda(2y-4)$`,r`$x\neq0$ [[時 $\lambda=3$。|gives $\lambda=3$.]]`],{c:10}]
]);
