const TP=(f,p)=>r`[[求曲面 $${f}$ 在 $(${p})$ 的切平面。|Find the tangent plane to $${f}$ at $(${p})$.]]`;
const LN=(f,p)=>r`[[求 $${f}$ 在 $(${p})$ 的線性化 $L(x,y)$。|Find the linearization $L(x,y)$ of $${f}$ at $(${p})$.]]`;
D('14.4','切平面與線性逼近|Tangent Planes and Linear Approximations',[
[3,'A',TP('z=2x^2+y^2-5y','1,2,-4'),'x y',[['z','4x-y-6']],[r`$z-z_0=f_x\,(x-x_0)+f_y\,(y-y_0)$`]],
[4,'A',TP('z=(x+2)^2-2(y-1)^2-5','2,3,3'),'x y',[['z','8x-8y+11']],[r`$z_x=2(x+2),\ z_y=-4(y-1)$`]],
[5,'A',TP('z=e^{x-y}','2,2,1'),'x y',[['z','x-y+1']],[r`$z_x=e^{x-y},\ z_y=-e^{x-y}$`]],
[6,'A',TP('z=y^2e^x','0,3,9'),'x y',[['z','9x+6y-9']],[r`$z_x=y^2e^x,\ z_y=2ye^x$`]],
[7,'A',TP(r`z=\frac{2\sqrt y}x`,'-1,1,-2'),'x y',[['z','-2x-y-3']],[r`$z_x=-\dfrac{2\sqrt y}{x^2},\ z_y=\dfrac1{x\sqrt y}$`]],
[15,'A',LN('f(x,y)=x^3y^2','-2,1'),'x y',[['L','12x-16y+32']],[r`$f(-2,1)=-8$`]],
[16,'A',LN(r`f(x,y)=y\tan x`,r`\frac\pi4,2`),'x y',[['L','4x+y-pi']],[r`$\sec^2\frac\pi4=2$`]],
[19,'A',LN('f(x,y)=x^2e^y','1,0'),'x y',[['L','2x+y-1']],[r`$f_x=2xe^y,\ f_y=x^2e^y$`]],
[25,'A',r`[[$f$ 可微，$f(2,5)=6$，$f_x(2,5)=1$，$f_y(2,5)=-1$。用線性逼近估計 $f(2.2,4.9)$。|$f$ is differentiable with $f(2,5)=6$, $f_x(2,5)=1$, $f_y(2,5)=-1$. Use a linear approximation to estimate $f(2.2,4.9)$.]]`,'',[['f(2.2,4.9)','6.3']],[r`$\Delta x=0.2,\ \Delta y=-0.1$`],{tol:1e-6}],
[31,'A',r`[[求 $m=p^5q^3$ 的全微分 $dm=A\,dp+B\,dq$。|Find the differential $dm=A\,dp+B\,dq$ of $m=p^5q^3$.]]`,'p q',[['A','5p^4q^3'],['B','3p^5q^2']],[r`$A=\dfrac{\partial m}{\partial p}$`]],
[17,'B',LN(r`f(x,y)=1+x\ln(xy-5)`,'2,3'),'x y',[['L','6x+4y-23']],[r`$f_x=\ln(xy-5)+\dfrac{xy}{xy-5}$`]],
[18,'B',LN(r`f(x,y)=\sqrt{xy}`,'1,4'),'x y',[['L','x+y/4']],[r`$f_x=\dfrac y{2\sqrt{xy}}$`]],
[26,'B',r`[[求 $f(x,y)=1-xy\cos\pi y$ 在 $(1,1)$ 的線性逼近，並估計 $f(1.02,0.97)$。|Find the linear approximation of $f(x,y)=1-xy\cos\pi y$ at $(1,1)$ and use it to approximate $f(1.02,0.97)$.]]`,'x y',[['L','x+y'],[r`f(1.02,0.97)\approx`,'1.99']],[r`$f_y=-x\cos\pi y+\pi xy\sin\pi y$`],{tol:1e-6}],
[27,'B',r`[[求 $f(x,y,z)=\sqrt{x^2+y^2+z^2}$ 在 $(3,2,6)$ 的線性逼近，並估計 $\sqrt{3.02^2+1.97^2+5.99^2}$（至少四位小數）。|Find the linear approximation of $f(x,y,z)=\sqrt{x^2+y^2+z^2}$ at $(3,2,6)$ and use it to estimate $\sqrt{3.02^2+1.97^2+5.99^2}$ to at least four decimals.]]`,'x y z',[['L','(3x+2y+6z)/7'],[r`\approx`,'6.9914']],[r`$f_x=\dfrac x{\sqrt{x^2+y^2+z^2}}$`],{tol:1e-5}],
[39,'B',r`$z=5x^2+y^2$[[，$(x,y)$ 從 $(1,2)$ 變到 $(1.05,2.1)$。求 $\Delta z$ 與 $dz$。|, and $(x,y)$ changes from $(1,2)$ to $(1.05,2.1)$. Find $\Delta z$ and $dz$.]]`,'',[[r`\Delta z`,'0.9225'],['dz','0.9']],[r`$dz=10x\,dx+2y\,dy$`],{tol:1e-4}],
[30,'C',r`[[風寒指數 $W=f(T,v)$ 的部分數值如表。以兩側差商的平均估計偏導數，求 $(-15,50)$ 附近的線性逼近，並估計 $f(-17,55)$。|The table lists values of the wind-chill index $W=f(T,v)$. Estimate the partial derivatives by averaging the two difference quotients, and use the linear approximation near $(-15,50)$ to estimate $f(-17,55)$.]]`,'',[['f_T','1.3'],['f_v','-0.15'],['f(-17,55)','-32.35']],[r`$f_T\approx\frac12\left(\frac{-22+29}5+\frac{-35+29}{-5}\right)$`,r`$W\approx-29+f_T\,(T+15)+f_v\,(v-50)$`],{tol:.005,tb:[['$T\\backslash v$','40','50','60'],['-10','-21','-22','-23'],['-15','-27','-29','-30'],['-20','-34','-35','-36']]}],
[48,'C',r`[[一莫耳理想氣體滿足 $PV=8.31T$（kPa、L、K）。體積由 12 L 變成 12.3 L，溫度由 310 K 降為 305 K。用全微分估計壓力的變化。|One mole of an ideal gas satisfies $PV=8.31T$ (kPa, L, K). The volume increases from 12 L to 12.3 L and the temperature drops from 310 K to 305 K. Use differentials to estimate the change in pressure.]]`,'',[['dP','8.31*(-5)/12-8.31*310*0.3/144','kPa']],[r`$P=\dfrac{8.31T}V$`,r`$dP=\dfrac{8.31}V\,dT-\dfrac{8.31T}{V^2}\,dV$`],{tol:.01}],
[49,'C',r`[[三個電阻並聯：|Three resistors are in parallel:]] $\dfrac1R=\dfrac1{R_1}+\dfrac1{R_2}+\dfrac1{R_3}$, $R_1=25$, $R_2=40$, $R_3=50\ \Omega$[[，各有 0.5% 的可能誤差。用全微分估計 $R$ 的最大誤差。|, each with a possible error of 0.5%. Use differentials to estimate the maximum error in $R$.]]`,'',[[r`\Delta R`,'1/17',r`$\Omega$`]],[r`$\dfrac{\partial R}{\partial R_1}=\dfrac{R^2}{R_1^2}$`,r`[[代入後會化簡成|It simplifies to]] $dR=0.005R$`],{tol:.01}]
]);
