const LQ=(f,z='')=>r`[[求數列 $a_n=${f}$ 的極限。發散到無窮大時填 $\infty$。|Find the limit of the sequence $a_n=${f}$. Enter $\infty$ if it diverges to infinity.]]`+z;
D('11.1','數列|Sequences',[
[13,'A',r`$a_1=1,\ a_{n+1}=2a_n+1$[[。求 $a_5$。|. Find $a_5$.]]`,'',[['a_5','31']],[r`[[從 $a_2=3$ 開始逐項算。|Go term by term, starting with $a_2=3$.]]`]],
[15,'A',r`$a_1=2,\ a_{n+1}=\dfrac{a_n}{1+a_n}$[[。求 $a_5$，並猜出一般項 $a_n$。|. Find $a_5$ and guess the general term $a_n$.]]`,'n',[['a_5','2/9'],['a_n','2/(2n-1)']],[r`[[取倒數：$\frac1{a_{n+1}}=\frac1{a_n}+1$。|Take reciprocals: $\frac1{a_{n+1}}=\frac1{a_n}+1$.]]`]],
[17,'A',r`[[求一般項（$n$ 從 1 開始）：|Find the general term, starting at $n=1$:]] $\left\{\frac12,\frac14,\frac16,\frac18,\frac1{10},\dots\right\}$`,'n',[['a_n','1/(2n)']],[r`[[分母是連續的偶數。|The denominators are the even numbers.]]`]],
[19,'A',r`[[求一般項（$n$ 從 1 開始）：|Find the general term, starting at $n=1$:]] $\left\{-3,2,-\frac43,\frac89,-\frac{16}{27},\dots\right\}$`,'n',[['a_n','-3(-2/3)^(n-1)']],[r`[[每一項是前一項乘上同一個數。|Each term is the previous one times a fixed number.]]`]],
[20,'A',r`[[求一般項（$n$ 從 1 開始）：|Find the general term, starting at $n=1$:]] $\{5,8,11,14,17,\dots\}$`,'n',[['a_n','3n+2']],[r`[[公差是 3。|The common difference is 3.]]`]],
[29,'A',LQ(r`\frac{4n^2-3n}{2n^2+1}`),'',[['','2']],[r`[[分子分母同除以 $n^2$。|Divide top and bottom by $n^2$.]]`]],
[33,'A',LQ(r`3^n7^{-n}`),'',[['','0']],[r`$3^n7^{-n}=\left(\frac37\right)^n$`]],
[35,'A',LQ(r`e^{-1/\sqrt n}`),'',[['','1']],[r`[[先求指數的極限。|Find the limit of the exponent first.]]`]],
[37,'A',LQ(r`\sqrt{\frac{1+4n^2}{1+n^2}}`),'',[['','2']],[r`[[根號是連續函數，極限可以放進去。|The square root is continuous, so take the limit inside.]]`]],
[53,'A',LQ(r`\left(1+\frac2n\right)^n`),'',[['','e^2']],[r`[[取對數，再用羅必達法則。|Take logarithms and use l'Hospital's Rule.]]`]],
[39,'B',LQ(r`\frac{n^2}{\sqrt{n^3+4n}}`),'',[['','inf']],[r`[[分子分母同除以 $n^{3/2}$。|Divide top and bottom by $n^{3/2}$.]]`]],
[43,'B',LQ(r`\frac{(2n-1)!}{(2n+1)!}`),'',[['','0']],[r`$(2n+1)!=(2n+1)(2n)(2n-1)!$`]],
[55,'B',LQ(r`\ln(2n^2+1)-\ln(n^2+1)`),'',[['','ln(2)']],[r`[[合併成一個對數。|Combine into one logarithm.]]`]],
[58,'B',LQ(r`n-\sqrt{n+1}\,\sqrt{n+3}`),'',[['','-2']],[r`[[乘上共軛式 $n+\sqrt{(n+1)(n+3)}$。|Multiply by the conjugate $n+\sqrt{(n+1)(n+3)}$.]]`]],
[82,'B',r`$a_n=2+\dfrac{(-1)^n}n$[[。數列單調嗎？有界嗎？極限是多少？|. Is the sequence monotonic? Is it bounded? What is its limit?]]`,'',[[T('單調|Monotonic'),1,YN],[T('有界|Bounded'),0,YN],[r`\lim a_n`,'2']],[r`[[先寫出前四項。|Write out the first four terms.]]`]],
[75,'C',r`[[求使數列 $\{nr^n\}$ 收斂的所有 $r$。答案是一個區間。|Find all values of $r$ for which the sequence $\{nr^n\}$ converges. The answer is an interval.]]`,'',[[TL,'-1'],[TR,'1'],[TI,0,INC]],[r`[[$|r|<1$ 時把 $x|r|^x$ 寫成分式，用羅必達法則。|For $|r|<1$, write $x|r|^x$ as a quotient and use l'Hospital's Rule.]]`,r`[[$r=\pm1$ 分開看。|Check $r=\pm1$ separately.]]`]],
[86,'C',r`$a_1=\sqrt2,\ a_{n+1}=\sqrt{2+a_n}$[[。已知數列遞增，求極限。這也是最小的上界。|. The sequence is increasing. Find its limit, which is also its least upper bound.]]`,'',[[r`\lim a_n`,'2']],[r`[[用歸納法證明 $a_n<3$，單調有界數列必收斂。|Show $a_n<3$ by induction. A bounded monotonic sequence converges.]]`,r`[[極限 $L$ 滿足 $L=\sqrt{2+L}$。|The limit satisfies $L=\sqrt{2+L}$.]]`]],
[88,'C',r`$a_1=2,\ a_{n+1}=\dfrac1{3-a_n}$[[。已知 $0<a_n\le2$ 且數列遞減，求極限。|. Given that $0<a_n\le2$ and the sequence is decreasing, find its limit.]]`,'',[[r`\lim a_n`,'(3-sqrt(5))/2']],[r`[[解 $L=\frac1{3-L}$。|Solve $L=\frac1{3-L}$.]]`,r`[[有兩個根，用 $L\le2$ 選出正確的一個。|There are two roots. Use $L\le2$ to choose.]]`]]
]);
