(() => {
'use strict';
// The original Studio spring system and materials use a 592 x 352 stage.
// Mesh heights use a small reference buffer. Color is always sampled from
// the individual, full-resolution scans, even on the software renderer.
const W=592,H=352,X0=-11,Y0=-27.5,SW=836,SH=471,P=1.455,EYE=7;
const {min,max,sqrt,hypot,abs,cos,sin,exp,floor,ceil}=Math;
const clamp=(a,b,c)=>a<b?b:a>c?c:a;
const sq=x=>x*x;
const forms=[
  [[24,4,158,238],[984,0,406,611],'amethyst',12,15,.08,1.22],
  [[179.5,78.5,141.5,163],[484,1284,447,515],'quartz',10,12,.21,.9],
  [[310.5,78.5,127,163],[508,676,473,606],'jelly',12,16,.70,.86],
  [[437.5,16,69.5,226.5],[0,0,207,673],'chrome',8,11,0,1.44],
  [[501.5,78.5,158,202],[208,0,482,616],'glass',14,16,.14,1.32],
  [[659,75.5,153,171],[984,676,522,584],'sparkle',11,14,.35,1.0],
  [[17.5,245,98.5,208],[692,0,290,613],'gel',15,17,.91,.8],
  [[105.5,281,159,167],[],'eye',0,45,0,.79],
  [[257,281,150,171],[1508,676,492,560],'prism',9,12,.055,1.25],
  [[400.5,283,148,169.5],[0,1284,482,552],'ice',9,12,.09,1.08],
  [[547.5,283,144,169.5],[1392,0,516,608],'amber',11,17,.13,1.27],
  [[677,283,142,169.5],[0,676,508,607],'pearl',14,18,.74,.9],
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
function build(src,r,id) {
const [left,top,right,bottom,mat,bevel,depth,soft,mass]=r,margin=5, x0=left-margin,y0=top-margin;
const w=right-left+margin*2,h=bottom-top+margin*2,ax=(left+right)*.5,ay=(top+bottom)*.5;
const b={id,ax,ay,x:(ax-X0)/P,y:(ay-Y0)/P,rx:(right-left)/(2*P),ry:(bottom-top)/(2*P),mat,soft,mass,
state:new Float64Array(24),grabX:0,grabY:0,stretchX:0,stretchY:0,hold:0,heat:0,px:0,py:0,hit:0,boost:0};
if(id===EYE)return b;
const al=new Float32Array(w*h),lum=new Float32Array(w*h);
for(let y=top;y<bottom;y++)for(let x=left;x<right;x++){
const k=((y*SW+x)<<2),n=(y-y0)*w+x-x0;
al[n]=src[k+3]/255;lum[n]=(src[k]*.28+src[k+1]*.55+src[k+2]*.17)*al[n]/255;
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
const step=3,nx=ceil((w-5)/step)+1,ny=ceil((h-5)/step)+1;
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
// The file ships as one atlas. On the GPU each glyph owns its mip chain,
// so even a tiny or sharply tilted letter cannot sample a neighbour.
function gpu(canvas, atlasImg, scene) {
  const options = {alpha:true, premultipliedAlpha:true, depth:true, antialias:true};
  let gl;
  try {
    const modern = canvas.getContext('webgl2', options);
    gl = modern || canvas.getContext('webgl', options);
    if (!gl || gl.isContextLost()) return null;
    const program = gl.createProgram();
    function stage(kind, source) {
      const shader = gl.createShader(kind);
      gl.shaderSource(shader, source);
      gl.compileShader(shader);
      gl.attachShader(program, shader);
      gl.deleteShader(shader);
    }
    stage(gl.VERTEX_SHADER, `
precision highp float;
attribute vec3 vertex;
attribute vec2 texel;
attribute vec4 light;
uniform vec2 ndc;
uniform vec4 box;
varying vec2 uv;
varying vec4 lighting;
void main() {
  gl_Position = vec4(vertex.xy * ndc + vec2(-1., 1.), -vertex.z / 256., 1.);
  uv = (texel + vec2(.5) - box.xy) / box.zw;
  lighting = vec4(light.x, light.yzw / 255.);
}`);
    stage(gl.FRAGMENT_SHADER, `
precision highp float;
uniform sampler2D surface;
uniform vec2 extent;
varying vec2 uv;
varying vec4 lighting;
void main() {
  vec4 s = texture2D(surface, uv * extent);
  if (s.a < .00196 || min(uv.x,uv.y)<0. || max(uv.x,uv.y)>1.) discard;
  vec3 rgb = s.rgb * lighting.x + lighting.yzw * s.a;
  gl_FragColor = vec4(clamp(rgb, vec3(0.), vec3(s.a)), s.a);
}`);
    gl.bindAttribLocation(program, 0, 'vertex');
    gl.bindAttribLocation(program, 1, 'texel');
    gl.bindAttribLocation(program, 2, 'light');
    gl.linkProgram(program);
    if (!gl.getProgramParameter(program, gl.LINK_STATUS))
      throw Error(gl.getProgramInfoLog(program) || 'Could not link the lettering shaders');
    gl.useProgram(program);
    const ndc = gl.getUniformLocation(program,'ndc');
    const box = gl.getUniformLocation(program,'box');
    const extent = gl.getUniformLocation(program,'extent');
    gl.uniform1i(gl.getUniformLocation(program,'surface'),0);
    gl.activeTexture(gl.TEXTURE0);
    gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL, false);
    gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL, true);
    const scratch = document.createElement('canvas');
    const ctx = scratch.getContext('2d', {alpha:true});
    const dimension = n => modern ? n : 2 ** Math.ceil(Math.log2(n));
    const letters = [];
    for (const body of scene.bodies) {
      if (body.id === 7) continue;
      const [left,top,w,h] = body.sprite;
      scratch.width = dimension(w);
      scratch.height = dimension(h);
      ctx.drawImage(atlasImg, left,top,w,h, 0,0,w,h);
      const tex = gl.createTexture();
      gl.bindTexture(gl.TEXTURE_2D, tex);
      gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_S,gl.CLAMP_TO_EDGE);
      gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE);
      gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,gl.LINEAR_MIPMAP_LINEAR);
      gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MAG_FILTER,gl.LINEAR);
      gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,gl.RGBA,gl.UNSIGNED_BYTE,scratch);
      gl.generateMipmap(gl.TEXTURE_2D);
      const indices = gl.createBuffer();
      gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, indices);
      gl.bufferData(gl.ELEMENT_ARRAY_BUFFER, body.faces, gl.STATIC_DRAW);
      const stream = gl.createBuffer();
      gl.bindBuffer(gl.ARRAY_BUFFER, stream);
      gl.bufferData(gl.ARRAY_BUFFER,body.work.byteLength,gl.DYNAMIC_DRAW);
      letters.push({body,stream,indices,tex,umax:w/scratch.width,vmax:h/scratch.height});
    }
    scratch.width = scratch.height = 1;
    if (gl.getError() !== gl.NO_ERROR) throw Error('Texture upload failed');
    for (let i=0; i<3; i++) gl.enableVertexAttribArray(i);
    gl.enable(gl.DEPTH_TEST);
    gl.depthFunc(gl.LESS);
    gl.enable(gl.CULL_FACE);
    gl.frontFace(gl.CCW);
    gl.enable(gl.BLEND);
    gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA);
    gl.clearColor(0,0,0,0);
    return function draw() {
      const {width,height} = scene;
      if (!width || !height || gl.isContextLost()) return;
      gl.viewport(0,0,width,height);
      gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT);
      gl.uniform2f(ndc, 2/width, -2/height);
      for (const glyph of letters) {
        const {body,stream,indices,tex,umax,vmax} = glyph;
        project(body, scene);
        gl.bindTexture(gl.TEXTURE_2D,tex);
        gl.uniform4fv(box,body.rect);
        gl.uniform2f(extent,umax,vmax);
        gl.bindBuffer(gl.ARRAY_BUFFER,stream);
        gl.bufferSubData(gl.ARRAY_BUFFER,0,body.work);
        gl.vertexAttribPointer(0,3,gl.FLOAT,false,40,0);
        gl.vertexAttribPointer(1,2,gl.FLOAT,false,40,12);
        gl.vertexAttribPointer(2,4,gl.FLOAT,false,40,20);
        gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER,indices);
        gl.drawElements(gl.TRIANGLES,body.faces.length,gl.UNSIGNED_SHORT,0);
      }
    };
  } catch (error) {
    console.warn('Design Lovers: using the canvas renderer.', error);
    return null;
  }
}

// Software path shares WebGL's projected vertices, face winding, UVs and light.
function cpu(canvas, atlasImg, scene) {
  const ctx=canvas.getContext('2d',{alpha:true});
  const bodies=scene.bodies.filter(b=>b.id!==7);
  const tiles=new Map();
  let frame,depth,rest=false;
  // Read individual native-resolution tiles lazily on the first interaction.
  function texture(b) {
    if(tiles.has(b))return tiles.get(b);
    const tile=document.createElement('canvas');
    const [sx,sy,w,h]=b.sprite;
    tile.width=w;tile.height=h;
    const g=tile.getContext('2d',{willReadFrequently:true});
    g.drawImage(atlasImg,sx,sy,w,h,0,0,w,h);
    const tex=g.getImageData(0,0,w,h).data;
    tiles.set(b,tex);
    return tex;
  }
  function raster(b,w,h,dst) {
    const v=b.work,f=b.faces,tex=texture(b);
    const [left,top,rw,rh]=b.rect, tw=b.sprite[2],th=b.sprite[3];
    const su=tw/rw,sv=th/rh,stride=tw*4;
    // Convert from texel centers, once per vertex rather than per fragment.
    for(let k=0;k<v.length;k+=10){
      v[k+3]=(v[k+3]+.5-left)*su-.5;
      v[k+4]=(v[k+4]+.5-top)*sv-.5;
    }
    for(let j=0;j<f.length;j+=3){
      const a=f[j]*10,c=f[j+1]*10,e=f[j+2]*10;
      const x0=v[a],y0=v[a+1],x1=v[c],y1=v[c+1],x2=v[e],y2=v[e+1];
      const dx1=x1-x0,dy1=y1-y0,dx2=x2-x0,dy2=y2-y0,area=dx1*dy2-dy1*dx2;
      if(area>=-.00002)continue;
      const inv=1/area,fx=dy2*inv,fy=-dx2*inv,gx=-dy1*inv,gy=dx1*inv;
      const xl=Math.max(0,Math.ceil(Math.min(x0,x1,x2)-.5001));
      const xr=Math.min(w-1,Math.floor(Math.max(x0,x1,x2)-.4999));
      const yt=Math.max(0,Math.ceil(Math.min(y0,y1,y2)-.5001));
      const yb=Math.min(h-1,Math.floor(Math.max(y0,y1,y2)-.4999));
      for(let y=yt;y<=yb;y++){
        let h1=(y+.5-y0)*fy+(xl+.5-x0)*fx,h2=(y+.5-y0)*gy+(xl+.5-x0)*gx;
        for(let x=xl;x<=xr;x++,h1+=fx,h2+=gx){
          const h0=1-h1-h2;
          if(h0<-.00002 || h1<-.00002 || h2<-.00002)continue;
          const pixel=y*w+x,z=h0*v[a+2]+h1*v[c+2]+h2*v[e+2];
          if(depth[pixel]>=z)continue;
          const u=h0*v[a+3]+h1*v[c+3]+h2*v[e+3],t=h0*v[a+4]+h1*v[c+4]+h2*v[e+4];
          if(u<0 || t<0 || u>=tw-1 || t>=th-1)continue;
          const ix=u|0,iy=t|0,p=pixel*4,i=(iy*tw+ix)*4,l=i+stride;
          const du=u-ix,dv=t-iy;
          const aa=(1-du)*(1-dv)*tex[i+3],ba=du*(1-dv)*tex[i+7];
          const ab=(1-du)*dv*tex[l+3],bb=du*dv*tex[l+7],alpha=aa+ba+ab+bb;
          if(alpha<.5)continue;
          const m=(h0*v[a+5]+h1*v[c+5]+h2*v[e+5])/alpha;
          dst[p]=(tex[i]*aa+tex[i+4]*ba+tex[l]*ab+tex[l+4]*bb)*m+h0*v[a+6]+h1*v[c+6]+h2*v[e+6];
          dst[p+1]=(tex[i+1]*aa+tex[i+5]*ba+tex[l+1]*ab+tex[l+5]*bb)*m+h0*v[a+7]+h1*v[c+7]+h2*v[e+7];
          dst[p+2]=(tex[i+2]*aa+tex[i+6]*ba+tex[l+2]*ab+tex[l+6]*bb)*m+h0*v[a+8]+h1*v[c+8]+h2*v[e+8];
          dst[p+3]=alpha;
          if(alpha>20)depth[pixel]=z;
        }
      }
    }
  }
  let width=0,height=0;
  return function draw(){
    const w=scene.width,h=scene.height;
    if(!w||!h)return;
    if(w!==width||h!==height){
      width=w;height=h;rest=false;frame=null;
    }
    if(bodies.every(b=>{
      const s=b.state;
      return !b.visible&&Math.abs(s[0])+Math.abs(s[2])+Math.abs(s[4])+Math.abs(s[6])+Math.abs(s[8])+Math.abs(s[10])+Math.abs(s[12])+Math.abs(s[18])<.001;
    })){
      // The eye can keep tracking without redrawing any resting letters.
      if(rest)return;
      const scale=scene.scale/1.455;
      ctx.clearRect(0,0,w,h);
      ctx.imageSmoothingEnabled=true;
      ctx.imageSmoothingQuality='high';
      for(const b of bodies){
        const [x,y,rw,rh]=b.rect;
        ctx.drawImage(atlasImg,...b.sprite,(x+11)*scale,(y+27.5)*scale,rw*scale,rh*scale);
      }
      rest=true;return;
    }
    rest=false;
    if(!frame){
      frame=ctx.createImageData(w,h);
      depth=new Float32Array(w*h);
    }
    depth.fill(-1e5);frame.data.fill(0);
    for(const b of bodies){project(b,scene);raster(b,w,h,frame.data)}
    ctx.putImageData(frame,0,0);
  };
}

class Sculpture {
  constructor(atlas) {
    const plate = document.createElement('canvas');
    plate.width = SW;
    plate.height = SH;
    const g = plate.getContext('2d', {willReadFrequently:true});
    const texture = new Uint8ClampedArray(SW*SH*4);
    this.bodies = forms.map(([rect,sprite,...material],id) => {
      const [x,y,w,h] = rect;
      const bounds = id===EYE ? [x,y,x+w,y+h] : [floor(x),floor(y),ceil(x+w),ceil(y+h)];
      if (id!==EYE) {
        g.clearRect(0,0,SW,SH);
        g.drawImage(atlas,...sprite,...rect);
      }
      const src = g.getImageData(0,0,SW,SH).data;
      if (id!==EYE) for (let k=0;k<src.length;k+=4) {
        if (!src[k+3]) continue;
        texture[k]=src[k]; texture[k+1]=src[k+1]; texture[k+2]=src[k+2]; texture[k+3]=src[k+3];
      }
      const b = build(src,[...bounds,...material],id);
      b.rect = rect;
      b.sprite = sprite;
      return b;
    });
    this.texture = texture;
    this.on=false;this.drag=-1;this.mx=0;this.my=0;
    this.last=-1000;this.time=0;this.hot=-1;
  }
  resize(width) {
    this.width=width;this.height=Math.round(width*H/W);this.scale=width/W;
  }
hit(x,y){
let best=-1,near=1.23;
for(const b of this.bodies){
const dx=x-b.x-b.state[0],dy=y-b.y-b.state[2];
if(abs(dx)>b.rx+4||abs(dy)>b.ry+4)continue;
const u=floor(dx*P+b.ax),v=floor(dy*P+b.ay),k=v*SW+u;
if(b.id!==EYE&&this.texture[k*4+3]>64)return b.id;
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
}
const mark = document.querySelector('.brand');
const stage = mark.parentElement;
const reduce = matchMedia('(prefers-reduced-motion: reduce)');
const modal = document.querySelector('#watch');
const eye = mark.querySelector('.eye');
const lens = eye.querySelector('canvas');
const iris = new Image();
const atlas = new Image();
iris.src = 'iris.webp';
atlas.src = 'gems.webp';

function install() {
  const scene = new Sculpture(atlas);
  const orb = scene.bodies[EYE];
  const ctx = lens.getContext('2d');
  const [x,y,w,h] = orb.rect;
  const percent = fraction => 100*fraction+'%';
  eye.style.left=percent((x-X0)/(W*P));
  eye.style.top=percent((y-Y0)/(H*P));
  eye.style.width=percent(w/(W*P));
  eye.style.height=percent(h/(H*P));
  let canvas = mark.querySelector('.gems'), render = gpu(canvas,atlas,scene);
  let accelerated=Boolean(render), optic, request=0, prev=0, pointer, lastLook;
  let needsPoint=false, motionEnd=0, grip=null, changed=true, awake=false, keyTimer;
  function software() {
    const next=document.createElement('canvas');
    next.className='gems';
    next.setAttribute('aria-hidden','true');
    canvas.replaceWith(next);
    canvas=next;
    render=cpu(canvas,atlas,scene);
    accelerated=false;
  }
  if (!render) software();
  else canvas.addEventListener('webglcontextlost', () => {software();resize()}, {once:true});

  function resize() {
    const width = min(accelerated?2720:1440,max(600,Math.round(mark.offsetWidth*max(1.65,devicePixelRatio))));
    scene.resize(width);
    canvas.width=width;
    canvas.height=scene.height;
    lens.width=min(496,max(192,Math.round(mark.offsetWidth*w/(W*P)*max(1.8,devicePixelRatio))));
    lens.height=Math.round(lens.width*h/w);
    lastLook=null;
    changed=true;
    needsPoint=true;
    wake();
  }
  function wake() {
    if (!request && !document.hidden) request = requestAnimationFrame(frame);
  }
  function frame(t) {
    request=0;
    const ms=prev?clamp(t-prev,1,42):16;
    prev=t;
    if (pointer && (needsPoint || t<motionEnd)) follow(pointer);
    needsPoint=false;
    const moving=scene.animate(ms);
    const lit=scene.bodies.some(b=>b.id!==EYE && b.visible);
    if (changed || lit || awake) {
      render();
      mark.classList.add('loaded');
      changed=false;
      awake=lit;
    }
    if (optic) {
      const s=orb.state;
      const look=[s[4],s[6],s[18],s[12]];
      if (!lastLook || look.some((a,i)=>abs(a-lastLook[i])>.0001)) {
        optic(ctx,lens.width,lens.height,...look);
        mark.classList.add('live');
        lastLook=look;
      }
      eye.style.transform='translate('+percent(s[0]*P/w)+','+percent(s[2]*P/h)+')';
    }
    if (moving || (pointer && t<motionEnd)) wake();
    else prev=0;
  }
  function local(p) {
    const r=mark.getBoundingClientRect();
    return {x:(p.x-r.left)*W/(r.width||1), y:(p.y-r.top)*H/(r.height||1)};
  }
  function follow(point,press=false) {
    const {x,y}=local(point);
    if (stage.dataset.view!=='center') {
      scene.rest();
      scene.cardLook={x,y};
      mark.classList.remove('hot');
      return -1;
    }
    scene.cardLook=null;
    const hot=scene.move(x,y,performance.now(),press);
    mark.classList.toggle('hot',hot>=0);
    return hot;
  }
  function rest() {
    grip=null;
    scene.rest();
    scene.cardLook=null;
    pointer=null;
    mark.classList.remove('grip','hot');
    wake();
  }
  function track(e,press=false) {
    if (reduce.matches || modal.open || !e.isPrimary) return;
    if (grip!==null && e.pointerId!==grip) return;
    if (!press && e.pointerType==='touch' && grip===null) return;
    pointer={x:e.clientX,y:e.clientY};
    needsPoint=true;
    if (press && e.button===0 && follow(pointer,true)>=0) {
      grip=e.pointerId;
      mark.classList.add('grip');
      mark.setPointerCapture(grip);
      needsPoint=false;
    }
    wake();
  }
  function release(e) {
    if (e.pointerId!==grip) return;
    if (e.pointerType==='touch'||e.type==='pointercancel') return rest();
    scene.release();grip=null;mark.classList.remove('grip');wake();
  }
  document.addEventListener('pointermove',e=>track(e),{passive:true});
  mark.addEventListener('pointerdown',e=>track(e,true),{passive:true});
  for (const name of ['pointerup','pointercancel','lostpointercapture']) document.addEventListener(name,release);
  document.documentElement.addEventListener('pointerleave',()=>{if(grip===null)rest()});
  window.addEventListener('blur',rest);
  document.addEventListener('visibilitychange',rest);
  reduce.addEventListener('change',rest);
  mark.addEventListener('keydown',e=>{
    if (e.code!=='Space'||e.repeat||reduce.matches) return;
    e.preventDefault();
    scene.move(54,214,performance.now(),true);
    clearTimeout(keyTimer);keyTimer=setTimeout(rest,240);wake();
  });
  stage.addEventListener('reframe',()=>{
    if (reduce.matches) return;
    scene.rest();
    scene.cardLook=null;
    motionEnd=performance.now()+810;
    needsPoint=true;
    wake();
  });
  window.addEventListener('designlovers:look',({detail})=>{
    if (reduce.matches) return;
    scene.cardLook=detail ? local(detail) : null;
    wake();
  });
  resize();
  new ResizeObserver(()=> {
    if (mark.offsetWidth) resize();
  }).observe(mark);
  // Until the pigment is decoded, a print of the exact rest pose fills the socket.
  iris.decode().then(()=>iris,()=>null).then(img=>{
    optic=window.makeOptic(img);
    wake();
  });
}
atlas.decode().then(install,()=>{
  const fallback=new Image();
  fallback.src='/assets/production/gothic-bb749f5812.webp';
  fallback.alt='Design Lovers';
  fallback.style.width='100%';
  mark.replaceChildren(fallback);
});

})();
