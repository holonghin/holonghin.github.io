const RF=(f,s='0')=>r`[[把 $${f}$ 展成 $x$ 的冪級數，寫出第 $n$ 項（$n$ 從 ${s} 開始）與收斂半徑。|Expand $${f}$ in powers of $x$. Give the $n$th term, starting at $n=${s}$, and the radius of convergence.]]`,u9=(t,R)=>[[TN,t],['R',R]];
D('11.9','以冪級數表示函數|Representations of Functions as Power Series',[
[1,'A',r`[[$${SG('c_nx^n','n=0')}$ 的收斂半徑是 10。求 $${SG('nc_nx^{n-1}')}$ 的收斂半徑。|The radius of convergence of $${SG('c_nx^n','n=0')}$ is 10. What is the radius of convergence of $${SG('nc_nx^{n-1}')}$?]]`,'',[['R','10']],[r`[[逐項微分不改變半徑。|Differentiating term by term does not change the radius.]]`]],
[3,'A',RF(r`\frac1{1+x}`),'x n',u9('(-1)^n x^n','1'),[r`$\dfrac1{1-r}=\sum r^n$[[，取 $r=-x$。| with $r=-x$.]]`]],
[4,'A',RF(r`\frac x{1+x}`),'x n',u9('(-1)^n x^(n+1)','1'),[r`[[先展開 $\frac1{1+x}$，再乘 $x$。|Expand $\frac1{1+x}$, then multiply by $x$.]]`]],
[5,'A',RF(r`\frac1{1-x^2}`),'x n',u9('x^(2n)','1'),[r`[[取 $r=x^2$。|Take $r=x^2$.]]`]],
[6,'A',RF(r`\frac5{1-4x^2}`),'x n',u9('5*4^n x^(2n)','1/2'),[r`[[取 $r=4x^2$。|Take $r=4x^2$.]]`]],
[7,'A',RF(r`\frac2{3-x}`),'x n',u9('2x^n/3^(n+1)','3'),[r`$\dfrac2{3-x}=\dfrac23\cdot\dfrac1{1-x/3}$`]],
[8,'A',RF(r`\frac4{2x+3}`),'x n',u9('4(-2)^n x^n/3^(n+1)','3/2'),[r`$\dfrac4{2x+3}=\dfrac43\cdot\dfrac1{1+2x/3}$`]],
[9,'A',RF(r`\frac{x^2}{x^4+16}`),'x n',u9('(-1)^n x^(4n+2)/16^(n+1)','2'),[r`$\dfrac{x^2}{16}\cdot\dfrac1{1+x^4/16}$`]],
[10,'A',RF(r`\frac x{2x^2+1}`),'x n',u9('(-1)^n 2^n x^(2n+1)','1/sqrt(2)'),[r`[[取 $r=-2x^2$。|Take $r=-2x^2$.]]`]],
[35,'A',r`[[用 $\arctan x=x-\dfrac{x^3}3+\dfrac{x^5}5-\cdots$ 求 $\arctan0.2$，準確到小數點後第五位。|Use $\arctan x=x-\dfrac{x^3}3+\dfrac{x^5}5-\cdots$ to compute $\arctan0.2$ correct to five decimal places.]]`,'',[['','0.1973956']],[r`$\dfrac{0.2^7}7\approx0.0000018$`],{tol:3e-5}],
[13,'B',RF(r`\frac{2x-4}{x^2-4x+3}`),'x n',u9('-(1+1/3^(n+1))x^n','1'),[r`$\dfrac{2x-4}{x^2-4x+3}=\dfrac1{x-1}+\dfrac1{x-3}$`,r`[[兩個半徑取小的。|Use the smaller of the two radii.]]`]],
[17,'B',RF(r`\frac x{(1+4x)^2}`),'x n',u9('(-4)^n (n+1) x^(n+1)','1/4'),[r`[[微分 $\frac1{1+4x}=\sum(-4x)^n$。|Differentiate $\frac1{1+4x}=\sum(-4x)^n$.]]`]],
[21,'B',r`[[把 $\ln(5-x)$ 展成 $x$ 的冪級數。寫出常數項、$n\ge1$ 的第 $n$ 項與收斂半徑。|Expand $\ln(5-x)$ in powers of $x$. Give the constant term, the $n$th term for $n\ge1$, and the radius of convergence.]]`,'x n',[[T('常數項|Constant term'),'ln(5)'],[TN,'-x^n/(n 5^n)'],['R','5']],[r`[[積分 $-\frac1{5-x}$。|Integrate $-\frac1{5-x}$.]]`]],
[27,'B',r`[[把 $\displaystyle\int\frac t{1-t^8}\,dt$ 寫成 $C$ 加冪級數，求第 $n$ 項（$n$ 從 0 開始）與收斂半徑。|Write $\displaystyle\int\frac t{1-t^8}\,dt$ as $C$ plus a power series. Give the $n$th term, starting at $n=0$, and the radius of convergence.]]`,'t n',u9('t^(8n+2)/(8n+2)','1'),[r`$\dfrac t{1-t^8}=\sum t^{8n+1}$`]],
[29,'B',r`[[把 $\displaystyle\int x^2\ln(1+x)\,dx$ 寫成 $C$ 加冪級數，求第 $n$ 項（$n$ 從 1 開始）與收斂半徑。|Write $\displaystyle\int x^2\ln(1+x)\,dx$ as $C$ plus a power series. Give the $n$th term, starting at $n=1$, and the radius of convergence.]]`,'x n',u9('(-1)^(n-1) x^(n+3)/(n(n+3))','1'),[r`$\ln(1+x)=\sum_{n=1}^\infty(-1)^{n-1}\dfrac{x^n}n$`]],
[31,'C',r`[[用冪級數求 $\displaystyle\int_0^{0.3}\frac x{1+x^3}\,dx$，準確到小數點後第六位。|Use a power series to approximate $\displaystyle\int_0^{0.3}\frac x{1+x^3}\,dx$ to six decimal places.]]`,'',[['','0.0445220']],[r`$\displaystyle\int\frac x{1+x^3}dx=\frac{x^2}2-\frac{x^5}5+\frac{x^8}8-\cdots$`,r`[[第四項 $\frac{0.3^{11}}{11}$ 大約是 $1.6\times10^{-7}$。|The fourth term, $\frac{0.3^{11}}{11}$, is about $1.6\times10^{-7}$.]]`],{tol:2e-5}],
[46,'C',r`[[由 $\frac1{1-x}=\sum x^n$（$|x|<1$）求下列級數的和：|Starting from $\frac1{1-x}=\sum x^n$ for $|x|<1$, find each sum:]] (a) $${SG('nx^{n-1}')}$, (b) $${SG(r`\frac n{2^n}`)}$, (c) $${SG(r`\frac{n^2}{2^n}`)}$`,'x',[[T('(a)'),'1/(1-x)^2'],[T('(b)'),'2'],[T('(c)'),'6']],[r`[[逐項微分。|Differentiate term by term.]]`,r`$n^2=n(n-1)+n$`]],
['P1','C',r`$f(x)=${SG(r`\frac{(-1)^n(2x-1)^{2n+1}}{(2n+1)3^n}`,'n=0')}$[[。求收斂半徑與 $f(1)$。|. Find the radius of convergence and $f(1)$.]]`,'',[['R','sqrt(3)/2'],['f(1)','sqrt(3)pi/6']],[r`$\dfrac{(2x-1)^2}3<1$`,r`[[和 $\arctan u=\sum\frac{(-1)^nu^{2n+1}}{2n+1}$ 比較，取 $u=\frac1{\sqrt3}$。|Compare with $\arctan u=\sum\frac{(-1)^nu^{2n+1}}{2n+1}$ at $u=\frac1{\sqrt3}$.]]`]]
]);
