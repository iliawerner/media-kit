(()=>{
"use strict";
function livingType(){
'use strict';
const W=592,H=352,X0=-11,Y0=-27.5,SW=836,SH=471,P=1.455,EYE=7;
const {min,max,sqrt,hypot,abs,cos,sin,exp,floor,ceil}=Math;
const clamp=(a,b,c)=>a<b?b:a>c?c:a;
const sq=x=>x*x;
const forms=[
[36,4,191,243,'amethyst',12,15,.08,1.22],
[188,77,330,242,'quartz',10,12,.21,.9],
[322,77,450,241,'jelly',12,16,.70,.86],
[448,15,518,244,'chrome',8,11,0,1.44],
[508,77,659,282,'glass',14,16,.14,1.32],
[657,75,811,247,'sparkle',11,14,.35,1.0],
[30,242,132,453,'gel',15,17,.91,.8],
[118.5,280.9,278.5,448.9,'eye',0,45,0,.79],
[270,280,425,453,'prism',9,12,.055,1.25],
[421,281,558,453,'ice',9,12,.09,1.08],
[552,282,687,453,'amber',11,17,.13,1.27],
[671,282,806,452,'pearl',14,18,.74,.9]
];
function spring(v,i,to,w,damp,dt){
v[i+1]+=(w*w*(to-v[i])-2*damp*w*v[i+1])*dt;
v[i]+=v[i+1]*dt;
if(abs(to-v[i])<.00012&&abs(v[i+1])<.0012){v[i]=to;v[i+1]=0}
}
function distanceField(a,w,h){
const d=new Float32Array(w*h);
for(let j=0;j<d.length;j++) d[j]=a[j]<.48?0:100;
for(let j=w+1;j<d.length-w-1;j++)if(d[j])d[j]=min(d[j-1]+1,d[j-w]+1,d[j-w-1]+1.4142,d[j-w+1]+1.4142);
for(let j=d.length-w-2;j>w;j--)if(d[j])d[j]=min(d[j],d[j+1]+1,d[j+w]+1,d[j+w+1]+1.4142,d[j+w-1]+1.4142);
return d
}
function blur(z,w,h,passes){
let q=new Float32Array(z.length);
for(let i=0;i<passes;i++){
for(let j=w+1;j<z.length-w-1;j++)q[j]=(z[j-1]+2*z[j]+z[j+1])*.25;
for(let j=w+1;j<z.length-w-1;j++)z[j]=(q[j-w]+2*q[j]+q[j+w])*.25;
}
}
function ownership(tex){
const seeds=[[120,310],[420,300],[700,260],[960,320],[1070,340],[1350,350],
[144,714],[400,740],[595,737],[900,791],[1185,786],[1460,703],[965,99]];
const ids=new Uint8Array(SW*SH),queue=new Int32Array(SW*SH);
let end=0;
seeds.forEach(([x,y],i)=>{const k=(y>>1)*SW+(x>>1);ids[k]=i===12?4:i+1;queue[end++]=k});
for(const alpha of [170,5]){
for(let n=0;n<end;n++){
const k=queue[n];
for(let m=0;m<4;m++){
const j=k+(m===0?1:m===1?-1:m===2?SW:-SW);
if(j<0||j>=ids.length||ids[j]||tex[j*4+3]<alpha)continue;
if((m===0&&j%SW===0)||(m===1&&k%SW===0))continue;
ids[j]=ids[k];queue[end++]=j;
}
}
}
return ids;
}
function build(src,r,id,ids) {
const [left,top,right,bottom,mat,bevel,depth,soft,mass]=r,margin=5, x0=left-margin,y0=top-margin;
const w=right-left+margin*2,h=bottom-top+margin*2,ax=(left+right)*.5,ay=(top+bottom)*.5;
const b={id,ax,ay,x:(ax-X0)/P,y:(ay-Y0)/P,rx:(right-left)/(2*P),ry:(bottom-top)/(2*P),mat,soft,mass,
state:new Float64Array(24),grabX:0,grabY:0,stretchX:0,stretchY:0,hold:0,heat:0,px:0,py:0,hit:0,boost:0};
if(id===EYE)return b;
const al=new Float32Array(w*h),lum=new Float32Array(w*h);
for(let y=top;y<bottom;y++)for(let x=left;x<right;x++){
const k=((y*SW+x)<<2),n=(y-y0)*w+x-x0;
if(ids&&ids[k>>2]!==id+1)continue;
al[n]=src[k+3]/255;lum[n]=(src[k]*.28+src[k+1]*.55+src[k+2]*.17)*al[n]/255;
}
b.tile=new Uint8ClampedArray(w*h*4);
b.u0=x0;b.v0=y0;b.tw=w;b.th=h;
for(let y=top;y<bottom;y++){
const row=(y-y0)*w+left-x0;
b.tile.set(src.subarray((y*SW+left)*4,(y*SW+right)*4),row*4);
if(ids)for(let k=row;k<row+right-left;k++)if(!al[k])b.tile[k*4+3]=0;
}
const d=distanceField(al,w,h),z=new Float32Array(w*h);
const faceted=mat==='prism'||mat==='amethyst'||mat==='amber'||mat==='ice';
const lens=faceted||mat==='glass'||mat==='quartz';
b.facet=faceted;b.glass=lens;b.chrome=mat==='chrome';
b.shine=[1.05,.41,.55,1.15,1,.75,.76,0,1.04,.61,1.04,.48][id];
for(let j=0;j<z.length;j++){
const i=d[j],x=(j%w-w*.5)/b.rx/P,y=(floor(j/w)-h*.5)/b.ry/P,p=min(1,i/bevel/P);
const dome=faceted?min(1,1.48*p):sqrt(p*(2-p));
const grain=mat==='prism'?2.3:mat==='sparkle' ? 0.75:faceted ? 0.96:.33;
z[j]=depth*(.76*dome+.24*p*max(0,1-.58*x*x-.55*y*y))+lum[j]*grain;
}
blur(z,w,h,faceted?2:5);blur(lum,w,h,faceted?1:3);
const step=4,nx=ceil((w-5)/step)+1,ny=ceil((h-5)/step)+1;
const points=[],faces=[];
for(let j=0;j<ny;j++)for(let i=0;i<nx;i++){
const ix=min(w-3,2+i*step),iy=min(h-3,2+j*step),k=iy*w+ix;
const x=(x0+ix+.5-ax)/P,y=(y0+iy+.5-ay)/P;
let dx=(z[k-2]-z[k+2])*.25*P,dy=(z[k-2*w]-z[k+2*w])*.25*P;
if(faceted){dx+=.29*(lum[k-2]-lum[k+2]);dy+=.29*(lum[k-w*2]-lum[k+w*2])}
if(mat==='chrome'){dx+=.22*sin(x*.28)+.12*sin(y*.028);dy+=.055*cos(y*.068)}
if(mat==='glass'){dx+=x*.003;dy+=y*.005}
points.push(x,y,z[k]-depth*.52,dx,dy,lum[k],min(1,d[k]*.37/P));
if(i&&j){
const a=j*nx+i,l=a-1,t=a-nx,f=t-1;
let covered=false;
for(let sy=max(0,iy-step);sy<=iy&&!covered;sy++)for(let sx=max(0,ix-step);sx<=ix;sx++){
if(al[sy*w+sx]>0){covered=true;break}
}
if(covered){
faces.push(f,l,a,f,a,t)
}
}
}
b.points=new Float32Array(points); b.faces=new Uint16Array(faces);
b.work=new Float32Array(points.length/7*10);
return b
}
function shade(tex,k,fx,fy,stride,dest,q,m,r,g,b){
const k1=k+4,k2=k+stride,k3=k2+4;
const p00=(1-fx)*(1-fy)*tex[k+3],p01=fx*(1-fy)*tex[k1+3],p10=(1-fx)*fy*tex[k2+3],p11=fx*fy*tex[k3+3];
const a=p00+p01+p10+p11;
if(a<.5)return 0;
let s=m/a;
dest[q]=(tex[k]*p00+tex[k1]*p01+tex[k2]*p10+tex[k3]*p11)*s+r;
dest[q+1]=(tex[k+1]*p00+tex[k1+1]*p01+tex[k2+1]*p10+tex[k3+1]*p11)*s+g;
dest[q+2]=(tex[k+2]*p00+tex[k1+2]*p01+tex[k2+2]*p10+tex[k3+2]*p11)*s+b;
dest[q+3]=a;
return a;
}
function raster(b,screen) {
const {image:out,width:w,height:h,depth:zb}=screen;
const f=b.faces,v=b.work,tex=b.tile,tw=b.tw,stride=4*tw;
for(let j=0;j<f.length;j+=3){
const a=f[j]*10,c=f[j+1]*10,e=f[j+2]*10;
const x0=v[a],y0=v[a+1],x1=v[c],y1=v[c+1],x2=v[e],y2=v[e+1];
const dx1=x1-x0,dy1=y1-y0,dx2=x2-x0,dy2=y2-y0,area=dx1*dy2-dy1*dx2;
if(area>=-.00002)continue;
const inv=1/area,fx=dy2*inv,fy=-dx2*inv,gx=-dy1*inv,gy=dx1*inv;
const xlo=max(0,ceil(min(x0,x1,x2)-.5001)),xhi=min(w-1,floor(max(x0,x1,x2)-.4999));
const ylo=max(0,ceil(min(y0,y1,y2)-.5001)),yhi=min(h-1,floor(max(y0,y1,y2)-.4999));
for(let y=ylo;y<=yhi;y++){
let h1=(y+.5-y0)*fy+(xlo+.5-x0)*fx,h2=(y+.5-y0)*gy+(xlo+.5-x0)*gx;
for(let x=xlo;x<=xhi;x++,h1+=fx,h2+=gx){
const h0=1-h1-h2;
if(h0<-.00002||h1<-.00002||h2<-.00002)continue;
const pixel=y*w+x,depth=h0*v[a+2]+h1*v[c+2]+h2*v[e+2];
if(zb[pixel]>=depth)continue;
let u=h0*v[a+3]+h1*v[c+3]+h2*v[e+3],vv=h0*v[a+4]+h1*v[c+4]+h2*v[e+4];
u-=b.u0;vv-=b.v0;
if(u<0||vv<0||u>=tw-1||vv>=b.th-1)continue;
const ix=floor(u),iy=floor(vv);
const p=pixel<<2,idx=(iy*tw+ix)<<2;
if(!(tex[idx+3]||tex[idx+7]||tex[idx+stride+3]||tex[idx+stride+7]))continue;
const alpha=shade(tex,idx,u-ix,vv-iy,stride,out,p,
h0*v[a+5]+h1*v[c+5]+h2*v[e+5],h0*v[a+6]+h1*v[c+6]+h2*v[e+6],
h0*v[a+7]+h1*v[c+7]+h2*v[e+7],h0*v[a+8]+h1*v[c+8]+h2*v[e+8]);
if(alpha>20)zb[pixel]=depth;
}
}
}
}
function project(b,scene){
const v=b.work,t=b.points,s=b.state;
const x=b.x+s[0],y=b.y+s[2],yaw=s[4],pitch=s[6],roll=s[8],
highlight=s[10],load=s[12],soft=b.soft,pressure=load*soft,dx=s[14],dy=s[16],lift=s[18];
const cy=cos(yaw),sy=sin(yaw),cx=cos(pitch),sx=sin(pitch),cz=cos(roll),sz=sin(roll);
const r00=cy*cz,r01=cz*sy*sx-sz*cx,r02=cz*sy*cx+sz*sx;
const r10=sz*cy,r11=sz*sy*sx+cz*cx,r12=sz*sy*cx-cz*sx;
const r20=-sy,r21=cy*sx,r22=cy*cx;
const sc=scene.scale,grow=1+lift*.016-load*.028;
const shine=b.shine,faceted=b.facet,metal=b.chrome,lens=b.glass;
const lx=.42*s[20]-.13,ly=.30*s[22]-.45;
const a=clamp(highlight,0,1.35),baseZ=lift*14+load*3;
for(let i=0,j=0;i<t.length;i+=7,j+=10) {
const x1=t[i],y1=t[i+1],vx=x1-b.grabX,vy=y1-b.grabY;
const radial=abs(pressure)>.0001?exp(-(vx*vx+vy*vy)/1120):0;
const contact=pressure*radial;
const drag=soft*radial*.51;
const px=x1*(1+pressure*.050)+vx*.152*contact+dx*drag;
const py=y1*(1-pressure*.071)+vy*.10*contact+dy*drag;
const pz=t[i+2]*(1+.055*pressure)-contact*11.8;
const z=r20*px+r21*py+r22*pz, size=sc*grow*(1+(z-t[i+2])/780);
v[j]=x*sc+(r00*px+r01*py+r02*pz)*size;
v[j+1]=y*sc+(r10*px+r11*py+r12*pz)*size;
v[j+2]=z+baseZ;
let u=x1*P+b.ax-.5,uv=y1*P+b.ay-.5;
if(a<.0001){
v[j+3]=u;v[j+4]=uv;v[j+5]=1;v[j+6]=v[j+7]=v[j+8]=0;continue;
}
const nx=t[i+3]-.0211*vx*contact,ny=t[i+4]-.0211*vy*contact;
const inv=1/sqrt(1+nx*nx+ny*ny);
const X=(r00*nx+r01*ny+r02)*inv,Y=(r10*nx+r11*ny+r12)*inv,Z=(r20*nx+r21*ny+r22)*inv;
const rx=2*X*Z,ry=2*Y*Z;
const fresnel=sq(1-abs(Z)),luma=t[i+5],inside=t[i+6];
const dist=rx-lx+.14*ry+px*.0032,yy=ry-ly+py*.0028;
const stripe=1/(1+(metal?64:29)*dist*dist+(metal ? 0.6:2.8)*yy*yy);
const cool=1/(1+60*sq(rx-lx+.78-.32*ry)+5*sq(ry-ly-.52));
const pin=1/(1+93*(dist*dist+yy*yy));
const base=Z*.27-.13*X-.24*Y;
const spec=.79*a*shine*(faceted?(.67+.85*luma):.93);
let key=spec*(stripe*(metal?135:72)+pin*62+fresnel*13);
let fill=spec*cool*(metal?88:51);
let m=1+a*((base-.226)*.63-.19*contact);
let red=0,green=0,blue=0;
if(metal){
const env=sin(rx*5.3-2.1*lx+ry*.67+px*.13);
m+=a*(.26*env-.16);key+=a*24*max(0,env);
const sx=b.ax+P*(px+rx*97-16*s[20]),sy=b.ay+P*(py+ry*63);
for(let n=-2;n<=2;n++){
const sampleX=floor(sx+4*n*P),sampleY=floor(sy+3*n*P);
if(sampleX<0||sampleY<0||sampleX>=SW||sampleY>=scene.texture.length/(SW*4))continue;
const id=(sampleX+SW*sampleY)<<2;
const e=scene.texture;
const weight=e[id+3]*a*.00037*(1-.23*abs(n));
red+=weight*e[id];green+=weight*e[id+1];blue+=weight*e[id+2];
m-=weight*.76
}
}
if(lens){
const thick=inside*(.5+.5*inside);
const refract=(b.id===4?2.35:1.35)*a*thick*P;
u+=refract*((X-t[i+3]*inv)*3.7+.20*ry);
uv+=refract*((Y-t[i+4]*inv)*3.7+.18*rx);
const caustic=1/(1+22*sq(rx+lx+.3*ry+.28)+18*sq(ry+ly-.05));
m+=caustic*.28*a*thick;key+=caustic*31*a*thick;
}else if(b.id===5){
const fleck=max(0,1-abs((luma*31+px*.8+py*1.041+rx*2+ly*3)%1-.5)*24);
key+=a*fleck*fleck*80;
}
v[j+3]=u;v[j+4]=uv;v[j+5]=m;
v[j+6]=red+key+fill*.36;v[j+7]=green+key*.952+fill*.66;v[j+8]=blue+key*.862+fill;
}
}
function eyeLight(x,y){return 1-.309*x-.227*y}
function softbox(x,y,g,erase=false){
if(x>-.09||x<-.75||y<-.82||y>-.07)return 0;
const dx=2.75-80*x,dy=.75-84*y;
const r=sqrt(dx*dx+dy*dy),angle=Math.atan2(dy,dx);
const inner=min(5.5-abs(r-35.4),35*(.277-abs(angle-.700)));
const outer=min(7-abs(r-61.1),61*(.255-abs(angle-.895)));
if(erase)return clamp((max(inner,outer)+4.25)*.45,0,1);
return max(clamp((1.6+inner)*.75,0,1)*clamp((g-123)/99,0,1),
clamp((2+outer)*.6,0,1)*clamp((g-210)/37,0,1));
}
function cornea(b,scene){
const s=b.state,sc=scene.scale,out=scene.image,tex=scene.texture,w=scene.width;
const cx=(b.x+s[0])*sc,cy=(b.y+s[2])*sc;
const zoom=sc*(1+.016*s[18]-.044*s[12])/P,rw=80*zoom,rh=84*zoom;
const yaw=s[4],pitch=s[6],co=cos(yaw),si=sin(yaw),cv=cos(pitch),sv=sin(pitch);
const lens=clamp(s[10],0,1.05),motion=clamp(9*(abs(yaw)+abs(pitch))+lens,0,1);
const x0=max(0,floor(cx-rw-1)),x1=min(w,ceil(cx+rw+1));
const y0=max(0,floor(cy-rh-1)),y1=min(scene.height,ceil(cy+rh+1));
const a=new Uint8ClampedArray(4),c=new Uint8ClampedArray(4),patch=new Uint8ClampedArray(4);
const sample=(x,y,d)=>{const u=floor(x),v=floor(y);d[3]=0;
shade(tex,(v*SW+u)<<2,x-u,y-v,4*SW,d,0,1,0,0,0)};
const spot=(x,y,d)=>sample(198+80*x,364.4+84*y,d);
for(let j=y0;j<y1;j++)for(let i=x0;i<x1;i++){
const X=(i+.5-cx)/rw,Y=(j+.5-cy)/rh;
if(scene.ids[Math.round(198+80*X)+Math.round(364.4+84*Y)*SW]!==8)continue;
const h=j*w+i,v=h<<2;
spot(X,Y,a);if(!a[3])continue;
const Z=sqrt(max(0,1-X*X-Y*Y));
if(scene.depth[h]>Z*49+2)continue;
if(!motion){out.set(a,v);continue}
const U=X*co-Z*si,T=X*si+Z*co,V=Y*cv-T*sv,D=Y*sv+T*cv;
let u=U,vv=V;
if(D<.46){
const t=.46-D,band=(.888+.067*sin(7.6*t))/max(.001,sqrt(U*U+V*V));
const twist=.47*t*t;
u=band*(U*cos(twist)-V*sin(twist));vv=band*(U*sin(twist)+V*cos(twist));
}
const du=u-.034,dv=vv-.009,rad=du*du+dv*dv;
const dilate=(.084*lens+.16*s[12])*max(0,1-rad/.27);
u-=dilate*du;vv-=dilate*dv;
spot(u,vv,c);
const erase=softbox(u,vv,c[1],true);
const glint=softbox(X,Y,a[1]);
let multiplier=eyeLight(X,Y)/eyeLight(u,vv),repair=0;
if(erase){
const px=.034-du,py=vv;
spot(px,py,patch);
repair=eyeLight(X,Y)/eyeLight(px,py);
if(rad>.38){
const tone=eyeLight(px,py),mix=clamp((rad-.38)*11,0,.88);
for(let n=0;n<3;n++)patch[n]+=mix*(tone*(n===0?167:150)-patch[n]);
}
}
const soften=clamp((.44-D)*.68,0,.62);
const pin=22*lens/(1+810*sq(X+.36-.032*si)+710*sq(Y+.31-.033*sv));
for(let k=0;k<3;k++){
let diffuse=c[k]*multiplier*(1-erase)+patch[k]*repair*erase;
diffuse+=(eyeLight(X,Y)*(k===0?169:148)-diffuse)*soften;
const result=diffuse*(1-glint)+a[k]*glint+pin;
out[v+k]=a[k]+(result-a[k])*motion;
}
out[v+3]=a[3];
}
}
class Sculpture{
constructor(texture){
if(texture.length!==SW*SH*4)throw Error('Unexpected material dimensions');
this.ids=ownership(texture);
this.bodies=forms.map((r,i)=>build(texture,r,i,this.ids));
this.texture=texture;this.on=false;this.drag=-1;this.mx=0;this.my=0;
this.last=-1000;this.time=0;this.hot=-1;
}
resize(width,dest){
this.width=width;this.height=Math.round(width*H/W);this.scale=width/W;
this.image=dest||new Uint8ClampedArray(width*this.height*4);
this.depth=new Float32Array(width*this.height);this.base=null;
}
hit(x,y){
let best=-1,near=1.23;
for(const b of this.bodies){
const dx=x-b.x-b.state[0],dy=y-b.y-b.state[2];
if(abs(dx)>b.rx+4||abs(dy)>b.ry+4)continue;
const u=floor(dx*P+b.ax),v=floor(dy*P+b.ay),k=v*SW+u;
if((!this.ids||this.ids[k]===b.id+1)&&this.texture[k*4+3]>64)return b.id;
const d=sq(dx/(b.rx+4))+sq(dy/(b.ry+4));
if(d<near){best=b.id;near=d}
}
return best
}
move(x,y,t,press=false){
const dx=x-this.mx,dy=y-this.my,ds=dx*dx+dy*dy;
if(this.on&&this.drag<0&&ds>.1&&t-this.last<110){
const speed=min(2,sqrt(ds)/max(10,t-this.last));
if(speed>.15){
for(const b of this.bodies){
if(b.id===EYE)continue;
const u=clamp(((b.x-this.mx)*dx+(b.y-this.my)*dy)/ds,0,1);
const a=b.x-this.mx-dx*u,v=b.y-this.my-dy*u,range=45+max(b.rx,b.ry)*.62;
const d=(a*a+v*v)/(range*range);
if(d>=1)continue;
const f=.6*(1-d)*(1-d)/b.mass/(1+ds/5400),s=b.state;
s[1]=clamp(s[1]+dx*f*1.62,-114,114);
s[3]=clamp(s[3]+dy*f*1.95,-125,125);
s[9]=clamp(s[9]+f*(dx*(v+9)-dy*a)*.00165,-2.45,2.45);
s[5]=clamp(s[5]+dx*f*.032,-2.3,2.3);
s[7]=clamp(s[7]-dy*f*.04,-2.3,2.3);
b.boost=max(b.boost,min(.84,speed*.61)*(1-d));
}
}
}
this.last=t;this.mx=x;this.my=y;this.on=true;
this.hot=this.hit(x,y);
if(press&&this.hot>=0){
const b=this.bodies[this.hot];this.drag=b.id;
b.grabX=x-b.x;b.grabY=y-b.y;b.hold=.10;b.boost=1;
b.state[13]+=5.5;b.state[19]-=3;
}
return this.hot;
}
release(){this.drag=-1}
rest(){this.on=false;this.hot=this.drag=-1}
animate(ms){
const n=max(1,ceil(ms/7)),dt=ms/(n*1000);let active=false;
const on=this.on;
for(const b of this.bodies){
const s=b.state,isEye=b.id===EYE,drag=this.drag===b.id;
const gaze=isEye&&!drag&&this.cardLook;
const vx=(gaze?gaze.x:this.mx)-b.x,vy=(gaze?gaze.y:this.my)-b.y, dist=sqrt(vx*vx+vy*vy+1);
const focus=on?exp(-.91*(sq(vx/(b.rx+36))+sq(vy/(b.ry+31)))):0;
const reach=clamp((focus-.004)*1.09,0,1);
const light=on?clamp(1-dist/351,0,1):0;
const near=on?clamp(1-dist/185,0,1):0;
const gx=(on||gaze)?vx/sqrt(vx*vx+vy*vy+sq(isEye?54:b.rx+15)):0;
const gy=(on||gaze)?vy/sqrt(vx*vx+vy*vy+sq(isEye?54:b.ry+18)):0;
const friction=drag ? 0.88:.54-.095*b.soft, w=(drag?29:19.8)/sqrt(b.mass);
const tx=drag?clamp(vx-b.grabX,-31,31):0,ty=drag?clamp(vy-b.grabY,-28,28):0;
const weight=drag ? .35-.23*b.soft:0;
const ax=isEye ? 0.435*gx:clamp(.24*gx*(near+.39*reach)+.005*tx,-.33,.33);
const ay=isEye ? 0.353*gy:clamp(-.209*gy*(near+.52*reach)-.006*ty,-.32,.32);
const x=tx*weight+(isEye?0:gx*reach*3.05),y=ty*weight+(isEye?0:gy*reach*2.55-reach*2.7);
const roll=isEye?0:(.064*reach*gx-.04*gy*near+(ty*b.grabX-tx*b.grabY)*.000122);
const shift=.78, tilt=isEye ? 1:.79;
const amp=drag?1:clamp(.32*light+.82*reach,0,1);
for(let sub=0;sub<n;sub++){
b.hold=max(0,b.hold-dt);b.boost=max(0,b.boost-3*dt);
spring(s,0,x*shift,w,friction,dt);spring(s,2,y*shift,w,.94*friction,dt);
spring(s,4,ax*tilt,isEye?43:w*.94,isEye ? 0.79:friction,dt);
spring(s,6,ay*tilt,isEye?43:w*.93,isEye ? 0.8:friction,dt);
spring(s,8,roll*.52,w*.84,friction,dt);
spring(s,10,max(amp,b.boost),26,.86,dt);
spring(s,12,(drag||b.hold>0)?1:0,drag?33:23,drag ? 0.77:.47,dt);
spring(s,14,tx,31,drag ? 0.86:.54,dt);spring(s,16,ty,31,drag ? 0.86:.54,dt);
spring(s,18,drag ? 0.45:reach,w,.68,dt);
spring(s,20,gx,25,.85,dt);spring(s,22,gy,25,.85,dt);
}
b.visible=amp>.0001||abs(s[10])>.001||abs(s[18])>.001||abs(s[0])+abs(s[2])+abs(s[4])+abs(s[6])+abs(s[8])+abs(s[12])>.002;
if(b.boost||b.hold)active=true;
for(let i=1;i<24;i+=2)if(abs(s[i])>.002){active=true;break}
}
return active;
}
draw(){
const idle=this.bodies.every(b=>b.id===EYE||(!b.visible&&!(b.state[10]||b.state[8]||b.state[0]||b.state[2]||b.state[4]||b.state[6]||b.state[18])));
if(idle&&this.base)this.image.set(this.base);
else {
this.depth.fill(-999);this.image.fill(0);
for(const b of this.bodies)if(b.id!==EYE){project(b,this);raster(b,this)}
if(idle)this.base=this.image.slice();
}
cornea(this.bodies[EYE],this);
return this.image
}
}
return {Sculpture,W,H};
}
function mountDesignLovers(mark) {
const el=mark.querySelector('canvas'),art=mark.querySelector('img');
const ctx=el.getContext('2d',{alpha:true}), reduce=matchMedia('(prefers-reduced-motion: reduce)');
const slot=mark.parentNode,viewer=document.getElementById("watch");
if(!ctx||!window.PointerEvent||navigator.connection?.saveData)return;
const {Sculpture,W,H}=livingType();
let scene,buffer,raf=0,prev=0,id=null,originX=0,originY=0,swallow=false,upTime=-1;
let seen=true,ready=false,lastPointer=null,scrolled=false,keyTimer=0,preparing=false;
const modalIsOpen=()=>!!viewer?.open;
const canDraw=()=>ready&&seen&&!document.hidden&&!modalIsOpen()&&!reduce.matches;
function sample(img) {
const aux=document.createElement('canvas');
aux.width=img.naturalWidth;aux.height=img.naturalHeight;
const c=aux.getContext('2d',{willReadFrequently:true});
c.drawImage(img,0,0);return c.getImageData(0,0,aux.width,aux.height).data
}
function size(){
if(!ready||reduce.matches||!mark.offsetWidth)return;
const dpr=window.devicePixelRatio||1;
const width=Math.max(374,Math.min(mark.offsetWidth>402?836:592,Math.round(mark.getBoundingClientRect().width*Math.max(1.4,dpr))));
if(el.width===width&&buffer)return;
el.width=width;el.height=Math.round(width*H/W);
buffer=ctx.createImageData(width,el.height);scene.resize(width,buffer.data);
}
function reset(){
cancelAnimationFrame(raf);raf=0;prev=0;id=null;lastPointer=null;
clearTimeout(keyTimer);
if(!ready)return;
scene.cardLook=null;scene.rest();for(const b of scene.bodies){b.state.fill(0);b.hold=b.boost=0}
mark.classList.remove('active','grip','hot');
}
function wake(){
if(!canDraw()||raf)return;
if(!buffer)size();
if(!buffer)return;
raf=requestAnimationFrame(frame)
}
function frame(t){
raf=0;if(!canDraw())return;
if(scrolled&&lastPointer){scrolled=false;point(lastPointer.x,lastPointer.y,t,false)}
const ms=prev?Math.min(46,Math.max(.01,t-prev)):16.667;
prev=t;
const run=scene.animate(ms);
if(!scene.on&&!scene.cardLook&&!run){mark.classList.remove('active');prev=0;return}
scene.draw();ctx.putImageData(buffer,0,0);mark.classList.add('active');
if(run)wake();else prev=0;
}
function point(x,y,t,press){
const box=mark.getBoundingClientRect();if(!box.width||!box.height)return -1;
const X=(x-box.left)*W/box.width,Y=(y-box.top)*H/box.height;
const hot=scene.move(X,Y,t,press);
mark.classList.toggle('hot',hot>=0);return hot;
}
function track(e,press=false){
if(!ready&&seen&&!reduce.matches)boot();
if(!canDraw()||e.isPrimary===false||(id!==null&&e.pointerId!==id))return;
if(e.pointerType==='touch'&&!press&&id===null)return;
if(press&&e.button!==0)return;
if(press&&e.pointerType==='touch'&&!mark.contains(e.target))return;
lastPointer={x:e.clientX,y:e.clientY};
if(!press&&id===null){scrolled=true;wake();return}
scrolled=false;
const hot=point(e.clientX,e.clientY,performance.now(),press);
if(press&&hot>=0){
originX=e.clientX;originY=e.clientY;id=e.pointerId;swallow=false;
mark.classList.add('grip');
try{mark.setPointerCapture(id)}catch{}
} else if(id!==null&&Math.hypot(e.clientX-originX,e.clientY-originY)>4)swallow=true;
wake()
}
function finish(e){
if(id===null||e.pointerId!==id)return;
if(Math.hypot(e.clientX-originX,e.clientY-originY)>4)swallow=true;
id=null;mark.classList.remove('grip');scene.release();upTime=performance.now();
if(e.pointerType==='touch'||e.type==='pointercancel')leave();
else wake();
}
function leave(){
if(!ready)return;
id=null;scene.rest();lastPointer=null;scrolled=false;
mark.classList.remove('grip','hot');wake()
}
function resize(){
if(!ready)return;
size();
if(lastPointer)scrolled=true;
wake()
}
function keyPulse(e){
if(e.code!=='Space'||e.repeat||!canDraw()||!slot.contains(document.activeElement))return;
if(e.target.closest('button'))return;
e.preventDefault();scrolled=false;
scene.move(54,214,performance.now(),true);
clearTimeout(keyTimer);keyTimer=setTimeout(leave,240);wake()
}
window.addEventListener('designlovers:look',({detail})=>{
if(!ready)return;
const r=mark.getBoundingClientRect();
scene.cardLook=detail&&r.width&&r.height?{x:(detail.x-r.left)*W/r.width,y:(detail.y-r.top)*H/r.height}:null;
wake();
});
slot.addEventListener('dragstart',e=>e.preventDefault());
document.addEventListener('pointermove',e=>track(e),{passive:true});
mark.addEventListener('pointerdown',e=>{swallow=false;track(e,true)},{passive:true});
for(const name of ['pointerup','pointercancel','lostpointercapture'])document.addEventListener(name,finish,{passive:true});
document.documentElement.addEventListener('pointerleave',()=>{if(id===null)leave()});
window.addEventListener('blur',leave);
document.addEventListener('keydown',keyPulse);
window.addEventListener('scroll',()=>{if(lastPointer){scrolled=true;wake()}},{passive:true});
window.addEventListener('resize',resize,{passive:true});
if(window.ResizeObserver)new ResizeObserver(resize).observe(mark);
if(window.IntersectionObserver)new IntersectionObserver(([entry])=>{
seen=entry.isIntersecting;if(!seen)reset();else if(!ready)schedule();else resize()
},{rootMargin:'20px'}).observe(mark);
if(viewer)new MutationObserver(()=>{if(modalIsOpen())reset()}).observe(viewer,{attributes:true,attributeFilter:['open']});
document.addEventListener('visibilitychange',()=>{if(document.hidden)reset();else if(!ready)boot()});
reduce.addEventListener?.('change',()=>{reset();if(!reduce.matches){if(!ready)boot();else resize()}});
slot.addEventListener('click',e=>{
if(e.detail&&swallow&&performance.now()-upTime<650){e.preventDefault();swallow=false}
});
async function boot(){
if(ready||preparing||mark.dataset.ready==='fallback'||!seen||reduce.matches||document.hidden)return;
preparing=true;
try{
if(!art.complete)return;
if(art.decode)await art.decode();
if(!art.complete||!art.naturalWidth)return;
if(!seen||reduce.matches||document.hidden)return;
scene=new Sculpture(sample(art));ready=true;size();
mark.dataset.ready='true';
}catch(error){mark.dataset.ready='fallback';return}
finally{preparing=false}
}
function schedule(){
if(window.requestIdleCallback)window.requestIdleCallback(boot,{timeout:850});
else setTimeout(boot,60);
}
if(!art.complete)art.addEventListener('load',schedule,{once:true});
else if(!window.IntersectionObserver)schedule();
}
mountDesignLovers(document.querySelector('.living-type'));
})();
