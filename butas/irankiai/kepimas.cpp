// ŠVIESOS SKAIČIAVIMAS. g++ -O3 -march=native -fopenmp kepimas.cpp -o kepimas
// ./kepimas scena.bin isvestis.bin <spindulių taškui> <atšokimai>
// 4 šviesos grupės: 0 diena, 1 lubos, 2 LED, 3 jauki. Tiesioginė šviesa su minkštais šešėliais + atspindėta šviesa atlaso erdvėje.
#include <cstdio>
#include <cstdlib>
#include <cmath>
#include <vector>
#include <algorithm>
#include <cstring>
#include <omp.h>
using namespace std; typedef float F;
struct V3{F x,y,z;V3 operator+(V3 b)const{return{x+b.x,y+b.y,z+b.z};}V3 operator-(V3 b)const{return{x-b.x,y-b.y,z-b.z};}V3 operator*(F k)const{return{x*k,y*k,z*k};}V3 operator*(V3 b)const{return{x*b.x,y*b.y,z*b.z};}F&operator[](int i){return (&x)[i];}F operator[](int i)const{return (&x)[i];}};
static F dot(V3 a,V3 b){return a.x*b.x+a.y*b.y+a.z*b.z;}static V3 cross(V3 a,V3 b){return{a.y*b.z-a.z*b.y,a.z*b.x-a.x*b.z,a.x*b.y-a.y*b.x};}static F len(V3 a){return sqrtf(dot(a,a));}static V3 nrm(V3 a){F l=len(a);return l>1e-12f?a*(1/l):a;}
struct Rng{unsigned s;Rng(unsigned a):s(a*2654435761u+12345u){n();n();}unsigned n(){s^=s<<13;s^=s>>17;s^=s<<5;return s;}F f(){return (n()>>8)*(1.f/16777216.f);}};
int nv,nt,nm,nl,A,nvl;vector<F>VV;vector<int>TT;vector<F>MA,LL;
struct Tri{V3 a,e1,e2;int id;int fl;};vector<Tri>tr;struct Nd{V3 lo,hi;int l,n;};vector<Nd>nd;
struct Lt{int g;bool spot,win;V3 p,u,v,n;F gal,ck;V3 col;F area;};vector<Lt>lt;vector<Lt>langai;
const V3 SAULE={0.42f,-0.62f,0.66f};V3 saule;
void build(int i,int b,int e,vector<V3>&c){V3 lo{1e9,1e9,1e9},hi{-1e9,-1e9,-1e9},cl=lo,ch=hi;for(int k=b;k<e;k++){V3 P[3]={tr[k].a,tr[k].a+tr[k].e1,tr[k].a+tr[k].e2};for(auto&p:P)for(int q=0;q<3;q++){lo[q]=min(lo[q],p[q]);hi[q]=max(hi[q],p[q]);}V3 m=(P[0]+P[1]+P[2])*(1/3.f);for(int q=0;q<3;q++){cl[q]=min(cl[q],m[q]);ch[q]=max(ch[q],m[q]);}}
 nd[i].lo=lo;nd[i].hi=hi;int n=e-b;if(n<=3){nd[i].l=b;nd[i].n=n;return;}
 F best=1e30;int bax=-1,bs=0;const int K=12;for(int ax=0;ax<3;ax++){F w=ch[ax]-cl[ax];if(w<1e-6)continue;V3 bl[K],bh[K];int bn[K]={0};for(int k=0;k<K;k++){bl[k]={1e9,1e9,1e9};bh[k]={-1e9,-1e9,-1e9};}for(int k=b;k<e;k++){V3 P[3]={tr[k].a,tr[k].a+tr[k].e1,tr[k].a+tr[k].e2};F m=(P[0][ax]+P[1][ax]+P[2][ax])/3;int q=min(K-1,(int)((m-cl[ax])/w*K));bn[q]++;for(auto&p:P)for(int z=0;z<3;z++){bl[q][z]=min(bl[q][z],p[z]);bh[q][z]=max(bh[q][z],p[z]);}}
  auto ar=[](V3 a,V3 b){V3 d=b-a;return d.x*d.y+d.y*d.z+d.z*d.x;};for(int s=1;s<K;s++){V3 l1{1e9,1e9,1e9},h1{-1e9,-1e9,-1e9},l2=l1,h2=h1;int n1=0,n2=0;for(int k=0;k<K;k++){V3&l=k<s?l1:l2;V3&h=k<s?h1:h2;(k<s?n1:n2)+=bn[k];for(int z=0;z<3;z++){l[z]=min(l[z],bl[k][z]);h[z]=max(h[z],bh[k][z]);}}if(!n1||!n2)continue;F co=n1*ar(l1,h1)+n2*ar(l2,h2);if(co<best){best=co;bax=ax;bs=s;}}}
 int m;if(bax<0)m=(b+e)/2;else{F w=ch[bax]-cl[bax],c0=cl[bax];m=partition(tr.begin()+b,tr.begin()+e,[&](const Tri&t){F q=(t.a[bax]*3+t.e1[bax]+t.e2[bax])/3;return min(K-1,(int)((q-c0)/w*K))<bs;})-tr.begin();if(m==b||m==e)m=(b+e)/2;}
 int l=nd.size();nd.push_back({});nd.push_back({});nd[i].l=l;nd[i].n=0;build(l,b,m,c);build(l+1,m,e,c);}
struct Hit{F t,u,v;int k;bool back;};
// praleisti: 1 – ignoruoti baldų dureles
static bool trace(V3 o,V3 d,F tmax,int skip,Hit*h){V3 id{1/(fabsf(d.x)<1e-9f?1e-9f:d.x),1/(fabsf(d.y)<1e-9f?1e-9f:d.y),1/(fabsf(d.z)<1e-9f?1e-9f:d.z)};int st[64],sp=0;st[sp++]=0;bool r=false;F tb=tmax;
 while(sp){const Nd&n=nd[st[--sp]];F t0=(n.lo.x-o.x)*id.x,t1=(n.hi.x-o.x)*id.x,a=min(t0,t1),b=max(t0,t1);t0=(n.lo.y-o.y)*id.y;t1=(n.hi.y-o.y)*id.y;a=max(a,min(t0,t1));b=min(b,max(t0,t1));t0=(n.lo.z-o.z)*id.z;t1=(n.hi.z-o.z)*id.z;a=max(a,min(t0,t1));b=min(b,max(t0,t1));if(b<max(a,0.f)||a>tb)continue;
  if(n.n){for(int k=n.l;k<n.l+n.n;k++){const Tri&t=tr[k];if(((skip&1)&&(t.fl&1))||((skip&2)&&(t.fl&16)))continue;V3 p=cross(d,t.e2);F det=dot(t.e1,p);if(fabsf(det)<1e-12f)continue;F iv=1/det;V3 s=o-t.a;F u=dot(s,p)*iv;if(u<0||u>1)continue;V3 q=cross(s,t.e1);F v=dot(d,q)*iv;if(v<0||u+v>1)continue;F tt=dot(t.e2,q)*iv;if(tt>1e-5f&&tt<tb){if(!h)return true;tb=tt;h->t=tt;h->u=u;h->v=v;h->k=k;h->back=det<0;r=true;}}}
  else{const Nd&L=nd[n.l],&R=nd[n.l+1];V3 cl=(L.lo+L.hi)*.5f-o,cr=(R.lo+R.hi)*.5f-o;if(dot(cl,d)<dot(cr,d)){st[sp++]=n.l+1;st[sp++]=n.l;}else{st[sp++]=n.l;st[sp++]=n.l+1;}}}
 return r;}
static void onb(V3 n,V3&a,V3&b){a=fabsf(n.y)<.9f?nrm(cross({0,1,0},n)):nrm(cross({1,0,0},n));b=cross(n,a);}
struct Pt{V3 p,n;int fl;int kiek;};
typedef F G4[12]; // 4 grupės × rgb
static void tiesiogine(const Pt&q,int skip,Rng&rg,F*o,int S){for(int i=0;i<12;i++)o[i]=0;V3 P=q.p+q.n*0.0015f;
 for(auto&l:lt){V3 d0=l.p-P;F ext=max(len(l.u),len(l.v));if(dot(d0,l.n)>ext)continue;if(dot(d0,q.n)<-ext*1.5f-0.001f)continue;F D=len(d0);
  F pr=l.gal/(D*D+0.02f);int s=l.win?S*2:(pr>1.5f?S:pr>.25f?max(4,S/2):pr>.02f?max(2,S/4):1);int m=max(1,(int)sqrtf((F)s));int m2=(s+m-1)/m;F sum=0;
  for(int i=0;i<m;i++)for(int j=0;j<m2;j++){F a=(i+rg.f())/m,b=(j+rg.f())/m2;V3 lp;if(l.spot){F r=sqrtf(a),w=6.28318f*b;lp=l.p+l.u*(r*cosf(w))+l.v*(r*sinf(w));}else lp=l.p+l.u*(2*a-1)+l.v*(2*b-1);V3 d=lp-P;F r2=dot(d,d),r=sqrtf(r2);d=d*(1/r);F c1=dot(d,q.n),c2=-dot(d,l.n);if(c1<=0||c2<=1e-4f)continue;F e;
   if(l.spot){F k=l.ck<=0.01f?1:min(1.f,max(0.f,(c2-l.ck)/(1-l.ck)*1.8f));k=k*k*(3-2*k);F I=l.ck<=0.01f?l.gal/3.14159f*c2:l.gal/(6.28318f*(1-l.ck))*1.35f*k;e=I*c1/max(r2,0.0025f);}else e=(l.win?l.gal*5.6f*l.area:l.gal/3.14159f)*c1*c2/max(r2,0.0004f);
   if(e<1e-5f)continue;if(!trace(P,d,r-0.004f,skip,nullptr))sum+=e;}
  sum/=m*m2;for(int c=0;c<3;c++)o[l.g*3+c]+=sum*l.col[c];}
 // saulė pro langus
 F c=dot(q.n,saule)*-1;if(c>0){V3 a,b;onb(saule,a,b);int K=S;F s=0;for(int i=0;i<K;i++){F r=sqrtf((i+rg.f())/K)*0.018f,w=6.28318f*rg.f();V3 d=nrm(saule*-1+a*(r*cosf(w))+b*(r*sinf(w)));bool ok=false;F tl=0;for(auto&l:langai){F dn=dot(d,l.n);if(dn>=-1e-3f)continue;F t=dot(l.p-P,l.n)/dn;if(t<=0)continue;V3 h=P+d*t-l.p;F uu=dot(h,l.u)/dot(l.u,l.u),vv=dot(h,l.v)/dot(l.v,l.v);if(fabsf(uu)<1&&fabsf(vv)<1){ok=true;tl=t;break;}}if(!ok)continue;if(!trace(P,d,tl+.5f,skip,nullptr))s+=1;}s=s/K*c*9.f;o[0]+=s;o[1]+=s*.83f;o[2]+=s*.6f;}
}
int main(int ac,char**av){FILE*f=fopen(av[1],"rb");int h[6];fread(h,4,6,f);nv=h[0];nt=h[1];nm=h[2];nl=h[3];A=h[4];nvl=h[5];VV.resize(nv*9);TT.resize(nt*5);MA.resize(nm*3);LL.resize(nl*17);fread(VV.data(),4,VV.size(),f);fread(TT.data(),4,TT.size(),f);fread(MA.data(),4,MA.size(),f);fread(LL.data(),4,LL.size(),f);fclose(f);
 int SPP=atoi(av[3]),AT=atoi(av[4]);saule=nrm(SAULE);
 for(int i=0;i<nl;i++){F*q=&LL[i*17];Lt l;l.g=(int)q[0];l.spot=q[1]>.5;l.win=q[2]>.5;l.p={q[3],q[4],q[5]};l.u={q[6],q[7],q[8]};l.v={q[9],q[10],q[11]};l.n=nrm({q[12],q[13],q[14]});l.gal=q[15];l.ck=q[16];l.area=4*len(l.u)*len(l.v);l.col=l.g==0?V3{.84f,.96f,1.12f}:l.g==1?V3{1.f,.905f,.77f}:l.g==2?V3{1.f,.87f,.70f}:V3{1.f,.82f,.60f};lt.push_back(l);if(l.win)langai.push_back(l);}
 auto vp=[&](int i){return V3{VV[i*9],VV[i*9+1],VV[i*9+2]};};auto vn=[&](int i){return V3{VV[i*9+3],VV[i*9+4],VV[i*9+5]};};
 for(int i=0;i<nt;i++){int fl=TT[i*5+4];if(fl&2)continue;V3 a=vp(TT[i*5]),b=vp(TT[i*5+1]),c=vp(TT[i*5+2]);if(len(cross(b-a,c-a))<1e-12f)continue;tr.push_back({a,b-a,c-a,i,fl});}
 nd.reserve(tr.size()*2+10);nd.push_back({});vector<V3>c0;build(0,0,tr.size(),c0);printf("BVH %zu tri %zu mazgu\n",tr.size(),nd.size());
 // taškai: atlaso tekseliai, po jų viršūnės
 size_t NT=(size_t)A*A;vector<int>ix(NT,-1);vector<Pt>pt;pt.reserve(NT);vector<F>cov(NT,0);
 for(int i=0;i<nt;i++){int*q=&TT[i*5];F U[3][2];if(VV[q[0]*9+8]>=0)continue;for(int k=0;k<3;k++){U[k][0]=VV[q[k]*9+6];U[k][1]=VV[q[k]*9+7];}F ar=(U[1][0]-U[0][0])*(U[2][1]-U[0][1])-(U[2][0]-U[0][0])*(U[1][1]-U[0][1]);if(fabsf(ar)<.05f)continue;
  int x0=max(0.f,floorf(min({U[0][0],U[1][0],U[2][0]}))),x1=min(A-1.f,ceilf(max({U[0][0],U[1][0],U[2][0]}))),y0=max(0.f,floorf(min({U[0][1],U[1][1],U[2][1]}))),y1=min(A-1.f,ceilf(max({U[0][1],U[1][1],U[2][1]})));
  for(int y=y0;y<=y1;y++)for(int x=x0;x<=x1;x++){F px=x+.5f,py=y+.5f;F w1=((px-U[0][0])*(U[2][1]-U[0][1])-(U[2][0]-U[0][0])*(py-U[0][1]))/ar,w2=((U[1][0]-U[0][0])*(py-U[0][1])-(px-U[0][0])*(U[1][1]-U[0][1]))/ar,w0=1-w1-w2;F mi=min({w0,w1,w2});F tol=-0.001f;if(mi<tol)continue;size_t k=(size_t)y*A+x;if(ix[k]>=0)continue;V3 P=vp(q[0])*w0+vp(q[1])*w1+vp(q[2])*w2,N=nrm(vn(q[0])*w0+vn(q[1])*w1+vn(q[2])*w2);ix[k]=pt.size();pt.push_back({P,N,q[4],(int)k});}}
 size_t NL=pt.size();pt.resize(NL+nvl);for(int i=0;i<nt;i++){int*q=&TT[i*5];for(int k=0;k<3;k++){int v=VV[q[k]*9+8];if(v>=0)pt[NL+v]={vp(q[k]),nrm(vn(q[k])),q[4]|32,-1};}}size_t N=pt.size();printf("tekseliu %zu (%.0f%%), virsuniu %d\n",NL,100.*NL/NT,nvl);
 vector<int>mov(N,0);for(int i=0;i<nt;i++){}
 vector<F>D(N*12),I(N*12,0),bl(N,0);double t0=omp_get_wtime();
 auto derinti=[&](F*a,F*b,F k=.55f){for(int c=0;c<12;c++)a[c]=max(a[c],k*b[c]);};
 auto krypt=[&](const Pt&p){return p.fl;};
#pragma omp parallel for schedule(dynamic,2048)
 for(size_t i=0;i<N;i++){Pt p=pt[i];Rng rg(i+1);F*o=&D[i*12];bool vid=p.fl&4,du=(p.fl&1)||(p.fl&32);int S=16;tiesiogine(p,vid,rg,o,S);if(du&&!vid){F t[12];tiesiogine(p,1,rg,t,8);derinti(o,t);}if(p.fl&64){F t[12];tiesiogine(p,2,rg,t,4);derinti(o,t,.3f);}if(p.fl&8){Pt r=p;r.n=p.n*-1;F t[12];tiesiogine(r,vid,rg,t,8);for(int c=0;c<12;c++)o[c]=max(o[c],t[c])*.6f+min(o[c],t[c])*.4f;}}
 printf("tiesiogine %.0f s\n",omp_get_wtime()-t0);
 // spinduliuotė paviršiuje = albedo × (D+I)/π·π (E saugoma kaip E/π ekvivalentas: radiosity B=alb*E)
 auto gauti=[&](const Hit&h,const vector<F>&Iv,F*o){const Tri&t=tr[h.k];int*q=&TT[t.id*5];F*al=&MA[q[3]*3];F w0=1-h.u-h.v;if(VV[q[0]*9+8]>=0){for(int c=0;c<12;c++)o[c]=0;F w[3]={w0,h.u,h.v};for(int k=0;k<3;k++){size_t j=NL+(int)VV[q[k]*9+8];for(int c=0;c<12;c++)o[c]+=w[k]*(D[j*12+c]+Iv[j*12+c]);}}
  else{F u=VV[q[0]*9+6]*w0+VV[q[1]*9+6]*h.u+VV[q[2]*9+6]*h.v,v=VV[q[0]*9+7]*w0+VV[q[1]*9+7]*h.u+VV[q[2]*9+7]*h.v;int x=min(A-1,max(0,(int)u)),y=min(A-1,max(0,(int)v));int j=-1;for(int r=0;r<3&&j<0;r++)for(int dy=-r;dy<=r&&j<0;dy++)for(int dx=-r;dx<=r&&j<0;dx++){int X=x+dx,Y=y+dy;if(X<0||Y<0||X>=A||Y>=A)continue;j=ix[(size_t)Y*A+X];}if(j<0){for(int c=0;c<12;c++)o[c]=0;return;}for(int c=0;c<12;c++)o[c]=D[(size_t)j*12+c]+Iv[(size_t)j*12+c];}
  for(int c=0;c<12;c++)o[c]*=al[c%3];};
 for(int b=0;b<AT;b++){vector<F>I2(N*12,0);bool pask=b==AT-1;int SP=pask?SPP:max(24,SPP/5);
#pragma omp parallel for schedule(dynamic,1024)
  for(size_t i=0;i<N;i++){Pt p=pt[i];Rng rg(i*7+b*1000003+3);bool vid=p.fl&4,du=((p.fl&1)||(p.fl&32))&&!vid,dv=p.fl&8;F*o=&I2[i*12];int S=(p.fl&32)?SP*(pask?2:1):SP;
   auto rink=[&](V3 n,int skip,int S,F*o,F&back){V3 a,bb;onb(n,a,bb);V3 P=p.p+n*0.0015f;int m=max(1,(int)sqrtf((F)S)),m2=S/m;int nb=0;F r0=rg.f(),r1=rg.f();for(int c=0;c<12;c++)o[c]=0;for(int i=0;i<m;i++)for(int j=0;j<m2;j++){F u=(i+rg.f())/m,w=6.28318f*(j+rg.f())/m2,r=sqrtf(u);V3 d=a*(r*cosf(w))+bb*(r*sinf(w))+n*sqrtf(max(0.f,1-u));Hit h;if(!trace(P,d,50,skip,&h))continue;int fl=TT[tr[h.k].id*5+4];if(h.back&&!(fl&8)){nb++;continue;}F t[12];gauti(h,I,t);for(int c=0;c<12;c++)o[c]+=min(t[c],30.f);}for(int c=0;c<12;c++)o[c]/=m*m2;back=(F)nb/(m*m2);};
   F bk;rink(p.n,vid,S,o,bk);bl[i]=bk;if(du){F t[12],b2;rink(p.n,1,S/2,t,b2);derinti(o,t);if(p.fl&1)bl[i]=min(bk,b2);}if(p.fl&64){F t[12],b2;rink(p.n,2,max(8,S/3),t,b2);derinti(o,t,.3f);bl[i]=min(bk,b2);}if(dv){F t[12],b2;rink(p.n*-1,vid,S/2,t,b2);for(int c=0;c<12;c++)o[c]=max(o[c],t[c])*.6f+min(o[c],t[c])*.4f;}}
  I.swap(I2);printf("atsokimas %d: %.0f s\n",b+1,omp_get_wtime()-t0);fflush(stdout);}
 // suliejimas netiesioginei šviesai lapo viduje (ta pati normalė ir artimas taškas)
 for(int pas=0;pas<2;pas++){vector<F>I2=I;int st=pas+1;
#pragma omp parallel for schedule(dynamic,4096)
  for(size_t i=0;i<NL;i++){int k=pt[i].kiek,x=k%A,y=k/A;F w=0,s[12]={0};for(int dy=-2;dy<=2;dy++)for(int dx=-2;dx<=2;dx++){int X=x+dx*st,Y=y+dy*st;if(X<0||Y<0||X>=A||Y>=A)continue;int j=ix[(size_t)Y*A+X];if(j<0||bl[j]>.35f)continue;if(dot(pt[i].n,pt[j].n)<.97f)continue;V3 d=pt[i].p-pt[j].p;F g=dot(d,d);if(g>.012f)continue;F e=expf(-(dx*dx+dy*dy)*.35f)*expf(-g*250);w+=e;for(int c=0;c<12;c++)s[c]+=e*I[(size_t)j*12+c];}if(w>0)for(int c=0;c<12;c++)I2[i*12+c]=s[c]/w;}
  I.swap(I2);}
 // atlasas ir plėtimas
 vector<F>O(NT*12,0);vector<unsigned char>ok(NT,0);for(size_t i=0;i<NL;i++){if(bl[i]>.35f)continue;size_t k=pt[i].kiek;ok[k]=1;for(int c=0;c<12;c++)O[k*12+c]=D[i*12+c]+I[i*12+c];}
 for(int it=0;it<40;it++){vector<unsigned char>k2=ok;size_t pr=0;
#pragma omp parallel for reduction(+:pr)
  for(int y=0;y<A;y++)for(int x=0;x<A;x++){size_t k=(size_t)y*A+x;if(ok[k])continue;if(it>=4&&ix[k]<0)continue;F s[12]={0};int n=0;for(int dy=-1;dy<=1;dy++)for(int dx=-1;dx<=1;dx++){int X=x+dx,Y=y+dy;if(X<0||Y<0||X>=A||Y>=A)continue;size_t j=(size_t)Y*A+X;if(!ok[j])continue;n++;for(int c=0;c<12;c++)s[c]+=O[j*12+c];}if(n){k2[k]=1;pr++;for(int c=0;c<12;c++)O[k*12+c]=s[c]/n;}}
  ok.swap(k2);if(!pr)break;}
 f=fopen(av[2],"wb");int hd[2]={A,nvl};fwrite(hd,4,2,f);fwrite(O.data(),4,O.size(),f);vector<F>VO((size_t)nvl*12);for(size_t i=0;i<(size_t)nvl*12;i++)VO[i]=D[NL*12+i]+I[NL*12+i];fwrite(VO.data(),4,VO.size(),f);fclose(f);printf("baigta %.0f s\n",omp_get_wtime()-t0);}
