M2('1.5',[
q1(26,'B',r`[[求 $h(x)=\dfrac{6-3x}{5x+7}$ 的反函數。|Find a formula for the inverse of $h(x)=\dfrac{6-3x}{5x+7}$.]]`,'x',[['h^{-1}(x)','(6-7x)/(5x+3)']],'[[去分母後，把含 $x$ 的項移到同一邊。|Clear the denominator and collect the terms with $x$ on one side.]]'),
q1(29,'B',r`[[求 $y=(2+\sqrt[3]x)^5$ 的反函數。|Find a formula for the inverse of $y=(2+\sqrt[3]x)^5$.]]`,'x',[['f^{-1}(x)','(x^(1/5)-2)^3']],'[[先開五次方根，減 2，再三次方。|Take the fifth root, subtract 2, then cube.]]',{env:env({x:[33,60]})}),
q1(58,'B',r`[[解方程式：|Solve for $x$:]] (a) $\log_2(x^2-x-1)=2$ [[（由小到大）|(in increasing order)]], (b) $1+e^{4x+1}=20$`,'',[[r`\text{(a)}\ x_1`,'(1-sqrt21)/2'],['x_2','(1+sqrt21)/2'],[r`\text{(b)}\ x`,'(ln19-1)/4']],r`[[(a) 等於 $x^2-x-1=2^2$。|(a) is the same as $x^2-x-1=2^2$.]]`),
q1(60,'B',r`[[解方程式：|Solve for $x$:]] (a) $\ln(\ln x)=0$, (b) $\dfrac{60}{1+e^{-x}}=4$`,'',[[r`\text{(a)}`,'e'],[r`\text{(b)}`,'-ln14']],'[[(b) 先解出 $1+e^{-x}$。|In (b), solve for $1+e^{-x}$ first.]]'),
q1(63,'B',r`[[設 $f(x)=\ln(e^x-3)$。(a) 定義域是 $x>a$，求 $a$。(b) 求 $f^{-1}(x)$。|Let $f(x)=\ln(e^x-3)$. (a) The domain is $x>a$. Find $a$. (b) Find $f^{-1}(x)$.]]`,'x',[['a','ln3'],['f^{-1}(x)','ln(e^x+3)']],'[[$\\ln$ 裡面必須是正數。|The input of $\\ln$ must be positive.]]'),
q1('P7','C',r`[[解方程式|Solve]] $$\arctan(2x)+\arctan(3x)=\frac\pi4$$`,'',[['x','1/6']],[r`[[兩邊取 $\tan$，用和角公式。|Take $\tan$ of both sides and use the addition formula.]]`,r`[[得到兩個根，負的那一個代回去會是 $-\frac{3\pi}4$，要捨去。|You get two roots. The negative one gives $-\frac{3\pi}4$ when substituted back, so discard it.]]`]),
q1('P8','C',r`(a) [[把 $\sin(2\arctan x)$ 化簡成不含三角函數的式子。|Simplify $\sin(2\arctan x)$ to an expression without trig functions.]] (b) [[求 $\arcsin(\sin5)$ 的值。|Find the value of $\arcsin(\sin5)$.]]`,'x',[[r`\text{(a)}`,'2x/(1+x^2)'],[r`\text{(b)}`,'5-2pi']],[r`$\sin2\theta=2\sin\theta\cos\theta$`,r`[[找出在 $\left[-\frac\pi2,\frac\pi2\right]$ 內、和 5 相差 $2\pi$ 整數倍的角。|Find the angle in $\left[-\frac\pi2,\frac\pi2\right]$ that differs from 5 by a multiple of $2\pi$.]]`])
]);
M2('2.2',[
Lm(34,'B','0^+',r`\ln(\sin x)`,'-inf',r`[[$x\to0^+$ 時 $\sin x\to0^+$。|As $x\to0^+$, $\sin x\to0^+$.]]`),
Lm(37,'B','1',r`\frac{x^2+2x}{x^2-2x+1}`,'inf','[[分母是 $(x-1)^2$，恆正。|The denominator is $(x-1)^2$, which is always positive.]]'),
Lm(39,'B','0',r`\left(\ln x^2-x^{-2}\right)`,'-inf','[[兩項分別趨近什麼？|What does each term approach?]]'),
Lm(40,'B','0^+',r`\left(\frac1x-\ln x\right)`,'inf','[[兩項分別趨近什麼？|What does each term approach?]]'),
q1(20,'B',r`[[求 $f(x)=\dfrac{x^2-3x}{x^2-9}$ 在 $x\to-3$ 的左、右極限。|Find the left and right limits of $f(x)=\dfrac{x^2-3x}{x^2-9}$ as $x\to-3$.]]`,'',[[LF,'inf'],[RG,'-inf']],['[[先約分。|Cancel first.]]','[[再看 $\\dfrac x{x+3}$ 在 $-3$ 兩側的正負號。|Then check the sign of $\\dfrac x{x+3}$ on each side of $-3$.]]']),
q1('P3','C',r`[[求 $f(x)=\dfrac1{1+2^{1/(x-1)}}$ 在 $x\to1$ 的左、右極限，並判斷雙邊極限是否存在。|Find the left and right limits of $f(x)=\dfrac1{1+2^{1/(x-1)}}$ as $x\to1$, and decide whether the two-sided limit exists.]]`,'',[[LF,'1'],[RG,'0'],[TT,1,EX]],r`[[$x\to1^-$ 時 $\frac1{x-1}\to-\infty$。|As $x\to1^-$, $\frac1{x-1}\to-\infty$.]]`),
q1('P4','C',r`$f(x)=\lfloor2x\rfloor-2\lfloor x\rfloor$[[。求 (a) $\lim_{x\to1^-}f(x)$，(b) $\lim_{x\to1^+}f(x)$，(c) $\lim_{x\to\frac14}f(x)$。|. Find (a) $\lim_{x\to1^-}f(x)$, (b) $\lim_{x\to1^+}f(x)$, (c) $\lim_{x\to\frac14}f(x)$.]]`,'',[[r`\text{(a)}`,'1'],[r`\text{(b)}`,'0'],[r`\text{(c)}`,'0']],'[[代入 0.99 和 1.01 看兩個取整各是多少。|Try 0.99 and 1.01 and read off both floors.]]')
]);
M2('2.3',[
q1(40,'B',r`[[若對所有 $x$，$2x\le g(x)\le x^4-x^2+2$，求 $\lim_{x\to1}g(x)$。|If $2x\le g(x)\le x^4-x^2+2$ for all $x$, evaluate $\lim_{x\to1}g(x)$.]]`,'','2','[[用夾擠定理。|Use the Squeeze Theorem.]]'),
Lm(43,'B','-4',r`(|x+4|-2x)`,'8','[[絕對值是連續函數，直接代入。|The absolute value is continuous, so substitute.]]'),
Lm(45,'B','0.5^-',r`\frac{2x-1}{|2x^3-x^2|}`,'-4',r`$|2x^3-x^2|=x^2|2x-1|$`),
Lm(46,'B','-2',r`\frac{2-|x|}{2+x}`,'1','[[$x$ 靠近 $-2$ 時 $|x|=-x$。|Near $-2$, $|x|=-x$.]]'),
Lm(48,'B','0^+',r`\left(\frac1x-\frac1{|x|}\right)`,'0','[[$x>0$ 時 $|x|=x$。|For $x>0$, $|x|=x$.]]'),
Lm('P2','C','0',r`\frac{\sqrt{1+x}-\sqrt[3]{1+x}}x`,'1/6',['[[分子減 1 再加 1，拆成兩個極限。|Subtract and add 1 in the numerator to split it into two limits.]]',r`[[或令 $u=\sqrt[6]{1+x}$。|Or let $u=\sqrt[6]{1+x}$.]]`]),
Lm('P3','C','1',r`\frac{\sqrt{x+3}-2}{\sqrt[3]x-1}`,'3/4',[HC,r`$x-1=(\sqrt[3]x-1)(\sqrt[3]{x^2}+\sqrt[3]x+1)$`])
]);
M2('2.4',[
q1(12,'B',r`[[晶體爐的溫度（°C）與功率 $w$（瓦）的關係是 $T(w)=0.1w^2+2.155w+20$。(a) 維持 200°C 需要多少功率？(b) 溫度要在 200°C ± 1°C 以內，功率的範圍是 $w_1<w<w_2$，求 $w_1,w_2$。|The temperature (°C) of a crystal growth furnace with power input $w$ watts is $T(w)=0.1w^2+2.155w+20$. (a) How much power maintains 200°C? (b) To stay within 1°C of 200°C the power must satisfy $w_1<w<w_2$. Find $w_1$ and $w_2$.]]`,'',[[r`\text{(a)}`,'(-2.155+sqrt(2.155^2+72))/0.2','W',.0004],['w_1','(-2.155+sqrt(2.155^2+71.6))/0.2','W',.0004],['w_2','(-2.155+sqrt(2.155^2+72.4))/0.2','W',.0004]],'[[解 $T(w)=199,\\ 200,\\ 201$ 的正根。|Take the positive roots of $T(w)=199,\\ 200,\\ 201$.]]'),
EP(22,'B',r`\lim_{x\to-1.5}\frac{9-4x^2}{3+2x}=6`,'epsilon/2','[[約分後是一次函數。|After canceling it is linear.]]'),
EP(26,'B',r`\lim_{x\to0}x^3=0`,'epsilon^(1/3)',r`$|x^3|<\varepsilon$`),
EP(28,'B',r`\lim_{x\to-6^+}\sqrt[8]{6+x}=0`,'epsilon^8',r`[[條件是 $0<x+6<\delta$。|The condition is $0<x+6<\delta$.]]`),
EP(30,'B',r`\lim_{x\to2}(x^2+2x-7)=1`,'sqrt(9+epsilon)-3',[r`$x^2+2x-8=(x+1)^2-9$`,'[[右側的限制比較嚴。|The right side is the tighter one.]]']),
EP(32,'C',r`\lim_{x\to2}x^3=8`,'(8+epsilon)^(1/3)-2',[r`$8-\varepsilon<x^3<8+\varepsilon$`,'[[比較左右兩側的距離，取小的。|Compare the distances on both sides and take the smaller.]]'],{env:env({epsilon:[.2,1.9]})}),
q1(43,'C',r`[[要用定義證明 $\lim_{x\to0^+}\ln x=-\infty$：給定 $N<0$，找最大的 $\delta$ 使 $0<x<\delta$ 時 $\ln x<N$。|To prove $\lim_{x\to0^+}\ln x=-\infty$ from the definition: given $N<0$, find the largest $\delta$ such that $\ln x<N$ whenever $0<x<\delta$.]]`,'N',[[r`\delta`,'e^N']],r`[[$\ln x<N$ 就是 $x<\ ?$|$\ln x<N$ means $x<\ ?$]]`)
]);
M2('2.5',[
q1(33,'B',r`$M(x)=\sqrt{1+\dfrac1x}$ [[在定義域上連續。定義域是 $x\le a$ 或 $x>b$，求 $a,b$。|is continuous on its domain, which is $x\le a$ or $x>b$. Find $a$ and $b$.]]`,'',[['a','-1'],['b','0']],r`$\dfrac{x+1}x\ge0$`),
q1(34,'B',r`$g(t)=\cos^{-1}(e^t-1)$ [[在定義域 $t\le a$ 上連續。求 $a$。|is continuous on its domain $t\le a$. Find $a$.]]`,'',[['a','ln2']],r`$-1\le e^t-1\le1$`),
Lm(36,'B',r`\pi/2`,r`\sin(\tan(\cos\theta))`,'0','[[合成函數連續，由內往外代入。|The composite is continuous. Substitute from the inside out.]]',{v:r`\theta`,vs:''}),
q1(42,'B',r`$$f(x)=\begin{cases}\sin x&x<\pi/4\\\cos x&x\ge\pi/4\end{cases}$$ [[求 $x\to\frac\pi4$ 的左、右極限，並判斷 $f$ 在 $\frac\pi4$ 是否連續。|Find the left and right limits as $x\to\frac\pi4$ and decide whether $f$ is continuous at $\frac\pi4$.]]`,'',[[LF,'sqrt2/2'],[RG,'sqrt2/2'],[T('連續|Continuous'),0,YN]],'[[比較左極限、右極限和 $f(\\frac\\pi4)$。|Compare both limits with $f(\\frac\\pi4)$.]]'),
q1(50,'B',r`[[設 $f(x)=\dfrac1x,\ g(x)=\dfrac1{x^2}$。(a) 求 $(f\circ g)(x)$。(b) $f\circ g$ 是否處處連續？|Let $f(x)=\dfrac1x$ and $g(x)=\dfrac1{x^2}$. (a) Find $(f\circ g)(x)$. (b) Is $f\circ g$ continuous everywhere?]]`,'x',[[r`(f\circ g)(x)`,'x^2'],[r`\text{(b)}`,1,YN]],'[[$g(0)$ 有定義嗎？|Is $g(0)$ defined?]]'),
q1('P4','C',r`$$f(x)=\begin{cases}\dfrac{x^2+ax+b}{x-1}&x\ne1\\5&x=1\end{cases}$$ [[處處連續。求 $a,b$。|is continuous everywhere. Find $a$ and $b$.]]`,'',[['a','3'],['b','-4']],['[[極限存在，所以分子在 $x=1$ 必須是 0。|The limit exists, so the numerator must be 0 at $x=1$.]]','[[約分後的極限要等於 5。|After canceling, the limit must be 5.]]']),
q1('P5','C',r`[[設 $f(x)=\lfloor x^2\rfloor$。(a) $f$ 在 $0<x\le2$ 上有幾個不連續點？(b) 求 $x\to\sqrt2$ 的左、右極限。|Let $f(x)=\lfloor x^2\rfloor$. (a) How many discontinuities does $f$ have on $0<x\le2$? (b) Find the left and right limits as $x\to\sqrt2$.]]`,'',[[r`\text{(a)}`,'4'],[LF,'1'],[RG,'2']],'[[$x^2$ 通過整數時才會跳躍。|Jumps occur only when $x^2$ passes an integer.]]')
]);
M2('2.6',[
Lm(36,'B',r`\infty`,r`\frac{\sin^2x}{x^2+1}`,'0',r`$0\le\sin^2x\le1$`),
Lm(40,'B','0^+',r`\arctan(\ln x)`,'-pi/2',r`[[$x\to0^+$ 時 $\ln x\to-\infty$。|As $x\to0^+$, $\ln x\to-\infty$.]]`),
Lm(42,'B',r`\infty`,r`\left[\ln(2+x)-\ln(1+x)\right]`,'0','[[合併成一個對數。|Combine into one logarithm.]]'),
Lm(45,'B',r`-\infty`,r`\left(\sqrt{x^2+x+1}+x\right)`,'-1/2',[HC,'[[$x<0$ 時 $\\sqrt{x^2}=-x$。|For $x<0$, $\\sqrt{x^2}=-x$.]]']),
q1(49,'B',r`[[求 $y=\dfrac{2x^2+x-1}{x^2+x-2}$ 的水平漸近線 $y=c$ 與鉛直漸近線 $x=a_1,\ x=a_2$（$a_1<a_2$）。|Find the horizontal asymptote $y=c$ and the vertical asymptotes $x=a_1,\ x=a_2$ ($a_1<a_2$) of $y=\dfrac{2x^2+x-1}{x^2+x-2}$.]]`,'',[['c','2'],['a_1','-2'],['a_2','1']],'[[把分母因式分解。|Factor the denominator.]]'),
q1(44,'C',r`[[設 $f(x)=\dfrac2x-\dfrac1{\ln x}$。求 $x\to\infty$、$x\to0^+$、$x\to1^-$、$x\to1^+$ 的極限。|Let $f(x)=\dfrac2x-\dfrac1{\ln x}$. Find the limits as $x\to\infty$, $x\to0^+$, $x\to1^-$ and $x\to1^+$.]]`,'',[[r`x\to\infty`,'0'],[r`x\to0^+`,'inf'],[r`x\to1^-`,'inf'],[r`x\to1^+`,'-inf']],r`[[$x<1$ 時 $\ln x<0$，$x>1$ 時 $\ln x>0$。|$\ln x<0$ for $x<1$ and $\ln x>0$ for $x>1$.]]`),
q1('P3','C',r`[[求正數 $a,b$ 使|Find positive numbers $a,b$ such that]] $$\lim_{x\to\infty}\left(\sqrt{4x^2+ax+1}-bx\right)=3$$`,'',[['a','12'],['b','2']],['[[極限有限，所以 $b^2=4$。|The limit is finite, so $b^2=4$.]]',HC])
]);
M2('2.7',[
q1(9,'B',r`[[求曲線 $y=3+4x^2-2x^3$ 在 $x=a$ 的切線斜率，以及在 $(1,5)$、$(2,3)$ 的切線方程式。|Find the slope of the tangent to $y=3+4x^2-2x^3$ at $x=a$, and equations of the tangent lines at $(1,5)$ and $(2,3)$.]]`,'a x',[[SL,'8a-6a^2'],[r`(1,5):\ y=`,'2x+3'],[r`(2,3):\ y=`,'-8x+19']],r`$\displaystyle\lim_{h\to0}\frac{f(a+h)-f(a)}h$`),
q1(14,'B',r`[[質點的位移是 $s=\frac12t^2-6t+23$（公尺，秒）。求 (a) $[4,8]$ 與 (b) $[6,8]$ 的平均速度，(c) $t=8$ 的瞬時速度。|A particle’s displacement is $s=\frac12t^2-6t+23$ (meters, seconds). Find the average velocity over (a) $[4,8]$ and (b) $[6,8]$, and (c) the instantaneous velocity at $t=8$.]]`,'',[[r`\text{(a)}`,'0','m/s'],[r`\text{(b)}`,'1','m/s'],[r`\text{(c)}`,'2','m/s']],r`[[平均速度是 $\dfrac{\Delta s}{\Delta t}$。|Average velocity is $\dfrac{\Delta s}{\Delta t}$.]]`),
q1(21,'B',r`[[用定義求 $f(x)=\dfrac{x^2}{x+6}$ 的 $f'(3)$。|Use the definition to find $f'(3)$ for $f(x)=\dfrac{x^2}{x+6}$.]]`,'',[["f'(3)",'5/9']],r`$\displaystyle\lim_{x\to3}\frac{f(x)-f(3)}{x-3}$`),
q1(29,'B',r`[[設 $f(x)=3x^2-x^3$。求 $f'(1)$ 與曲線在 $(1,2)$ 的切線方程式。|Let $f(x)=3x^2-x^3$. Find $f'(1)$ and an equation of the tangent line at $(1,2)$.]]`,'x',[["f'(1)",'3'],['y','3x-1']],r`$y-2=f'(1)(x-1)$`),
q1(32,'B',r`[[設 $G(x)=4x^2-x^3$。求 $G'(a)$，以及曲線在 $(2,8)$、$(3,9)$ 的切線方程式。|Let $G(x)=4x^2-x^3$. Find $G'(a)$ and equations of the tangent lines at $(2,8)$ and $(3,9)$.]]`,'a x',[["G'(a)",'8a-3a^2'],[r`(2,8):\ y=`,'4x'],[r`(3,9):\ y=`,'-3x+18']],r`$\displaystyle\lim_{h\to0}\frac{G(a+h)-G(a)}h$`),
q1('P4','C',r`[[已知 $f(a)=2,\ f'(a)=-3$，求|Given $f(a)=2$ and $f'(a)=-3$, evaluate]] $$\lim_{h\to0}\frac{[f(a+2h)]^2-4}h$$`,'','-24',['[[分子用平方差分解。|Factor the numerator as a difference of squares.]]',r`$\dfrac{f(a+2h)-f(a)}h\to2f'(a)$`]),
q1('P5','C',r`[[求同時與 $y=x^2$ 和 $y=x^2-4x+8$ 相切的直線。|Find the line that is tangent to both $y=x^2$ and $y=x^2-4x+8$.]]`,'x',[['y','2x-1']],['[[設兩個切點的 $x$ 座標是 $a$ 與 $b$，寫出兩條切線。|Call the points of tangency $x=a$ and $x=b$ and write both tangent lines.]]','[[斜率與截距都要相等。|Both slopes and intercepts must agree.]]'])
]);
M2('2.8',[
q1(20,'B',r`[[設 $f(x)=x^3$。用定義求 $f'(x)$，並求 $f'(-2)$。|Let $f(x)=x^3$. Use the definition to find $f'(x)$, then find $f'(-2)$.]]`,'x',[["f'(x)",'3x^2'],["f'(-2)",'12']],r`$(x+h)^3=x^3+3x^2h+3xh^2+h^3$`),
q1(23,'B',r`[[用定義求 $f(t)=2.5t^2+6t$ 的導函數。|Use the definition to find the derivative of $f(t)=2.5t^2+6t$.]]`,'t',[["f'(t)",'5t+6']],r`$\displaystyle\lim_{h\to0}\frac{f(t+h)-f(t)}h$`),
q1(25,'B',r`[[用定義求 $A(p)=4p^3+3p$ 的導函數。|Use the definition to find the derivative of $A(p)=4p^3+3p$.]]`,'p',[["A'(p)",'12p^2+3']],r`$\displaystyle\lim_{h\to0}\frac{A(p+h)-A(p)}h$`),
q1(35,'B',r`[[設 $f(x)=x^4+2x$。用定義求 $f'(x)$，並找出切線水平的 $x$。|Let $f(x)=x^4+2x$. Use the definition to find $f'(x)$, and find the $x$ where the tangent line is horizontal.]]`,'x',[["f'(x)",'4x^3+2'],['x','-(1/2)^(1/3)']],r`[[水平切線的斜率是 0。|A horizontal tangent has slope 0.]]`),
q1('P5','B',r`[[設 $f(x)=|x^2-4|$。求不可微的兩點（由小到大）以及 $f'(1)$。|Let $f(x)=|x^2-4|$. Find the two points where $f$ is not differentiable (in increasing order), and find $f'(1)$.]]`,'',[['x_1','-2'],['x_2','2'],["f'(1)",'-2']],'[[$-2<x<2$ 時 $f(x)=4-x^2$。|For $-2<x<2$, $f(x)=4-x^2$.]]'),
q1('P6','C',r`$f(x)=\max\{x^2,\,2x\}$[[。求不可微的兩點（由小到大），以及 $x=2$ 的左、右導數。|. Find the two points where $f$ is not differentiable (in increasing order), and the left and right derivatives at $x=2$.]]`,'',[['x_1','0'],['x_2','2'],["f'_-(2)",'2'],["f'_+(2)",'4']],'[[先判斷在哪一段 $x^2$ 比 $2x$ 大。|First decide where $x^2$ is larger than $2x$.]]'),
q1('P7','C',r`[[$f$ 對所有 $x,y$ 滿足 $f(x+y)=f(x)+f(y)+2xy$，且 $\displaystyle\lim_{h\to0}\frac{f(h)}h=3$。求 $f'(x)$ 與 $f(x)$。|Suppose $f(x+y)=f(x)+f(y)+2xy$ for all $x,y$, and $\displaystyle\lim_{h\to0}\frac{f(h)}h=3$. Find $f'(x)$ and $f(x)$.]]`,'x',[["f'(x)",'2x+3'],['f(x)','x^2+3x']],[r`[[用定義，把 $f(x+h)$ 用條件展開。|Use the definition and expand $f(x+h)$ with the given rule.]]`,'[[$f(0)=0$。|$f(0)=0$.]]'])
]);
