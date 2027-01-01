const RT6=(f,s='n=1')=>r`$${SG(f,s)}$[[。用比值審斂法，求 $L=\displaystyle\lim_{n\to\infty}\left|\frac{a_{n+1}}{a_n}\right|$（可填 $\infty$），並判斷級數。|. Use the Ratio Test: find $L=\displaystyle\lim_{n\to\infty}\left|\frac{a_{n+1}}{a_n}\right|$ (possibly $\infty$) and decide whether the series converges.]]`,RO=(f,s='n=1')=>r`$${SG(f,s)}$[[。用根值審斂法，求 $L=\displaystyle\lim_{n\to\infty}\sqrt[n]{|a_n|}$（可填 $\infty$），並判斷級數。|. Use the Root Test: find $L=\displaystyle\lim_{n\to\infty}\sqrt[n]{|a_n|}$ (possibly $\infty$) and decide whether the series converges.]]`,q6=(a,c)=>[['L',a],[TC,c,CV]],h6=[r`[[$L<1$ 收斂，$L>1$ 發散，$L=1$ 無法判定。|$L<1$: converges. $L>1$: diverges. $L=1$: no conclusion.]]`];
D('11.6','比值與根值審斂法|The Ratio and Root Tests',[
[3,'A',RT6(r`\frac n{5^n}`),'',q6('1/5',0),h6],
[4,'A',RT6(r`\frac{(-2)^n}{n^2}`),'',q6('2',1),h6],
[6,'A',RT6(r`\frac{(-3)^n}{(2n+1)!}`,'n=0'),'',q6('0',0),[r`$(2n+3)!=(2n+3)(2n+2)(2n+1)!$`]],
[7,'A',RT6(r`\frac1{n!}`),'',q6('0',0),[r`$\dfrac{n!}{(n+1)!}=\dfrac1{n+1}$`]],
[8,'A',RT6(r`ne^{-n}`),'',q6('1/e',0),h6],
[9,'A',RT6(r`\frac{10^n}{(n+1)4^{2n+1}}`),'',q6('5/8',0),[r`$4^{2n+3}=16\cdot4^{2n+1}$`]],
[10,'A',RT6(r`\frac{n!}{100^n}`),'',q6('inf',1),[r`$\dfrac{(n+1)!}{n!}=n+1$`]],
[21,'A',RO(r`\left(\frac{n^2+1}{2n^2+1}\right)^n`),'',q6('1/2',0),h6],
[22,'A',RO(r`\frac{(-2)^n}{n^n}`),'',q6('0',0),h6],
[23,'A',RO(r`\frac{(-1)^{n-1}}{(\ln n)^n}`,'n=2'),'',q6('0',0),h6],
[14,'B',RT6(r`\frac{n!}{n^n}`),'',q6('1/e',0),[r`$\left(\dfrac n{n+1}\right)^n\to\dfrac1e$`]],
[16,'B',RT6(r`\frac{(2n)!}{(n!)^2}`),'',q6('4',1),[r`$\dfrac{(2n+2)(2n+1)}{(n+1)^2}$`]],
[19,'B',RT6(r`\frac{2\cdot4\cdot6\cdots(2n)}{n!}`),'',q6('2',1),[r`[[分子等於 $2^nn!$。|The numerator equals $2^nn!$.]]`]],
[24,'B',RO(r`\left(\frac{-2n}{n+1}\right)^{5n}`),'',q6('32',1),[r`$\sqrt[n]{|a_n|}=\left(\dfrac{2n}{n+1}\right)^5$`]],
[25,'B',RO(r`\left(1+\frac1n\right)^{n^2}`),'',q6('e',1),[r`$\sqrt[n]{a_n}=\left(1+\frac1n\right)^n$`]],
[40,'C',r`[[求最小的正整數 $k$，使|Find the smallest positive integer $k$ for which]] $${SG(r`\frac{(n!)^2}{(kn)!}`)}$ [[收斂，並求這個 $k$ 的比值極限 $L$。|converges, and the ratio limit $L$ for that $k$.]]`,'',[['k','2'],['L','1/4']],[r`[[$k=1$ 時 $a_n=n!$。|When $k=1$, $a_n=n!$.]]`,r`[[$k=2$ 時比值是 $\frac{(n+1)^2}{(2n+2)(2n+1)}$。|When $k=2$ the ratio is $\frac{(n+1)^2}{(2n+2)(2n+1)}$.]]`]],
[43,'C',r`[[對 $${SG(r`\frac1{n2^n}`)}$，(a) 求 $s_5$。(b) 比值 $r_n=\frac{a_{n+1}}{a_n}$ 遞增到 $L$，此時 $R_n\le\frac{a_{n+1}}{1-L}$。求 $R_5$ 的上界。|For $${SG(r`\frac1{n2^n}`)}$: (a) find $s_5$. (b) The ratios $r_n=\frac{a_{n+1}}{a_n}$ increase to $L$, and then $R_n\le\frac{a_{n+1}}{1-L}$. Bound $R_5$.]]`,'',[['s_5','661/960'],[r`R_5\le`,'1/192']],[r`$r_n=\dfrac n{2(n+1)}$`,r`$a_6=\dfrac1{6\cdot64}$`]],
['P1','C',r`[[設 $c>0$。(a) 求 $${SG(r`\frac{n^n}{c^n\,n!}`)}$ 的比值極限 $L$，用 $c$ 表示。(b) $c>c_0$ 時收斂，$c<c_0$ 時發散，求 $c_0$。|Let $c>0$. (a) Find the ratio limit $L$ of $${SG(r`\frac{n^n}{c^n\,n!}`)}$ in terms of $c$. (b) It converges for $c>c_0$ and diverges for $c<c_0$. Find $c_0$.]]`,'c',[['L','e/c'],['c_0','e']],[r`$\dfrac{a_{n+1}}{a_n}=\dfrac1c\left(1+\dfrac1n\right)^n$`]]
]);
