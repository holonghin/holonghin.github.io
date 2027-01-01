const PW=(f,s='n=1')=>r`[[求冪級數的收斂半徑與收斂區間：|Find the radius and interval of convergence:]] $${SG(f,s)}$`,iv=(R,a,b,c)=>[['R',R],[TL,a],[TR,b],[TI,c,INC]],ec=r`[[求出半徑後，把兩個端點分別代入檢查。|After finding the radius, test each endpoint separately.]]`,WH=['所有實數|all real numbers','只有中心點|only the center','有限長的區間|a finite interval'];
D('11.8','冪級數|Power Series',[
[3,'A',PW(r`\frac{x^n}n`),'',iv('1','-1','1',1),[ec]],
[4,'A',PW(r`(-1)^nnx^n`),'',iv('1','-1','1',0),[ec]],
[7,'A',PW(r`\frac n{5^n}x^n`),'',iv('5','-5','5',0),[ec]],
[9,'A',PW(r`\frac{x^n}{n3^n}`),'',iv('3','-3','3',1),[ec]],
[12,'A',PW(r`\frac{(-1)^nx^n}{n^2}`),'',iv('1','-1','1',3),[ec]],
[13,'A',r`[[求 $${SG(r`\frac{x^n}{n!}`,'n=0')}$ 的收斂半徑（可填 $\infty$），以及在哪裡收斂。|Find the radius of convergence of $${SG(r`\frac{x^n}{n!}`,'n=0')}$ (possibly $\infty$) and where it converges.]]`,'',[['R','inf'],[T('收斂範圍|Converges on'),0,WH]],[r`$\left|\dfrac{a_{n+1}}{a_n}\right|=\dfrac{|x|}{n+1}$`]],
[14,'A',r`[[求 $${SG(r`n^nx^n`)}$ 的收斂半徑（可填 $\infty$），以及在哪裡收斂。|Find the radius of convergence of $${SG(r`n^nx^n`)}$ (possibly $\infty$) and where it converges.]]`,'',[['R','0'],[T('收斂範圍|Converges on'),1,WH]],[r`$\sqrt[n]{|a_n|}=n|x|$`]],
[15,'A',PW(r`\frac{x^n}{n^44^n}`),'',iv('4','-4','4',3),[ec]],
[17,'A',PW(r`\frac{(-1)^n4^n}{\sqrt n}x^n`),'',iv('1/4','-1/4','1/4',2),[ec]],
[21,'A',PW(r`\frac{(x-2)^n}{n^2+1}`,'n=0'),'',iv('1','1','3',3),[r`[[中心是 $x=2$。|The center is $x=2$.]]`,ec]],
[22,'B',PW(r`\frac{(-1)^n}{(2n-1)2^n}(x-1)^n`),'',iv('2','-1','3',2),[r`[[中心是 $x=1$。|The center is $x=1$.]]`,ec]],
[24,'B',PW(r`\frac{\sqrt n}{8^n}(x+6)^n`),'',iv('8','-14','2',0),[r`[[中心是 $x=-6$。|The center is $x=-6$.]]`,ec]],
[26,'B',PW(r`\frac{(2x-1)^n}{5^n\sqrt n}`),'',iv('5/2','-2','3',1),[r`$|2x-1|<5\iff\left|x-\frac12\right|<\frac52$`,ec]],
[29,'B',PW(r`\frac n{b^n}(x-a)^n`)+r` ($b>0$)`,'a b',iv('b','a-b','a+b',0),[r`$\left|\dfrac{a_{n+1}}{a_n}\right|\to\dfrac{|x-a|}b$`,ec]],
[33,'B',PW(r`\frac{(5x-4)^n}{n^3}`),'',iv('1/5','3/5','1',3),[r`$|5x-4|<1\iff\left|x-\frac45\right|<\frac15$`,ec]],
[37,'C',r`[[已知 $${SG(r`c_n4^n`,'n=0')}$ 收斂。下列級數一定收斂嗎？|Given that $${SG(r`c_n4^n`,'n=0')}$ converges, must each series converge?]] (a) $${SG(r`c_n(-2)^n`,'n=0')}$, (b) $${SG(r`c_n(-4)^n`,'n=0')}$`,'',[[T('(a)'),0,['一定收斂|must converge','不一定|not necessarily']],[T('(b)'),1,['一定收斂|must converge','不一定|not necessarily']]],[r`[[冪級數 $\sum c_nx^n$ 的收斂半徑 $R\ge4$。|The power series $\sum c_nx^n$ has $R\ge4$.]]`,r`[[$x=-4$ 可能剛好是端點。|$x=-4$ may be an endpoint.]]`]],
[39,'C',r`[[設 $k$ 是正整數。求 $${SG(r`\frac{(n!)^k}{(kn)!}x^n`,'n=0')}$ 的收斂半徑。|Let $k$ be a positive integer. Find the radius of convergence of $${SG(r`\frac{(n!)^k}{(kn)!}x^n`,'n=0')}$.]]`,'k',[['R','k^k']],[r`$\left|\dfrac{a_{n+1}}{a_n}\right|=\dfrac{(n+1)^k|x|}{(kn+k)(kn+k-1)\cdots(kn+1)}$`]],
['P1','C',r`[[設 $a_n=8-\frac1n$。求 $${SG(r`\frac{(2x-1)^{3n}}{a_1a_2\cdots a_n}`)}$ 的收斂半徑與收斂區間。|Let $a_n=8-\frac1n$. Find the radius and interval of convergence of $${SG(r`\frac{(2x-1)^{3n}}{a_1a_2\cdots a_n}`)}$.]]`,'',iv('1','-1/2','3/2',0),[r`[[比值趨近 $\frac{|2x-1|^3}8$。|The ratio tends to $\frac{|2x-1|^3}8$.]]`,r`[[在端點 $|2x-1|^3=8$，而 $\frac8{a_k}>1$，所以一般項不趨近 0。|At the endpoints $|2x-1|^3=8$ and $\frac8{a_k}>1$, so the terms do not approach 0.]]`]]
]);
