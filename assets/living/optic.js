// The pigment rotates as a sphere. Light, softboxes and reflected lettering
// are evaluated in camera space, independently of the direction of gaze.
window.makeOptic = function makeOptic(irisImage) {
  'use strict';
  const {abs,min,max,sin,cos,sqrt,atan2,PI}=Math;
  const edge=x=>max(0,min(1,x));
  const sq=x=>x*x;
  const size=1152, center=size/2;
  // Lambert azimuthal coordinates remain continuous over the equator. The
  // extra working surface wraps well past the largest possible eye rotation.
  const irisRadius=.602;
  const front=sqrt(1-irisRadius*irisRadius);
  const radius=center*sqrt((1-front)*.5);
  let seed=392730;
  const random=()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296);
  const tau=2*PI;

  function fallback(g) {
    g.fillStyle='#213337';
    g.beginPath(); g.arc(0,0,radius,0,tau);g.fill();
    for(let j=0;j<4400;j++){
      const a=random()*tau, wave=.09*sin(14*a)+.07*sin(42*a);
      const r=radius*(.3+random()*.56);
      g.strokeStyle=r<radius*(.57+wave)?(random()>.5?'#bb8e6480':'#2d170e9f'):(random()>.4?'#67a19c88':'#0f21247a');
      const tail=min(radius*.97,r+random()*radius*.31);
      g.lineWidth=.7+random()*2;
      g.beginPath();g.moveTo(r*cos(a),r*sin(a));
      g.lineTo(tail*cos(a+wave*.055),tail*sin(a+wave*.055));g.stroke();
    }
    g.fillStyle='#070404';
    g.beginPath();g.arc(0,0,.36*radius,0,tau);g.fill();
  }

  function pigment(){
    const tile=document.createElement('canvas');
    tile.width=tile.height=size;
    const g=tile.getContext('2d',{willReadFrequently:true});
    g.translate(center,center);
    g.fillStyle='#f5f9f7';g.fillRect(-center,-center,size,size);
    // Low-frequency variation in tissue and much finer pigment grain.
    const texture=document.createElement('canvas');
    for(const n of [72,248,633]){
      texture.width=texture.height=n;
      const q=texture.getContext('2d'), field=q.createImageData(n,n);
      for(let i=0;i<field.data.length;i+=4){
        const tone=random()*210+14;
        field.data[i]=tone+random()*42;
        field.data[i+1]=tone;
        field.data[i+2]=tone+4;
        field.data[i+3]=255;
      }
      q.putImageData(field,0,0);
      g.globalAlpha=n===72?.072:n===248?.058:.069;
      g.globalCompositeOperation='source-over';
      g.drawImage(texture,-center,-center,size,size);
    }
    g.globalCompositeOperation='source-over';
    // Branches start on the far side. Smaller tributaries taper irregularly
    // before the limbus, without any change in treatment at the horizon.
    g.lineCap=g.lineJoin='round';
    function branch(r,a,stop,w,skew,depth){
      const steps=Math.ceil((r-stop)/5.8);
      const forkAt=depth && steps>6 ? Math.round(steps*(.31+.35*random())):-1;
      const dr=(r-stop)/steps;
      let d=0,x=r*cos(a),y=r*sin(a);
      for(let j=0;j<steps;j++){
        d=.33*d+(random()-.5)*1.08;
        a+=(skew+d+(random()-.5)*.82)*dr/r;
        r-=dr;
        const nx=r*cos(a),ny=r*sin(a),t=1-j/steps;
        const width=max(.68,w*(.23+.77*t))*(.66+.64*random());
        g.beginPath();g.moveTo(x,y);g.lineTo(nx,ny);
        g.globalAlpha=.046*t+.041;
        g.lineWidth=width*2.35;g.strokeStyle='#e45850';g.stroke();
        g.globalAlpha=.087+.32*t;
        g.lineWidth=width;g.strokeStyle='#ea4031';g.stroke();
        if(j===forkAt||depth===3&&j===Math.floor(steps*.76)){
          const turn=(random()>.5?1:-1)*(.31+.59*random());
          branch(r,a,max(radius*1.018,r-(r-stop)*(.55+.85*random())),width*.93,turn,depth-1);
        }
        x=nx;y=ny;
      }
    }
    for(let j=0;j<18;j++){
      const a=(j+random()*.55)*tau/18;
      branch(center*.97,a,radius*(1+random()*.38),4.6+random()*3.2,.2*(random()-.5),3);
    }
    // A second, finer vascular network sits below the larger branches.
    for(let j=0;j<34;j++){
      const a=random()*tau;
      branch(center*(.65+.29*random()),a,radius*(1+random()*.53),1.16+random()*.51,.43*(random()-.5),1);
    }
    g.globalAlpha=1;
    g.save();
    g.beginPath();g.arc(0,0,radius,0,tau);g.clip();
    if(irisImage){
      g.imageSmoothingQuality='high';
      const diameter=radius/.47;
      g.drawImage(irisImage,-diameter*.496,-diameter*.497,diameter,diameter);
      g.globalCompositeOperation='screen';
      g.globalAlpha=.296;
      g.drawImage(irisImage,-diameter*.496,-diameter*.497,diameter,diameter);
    }else fallback(g);
    g.restore();
    const limbus=g.createRadialGradient(0,0,radius*.81,0,0,radius*1.12);
    limbus.addColorStop(0,'#17181500');
    limbus.addColorStop(.45,'#1219177d');
    limbus.addColorStop(.605,'#23221ff9');
    limbus.addColorStop(.675,'#28241fa8');
    limbus.addColorStop(1,'#392c2700');
    g.fillStyle=limbus;g.fillRect(-size/4,-size/4,center,center);
    return g.getImageData(0,0,size,size).data;
  }
  const map=pigment();
  let pixels,field;
  function prepare(ctx,width,height){
    pixels=ctx.createImageData(width,height);
    const raw=pixels.data;
    field=new Float32Array(width*height*7);
    const scale=min(width,height)*.5;
    const smooth=x=>edge(x*scale*.52+.5);
    for(let y=0,i=0,k=0;y<height;y++){
      const Y=(y+.5)*2/height-1;
      for(let x=0;x<width;x++,i+=4,k+=7){
        const X=(x+.5)*2/width-1;
        const z2=1-X*X-Y*Y;
        if(z2< -1/scale)continue;
        const Z=sqrt(max(0,z2));
        raw[i+3]=255*edge(.5+z2*scale*.5);
        // The surface normals of the clear coat never use the iris UVs.
        const dx=.028-X,dy=.009-Y,r=sqrt(dx*dx+dy*dy),a=atan2(dy,dx);
        const main=min(.072-abs(r-.423),.42*(.272-abs(a-.708)));
        const upper=min(.075-abs(r-.735),.73*(.253-abs(a-.89)));
        const spec=.908*smooth(main)+.743*smooth(upper);
        const edgeStrip=abs(r-.841);
        const rim=40/(1+sq(edgeStrip*108)+sq((a-.80)*4));
        const inner=17/(1+sq(main*178));
        const glow=rim+inner+14/(1+960*sq(min(0,main)))+8/(1+940*sq(min(0,upper)));
        const frost=sq(1-Z);
        const left=1/(1+sq((X+.909+Y*.07-.34*Y*Y)*13)+sq((Y-.01)*2.54));
        const right=1/(1+sq((X-.91+Y*.05+.35*Y*Y)*13)+sq((Y+.13)*2.92));
        const glint=1/(1+sq((X-.913+Y*.066+.42*Y*Y)*62)+sq((Y+.195)*5));
        const pearl=1/(1+sq((X+.95+Y*.02-.47*Y*Y)*74)+sq((Y+.035)*5));
        const fill=1/(1+sq((X+.45)*2.65)+sq((Y+.624)*4.1));
        const lum=max(.17,.535+.214*Z-.302*X-.21*Y);
        const base=1-spec;
        const crisp=1/(1+sq((X-.897+Y*.065+.46*Y*Y)*170)+sq((Y+.235)*15));
        const bottom=1/(1+sq((Y-.88+.41*X*X)*32)+sq((X-.06)*2.9));
        field[k]=X;field[k+1]=Y;field[k+2]=Z;
        field[k+3]=lum*base*(1-.21*left-.09*right-.12*frost);
        field[k+4]=spec*255+base*(4+glow+left*72+right*36+glint*53+pearl*42+crisp*52+bottom*12+fill*8+frost*29);
        field[k+5]=spec*253+base*(glow+left*8+right*5+glint*38+pearl*24+crisp*45+bottom*8+fill*10+frost*7);
        field[k+6]=spec*255+base*(glow+left*22+right*57+glint*55+pearl*28+crisp*60+bottom*4+fill*15+frost*20);
      }
    }
  }
  return function draw(ctx,width,height,yaw=0,pitch=0,near=0,pressure=0){
    if(!pixels || pixels.width!==width || pixels.height!==height)prepare(ctx,width,height);
    const raw=pixels.data,f=field;
    const cy=cos(yaw),sy=sin(yaw),cp=cos(pitch),sp=sin(pitch);
    const dilation=.102*near+.171*pressure;
    for(let i=0,k=0;i<raw.length;i+=4,k+=7){
      if(!raw[i+3])continue;
      const x=f[k],y=f[k+1],z=f[k+2],t=x*sy+z*cy;
      const u=x*cy-z*sy,v=y*cp-t*sp,d=y*sp+t*cp;
      let zoom=center/sqrt(2+2*d);
      if(d>front)zoom*=1-dilation*sq((d-front)/(1-front));
      const m=center-.5+zoom*u,n=center-.5+zoom*v;
      const ix=m|0,iy=n|0,fx=m-ix,fy=n-iy;
      const j=(iy*size+ix)*4,b=j+size*4;
      const w=f[k+3],a1=(1-fx)*(1-fy)*w,a2=fx*(1-fy)*w,a3=(1-fx)*fy*w,a4=fx*fy*w;
      raw[i]=map[j]*a1+map[j+4]*a2+map[b]*a3+map[b+4]*a4+f[k+4];
      raw[i+1]=map[j+1]*a1+map[j+5]*a2+map[b+1]*a3+map[b+5]*a4+f[k+5];
      raw[i+2]=map[j+2]*a1+map[j+6]*a2+map[b+2]*a3+map[b+6]*a4+f[k+6];
    }
    ctx.putImageData(pixels,0,0);
  };
};
