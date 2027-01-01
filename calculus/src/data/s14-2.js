const LIM=(p,f)=>r`[[求極限|Find the limit]] $$\lim_{(x,y)\to(${p})}${f}$$`;
D('14.2','極限與連續|Limits and Continuity',[
[5,'A',LIM('3,2',r`(x^2y^3-4y^2)`),'',[['','56']],[r`[[多項式處處連續，可直接代入。|Polynomials are continuous, so substitute.]]`]],
[6,'A',LIM('5,-2',r`(x^2y+3xy^2+4)`),'',[['','14']],[r`[[直接代入。|Substitute directly.]]`]],
[7,'A',LIM('-3,1',r`\frac{x^2y-xy^3}{x-y+2}`),'',[['','-6']],[r`[[先確認分母不為 0。|Check first that the denominator is not 0.]]`]],
[8,'A',LIM('2,-1',r`\frac{x^2y+xy^2}{x^2-y^2}`),'',[['','-2/3']],[r`[[分母是 3，可直接代入。|The denominator is 3, so substitute.]]`]],
[9,'A',LIM(r`\pi,\frac\pi2`,r`y\sin(x-y)`),'',[['','pi/2']],[r`$\sin\frac\pi2=1$`]],
[10,'A',LIM('3,2',r`e^{\sqrt{2x-y}}`),'',[['','e^2']],[r`$\sqrt{2\cdot3-2}=2$`]],
[13,'A',r`$f(x,y)=\dfrac{y^2}{x^2+y^2}$[[。求沿 $x$ 軸與沿 $y$ 軸趨近原點的極限。$\lim_{(x,y)\to(0,0)}f$ 存在嗎？|. Find the limits as $(x,y)\to(0,0)$ along the $x$-axis and along the $y$-axis. Does the limit exist?]]`,'',[[T('沿 x 軸|Along x-axis'),'0'],[T('沿 y 軸|Along y-axis'),'1'],[T('極限|Limit'),1,EX]],[r`[[沿 $x$ 軸時 $y=0$。|Along the $x$-axis, $y=0$.]]`]],
[14,'A',r`$f(x,y)=\dfrac{2xy}{x^2+3y^2}$[[。求沿 $x$ 軸與沿 $y=x$ 趨近原點的極限。$\lim_{(x,y)\to(0,0)}f$ 存在嗎？|. Find the limits at the origin along the $x$-axis and along $y=x$. Does the limit exist?]]`,'',[[T('沿 x 軸|Along x-axis'),'0'],[r`y=x`,'1/2'],[T('極限|Limit'),1,EX]],[r`[[在 $y=x$ 上，|On $y=x$,]] $f=\frac{2x^2}{4x^2}$`]],
[15,'A',r`$f(x,y)=\dfrac{(x+y)^2}{x^2+y^2}$[[。求沿 $y=mx$ 趨近原點的極限。$\lim_{(x,y)\to(0,0)}f$ 存在嗎？|. Find the limit at the origin along $y=mx$. Does the limit exist?]]`,'m',[['y=mx','(1+m)^2/(1+m^2)'],[T('極限|Limit'),1,EX]],[r`[[結果若與 $m$ 有關，極限就不存在。|If the result depends on $m$, the limit does not exist.]]`]],
[27,'A',r`[[求極限|Find the limit]] $$\lim_{(x,y,z)\to(6,1,-2)}\sqrt{x+z}\,\cos(\pi y)$$`,'',[['','-2']],[r`$\cos\pi=-1$`]],
[11,'B',LIM('1,1',r`\frac{x^2y^3-x^3y^2}{x^2-y^2}`),'',[['','-1/2']],[r`[[分子分母都有因式 $x-y$。|Both numerator and denominator have the factor $x-y$.]]`]],
[24,'B',LIM('0,0',r`\frac{x^3-y^3}{x^2+xy+y^2}`),'',[['','0']],[r`$x^3-y^3=(x-y)(x^2+xy+y^2)$`]],
[25,'B',LIM('0,0',r`\frac{x^2+y^2}{\sqrt{x^2+y^2+1}-1}`),'',[['','2']],[r`[[分子分母同乘 $\sqrt{x^2+y^2+1}+1$。|Multiply top and bottom by $\sqrt{x^2+y^2+1}+1$.]]`]],
[26,'B',r`$f(x,y)=\dfrac{xy^4}{x^2+y^8}$[[。求沿 $y=x$ 與沿 $x=y^4$ 趨近原點的極限。$\lim_{(x,y)\to(0,0)}f$ 存在嗎？|. Find the limits at the origin along $y=x$ and along $x=y^4$. Does the limit exist?]]`,'',[['y=x','0'],['x=y^4','1/2'],[T('極限|Limit'),1,EX]],[r`[[所有直線都給 0 仍不夠，要試曲線。|Getting 0 along every line is not enough. Try a curve.]]`]],
[32,'B',r`[[用夾擠定理求極限|Use the Squeeze Theorem to find]] $$\lim_{(x,y)\to(0,0)}\frac{xy}{\sqrt{x^2+y^2}}$$`,'',[['','0']],[r`$|x|\le\sqrt{x^2+y^2}$[[，所以|, so]] $\left|\dfrac{xy}{\sqrt{x^2+y^2}}\right|\le|y|$`]],
[49,'C',r`$f(x,y)=\dfrac{x^2y^3}{2x^2+y^2}$ [[（原點除外），$f(0,0)=1$。求 $\lim_{(x,y)\to(0,0)}f$。$f$ 在原點連續嗎？|away from the origin and $f(0,0)=1$. Find $\lim_{(x,y)\to(0,0)}f$. Is $f$ continuous at the origin?]]`,'',[[r`\lim f`,'0'],[T('連續|Continuous'),1,YN]],[r`$\dfrac{x^2}{2x^2+y^2}\le\dfrac12$`,r`[[連續要求極限等於 $f(0,0)$。|Continuity requires the limit to equal $f(0,0)$.]]`]],
[51,'C',r`[[用極座標求|Use polar coordinates to find]] $$\lim_{(x,y)\to(0,0)}\frac{x^3+y^3}{x^2+y^2}$$ [[先把函數寫成 $r,\theta$ 的式子。|First write the function in terms of $r,\theta$.]]`,'r theta',[[r`f`,'r(cos(theta)^3+sin(theta)^3)'],[T('極限|Limit'),'0']],[r`$x=r\cos\theta,\ y=r\sin\theta$`,r`$|\cos^3\theta+\sin^3\theta|\le2$`]],
[53,'C',r`[[用極座標求|Use polar coordinates to find]] $$\lim_{(x,y)\to(0,0)}\frac{e^{-x^2-y^2}-1}{x^2+y^2}$$`,'',[['','-1']],[r`[[變成單變數極限|It becomes the one-variable limit]] $\lim_{r\to0^+}\dfrac{e^{-r^2}-1}{r^2}$`,r`[[用羅必達法則。|Use l'Hospital's Rule.]]`]]
]);
