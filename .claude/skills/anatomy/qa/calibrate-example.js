// Calibration scratch for No. 01: sweep combustion constants until WOT hits IMEP ≈ 12 bar, peak ≈ 60 bar @ ≈15° ATDC.
const R=43,ROD=143,AREA=Math.PI/4*86*86,VD=AREA*86/1000;
const clamp=(x,a,b)=>Math.min(b,Math.max(a,x)),smooth=t=>{t=clamp(t,0,1);return t*t*(3-2*t)};
const kin=d=>{const t=d*Math.PI/180,sn=Math.sin(t),cs=Math.cos(t);return R+ROD-(R*cs+Math.sqrt(ROD*ROD-R*R*sn*sn));};
function cyc(thr,rpm,cr,rise,s0,dur){const Vc=VD/(cr-1),V=[],P=[];for(let i=0;i<=720;i++)V[i]=Vc+AREA*kin(i%360)/1000;
const x=clamp((rpm-800)/5700,0,1),ve=0.80+0.13*Math.sin(Math.PI*Math.min(1,x*1.15))-0.05*x,p1=(0.2+0.8*thr)*ve*1.04,pe=1.05+0.12*rpm/6500;
const Vb=V[180],p2=p1*Math.pow(Vb/Vc,1.32),pc=i=>p1*Math.pow(Vb/V[i],1.32),px=i=>p2*rise*Math.pow(Vc/V[i],1.27);
const wb=th=>1-Math.exp(-5*Math.pow(clamp((th-s0)/dur,0,1),3));
for(let i=0;i<=720;i++){if(i<=180)P[i]=pe+(p1-pe)*smooth(i/25);else if(i<s0)P[i]=pc(i);else if(i<=500){const xb=wb(i);P[i]=(1-xb)*pc(i)+xb*px(i)}else if(i<=540)P[i]=px(i)+(pe-px(i))*smooth((i-500)/40);else P[i]=pe;}
let W=0,pk=0,at=0;for(let i=0;i<720;i++){W+=0.5*(P[i]+P[i+1])*(V[i+1]-V[i]);if(P[i]>pk){pk=P[i];at=i}}
const imep=W/VD,N=rpm/1000,f=0.97+0.15*N+0.05*N*N,b=imep-f,T=b*1e5*VD*1e-6/(4*Math.PI);return {imep:+imep.toFixed(1),bmep:+b.toFixed(1),T:+T.toFixed(1),kW:+(T*2*Math.PI*rpm/60000).toFixed(1),pk:+pk.toFixed(0),at};}
for(const rise of [3.6,4.0,4.4]) for (const [s0,dur] of [[345,45]]) { console.log(rise,s0,dur,JSON.stringify([cyc(1,3600,10,rise,s0,dur),cyc(1,6000,10,rise,s0,dur),cyc(.35,2400,10,rise,s0,dur),cyc(0,800,10,rise,s0,dur)])); }
