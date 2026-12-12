(globalThis.TURBOPACK||(globalThis.TURBOPACK=[])).push(["object"==typeof document?document.currentScript:void 0,23462,e=>{"use strict";var t=e.i(43476),o=e.i(8652),i=e.i(28527),r=e.i(47163),a=e.i(71645);let n=`#version 300 es
precision highp float;

uniform vec2 uRes;
uniform vec2 uCss;
uniform float uTime;
uniform vec2 uPointer;
uniform vec2 uWake;
uniform float uPointerPower;
uniform vec3 uTrailPoints[${i.w}];
uniform vec4 uTrailBounds;
uniform float uReach;
uniform float uSeed;
uniform float uGrain;
uniform float uCell;
uniform float uStrength;
uniform float uCeiling;
uniform vec3 uBase;
uniform vec3 uWarm;
uniform vec3 uMid;
uniform vec3 uDeep;
uniform vec3 uSpark;
uniform vec3 uSparkLit;

out vec4 outColor;

float hash(vec2 p) {
  vec3 q = fract(vec3(p.xyx) * 0.1031);
  q += dot(q, q.yzx + 33.33);
  return fract((q.x + q.y) * q.z);
}

float noise(vec2 p) {
  vec2 i = floor(p);
  vec2 f = fract(p);
  vec2 u = f * f * f * (f * (f * 6.0 - 15.0) + 10.0);
  return mix(
    mix(hash(i), hash(i + vec2(1.0, 0.0)), u.x),
    mix(hash(i + vec2(0.0, 1.0)), hash(i + vec2(1.0, 1.0)), u.x),
    u.y
  );
}

float fbm2(vec2 p) {
  return noise(p) * 0.68 + noise(p * 2.03 + 11.7) * 0.32;
}

float fbm3(vec2 p) {
  return noise(p) * 0.62 + noise(p * 2.03 + 11.7) * 0.27 +
    noise(p * 4.01 + 3.1) * 0.11;
}

float softMin(float a, float b, float k) {
  float h = clamp(0.5 + 0.5 * (b - a) / k, 0.0, 1.0);
  return mix(b, a, h) - k * h * (1.0 - h);
}

const float TRAIL_RADIUS = 250.0;
const float TRAIL_REACH = TRAIL_RADIUS * 1.12;

float toSegment(vec2 p, vec2 a, vec2 b) {
  vec2 pa = p - a;
  vec2 ba = b - a;
  float h = clamp(dot(pa, ba) / max(dot(ba, ba), 0.0001), 0.0, 1.0);
  return length(pa - ba * h);
}

float glowAt(float dist, float strength, float wobble) {
  float radius = mix(84.0, TRAIL_RADIUS, strength) * wobble;
  float f = clamp(1.0 - dist / radius, 0.0, 1.0);
  float falloff = f * f * (3.0 - 2.0 * f);
  return falloff * falloff * strength;
}

float trailAt(vec2 p, float wobble) {
  vec3 head = uTrailPoints[0];
  float lit = glowAt(length(p - head.xy), head.z, wobble);
  for (int i = 0; i < ${i.w-1}; i++) {
    vec3 a = uTrailPoints[i];
    vec3 b = uTrailPoints[i + 1];
    vec2 pa = p - a.xy;
    vec2 ba = b.xy - a.xy;
    float h = clamp(dot(pa, ba) / max(dot(ba, ba), 0.0001), 0.0, 1.0);
    lit = max(lit, glowAt(length(pa - ba * h), mix(a.z, b.z, h), wobble));
    lit = max(lit, glowAt(length(p - b.xy), b.z, wobble));
  }
  return lit;
}

void main() {
  vec2 uv = gl_FragCoord.xy / uRes;
  vec2 css = vec2(uv.x, 1.0 - uv.y) * uCss;
  vec2 p = vec2(uv.x * uCss.x / uCss.y, uv.y) + uSeed;

  float reach = toSegment(css, uPointer, uWake);
  float halo = exp(-reach * reach / 52000.0) * uPointerPower;

  vec2 warp = vec2(
    fbm2(p * 0.7 + vec2(0.0, uTime * 0.5)),
    fbm2(p * 0.7 + vec2(4.7, -uTime * 0.4))
  ) - 0.5;
  float lift = fbm3(p * 0.42 + warp * 1.1 + vec2(uTime * 0.3, 0.0)) - 0.5;

  float cap = uCeiling > 0.0 ? uCeiling / uCss.y : 2.0;
  float horizon = softMin(
    uReach + lift * 1.25 + (uv.x - 0.5) * 0.2 + halo * 0.09,
    cap,
    0.1
  );
  float depth = clamp((horizon - uv.y) / max(horizon, 0.0001), 0.0, 1.0);
  float presence = smoothstep(0.0, 0.62, depth);

  float silk = sin(
    (p.x * 1.5 + p.y * 2.3) * 2.6 + warp.x * 7.0 + lift * 9.0 - uTime * 2.4
  );
  float crest = smoothstep(0.15, 1.0, silk);
  float trough = smoothstep(-0.15, -1.0, silk);

  float band = depth + warp.x * 0.7 - crest * 0.2 + trough * 0.1 - halo * 0.1;
  vec3 light = mix(uWarm, uMid, smoothstep(0.1, 0.62, band));
  light = mix(light, uDeep, smoothstep(0.52, 1.02, band + warp.y * 0.5));
  vec3 color = mix(uBase, light, presence);

  float originX = (uCss.x - uCell) * 0.5;
  vec2 grid = vec2(css.x - originX, css.y) / uCell;
  vec2 cell = floor(grid);
  vec2 inCell = fract(grid) * uCell;
  vec2 center = (cell + 0.5) * uCell + vec2(originX, 0.0);
  float seed = hash(cell + 3.1);
  float near = 0.0;
  if (
    uPointerPower > 0.001 &&
    center.x > uTrailBounds.x - TRAIL_REACH &&
    center.y > uTrailBounds.y - TRAIL_REACH &&
    center.x < uTrailBounds.z + TRAIL_REACH &&
    center.y < uTrailBounds.w + TRAIL_REACH
  ) {
    float wobble =
      0.9 + 0.2 * noise(center / 170.0 + vec2(uTime * 1.6, -uTime));
    near = trailAt(center, wobble) * uStrength;
  }
  float shimmer = 0.84 + 0.16 * sin(uTime * 11.0 + seed * 43.0);
  float tile =
    smoothstep(1.0, 2.5, inCell.x) * smoothstep(1.0, 2.5, inCell.y) *
    smoothstep(uCell + 0.5, uCell - 1.0, inCell.x) *
    smoothstep(uCell + 0.5, uCell - 1.0, inCell.y);
  float weight = mix(0.5, 1.0, smoothstep(0.1, 0.95, seed));
  float fill = near * weight * shimmer * tile;
  float lines = min(
    2.0 - smoothstep(0.5, 1.5, inCell.x) - smoothstep(0.5, 1.5, inCell.y),
    1.0
  ) * near;

  vec3 spark = mix(uSpark, uSparkLit, smoothstep(0.55, 1.0, presence));
  color = mix(color, spark, clamp(fill * 0.5 + lines * 0.42, 0.0, 1.0));
  color = mix(color, spark, halo * 0.07 * uStrength);
  color += (hash(gl_FragCoord.xy) - 0.5) * uGrain;
  outColor = vec4(color, 1.0);
}`,l={uBase:"--field-base",uWarm:"--field-warm",uMid:"--field-mid",uDeep:"--field-deep",uSpark:"--field-spark",uSparkLit:"--field-spark-lit"};e.s(["LightField",0,function({className:e,reach:s=.66,seed:u=0}){let f=(0,a.useRef)(null),c=(0,a.useRef)(null),m=(0,o.p)();return(0,a.useEffect)(()=>{let e=f.current,t=c.current;if(e&&t)return(0,i.N)(e,{fragment:n,colors:l,floats:{uReach:s,uSeed:u,uGrain:.028,uCell:28,uStrength:1},measures:{uCeiling:()=>t.offsetHeight},dprCap:1.5,speed:.11,stillTime:7.5,transparent:!1,pointer:!0,reducedMotion:m})},[s,u,m]),(0,t.jsx)("div",{ref:f,"aria-hidden":"true",className:(0,r.f)("pointer-events-none absolute inset-0 overflow-hidden bg-field-base",e),children:(0,t.jsx)("span",{ref:c,className:"absolute bottom-0 left-0 h-(--field-ceiling) w-px"})})}])},28527,e=>{"use strict";let t=`#version 300 es
in vec2 aPosition;
void main() {
  gl_Position = vec4(aPosition, 0.0, 1.0);
}`,o=1e3/60,i=null;function r(e,t,o){let i=e.createShader(t);return i?(e.shaderSource(i,o),e.compileShader(i),e.getShaderParameter(i,e.COMPILE_STATUS))?i:(e.deleteShader(i),null):null}function a(e,t){return 1-Math.pow(1-e,t/o)}e.s(["w",0,16,"N",0,function(e,n){let{reducedMotion:l}=n,s=document.createElement("canvas");s.className="absolute inset-0 size-full opacity-0 transition-opacity duration-1000",s.setAttribute("aria-hidden","true");let u=s.getContext("webgl2",{alpha:n.transparent,antialias:!1,depth:!1,stencil:!1,powerPreference:"low-power"});if(!u)return()=>{};let f=r(u,u.VERTEX_SHADER,t),c=r(u,u.FRAGMENT_SHADER,n.fragment),m=u.createProgram(),h=u.createBuffer(),d=()=>{u.deleteBuffer(h),u.deleteProgram(m),u.deleteShader(f),u.deleteShader(c),u.getExtension("WEBGL_lose_context")?.loseContext(),s.remove()};if(!f||!c||(u.attachShader(m,f),u.attachShader(m,c),u.linkProgram(m),!u.getProgramParameter(m,u.LINK_STATUS)))return d(),()=>{};u.useProgram(m),u.bindBuffer(u.ARRAY_BUFFER,h),u.bufferData(u.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),u.STATIC_DRAW);let p=u.getAttribLocation(m,"aPosition");u.enableVertexAttribArray(p),u.vertexAttribPointer(p,2,u.FLOAT,!1,0,0);let v=u.getUniformLocation(m,"uRes"),g=u.getUniformLocation(m,"uCss"),b=u.getUniformLocation(m,"uTime"),w=u.getUniformLocation(m,"uPointer"),x=u.getUniformLocation(m,"uWake"),A=u.getUniformLocation(m,"uTrailPoints"),C=u.getUniformLocation(m,"uTrailBounds"),y=u.getUniformLocation(m,"uPointerPower");for(let[e,t]of Object.entries(n.floats))u.uniform1f(u.getUniformLocation(m,e),t);let T=Object.entries(n.measures).map(([e,t])=>[u.getUniformLocation(m,e),t]),R=Object.entries(n.colors),L=R.map(([e])=>u.getUniformLocation(m,e)),S=new Float32Array(3*R.length),P=new Float32Array(3*R.length),E=()=>{let t=getComputedStyle(e);R.forEach(([,e],o)=>{!function(e,t,o){let r;if(!(i??=((r=document.createElement("canvas")).width=1,r.height=1,r.getContext("2d",{willReadFrequently:!0}))))return;i.clearRect(0,0,1,1),i.fillStyle="#000",i.fillStyle=e.trim(),i.fillRect(0,0,1,1);let a=i.getImageData(0,0,1,1).data;t[o]=(a[0]??0)/255,t[o+1]=(a[1]??0)/255,t[o+2]=(a[2]??0)/255}(t.getPropertyValue(e),P,3*o)})},M=n.stillTime,F=0,k=0,U=0,_=!1,B=1,I=1,z=-9999,q=-9999,D=-9999,O=-9999,W=0,H=new Float32Array(48).fill(-9999),N=new Float32Array(4).fill(-9999),j=-9999,G=-9999,X=0,K=0,V=()=>{u.uniform2f(v,s.width,s.height),u.uniform2f(g,B,I),u.uniform1f(b,M),u.uniform2f(w,z,q),u.uniform2f(x,D,O),u.uniform3fv(A,H),u.uniform4fv(C,N),u.uniform1f(y,X);for(let e=0;e<L.length;e+=1){let t=3*e;u.uniform3f(L[e]??null,S[t]??0,S[t+1]??0,S[t+2]??0)}u.drawArrays(u.TRIANGLES,0,3)},Y=()=>{cancelAnimationFrame(F),F=0},$=e=>{F=requestAnimationFrame($);let t=e-k;if(t<o-1)return;k=e-Math.min(Math.max(t-o,0),o);let i=Math.min(e-U,50);U=e;let r=(e=>{let t=a(.1,e),o=!1;for(let e=0;e<S.length;e+=1){let i=S[e]??0,r=P[e]??0;Math.abs(r-i)>.002?(S[e]=i+(r-i)*t,o=!0):S[e]=r}return o})(i);if(l){V(),r||Y();return}for(M+=.001*i*n.speed,z+=(j-z)*a(.2,i),q+=(G-q)*a(.2,i),D+=(j-D)*a(.035,i),O+=(G-O)*a(.035,i),X+=(K-X)*a(.05,i),W+=i;W>=55;)W-=55,H.copyWithin(3,0,45);H[0]=z,H[1]=q;let s=W/55;N[0]=z,N[1]=q,N[2]=z,N[3]=q;for(let e=0;e<16;e+=1){let t=3*e,o=0===e?1:1-(e-1+s)/15;H[t+2]=Math.pow(Math.max(o,0),1.7)*X;let i=H[t]??0,r=H[t+1]??0;N[0]=Math.min(N[0]??i,i),N[1]=Math.min(N[1]??r,r),N[2]=Math.max(N[2]??i,i),N[3]=Math.max(N[3]??r,r)}V()},J=()=>{F||(U=k=performance.now(),F=requestAnimationFrame($))},Q=()=>{!_||document.hidden||l?(Y(),S.set(P),V()):J()},Z=()=>{for(let[e,t]of T)u.uniform1f(e,t());let t=Math.min(window.devicePixelRatio||1,n.dprCap);B=Math.max(1,e.clientWidth),I=Math.max(1,e.clientHeight);let o=Math.round(B*t),i=Math.round(I*t);(s.width!==o||s.height!==i)&&(s.width=o,s.height=i,u.viewport(0,0,o,i),V())},ee=0,et=new ResizeObserver(()=>{cancelAnimationFrame(ee),ee=requestAnimationFrame(Z)}),eo=new IntersectionObserver(([e])=>{_=e?.isIntersecting??!1,Q()},{rootMargin:"160px"}),ei=new MutationObserver(()=>{E(),F||(_&&!document.hidden?J():(S.set(P),V()))}),er=0,ea=0,en=!1,el=()=>{if(!en)return;let t=e.getBoundingClientRect(),o=er-t.left,i=ea-t.top;if(o<0||i<0||o>t.width||i>t.height){K=0;return}if(0===K&&X<.02){z=o,q=i,D=o,O=i;for(let e=0;e<16;e+=1)H[3*e]=o,H[3*e+1]=i}j=o,G=i,K=1},es=e=>{"mouse"===e.pointerType&&(er=e.clientX,ea=e.clientY,en=!0,_&&el())},eu=()=>{_&&el()},ef=()=>{en=!1,K=0},ec=n.pointer&&!l;return E(),S.set(P),e.append(s),Z(),s.classList.replace("opacity-0","opacity-100"),et.observe(e),eo.observe(e),ei.observe(document.documentElement,{attributes:!0,attributeFilter:["class","data-theme","data-accent","style"]}),document.addEventListener("visibilitychange",Q),ec&&(window.addEventListener("pointermove",es,{passive:!0}),window.addEventListener("scroll",eu,{passive:!0}),window.addEventListener("blur",ef),document.documentElement.addEventListener("pointerleave",ef)),()=>{Y(),cancelAnimationFrame(ee),et.disconnect(),eo.disconnect(),ei.disconnect(),document.removeEventListener("visibilitychange",Q),ec&&(window.removeEventListener("pointermove",es),window.removeEventListener("scroll",eu),window.removeEventListener("blur",ef),document.documentElement.removeEventListener("pointerleave",ef)),d()}}])}]);