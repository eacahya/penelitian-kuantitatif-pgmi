
(()=>{
const $=s=>document.querySelector(s);
let seed=20261214;const rnd=()=>(seed=seed*16807%2147483647)/2147483647;
const randn=()=>Math.sqrt(-2*Math.log(rnd()))*Math.cos(2*Math.PI*rnd());
const zs=k=>Array.from({length:k},randn);
const mean=a=>a.reduce((s,x)=>s+x,0)/a.length;
const sd=a=>{const m=mean(a);return Math.sqrt(a.reduce((s,x)=>s+(x-m)**2,0)/(a.length-1))};
const f=(x,d=2)=>Number.isFinite(x)?x.toFixed(d).replace('.',',').replace(/^-/,'−'):'–';
const fp=p=>p<.001?'< 0,001':f(p,3);
const lg=x=>{const c=[76.18009172947146,-86.50532032941677,24.01409824083091,-1.231739572450155,.1208650973866179e-2,-.5395239384953e-5];let y=x,t=x+5.5;t-=(x+.5)*Math.log(t);let s=1.000000000190015;for(const k of c)s+=k/++y;return -t+Math.log(2.5066282746310005*s/x)};
function bcf(x,a,b){const F=1e-300;let qab=a+b,qap=a+1,qam=a-1,c=1,d=1-qab*x/qap;if(Math.abs(d)<F)d=F;d=1/d;let h=d;for(let m=1;m<=300;m++){const m2=2*m;let aa=m*(b-m)*x/((qam+m2)*(a+m2));d=1+aa*d;if(Math.abs(d)<F)d=F;c=1+aa/c;if(Math.abs(c)<F)c=F;d=1/d;h*=d*c;aa=-(a+m)*(qab+m)*x/((a+m2)*(qap+m2));d=1+aa*d;if(Math.abs(d)<F)d=F;c=1+aa/c;if(Math.abs(c)<F)c=F;d=1/d;const del=d*c;h*=del;if(Math.abs(del-1)<3e-12)break}return h}
const ib=(x,a,b)=>{if(x<=0)return 0;if(x>=1)return 1;const bt=Math.exp(lg(a+b)-lg(a)-lg(b)+a*Math.log(x)+b*Math.log(1-x));return x<(a+1)/(a+b+2)?bt*bcf(x,a,b)/a:1-bt*bcf(1-x,b,a)/b};
const pT=(t,df)=>ib(df/(df+t*t),df/2,.5);
const pF=(F,d1,d2)=>F<=0?1:ib(d2/(d2+d1*F),d2/2,d1/2);
const Phi=z=>{const t=1/(1+.3275911*Math.abs(z)/Math.SQRT2),y=1-(((((1.061405429*t-1.453152027)*t)+1.421413741)*t-.284496736)*t+.254829592)*t*Math.exp(-z*z/2);return z>=0?(1+y)/2:(1-y)/2};
const qnorm=p=>{let lo=-8,hi=8;for(let i=0;i<60;i++){const m=(lo+hi)/2;Phi(m)<p?lo=m:hi=m}return(lo+hi)/2};
const qt=(p,df)=>{let lo=0,hi=60;for(let i=0;i<60;i++){const m=(lo+hi)/2;pT(m,df)>p?lo=m:hi=m}return(lo+hi)/2};
const nice=x=>{const p=10**Math.floor(Math.log10(x)),r=x/p;return(r<1.5?1:r<3?2:r<7?5:10)*p};
const ticks=(a,b,n=6)=>{const s=nice((b-a)/n),o=[];for(let t=Math.ceil(a/s-1e-9)*s;t<=b+1e-9;t+=s)o.push(+t.toFixed(10));return o};
const sc=(d0,d1,r0,r1)=>x=>r0+(x-d0)/(d1-d0)*(r1-r0);
const hist=(a,lo,hi,nb)=>{const c=Array(nb).fill(0);for(const x of a){const i=Math.floor((x-lo)/(hi-lo)*nb);if(i>=0&&i<nb)c[i]++}return c};
const T=(x,y,s,c='tk',a='middle')=>`<text x="${(+x).toFixed(1)}" y="${(+y).toFixed(1)}" class="${c}" text-anchor="${a}">${s}</text>`;
const ln=(x1,y1,x2,y2,c='ax')=>`<line class="${c}" x1="${x1.toFixed(1)}" y1="${y1.toFixed(1)}" x2="${x2.toFixed(1)}" y2="${y2.toFixed(1)}"/>`;
const axX=(x,y,tk,fm=t=>f(t,0))=>ln(x(tk[0]),y,x(tk[tk.length-1]),y)+tk.map(t=>ln(x(t),y,x(t),y+5)+T(x(t),y+19,fm(t))).join('');
const axY=(y,x0,x1,tk,fm=t=>f(t,0))=>tk.map(t=>ln(x0,y(t),x1,y(t),'grid')+T(x0-8,y(t)+4,fm(t),'tk','end')).join('');
const dot=(x,y,r,c)=>`<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="${r}" class="${c}"/>`;
const path=(pts,c)=>`<path class="${c}" d="${pts.map((p,i)=>(i?'L':'M')+p[0].toFixed(1)+','+p[1].toFixed(1)).join('')}"/>`;
const pdf=(z,m=0,s=1)=>Math.exp(-(((z-m)/s)**2)/2)/(s*Math.sqrt(2*Math.PI));
const jit=zs(200).map(z=>Math.max(-1,Math.min(1,z/2)));

const R=(id,l,mn,mx,st,v)=>`<label class="ctl"><span>${l}<output id="${id}_o"></output></span><input type="range" id="${id}" min="${mn}" max="${mx}" step="${st}" value="${v}"></label>`;
const SEL=(id,l,o)=>`<label class="ctl"><span>${l}</span><select id="${id}">${o.map(([v,t])=>`<option value="${v}">${t}</option>`).join('')}</select></label>`;
const CHK=(id,l)=>`<label class="chk"><input type="checkbox" id="${id}"> ${l}</label>`;
const B=a=>`<div class="btns">${a.map(([k,t],i)=>`<button type="button" data-act="${k}"${i?'':' class="pri"'}>${t}</button>`).join('')}</div>`;
const v=id=>{const e=document.getElementById(id);return e.type==='checkbox'?e.checked:e.tagName==='SELECT'?e.value:+e.value};

const P={normal:[70,10],miring:[62,12],seragam:[70,17.32]};
const S=[
{id:'sampling',mg:6,t:'Distribusi sampling rerata',q:'Mengapa rerata dari sampel besar lebih dapat dipercaya daripada rerata dari sampel kecil?',
ui:SEL('shape','Bentuk populasi skor',[['normal','Normal'],['miring','Miring kanan'],['seragam','Seragam']])+R('n','Ukuran sampel (n)',2,100,1,10)+B([['many','Ambil 500 sampel'],['one','Ambil 1 sampel'],['reset','Ulang']]),
tasks:['Ambil 500 sampel dengan n = 5, lalu ulangi dengan n = 50. Bandingkan lebar histogram rerata.','Pilih populasi miring kanan. Pada n berapa distribusi rerata mulai tampak simetris (teorema limit pusat)?','Cocokkan SD rerata empiris dengan galat baku teoretis σ/√n.'],
fx:'Galat baku rerata: SE = σ / √n. Menggandakan ketelitian menuntut sampel empat kali lebih besar.',
init(){this.means=[];this.last=[];this.key='';this.ph={}},
pop(s){return s==='normal'?70+10*randn():s==='miring'?50-12*Math.log(rnd()):40+60*rnd()},
samp(){const s=v('shape'),n=v('n'),a=[];for(let i=0;i<n;i++)a.push(this.pop(s));this.last=a;this.means.push(mean(a))},
act(a){if(a==='reset'){this.means=[];this.last=[]}else{const k=a==='many'?500:1;for(let i=0;i<k;i++)this.samp()}},
draw(W,H){const sh=v('shape'),n=v('n'),key=sh+n;if(key!==this.key){this.key=key;this.means=[];this.last=[]}
const[mu,sg]=P[sh];if(!this.ph[sh]){const a=[];for(let i=0;i<9000;i++)a.push(this.pop(sh));this.ph[sh]=hist(a,25,125,60)}
const L=20,Rt=W-20,x=sc(25,125,L,Rt),t1=34,b1=Math.round(H*.36),t2=b1+48,b2=H-30;let s='';
const ph=this.ph[sh],pm=Math.max(...ph),bw=(Rt-L)/60;
s+=ph.map((c,i)=>`<rect class="pop" x="${(L+i*bw).toFixed(1)}" y="${(b1-c/pm*(b1-t1)).toFixed(1)}" width="${Math.max(1,bw-1).toFixed(1)}" height="${(c/pm*(b1-t1)).toFixed(1)}"/>`).join('');
s+=this.last.map(q=>ln(x(q),b1-16,x(q),b1,'smp')).join('')+ln(L,b1,Rt,b1);
s+=T(L,t1-14,`Populasi skor: μ = ${f(mu,0)}, σ = ${f(sg,1)}${this.last.length?' · garis merah = satu sampel terakhir':''}`,'lbl','start');
const se=sg/Math.sqrt(n),bv=Math.max(.25,nice(se/3)),nb=Math.round(100/bv),hb=hist(this.means,25,125,nb),N=this.means.length;
const pk=N*bv*pdf(0,0,se),mx=Math.max(1,...hb,pk),y=sc(0,mx*1.05,b2,t2),wb=(Rt-L)/nb;
s+=hb.map((c,i)=>c?`<rect class="bar" x="${(L+i*wb).toFixed(1)}" y="${y(c).toFixed(1)}" width="${Math.max(1,wb-.5).toFixed(1)}" height="${(b2-y(c)).toFixed(1)}"/>`:'').join('');
if(N>20){const p=[];for(let i=0;i<=160;i++){const q=mu-4.5*se+i*9*se/160;p.push([x(q),y(N*bv*pdf(q,mu,se))])}s+=path(p,'curve')}
s+=axX(x,b2,ticks(25,125,W<520?5:10));
s+=T(L,t2-14,N?`${N} rerata sampel (n = ${n})${N>20?' · kurva merah = normal teoretis':''}`:'Tekan “Ambil 500 sampel” untuk membangun distribusi rerata','lbl','start');
const sm=N>1?sd(this.means):NaN;
return{svg:s,out:[['Jumlah sampel',N],['Rerata sampel terakhir',this.last.length?f(mean(this.last),1):'–'],['SD rerata (empiris)',f(sm,2)],['Galat baku σ/√n',f(se,2),1]]}}},

{id:'power',mg:6,t:'Analisis daya dan ukuran sampel',q:'Berapa siswa yang dibutuhkan agar efek pembelajaran yang benar-benar ada tidak luput terdeteksi?',
ui:R('d','Ukuran efek Cohen’s d',.1,1.5,.05,.5)+R('n','n per kelompok',5,200,1,30)+SEL('al','Taraf signifikansi α (dua sisi)',[['0.05','0,05'],['0.01','0,01'],['0.10','0,10']]),
tasks:['Tetapkan d = 0,50. Geser n sampai daya mencapai 80%. Cocokkan dengan hasil G*Power (t-test, two groups).','Dengan n = 20 per kelompok, berapa d terkecil yang masih terdeteksi dengan daya 80%?','Ubah α menjadi 0,01. Apa harga yang dibayar untuk mengurangi risiko galat tipe I?'],
fx:'Daya ≈ Φ(d·√(n/2) − z₁₋α/₂). n per kelompok untuk daya 80% ≈ 2·((z₁₋α/₂ + 0,84)/d)². Pendekatan normal; G*Power memakai t nonsentral sehingga hasilnya sedikit lebih besar.',
draw(W,H){const d=v('d'),n=v('n'),al=v('al'),zc={'0.05':1.96,'0.01':2.576,'0.10':1.645}[al],dl=d*Math.sqrt(n/2);
const pw=Phi(dl-zc)+Phi(-dl-zc),n80=Math.ceil(2*((zc+.8416)/d)**2);
const lo=-4,hi=Math.max(4.5,dl+4),L=20,Rt=W-20,x=sc(lo,hi,L,Rt),b=H-40,y=sc(0,.46,b,24);let s='';
const cv=(m,a,z)=>{const p=[];for(let i=0;i<=220;i++){const q=a+(z-a)*i/220;p.push([x(q),y(pdf(q,m))])}return p};
const area=(m,a,z,c)=>{if(z<=a)return'';const p=cv(m,a,z);return`<path d="M${x(a).toFixed(1)},${b}${p.map(q=>'L'+q[0].toFixed(1)+','+q[1].toFixed(1)).join('')}L${x(z).toFixed(1)},${b}Z" style="${c}"/>`};
s+=area(dl,zc,hi,'fill:var(--red);opacity:.28')+area(0,zc,hi,'fill:var(--ink);opacity:.55')+area(0,lo,-zc,'fill:var(--ink);opacity:.55');
s+=path(cv(0,lo,hi),'c0')+path(cv(dl,lo,hi),'curve');
s+=ln(x(zc),b,x(zc),30,'dash')+T(x(zc)-8,y(.06),`nilai kritis ${f(zc,2)}`,'tk','end');
const close=dl<2.6;s+=T(x(0),y(.4)-10,'H₀ benar','lbl')+T(x(dl)+(close?30:0),y(.4)-(close?32:10),`H₁ benar: d = ${f(d,2)}`,'big');
s+=T(x((Math.max(zc,dl)+hi)/2),b-14,`daya ${f(pw*100,0)}%`,'big');
s+=axX(x,b,ticks(lo,hi,W<520?5:9),t=>f(t,0))+T(Rt,b+34,'statistik uji (z)','tk','end');
return{svg:s,out:[['Daya (1 − β)',f(pw*100,1)+'%',1],['Peluang galat tipe II (β)',f((1-pw)*100,1)+'%'],['n per kelompok untuk daya 80%',n80],['N total saat ini',2*n]]}}},

{id:'acak',mg:3,t:'Penugasan acak dan validitas internal',q:'Mengapa kelas eksperimen yang “dipilih sendiri” mengancam kesimpulan bahwa metode pembelajaranlah penyebab perbedaan hasil?',
ui:SEL('mode','Cara membagi 40 siswa',[['acak','Penugasan acak'],['pilih','Siswa memilih sendiri (yang termotivasi ke eksperimen)']])+B([['many','Bagi ulang 200×'],['one','Bagi ulang 1×'],['reset','Ulang']]),
tasks:['Bagi ulang 200 kali secara acak. Di mana pusat histogram selisih motivasi awal?','Ganti ke “siswa memilih sendiri”. Seberapa jauh histogram bergeser dari nol?','Kaitkan hasilnya dengan ancaman seleksi (selection bias) pada kuasi-eksperimen dengan kelas utuh.'],
fx:'Penugasan acak tidak membuat kelompok identik, tetapi membuat selisih karakteristik awal berpusat di nol. Itulah dasar validitas internal eksperimen sejati.',
init(){this.pre=zs(40).map(z=>Math.max(15,Math.min(98,58+14*z)));this.diffs=[];this.key='';this.split()},
split(){const idx=[...this.pre.keys()],m=v('mode');if(m==='acak'){for(let i=39;i>0;i--){const j=Math.floor(rnd()*(i+1));[idx[i],idx[j]]=[idx[j],idx[i]]}}else idx.sort((a,b)=>(this.pre[b]+9*randn())-(this.pre[a]+9*randn()));
this.E=idx.slice(0,20).map(i=>this.pre[i]);this.K=idx.slice(20).map(i=>this.pre[i]);this.dif=mean(this.E)-mean(this.K)},
act(a){if(a==='reset'){this.diffs=[];this.split()}else{const k=a==='many'?200:1;for(let i=0;i<k;i++){this.split();this.diffs.push(this.dif)}}},
draw(W,H){const m=v('mode');if(m!==this.key){this.key=m;this.diffs=[];this.split()}
const L=W<520?98:100,Rt=W-20,x=sc(10,100,L,Rt),r1=H*.13,r2=H*.30,bw=H*.06;let s='';
[[this.E,r1,'dotE','Eksperimen'],[this.K,r2,'dotK','Kontrol']].forEach(([g,yy,c,l])=>{s+=T(L-12,yy+5,l,'lbl','end');g.forEach((q,i)=>s+=dot(x(q),yy+jit[i+(c==='dotE'?0:50)]*bw,5,c));const mm=mean(g);s+=ln(x(mm),yy-bw-6,x(mm),yy+bw+6,'mean')});
s+=axX(x,r2+bw+18,ticks(10,100,W<520?5:9))+T(Rt,r2+bw+52,'skor motivasi awal (pretes)','tk','end');
const t2=H*.58,b2=H-30,lo=-24,hi=24,x2=sc(lo,hi,20,Rt),hb=hist(this.diffs,lo,hi,48),mx=Math.max(4,...hb),y=sc(0,mx*1.1,b2,t2),wb=(Rt-20)/48;
s+=hb.map((c,i)=>c?`<rect class="bar" x="${(20+i*wb).toFixed(1)}" y="${y(c).toFixed(1)}" width="${(wb-1).toFixed(1)}" height="${(b2-y(c)).toFixed(1)}"/>`:'').join('');
s+=ln(x2(0),t2-6,x2(0),b2,'dash')+axX(x2,b2,ticks(lo,hi,W<520?4:8));
s+=T(20,t2-16,this.diffs.length?`Selisih rerata E − K dari ${this.diffs.length} pembagian`:'Tekan “Bagi ulang 200×” untuk melihat pola selisih','lbl','start');
return{svg:s,out:[['Selisih pretes kali ini',f(this.dif,1)],['Rerata selisih',this.diffs.length?f(mean(this.diffs),1):'–',1],['Jumlah pembagian',this.diffs.length]]}}},

{id:'alpha',mg:9,t:'Reliabilitas Cronbach’s alpha',q:'Apakah menambah butir angket selalu menaikkan reliabilitas? Bagaimana satu butir buruk memengaruhinya?',
ui:R('k','Jumlah butir (k)',2,30,1,10)+R('r','Rerata korelasi antarbutir (r̄)',0,.8,.01,.25)+CHK('bad','Sertakan satu butir buruk (r = −0,15)'),
tasks:['Dengan r̄ = 0,20, berapa butir yang dibutuhkan agar α ≥ 0,70?','Aktifkan butir buruk pada k = 5 lalu k = 25. Kapan dampaknya paling terasa?','Diskusikan: mengapa α > 0,95 bisa menandakan butir yang redundan?'],
fx:'α terstandar = k·r̄ / (1 + (k − 1)·r̄). Alpha bergantung pada panjang tes dan konsistensi butir; bukan bukti unidimensionalitas.',
al(k,r,bad){if(!bad||k<3)return k*r/(1+(k-1)*r);const sR=k+2*((k-1)*(k-2)/2*r+(k-1)*-.15);return k/(k-1)*(1-k/sR)},
draw(W,H){const k=v('k'),r=v('r'),bad=v('bad'),L=50,Rt=W-(W<520?60:90),x=sc(2,30,L,Rt),y=sc(-.2,1,H-40,22);let s='';
s+=axY(y,L,Rt,[-.2,0,.2,.4,.6,.8,1],t=>f(t,1));
[[.7,'batas umum 0,70'],[.9,'0,90']].forEach(([q,l])=>s+=ln(L,y(q),Rt,y(q),'dash')+T(Rt+6,y(q)+4,l,'tk','start'));
[.1,.3,.5].forEach(q=>{const p=[];for(let i=2;i<=30;i++)p.push([x(i),y(this.al(i,q,false))]);s+=path(p,'c0')+T(Rt+6,y(this.al(30,q,false))+18,'r̄ '+f(q,1),'tk','start')});
const p=[];for(let i=2;i<=30;i++)p.push([x(i),y(Math.max(-.2,this.al(i,r,bad)))]);s+=path(p,'curve');
const a=this.al(k,r,bad);s+=dot(x(k),y(Math.max(-.2,a)),8,'dotE')+T(x(k),y(Math.max(-.2,a))-16,'α = '+f(a,2),'big');
s+=axX(x,H-40,ticks(2,30,W<520?5:10))+T(Rt,H-6,'jumlah butir (k)','tk','end');
const lab=a>=.9?'sangat tinggi':a>=.7?'dapat diterima':a>=.6?'dipertanyakan':'rendah';
return{svg:s,out:[['Cronbach’s α',f(a,3),1],['Kategori',lab],['α jika butir buruk dibuang',bad&&k>=3?f(this.al(k-1,r,false),3):'–']]}}},

{id:'rasch',mg:9,t:'Model Rasch: kurva butir dan kecocokan',q:'Bagaimana model Rasch menempatkan kemampuan siswa dan kesulitan butir pada satu penggaris, dan bagaimana butir yang tidak cocok dikenali?',
ui:R('th','Kemampuan siswa θ (logit)',-3,3,.1,0)+R('bb','Kesulitan butir terpilih b (logit)',-3,3,.1,.5)+SEL('fit','Pola respons butir terpilih',[['fit','Sesuai model Rasch'],['low','Daya beda terlalu rendah (acak)'],['high','Daya beda terlalu tinggi (terlalu tajam)']])+B([['new','Ambil 300 siswa baru']]),
tasks:['Samakan θ dengan b. Berapa peluang menjawab benar? Lalu naikkan θ satu logit di atas b dan baca lagi.','Pilih “Daya beda terlalu rendah”. Bandingkan titik amatan dengan kurva merah, lalu baca infit dan outfit.','Lihat peta Wright di bawah: apakah butir-butir sudah tersebar menjangkau kemampuan siswa?'],
fx:'P(benar) = e^(θ − b) / (1 + e^(θ − b)). Bila θ = b peluangnya 50%. MNSQ ≈ 1 berarti cocok; > 1,3 respons terlalu acak (underfit); < 0,7 terlalu mudah ditebak (overfit).',
init(){this.z=zs(300);this.u=Array.from({length:300},rnd)},act(){this.init()},
draw(W,H){const th=v('th'),bb=v('bb'),fm=v('fit'),a={fit:1,low:.3,high:3}[fm],P=(t,b,s=1)=>1/(1+Math.exp(-s*(t-b)));
const L=46,Rt=W-20,x=sc(-4,4,L,Rt),t1=34,b1=Math.round(H*.62),y=sc(0,1,b1,t1);let s=axY(y,L,Rt,[0,.25,.5,.75,1],q=>f(q,2));
[-2,-1,1,2].forEach(q=>{const p=[];for(let i=0;i<=120;i++){const z=-4+8*i/120;p.push([x(z),y(P(z,q))])}s+=path(p,'c0')});
const pc=[];for(let i=0;i<=160;i++){const z=-4+8*i/160;pc.push([x(z),y(P(z,bb))])}s+=path(pc,'curve');
const ths=this.z.map(q=>.3+1.2*q),xs=ths.map((t,i)=>this.u[i]<P(t,bb,a)?1:0);
let num=0,den=0,out=0;ths.forEach((t,i)=>{const p=P(t,bb),r=(xs[i]-p)**2;num+=r;den+=p*(1-p);out+=r/(p*(1-p))});const inf=num/den,outf=out/ths.length;
for(let g=0;g<8;g++){const lo=-3+g*.75,hi=lo+.75,ix=ths.map((t,i)=>t>=lo&&t<hi?i:-1).filter(i=>i>=0);if(ix.length<4)continue;const pr=ix.reduce((s2,i)=>s2+xs[i],0)/ix.length;s+=dot(x((lo+hi)/2),y(pr),Math.min(9,3+ix.length/8),'dotK')}
s+=ln(x(th),t1-6,x(th),b1,'dash')+dot(x(th),y(P(th,bb)),8,'dotE')+T(x(th)+(th>2?-12:12),y(P(th,bb))-12,'P = '+f(P(th,bb),2),'big',th>2?'end':'start');
s+=axX(x,b1,ticks(-4,4,8))+T(L,t1-14,W<620?'Kurva butir (merah = terpilih)':'Kurva butir: merah = butir terpilih, abu-abu = butir lain, titik = proporsi benar teramati','lbl','start');
const t2=b1+46,mid=Math.round((t2+H-18)/2);s+=T(L,t2-8,W<620?'Peta Wright: siswa di atas, butir di bawah':'Peta Wright mendatar: siswa di atas garis, butir di bawah','lbl','start');
const hb=hist(ths,-4,4,32),mx=Math.max(...hb),bw=(Rt-L)/32;s+=hb.map((c,i)=>c?`<rect class="pop" x="${(L+i*bw).toFixed(1)}" y="${(mid-c/mx*(mid-t2-4)).toFixed(1)}" width="${(bw-1).toFixed(1)}" height="${(c/mx*(mid-t2-4)).toFixed(1)}"/>`:'').join('');
s+=ln(L,mid,Rt,mid);[-2,-1,1,2].forEach(q=>s+=ln(x(q),mid+2,x(q),mid+16,'c0'));s+=`<line x1="${x(bb).toFixed(1)}" x2="${x(bb).toFixed(1)}" y1="${mid+2}" y2="${mid+20}" style="stroke:var(--red);stroke-width:4"/>`;
const dec=inf>1.3||outf>1.3?'Underfit (terlalu acak)':inf<.7||outf<.7?'Overfit (terlalu tajam)':'Cocok dengan model';
return{svg:s,out:[['P(benar) siswa θ',f(P(th,bb),2),1],['θ − b (logit)',f(th-bb,1)],['Infit / outfit MNSQ',f(inf,2)+' / '+f(outf,2)],['Keputusan butir',dec]]}}},
{id:'asumsi',mg:10,t:'Uji asumsi normalitas dan pencilan',q:'Kapan data skor siswa layak dianalisis dengan statistik parametrik?',
ui:R('n','Ukuran sampel (n)',10,200,1,40)+R('sk','Kemiringan data',0,1,.05,0)+CHK('outl','Tambahkan dua pencilan (116 dan 121)')+B([['new','Ambil data baru']]),
tasks:['Naikkan kemiringan perlahan. Kapan titik Q-Q mulai melengkung menjauhi garis?','Tambahkan pencilan pada n = 20 lalu n = 200. Bandingkan perubahan rerata dan median.','Mengapa uji normalitas pada n besar hampir selalu “signifikan” padahal penyimpangannya kecil?'],
fx:'z kemiringan = skewness / √(6/n); z kurtosis = kurtosis / √(24/n). |z| < 1,96 sering dipakai sebagai patokan data mendekati normal.',
init(){this.z=zs(200)},act(){this.z=zs(200)},
draw(W,H){const n=v('n'),s0=v('sk')*.9,o=v('outl');let d=this.z.slice(0,n).map(z=>{if(s0<.02)return 70+10*z;const m=Math.exp(s0*s0/2),va=(Math.exp(s0*s0)-1)*Math.exp(s0*s0);return 70+10*(Math.exp(s0*z)-m)/Math.sqrt(va)});if(o)d=d.concat([116,121]);
const N=d.length,m=mean(d),sp=Math.sqrt(d.reduce((a,q)=>a+(q-m)**2,0)/N),sk=d.reduce((a,q)=>a+((q-m)/sp)**3,0)/N,ku=d.reduce((a,q)=>a+((q-m)/sp)**4,0)/N-3,srt=[...d].sort((a,b)=>a-b),md=N%2?srt[(N-1)/2]:(srt[N/2-1]+srt[N/2])/2;
const zS=sk/Math.sqrt(6/N),zK=ku/Math.sqrt(24/N),wide=W>=600;let s='';
const A=wide?[20,W*.52,24,H-40]:[20,W-20,24,H*.46],Q=wide?[W*.52+60,W-20,24,H-40]:[56,W-20,H*.46+56,H-40];
const x=sc(30,130,A[0],A[1]),hb=hist(d,30,130,25),mx=Math.max(...hb),y=sc(0,mx*1.1,A[3],A[2]+16),wb=(A[1]-A[0])/25;
s+=hb.map((c,i)=>c?`<rect class="bar" x="${(A[0]+i*wb).toFixed(1)}" y="${y(c).toFixed(1)}" width="${(wb-1).toFixed(1)}" height="${(A[3]-y(c)).toFixed(1)}"/>`:'').join('');
s+=ln(x(m),A[2]+14,x(m),A[3],'mean')+ln(x(md),A[2]+14,x(md),A[3],'dash')+axX(x,A[3],ticks(30,130,5));
s+=T(A[0],A[2]+4,'Histogram · garis tebal = rerata, putus = median','lbl','start');
const qx=sc(-3,3,Q[0],Q[1]),qy=sc(30,130,Q[3],Q[2]+16);
s+=axY(qy,Q[0],Q[1],[40,70,100,130])+ln(qx(-3),qy(m-3*sp),qx(3),qy(m+3*sp),'curve');
srt.forEach((q,i)=>{s+=dot(qx(Math.max(-3,Math.min(3,qnorm((i+.5)/N)))),qy(Math.min(130,q)),3.5,'dotK')});
s+=axX(qx,Q[3],[-3,-2,-1,0,1,2,3])+T(Q[0],Q[2]+4,'Plot Q-Q normal','lbl','start');
const ok=Math.abs(zS)<1.96&&Math.abs(zK)<1.96;
return{svg:s,out:[['Rerata / median',f(m,1)+' / '+f(md,1)],['z kemiringan',f(zS,2)],['z kurtosis',f(zK,2)],['Keputusan',ok?'Mendekati normal':'Tidak normal',1]]}}},

{id:'ujit',mg:11,t:'Uji-t dua kelompok independen',q:'Kapan selisih rerata kelas eksperimen dan kontrol cukup besar untuk disebut signifikan, dan seberapa bermakna?',
ui:R('dif','Selisih rerata populasi',0,15,.5,5)+R('s','Simpangan baku dalam kelompok',4,20,.5,10)+R('n','n per kelompok',5,80,1,25)+B([['new','Ambil sampel baru']]),
tasks:['Tetapkan selisih 5 dan SD 10. Ambil sampel baru 10 kali. Berapa kali p < 0,05? Hubungkan dengan daya.','Geser n ke 80 dengan selisih 2. Hasilnya signifikan tetapi apakah bermakna secara praktis?','Laporkan satu hasil dalam format APA: t(df) = …, p = …, d = …, IK 95% [… , …].'],
fx:'t = (X̄E − X̄K) / (sp·√(2/n)); d Cohen = (X̄E − X̄K) / sp. Patokan d: 0,2 kecil, 0,5 sedang, 0,8 besar.',
init(){this.a=zs(80);this.b=zs(80)},act(){this.a=zs(80);this.b=zs(80)},
draw(W,H){const df0=v('dif'),sg=v('s'),n=v('n'),K=this.a.slice(0,n).map(z=>70+sg*z),E=this.b.slice(0,n).map(z=>70+df0+sg*z);
const mE=mean(E),mK=mean(K),sE=sd(E),sK=sd(K),sp=Math.sqrt((sE*sE+sK*sK)/2),se=sp*Math.sqrt(2/n),t=(mE-mK)/se,df=2*n-2,p=pT(Math.abs(t),df),d=(mE-mK)/sp,ci=qt(.05,df)*se;
const L=W<520?98:104,Rt=W-20,x=sc(20,130,L,Rt),r1=H*.14,r2=H*.36,bw=H*.07;let s='';
[[K,r1,'dotK','Kontrol',0],[E,r2,'dotE','Eksperimen',80]].forEach(([g,yy,c,l,o])=>{s+=T(L-12,yy+5,l,'lbl','end');g.forEach((q,i)=>s+=dot(x(Math.max(20,Math.min(130,q))),yy+jit[i+o]*bw,4.5,c));const mm=mean(g);s+=ln(x(mm),yy-bw-8,x(mm),yy+bw+8,'mean')+T(x(mm),yy-bw-14,f(mm,1),'lbl')});
s+=axX(x,r2+bw+20,ticks(20,130,W<520?5:11))+T(Rt,r2+bw+54,'skor hasil belajar','tk','end');
const yb=H*.82,x2=sc(-15,30,L,Rt);s+=T(L-12,yb+5,'E − K','lbl','end')+ln(x2(0),yb-26,x2(0),yb+10,'dash');
const lo=Math.max(-15,mE-mK-ci),hi=Math.min(30,mE-mK+ci);s+=`<line x1="${x2(lo).toFixed(1)}" x2="${x2(hi).toFixed(1)}" y1="${yb}" y2="${yb}" style="stroke:${p<.05?'var(--red)':'var(--dot)'};stroke-width:6;stroke-linecap:round"/>`+dot(x2(mE-mK),yb,8,p<.05?'dotE':'dotK');
s+=axX(x2,yb+22,ticks(-15,30,W<520?5:9))+T(L,yb-30,'Selisih rerata dan interval kepercayaan 95%','tk','start');
return{svg:s,out:[[`t(${df})`,f(t,2)],['p (dua sisi)',fp(p),p<.05],['d Cohen',f(d,2)],['IK 95% selisih',`[${f(mE-mK-ci,1)}; ${f(mE-mK+ci,1)}]`]]}}},

{id:'anova',mg:11,t:'ANOVA satu jalur',q:'Bagaimana membandingkan tiga model pembelajaran sekaligus tanpa melipatgandakan risiko galat tipe I?',
ui:R('m1','Rerata kelompok Ceramah',55,90,1,68)+R('m2','Rerata kelompok Diskusi',55,90,1,72)+R('m3','Rerata kelompok PjBL',55,90,1,77)+R('s','SD dalam kelompok',3,20,.5,10)+R('n','n per kelompok',5,40,1,20)+B([['new','Ambil sampel baru']]),
tasks:['Samakan ketiga rerata, lalu ambil sampel baru beberapa kali. Berapa nilai F yang biasa muncul?','Perkecil SD dalam kelompok tanpa mengubah rerata. Mengapa F membesar?','Jika F signifikan, uji lanjut apa yang dipilih (Tukey, Bonferroni, Games-Howell) dan mengapa?'],
fx:'F = RK antar / RK dalam = [JK antar/(k − 1)] / [JK dalam/(N − k)]; η² = JK antar / JK total.',
init(){this.z=[zs(40),zs(40),zs(40)]},act(){this.z=[zs(40),zs(40),zs(40)]},
draw(W,H){const ms=[v('m1'),v('m2'),v('m3')],sg=v('s'),n=v('n'),G=this.z.map((a,i)=>a.slice(0,n).map(z=>ms[i]+sg*z)),all=G.flat(),gm=mean(all),N=all.length;
const ssb=G.reduce((a,g)=>a+n*(mean(g)-gm)**2,0),ssw=G.reduce((a,g)=>{const m=mean(g);return a+g.reduce((b,q)=>b+(q-m)**2,0)},0),F=(ssb/2)/(ssw/(N-3)),p=pF(F,2,N-3),eta=ssb/(ssb+ssw);
const L=46,Rt=W-20,y=sc(25,120,H-46,20),cw=(Rt-L)/3;let s=axY(y,L,Rt,ticks(25,120,6));
s+=ln(L,y(gm),Rt,y(gm),'dash')+T(Rt,y(gm)-8,'rerata total '+f(gm,1),'tk','end');
['Ceramah','Diskusi','PjBL'].forEach((l,i)=>{const cx=L+cw*(i+.5),g=G[i],m=mean(g);g.forEach((q,j)=>s+=dot(cx+jit[j+i*40]*cw*.28,y(Math.max(25,Math.min(120,q))),4.5,i===2?'dotE':'dotK'));s+=ln(cx-cw*.36,y(m),cx+cw*.36,y(m),'mean')+T(cx,H-20,l,'lbl')+T(cx+cw*.36,y(m)-8,f(m,1),'lbl','end')});
return{svg:s,out:[[`F(2, ${N-3})`,f(F,2)],['p',fp(p),p<.05],['η²',f(eta,3)],['JK antar / dalam',f(ssb,0)+' / '+f(ssw,0)]]}}},

{id:'korelasi',mg:12,t:'Korelasi dan regresi linear',q:'Seberapa kuat hubungan motivasi belajar dengan hasil belajar, dan seberapa rapuh angka r terhadap satu data ekstrem?',
ui:R('r','Korelasi populasi (ρ)',-.95,.95,.05,.5)+R('n','Ukuran sampel (n)',10,150,1,40)+B([['new','Data baru'],['out','Tambah pencilan'],['clear','Hapus titik tambahan']]),
tasks:['Ketuk area grafik untuk menambah titik. Di mana satu titik paling mengubah garis regresi?','Atur ρ = 0 dengan n = 10, lalu ambil data baru beberapa kali. Seberapa sering r tampak “kuat” secara kebetulan?','Tafsirkan koefisien b dalam kalimat: setiap kenaikan 1 skor motivasi …'],
fx:'r = Σ(zₓ·zᵧ)/(n − 1); Ŷ = a + bX dengan b = r·(sᵧ/sₓ); r² = proporsi varians Y yang dijelaskan X. Korelasi bukan bukti sebab-akibat.',
init(){this.z1=zs(150);this.z2=zs(150);this.ex=[]},
act(a){if(a==='new'){this.z1=zs(150);this.z2=zs(150)}else if(a==='clear')this.ex=[];else this.ex.push(v('r')>=0?[22,108]:[88,108])},
click(px,py){if(!this.ix)return;const X=this.ix(px),Y=this.iy(py);if(X>=15&&X<=95&&Y>=20&&Y<=120)this.ex.push([X,Y])},
draw(W,H){const r=v('r'),n=v('n');let pts=this.z1.slice(0,n).map((z,i)=>[55+10*z,70+10*(r*z+Math.sqrt(1-r*r)*this.z2[i])]).concat(this.ex);
const X=pts.map(p=>p[0]),Y=pts.map(p=>p[1]),N=pts.length,mx=mean(X),my=mean(Y),sx=sd(X),sy=sd(Y),rr=pts.reduce((a,p)=>a+(p[0]-mx)*(p[1]-my),0)/((N-1)*sx*sy),b=rr*sy/sx,a0=my-b*mx,t=rr*Math.sqrt((N-2)/(1-rr*rr)),p=pT(Math.abs(t),N-2);
const L=50,Rt=W-20,x=sc(15,95,L,Rt),y=sc(20,120,H-46,16);this.ix=sc(L,Rt,15,95);this.iy=sc(H-46,16,20,120);let s=axY(y,L,Rt,ticks(20,120,5));
pts.forEach((q,i)=>s+=dot(x(Math.max(15,Math.min(95,q[0]))),y(Math.max(20,Math.min(120,q[1]))),i>=n?7:4.5,i>=n?'dotE':'dotK'));
const xa=15,xb=95;s+=`<clipPath id="cp"><rect x="${L}" y="16" width="${Rt-L}" height="${H-62}"/></clipPath><line clip-path="url(#cp)" x1="${x(xa).toFixed(1)}" y1="${y(a0+b*xa).toFixed(1)}" x2="${x(xb).toFixed(1)}" y2="${y(a0+b*xb).toFixed(1)}" style="stroke:var(--red);stroke-width:3"/>`;
s+=axX(x,H-46,ticks(15,95,W<520?4:8))+T(Rt,H-12,'motivasi belajar (X)','tk','end')+T(L+6,30,'hasil belajar (Y) · ketuk grafik untuk menambah titik','lbl','start');
return{svg:s,out:[['r',f(rr,3),1],['r²',f(rr*rr,3)],['Persamaan',`Ŷ = ${f(a0,1)} ${b<0?'−':'+'} ${f(Math.abs(b),2)}X`],[`t(${N-2}), p`,f(t,2)+', '+fp(p)]]}}},

{id:'mediasi',mg:13,t:'Analisis jalur: mediasi',q:'Apakah dukungan orang tua meningkatkan hasil belajar secara langsung, atau melalui motivasi belajar siswa?',
ui:R('a','Jalur a: X → M',-.8,.8,.05,.5)+R('b','Jalur b: M → Y',-.8,.8,.05,.4)+R('c','Jalur langsung c′: X → Y',-.8,.8,.05,.1),
tasks:['Buat mediasi penuh: efek tidak langsung besar dan c′ = 0.','Buat a positif tetapi b negatif. Mengapa efek total bisa mendekati nol padahal jalurnya kuat?','Mengapa uji efek tidak langsung sebaiknya memakai bootstrap (mis. PROCESS, JASP, SmartPLS), bukan uji Sobel?'],
fx:'Efek tidak langsung = a × b; efek total c = c′ + a × b. Koefisien terstandar; merah = positif, biru = negatif, tebal garis = besar efek.',
draw(W,H){const a=v('a'),b=v('b'),c=v('c'),ab=a*b,tot=c+ab,bw=Math.min(160,W*.3),bh=74,X=[20+bw/2,H-90],M=[W/2,70],Y=[W-20-bw/2,H-90];let s='';
s+=`<defs>${['r','b','g'].map(k=>`<marker id="ah${k}" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="14" markerHeight="14" markerUnits="userSpaceOnUse" orient="auto"><path d="M0,0L10,5L0,10Z" style="fill:var(${k==='r'?'--red':k==='b'?'--blue':'--line'})"/></marker>`).join('')}</defs>`;
const ar=(p,q,k,lab,off)=>{const dx=q[0]-p[0],dy=q[1]-p[1],L=Math.hypot(dx,dy),ux=dx/L,uy=dy/L,cut=(u,v)=>Math.min(Math.abs(u)>1e-6?(bw/2+6)/Math.abs(u):1e9,Math.abs(v)>1e-6?(bh/2+6)/Math.abs(v):1e9),c1=cut(ux,uy),col=Math.abs(k)<.025?'--line':k>0?'--red':'--blue',m=col==='--red'?'r':col==='--blue'?'b':'g';
return`<line x1="${(p[0]+ux*c1).toFixed(1)}" y1="${(p[1]+uy*c1).toFixed(1)}" x2="${(q[0]-ux*c1).toFixed(1)}" y2="${(q[1]-uy*c1).toFixed(1)}" style="stroke:var(${col});stroke-width:${(2+12*Math.abs(k)).toFixed(1)}" marker-end="url(#ah${m})"/>`+T((p[0]+q[0])/2+off[0],(p[1]+q[1])/2+off[1],lab+' = '+f(k,2),'big')};
s+=ar(X,M,a,'a',[-34,-6])+ar(M,Y,b,'b',[34,-6])+ar(X,Y,c,'c′',[0,30]);
[[X,'X','Dukungan','orang tua'],[M,'M','Motivasi','belajar'],[Y,'Y','Hasil','belajar']].forEach(([p,l,n1,n2])=>s+=`<rect x="${(p[0]-bw/2).toFixed(1)}" y="${(p[1]-bh/2).toFixed(1)}" width="${bw.toFixed(1)}" height="${bh}" rx="8" style="fill:var(--panel);stroke:var(--ink);stroke-width:1.5"/>`+T(p[0],p[1]-12,l,'big')+T(p[0],p[1]+8,n1,'tk')+T(p[0],p[1]+25,n2,'tk'));
const typ=Math.abs(ab)<.025?'Tidak ada mediasi':Math.abs(c)<.025?'Mediasi penuh':ab*c>0?'Mediasi parsial (komplementer)':'Mediasi kompetitif';
return{svg:s,out:[['Efek tidak langsung a×b',f(ab,3),1],['Efek total c',f(tot,3)],['Proporsi dimediasi',Math.abs(tot)>.01&&ab*tot>0?f(ab/tot*100,0)+'%':'–'],['Jenis',typ]]}}},

{id:'phacking',mg:14,t:'P-hacking dan galat tipe I',q:'Jika peneliti menguji banyak variabel lalu hanya melaporkan yang signifikan, seberapa sering “temuan” itu palsu?',
ui:R('k','Jumlah variabel terikat yang diuji',1,20,1,1)+SEL('al','α',[['0.05','0,05'],['0.01','0,01']])+CHK('bon','Koreksi Bonferroni (α / k)')+B([['new','Simulasikan ulang 100 penelitian']]),
tasks:['Naikkan k dari 1 ke 10. Berapa persen penelitian tanpa efek nyata yang tetap “menemukan” efek?','Aktifkan koreksi Bonferroni. Apa yang terjadi pada positif palsu?','Kaitkan dengan praduga penelitian (preregistration), pelaporan semua variabel, dan etika publikasi.'],
fx:'Peluang minimal satu positif palsu = 1 − (1 − α)ᵏ. Setiap kotak adalah satu penelitian yang sebenarnya tidak memiliki efek.',
init(){this.U=Array.from({length:100},()=>Array.from({length:20},rnd))},act(){this.init()},
draw(W,H){const k=v('k'),al=+v('al'),a2=v('bon')?al/k:al;let pos=0,s='';const cs=Math.min((W-40)/10,(H-60)/10),ox=(W-cs*10)/2,oy=40;
s+=T(ox,24,'100 penelitian tanpa efek nyata · merah = melaporkan p < α','lbl','start');
this.U.forEach((row,i)=>{const sig=row.slice(0,k).some(p=>p<a2);if(sig)pos++;s+=`<rect x="${(ox+(i%10)*cs+2).toFixed(1)}" y="${(oy+Math.floor(i/10)*cs+2).toFixed(1)}" width="${(cs-4).toFixed(1)}" height="${(cs-4).toFixed(1)}" rx="4" style="fill:${sig?'var(--red)':'var(--panel)'}"/>`});
return{svg:s,out:[['Positif palsu (simulasi)',pos+'%',1],['Teoretis 1 − (1 − α)ᵏ',f((1-(1-a2)**k)*100,1)+'%'],['α per uji',f(a2,4)]]}}}
];


const host=document.getElementById('lab');if(!host)return;
const ids=(host.dataset.sims||'').split(',').filter(Boolean);const list=ids.map(i=>S.find(s=>s.id===i)).filter(Boolean);if(!list.length)return;
host.innerHTML=`${list.length>1?'<div class="labtabs" role="tablist">'+list.map(s=>`<button type="button" role="tab" data-id="${s.id}">${s.t}</button>`).join('')+'</div>':''}<section class="sim"><div class="head"><h3 id="ttl"></h3><p id="q"></p></div><div class="ctrl" id="ctrl"></div><div class="figwrap"><div class="fig" id="fig"><svg id="svg" role="img" aria-label="Grafik simulasi"></svg></div></div><div class="out" id="out" aria-live="polite"></div><div class="tasks" id="tasks"></div></section>`;
let cur=null;const fig=$('#fig'),svg=$('#svg');
const fmtOut=e=>{const st=e.step.split('.')[1]?.length||0;return(+e.value).toFixed(st).replace('.',',').replace(/^-/,'−')};
function redraw(){if(!cur)return;const W=fig.clientWidth,H=fig.clientHeight;if(!W||!H)return;try{const r=cur.draw(W,H);svg.setAttribute('viewBox',`0 0 ${W} ${H}`);svg.innerHTML=r.svg;$('#out').innerHTML=r.out.map(([l,x,h])=>`<div class="ro${h?' hi':''}"><span>${l}</span><b>${x}</b></div>`).join('')}catch(err){svg.innerHTML=T(20,30,'Simulasi gagal dimuat: '+String(err.message).replace(/[<&]/g,''),'lbl','start')}}
function mount(sim){cur=sim;$('#ttl').textContent=sim.t;$('#q').textContent=sim.q;
$('#ctrl').innerHTML=sim.ui;$('#tasks').innerHTML=`<div><h4>Coba ini</h4><ol>${sim.tasks.map(x=>`<li>${x}</li>`).join('')}</ol></div><div><h4>Inti konsep</h4><p class="formula">${sim.fx}</p></div>`;
fig.classList.toggle('tap',!!sim.click);
$('#ctrl').querySelectorAll('input,select').forEach(e=>{const o=document.getElementById(e.id+'_o');const up=()=>{if(o)o.textContent=fmtOut(e);redraw()};if(o)o.textContent=fmtOut(e);e.addEventListener('input',up);e.addEventListener('change',up)});
$('#ctrl').querySelectorAll('button').forEach(b=>b.addEventListener('click',()=>{sim.act&&sim.act(b.dataset.act);redraw()}));
let first=0;if(sim.init&&!sim.ready){sim.init();sim.ready=1;first=sim.id==='sampling'||sim.id==='acak'}
host.querySelectorAll('.labtabs button').forEach(b=>b.setAttribute('aria-selected',b.dataset.id===sim.id));
document.querySelectorAll('.simexp').forEach(d=>d.hidden=d.dataset.sim!==sim.id);redraw();if(first){sim.act('many');redraw()}}
host.querySelectorAll('.labtabs button').forEach(b=>b.addEventListener('click',()=>mount(list.find(s=>s.id===b.dataset.id))));
fig.addEventListener('click',e=>{if(cur&&cur.click){const r=svg.getBoundingClientRect();cur.click(e.clientX-r.left,e.clientY-r.top);redraw()}});
const ro=new ResizeObserver(redraw);ro.observe(fig);
mount(list[0]);
})();
