// The fan is measured in deck widths. Each print has a flexible surface and its
// own contact shadow. HTML links stay in place if WebGL or decoding fails.
(() => {
'use strict';
const vertex = `
attribute vec2 point;
uniform vec3 angle, center;
uniform vec2 viewport;
uniform float curl;
varying vec2 paper;
varying vec3 normal, eye;
mat2 spin(float t) {
  float c = cos(t), s = sin(t);
  return mat2(c,s,-s,c);
}
vec3 rotate(vec3 v) {
  v.xz = spin(-angle.y)*v.xz;
  v.yz = spin(angle.x)*v.yz;
  v.xy = spin(angle.z)*v.xy;
  return v;
}
void main() {
  paper = point;
  float arc = point.x + .34*point.y;
  vec3 p = rotate(vec3(point,curl*(arc*arc-.1)))*.49;
  normal = rotate(normalize(vec3(-2.*curl*arc*vec2(1.,.34),1.)));
  eye = vec3(-p.xy,1.55-center.z-p.z);
  float w = eye.z/1.55;
  vec2 projected = center.xy + p.xy/w;
  vec2 pos = (projected-vec2(.5,viewport.y*.5)) * vec2(2.,-2.) / (viewport*vec2(1.34,1.78));
  gl_Position = vec4(pos*w,0.,w);
}`;
const fragment = `
precision highp float;
varying vec2 paper;
varying vec3 normal, eye;
uniform sampler2D cover, film;
uniform float blendIn, height, pixel, focus, pan, opacity;
uniform vec2 offset;
float outline(vec2 p, float radius) {
  vec2 q = abs(p) - vec2(.5,.28125) + radius;
  return min(max(q.x,q.y),0.)+length(max(q,0.))-radius;
}
float grain(vec2 uv) {
  vec3 p=fract(vec3(uv.xyx)*.1031);
  p+=dot(p,p.yzx+33.33);
  return fract((p.x+p.y)*p.z)-.5;
}
void main() {
  float d = outline(paper,.041);
  float edge = outline(paper-offset*.007,.041);
  float lift = clamp(height,0.,1.);
  float spread = mix(.045,.125,lift);
  float shade = outline(paper-offset*(.026+.068*lift),.056);
  float contact = outline(paper-offset*(.012+.04*lift),.048);
  float shadow = (1.-smoothstep(-spread,1.5*spread,shade))*(.43-.10*lift);
  shadow += (1.-smoothstep(-.018,.024+.07*lift,contact))*.43*(1.-.77*lift);
  vec4 outColor = vec4(vec3(.016,.018,.041)*shadow,shadow);
  if(min(d,edge) < pixel*2. + .023*focus) {
    float halo = focus*(1.-smoothstep(.018,.018+pixel,d))*smoothstep(.010,.010+pixel,d);
    outColor = mix(outColor,vec4(.725,.933,.51,1.),halo);
    float side = 1.-smoothstep(-pixel,pixel,edge);
    outColor = mix(outColor,vec4(.56,.54,.53,1.),side);
    if(d<pixel) {
      vec2 uv = clamp(paper*vec2(1.,1.7777778)+.5,0.,1.);
      vec2 artwork=vec2(uv.x-pan*(1.-smoothstep(.0,.93,height)),uv.y);
      vec3 print = texture2D(cover,artwork).rgb;
      if(blendIn>0.) print=mix(print,texture2D(film,uv).rgb,blendIn);
      vec3 n=normalize(normal), v=normalize(eye);
      vec3 r=reflect(-v,n);
      float along=dot(r.xy,vec2(.86,.51));
      float softbox=1.-smoothstep(.05,.42,abs(along+.29));
      float strip=1.-smoothstep(.005,.145,abs(along+.28));
      float fresnel=pow(max(0.,1.-dot(n,v)),2.);
      float light=.968+.066*dot(n,normalize(vec3(-.54,-.77,.38)));
      float varnish=.012+.067*softbox+.028*strip+.32*fresnel;
      vec3 color=mix(print*light,vec3(.94,.964,1.),varnish);
      float rim=(1.-smoothstep(.0007,.0048,-d));
      color+=grain(floor(uv*vec2(670.,377.)))*.016;
      color=mix(color,vec3(1.),rim*(.33-.45*paper.y+.08*softbox));
      outColor=mix(outColor,vec4(color,1.),1.-smoothstep(-pixel,pixel,d));
    }
  }
  gl_FragColor=outColor*opacity;
}`;

function init(gl, cards) {
  const program=gl.createProgram();
  function shader(type,source) {
    const code=gl.createShader(type);
    gl.shaderSource(code,source);
    gl.compileShader(code);
    if(!gl.getShaderParameter(code,gl.COMPILE_STATUS)) throw Error(gl.getShaderInfoLog(code));
    gl.attachShader(program,code);
    gl.deleteShader(code);
  }
  shader(gl.VERTEX_SHADER,vertex);
  shader(gl.FRAGMENT_SHADER,fragment);
  gl.linkProgram(program);
  if(!gl.getProgramParameter(program,gl.LINK_STATUS)) throw Error(gl.getProgramInfoLog(program));
  gl.useProgram(program);
  gl.enable(gl.BLEND);
  gl.blendFunc(gl.ONE,gl.ONE_MINUS_SRC_ALPHA);
  const uniforms={};
  for(const name of ['viewport','pixel','cover','film','blendIn','angle','center','curl','height','focus','offset','opacity','pan'])
    uniforms[name]=gl.getUniformLocation(program,name);

  // Additional room outside the image accommodates the penumbra at full lift.
  const vertices=[], indices=[];
  const cols=32, rows=14;
  for(let y=0;y<=rows;y++) for(let x=0;x<=cols;x++){
    vertices.push(1.54*(x/cols-.5),1.21*(y/rows-.5));
    if(x===cols||y===rows) continue;
    const a=y*(cols+1)+x,b=a+cols+1;
    indices.push(a,b,b+1,a,b+1,a+1);
  }
  gl.bindBuffer(gl.ARRAY_BUFFER,gl.createBuffer());
  gl.bufferData(gl.ARRAY_BUFFER,new Float32Array(vertices),gl.STATIC_DRAW);
  gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER,gl.createBuffer());
  gl.bufferData(gl.ELEMENT_ARRAY_BUFFER,new Uint16Array(indices),gl.STATIC_DRAW);
  const index=gl.getAttribLocation(program,'point');
  gl.enableVertexAttribArray(index);
  gl.vertexAttribPointer(index,2,gl.FLOAT,false,0,0);
  const upload=source=>gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,gl.RGBA,gl.UNSIGNED_BYTE,source);
  function texture(source){
    const tex=gl.createTexture();
    gl.bindTexture(gl.TEXTURE_2D,tex);
    for(const param of [gl.TEXTURE_WRAP_S,gl.TEXTURE_WRAP_T])
      gl.texParameteri(gl.TEXTURE_2D,param,gl.CLAMP_TO_EDGE);
    for(const param of [gl.TEXTURE_MAG_FILTER,gl.TEXTURE_MIN_FILTER])
      gl.texParameteri(gl.TEXTURE_2D,param,gl.LINEAR);
    upload(source);
    return tex;
  }
  const art=cards.map(c=>texture(c.img));
  gl.uniform1i(uniforms.cover,0);
  gl.uniform1i(uniforms.film,1);
  gl.activeTexture(gl.TEXTURE1);
  texture(cards[0].img);
  gl.activeTexture(gl.TEXTURE0);
  let lastSource=null, lastFrame=-1;
  return (ordered,ratio)=>{
    const canvas=gl.canvas;
    gl.viewport(0,0,canvas.width,canvas.height);
    gl.clear(gl.COLOR_BUFFER_BIT);
    gl.uniform2f(uniforms.viewport,1,ratio);
    gl.uniform1f(uniforms.pixel,1.34/(.49*canvas.width)*.78);
    // Blend through the overlap while a card slides out of the pack.
    // This keeps it from abruptly cutting in front of its neighbours.
    function drawCard(card,opacity) {
      const {x,y,z,rx,ry,rz,curl,lift}=card.pose;
      const playing=card.mix>0 && card.video?.readyState>=2;
      if(playing && (lastSource!==card.video || lastFrame!==card.frame)){
        gl.activeTexture(gl.TEXTURE1);
        upload(card.video);
        lastSource=card.video;
        lastFrame=card.frame;
        gl.activeTexture(gl.TEXTURE0);
      }
      gl.bindTexture(gl.TEXTURE_2D,art[card.i]);
      gl.uniform3f(uniforms.center,x,y,z);
      gl.uniform3f(uniforms.angle,rx,ry,rz);
      gl.uniform1f(uniforms.height,lift);
      gl.uniform1f(uniforms.pan,card.pan);
      gl.uniform1f(uniforms.opacity,opacity);
      gl.uniform1f(uniforms.curl,curl);
      gl.uniform1f(uniforms.blendIn,playing?card.mix:0);
      gl.uniform1f(uniforms.focus,card.outline?1:0);
      gl.uniform2f(uniforms.offset,Math.sin(rz+.19),Math.cos(rz+.19));
      gl.drawElements(gl.TRIANGLES,indices.length,gl.UNSIGNED_SHORT,0);
    }
    const stack=ordered.slice().sort((a,b)=>a.rank-b.rank);
    for(const c of stack) if(c.lift<.79) drawCard(c,1);
    for(const c of stack) {
      if(c.lift<=.12) continue;
      const p=Math.min(1,(c.lift-.12)/.67);
      drawCard(c,p*p*(3-2*p));
    }
  };
}
window.cardSurface = async (deck,cards,refresh)=>{
  await Promise.all(cards.map(c=>c.img.decode()));
  const canvas=document.createElement('canvas');
  canvas.setAttribute('aria-hidden','true');
  const gl=canvas.getContext('webgl',{alpha:true,antialias:false,depth:false,powerPreference:'low-power'});
  if(!gl) return null;
  let draw=init(gl,cards);
  canvas.addEventListener('webglcontextlost',e=>{
    e.preventDefault();
    draw=null;
    deck.classList.remove('rendered');
    canvas.hidden=true;
  });
  canvas.addEventListener('webglcontextrestored',()=>{
    draw=init(gl,cards);
    refresh();
  });
  deck.append(canvas);
  return (ordered,w,h)=>{
    if(!draw) return;
    const dpr=Math.min(2.25,Math.max(1.35,window.devicePixelRatio||1));
    const cw=Math.round(w*1.34*dpr),ch=Math.round(h*1.78*dpr);
    if(canvas.width!==cw||canvas.height!==ch){canvas.width=cw;canvas.height=ch}
    try{
      draw(ordered,h/w);
      canvas.hidden=false;
      deck.classList.add('rendered');
    }catch{
      draw=null;
      canvas.hidden=true;
      deck.classList.remove('rendered');
    }
  };
};
})();
