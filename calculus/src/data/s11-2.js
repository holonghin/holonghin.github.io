const GS=f=>r`[[求公比 $r$，並判斷級數的斂散性：|Find the common ratio $r$ and decide whether the series converges:]] $${f}$`,FS=f=>r`[[求級數的和：|Find the sum of the series:]] $${f}$`;
D('11.2','級數|Series',[
[3,'A',r`[[級數 $\sum a_n$ 的部分和是 $s_n=2-3(0.8)^n$。求級數的和。|The partial sums of $\sum a_n$ are $s_n=2-3(0.8)^n$. Find the sum of the series.]]`,'',[['','2']],[r`[[級數的和就是 $\lim s_n$。|The sum of the series is $\lim s_n$.]]`]],
[4,'A',r`[[級數 $\sum a_n$ 的部分和是 $s_n=\dfrac{n^2-1}{4n^2+1}$。求級數的和。|The partial sums of $\sum a_n$ are $s_n=\dfrac{n^2-1}{4n^2+1}$. Find the sum of the series.]]`,'',[['','1/4']],[r`[[級數的和就是 $\lim s_n$。|The sum of the series is $\lim s_n$.]]`]],
[23,'A',GS(r`3-4+\frac{16}3-\frac{64}9+\cdots`),'',[['r','-4/3'],[TC,1,CV]],[r`[[幾何級數在 $|r|<1$ 時收斂。|A geometric series converges when $|r|<1$.]]`]],
[25,'A',FS(r`10-2+0.4-0.08+\cdots`),'',[['','25/3']],[r`$a=10,\ r=-\frac15$`,r`$\dfrac a{1-r}$`]],
[27,'A',FS(SG(r`12(0.73)^{n-1}`)),'',[['','400/9']],[r`$\dfrac a{1-r}$`]],
[29,'A',FS(SG(r`\frac{(-3)^{n-1}}{4^n}`)),'',[['','1/7']],[r`[[首項是 $\frac14$，公比是 $-\frac34$。|The first term is $\frac14$ and the ratio is $-\frac34$.]]`]],
[31,'A',GS(SG(r`\frac{e^{2n}}{6^{n-1}}`)),'',[['r','e^2/6'],[TC,1,CV]],[r`$e^2\approx7.39$`]],
[39,'A',FS(SG(r`3^{n+1}4^{-n}`)),'',[['','9']],[r`[[首項要代 $n=1$，得到 $\frac94$。|Put $n=1$ to get the first term, $\frac94$.]]`]],
[37,'A',r`$${SG(r`\frac{2+n}{1-2n}`)}$[[。求 $\lim a_n$，並判斷級數的斂散性。|. Find $\lim a_n$ and decide whether the series converges.]]`,'',[[r`\lim a_n`,'-1/2'],[TC,1,CV]],[r`[[一般項不趨近 0 時級數發散。|A series diverges when its terms do not approach 0.]]`]],
[53,'A',r`[[把循環小數 $0.\overline8=0.8888\ldots$ 寫成分數。|Write $0.\overline8=0.8888\ldots$ as a fraction.]]`,'',[['','8/9']],[r`$\frac8{10}+\frac8{10^2}+\cdots$`]],
[17,'B',FS(SG(r`\left(\frac1{n+2}-\frac1n\right)`)),'',[['','-3/2']],[r`[[寫出 $s_n$，看哪些項沒有消掉。|Write out $s_n$ and see which terms survive.]]`]],
[19,'B',FS(SG(r`\frac3{n(n+3)}`)),'',[['','11/6']],[r`$\dfrac3{n(n+3)}=\dfrac1n-\dfrac1{n+3}$`]],
[21,'B',FS(SG(r`\left(e^{1/n}-e^{1/(n+1)}\right)`)),'',[['','e-1']],[r`$s_n=e-e^{1/(n+1)}$`]],
[49,'B',FS(SG(r`\left(\frac1{e^n}+\frac1{n(n+1)}\right)`)),'',[['','e/(e-1)']],[r`[[拆成幾何級數與可消去的級數。|Split into a geometric series and a telescoping series.]]`]],
[61,'B',r`$${SG(r`\frac{(x-2)^n}{3^n}`,'n=0')}$[[。求收斂的 $x$ 範圍 $a<x<b$ 與級數的和。|. Find the interval $a<x<b$ where it converges, and the sum there.]]`,'x',[['a','-1'],['b','5'],[TS4,'3/(5-x)']],[r`[[公比是 $\frac{x-2}3$。|The common ratio is $\frac{x-2}3$.]]`]],
[22,'C',FS(SG(r`\frac1{n^3-n}`,'n=2')),'',[['','1/4']],[r`$\dfrac1{n^3-n}=\dfrac12\left(\dfrac1{(n-1)n}-\dfrac1{n(n+1)}\right)$`,r`[[再把級數寫成可消去的部分和。|Then write the partial sum so that it telescopes.]]`]],
[71,'C',r`[[每 8 小時服一顆 100 毫克的抗生素，身體在 8 小時內排除 75%。(a) 服第三顆後體內有多少毫克？(b) $Q_n$ 是服第 $n$ 顆後的量，用 $Q$（代表 $Q_n$）寫出 $Q_{n+1}$。(c) 長期下來，服藥後體內有多少毫克？|A 100 mg antibiotic tablet is taken every 8 hours, and the body eliminates 75% of the drug in 8 hours. (a) How many mg are present just after the third tablet? (b) Let $Q_n$ be the amount just after the $n$th tablet. Write $Q_{n+1}$ in terms of $Q$, meaning $Q_n$. (c) How many mg are present just after a tablet in the long run?]]`,'Q',[[T('(a)'),'131.25'],['Q_{n+1}','100+Q/4'],[T('(c)'),'400/3']],[r`[[服下一顆之前，體內剩下 $\frac14Q_n$。|Just before the next tablet, $\frac14Q_n$ remains.]]`,r`$Q_n=100\left(1+\frac14+\cdots+\frac1{4^{n-1}}\right)$`]],
[77,'C',r`[[求 $c$ 使得|Find the value of $c$ if]] $${SG(r`(1+c)^{-n}`,'n=2')}=2$`,'',[['c','(sqrt(3)-1)/2']],[r`[[公比是 $\frac1{1+c}$，和化簡成 $\frac1{c(1+c)}$。|The ratio is $\frac1{1+c}$, and the sum simplifies to $\frac1{c(1+c)}$.]]`,r`[[只有滿足 $|1+c|>1$ 的根才能用。|Keep only the root with $|1+c|>1$.]]`]]
]);
