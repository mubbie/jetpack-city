import{a as e,i as t,n,r}from"./marks-faw5vuvd.js";import{a as i,c as a,it as o,nt as s,o as c,rt as l,tt as u}from"./materials-Bpq2SoUo.js";import{i as d,n as f,o as p,r as m}from"./many-Cc4qEWu5.js";import{At as h,D as g,Dt as _,Et as v,Kn as y,S as b,Tt as x,Un as S,Ut as C,W as w,Y as ee,_ as te,_r as ne,gr as re,i as ie,it as ae,jt as T,n as E,r as D,v as O,vr as k,y as A}from"./models-Db9SH5-L.js";import{K as j,L as oe,Y as M,st as se}from"./first-DWWPnSuM.js";var ce=`
  float grain = vnoise(at * 5.7) * .3 + .7 * vnoise(at * .64);
  vec3 white = vec3(.76, .84, .98) * (.77 + .18 * big + .18 * grain);
  if (kind < .5) {
    // Pairs of wheel ruts. Keep them in road coordinates even through a bend.
    float lateral = vGrid.y + (vnoise(at * .09 + 12.) - .5) * .38;
    float rut = abs(abs(fract(lateral / 3.4) - .5) * 3.4 - .82);
    float churn = vnoise(vec2(vGrid.x * .42, lateral * 9.));
    float slush = smoothstep(.12, .43, rut + .24 * (churn - .5)) * smoothstep(.22, .83, .46 * big + .32 * grain + .22 * churn);
    diffuseColor.rgb *= vec3(.50,.53,.58);
    white *= vec3(.68,.66,.63);
    // Gutters use distance from the kerb, not distance from the centre line.
    powder *= sub == 2. ? mix(.82, .32, smoothstep(.14, .92, vGrid.y + (grain - .5) * .4)) : .64 * slush;
    sRough = .32 + .24 * grain;
  } else if (kind < 1.5 || kind == 13. || kind == 14. || (kind == 7. && sub == 3.)) {
    diffuseColor.rgb *= .69 + .23 * grain - .32 * fine * step(.79, vnoise(at * 53.));
    powder *= .72 * smoothstep(.52,.83,grain * .73 + big * .27);
  } else if (kind == 4. || kind == 15.) powder *= .07;
  else if (kind == 3. && sub == 3.) {
    // Beyond individual trees the surveyed wood still casts broken shade.
    float crown = smoothstep(.24, .76, mix(big, grain, .58));
    white *= mix(vec3(1.), vec3(.19,.26,.30) + .45 * crown, smoothstep(140., 380., dist));
  } else if (kind == 10.) white *= .63 + .28 * grain;
  else if (kind == 11.) powder = 0.;
  sShade = mix(sShade, 1., powder);
  slope = mix(slope, vec2(grain - .5, big - .5) * .19, powder);
  sRough = mix(sRough, .82, powder);
  #ifndef DOUBLE_SIDED
  // The same terrain carries the whole run. Where passes meet, soften the ribs
  // as soon as their spacing on screen gets too fine or the direction changes.
  float lateral = (piste.x * 255. - 128. + (piste.y * 255. - 128.) / 128.) * .25;
  vec2 change = vec2(dFdx(lateral), dFdy(lateral));
  if (piste.y > .25) {
    float packed = smoothstep(.35, .5, piste.y), snow = smoothstep(.25, .34, piste.y);
    powder = mix(powder, 1., snow);
    white *= mix(vec3(1.), vec3(1.1,1.08,1.05), snow);
    vec2 across = vec2(change.x * atY.y - change.y * atX.y, change.y * atX.x - change.x * atY.x) / (atX.x * atY.y - atY.x * atX.y + 1e-12);
    float fade = packed * (1. - smoothstep(.16, .52, abs(length(across) - 1.)));
    float rib = lateral * 69.81, seen = fade * (1. - smoothstep(.012, .038, length(change)));
    float turn = abs(fract(lateral / 4.8) - .5) * 4.8;
    float lip = (1. - smoothstep(.04, .18, turn)) * fade * (1. - smoothstep(.04, .3, length(change)));
    white *= 1. - .095 * seen * cos(rib) - .09 * lip;
    slope = mix(slope, slope * .42, packed) + clamp(across, -1., 1.) * (.22 * seen * sin(rib) + lip * .1);
    float soft = (1. - packed) * snow;
    vec2 wind = vec2(at.x + at.y * .52, at.y - at.x * .52);
    vec2 drift = vec2(vnoise(wind * vec2(.57, .18)), vnoise(wind * vec2(.41, .25) + 71.)) - .5;
    slope += soft * drift * .36;
    white *= 1. + soft * .14 * drift.x;
    sRough = mix(sRough, .63, packed);
  }
  #endif
  diffuseColor.rgb = mix(diffuseColor.rgb, white, powder);
  sGlow += vec3(.8,.91,1.) * powder * fine * step(.997, h21(floor(at * 82.))) * pow(grain, 2.) * (1. - uNight);
`,le=`
  // On the shore strip the grid measures distance to the bank. Elsewhere
  // its spare first coordinate carries the interpolated frozen fraction.
  float bank = vGrid.y < 50. ? 1. - smoothstep(.2, 2.4, vGrid.y) : vGrid.x;
  float ice = smoothstep(.38, .68, bank + (vnoise(vAt.xz * 1.7) - .5) * .27);
  outgoingLight = mix(outgoingLight, totalDiffuse / max(diffuseColor.rgb, vec3(.001)) *
    vec3(.37,.48,.59) * (.68 + .42 * vnoise(vAt.xz * 4.)), ice);
`,ue=`
  float dust = smoothstep(.12,.87,who * .32 + .45 * (1. - near_) + .33 * vnoise(vSpot * .66));
  diffuseColor.rgb = mix(mix(vec3(.024,.049,.052), vec3(.45,.57,.68), dust), vec3(.59,.69,.84), close_);
`,de=`
  float mantle = smoothstep(.39, .86, lit_ * .55 + sampledDiffuseColor.g * .48 + .19 * sin(vMapUv.x * 23.));
  diffuseColor.rgb = mix(diffuseColor.rgb * vec3(.49,.6,.82), vec3(.59,.69,.8) * (.55 + lit_ * .45), mantle);
`;function N(e,t=`cap`){(t===`fir`||t===`branch`||t===`bark`)&&i(e,t===`bark`);let n=e.onBeforeCompile,r=e.customProgramCacheKey();e.customProgramCacheKey=()=>r+`/snow/`+t,e.onBeforeCompile=function(e,r){n.call(this,e,r),t===`ground`&&(e.fragmentShader=`#define SNOW
`+e.fragmentShader);let i=t===`water`?`#include <opaque_fragment>`:`#include <alphamap_fragment>`,a=t===`ground`?ce:t===`water`?le:t===`woods`?ue:t===`fir`?de:`
      float snow_ = smoothstep(.35, .83, normalize(vNormal * mat3(viewMatrix)).y);
      ${t===`car`?`
        // Drivers clear the glass before setting off. Parked cars can still be snowed in.
        snow_ *= float(gl_FrontFacing) * (1. - pane * step(.5, abs(vGo.z))) * smoothstep(.39,.69,vAt.y) * (.65 + .35 * vnoise(vAt.xz * 4.));
        lack *= 1. - snow_; pane *= 1. - smoothstep(.1, .45, snow_); sMetal *= 1. - snow_; sRough = mix(sRough, .79, snow_);`:``}
      diffuseColor.rgb = mix(diffuseColor.rgb, vec3(.71,.8,.94), snow_);`;e.fragmentShader=e.fragmentShader.replace(i,a+`
`+i)}}function et(e){e.traverse(e=>{if(!(!(e instanceof v)||Array.isArray(e.material)||e.material.userData.frosted)){if(e.userData.needles)N(e.material,`fir`);else if(e.material instanceof T&&e.geometry.hasAttribute(`color`))N(e.material);else return;e.material.userData.frosted=!0}})}function P(n,r,i,o){let s=new x,c=e(new y({transparent:!0,depthWrite:!1,uniforms:{...t,uTime:a.time,uWas:a.was,uModelWas:{value:s},speed:{value:0}},vertexShader:`
      #include <fog_pars_vertex>
      uniform float uTime, uWas, speed; uniform mat4 uModelWas; varying float opacity_;
      vec4 atTime(float seconds) { ${n} }
      void main() {
        vec4 p = atTime(uTime), q = atTime(uWas);
        vec4 mvPosition = modelViewMatrix * vec4(p.xyz, 1.);
        vec3 moved_ = (modelMatrix * vec4(p.xyz, 1.) - uModelWas * vec4(q.xyz, 1.)).xyz;
        gl_Position = projectionMatrix * mvPosition;
        float f = p.w;
        gl_PointSize = ${r};
        opacity_ = ${i};
        #include <fog_vertex>
      }`,fragmentShader:`
      #include <fog_pars_fragment>
      varying float opacity_;
      void main() {
        gl_FragColor = vec4(${o}, opacity_ * (1. - smoothstep(.0,.5,length(gl_PointCoord - .5))));
        #include <fog_fragment>
        // A thin puff leaves the mark of what is behind it alone. Half of either would read as wet ground, which mirrors.
        gMark.a = step(.5, gl_FragColor.a);
      }`})),l=new C(new A,c);return l.onAfterRender=()=>{s.copy(l.matrixWorld)},l.frustumCulled=!1,l}var tt=class{smoke=F(32);breath=F(1,`breath`);last=new ne(1/0,0,0);seen=-1;cloud=P(`
    vec3 p = position + vec3(.45 * seconds + .38 * sin(seconds + position.z), -seconds * (.75 + position.x * .025), .27 * seconds);
    return vec4(cameraPosition + mod(p - cameraPosition, 24.) - 12., 0.);
  `,`clamp(11. / max(.4, gl_Position.w), 1., 6.)`,`.7`,`.9,.94,1.`);constructor(){this.cloud.geometry.setAttribute(`position`,new O(Float32Array.from({length:4608},(e,t)=>j(t,17)*24),3)),this.cloud.frustumCulled=!1}update(e,t,n){if(this.cloud.visible=t,this.seen===n.version&&this.last.distanceTo(e)<25)return;this.seen=n.version,this.last.copy(e);let r=[];for(let{data:t}of n.tiles.values())if(t.flues)for(let n=0;n<t.flues.length;n+=3){let i=t.x+t.flues[n],a=t.z+t.flues[n+2],o=Math.hypot(i-e.x,a-e.z);o<250&&r.push([i,t.flues[n+1],a,o])}let i=this.smoke.geometry.getAttribute(`position`),a=0;for(let[e,t,n]of r.sort((e,t)=>e[3]-t[3]).slice(0,32))for(let r=0;r<12;r++)i.setXYZ(a++,e,t,n);i.needsUpdate=!0,this.smoke.geometry.setDrawRange(0,a)}close(){for(let e of[this.cloud,this.smoke,this.breath])e.removeFromParent(),e.geometry.dispose(),e.material.dispose()}};function F(e,t=`chimney`){let n=`.86,.9,.96`,r=t===`breath`?P(`
    float i = float(gl_VertexID), f = min(1., fract(seconds * .4 - i * .014) * 2.9);
    return vec4(f * (.17 + .08 * sin(i)), -.14 + f * (.11 + .04 * cos(i)), -.19 - f * .67, f);
  `,`clamp((.05 + f * .39) * 530. / max(.1,gl_Position.w), 1., 138.)`,`.048 * (1. - f) * smoothstep(0.,.14,f) / (1. + speed * .35)`,n):P(`
    float i = float(gl_VertexID), f = fract(i / 12. + seconds * .16 + position.x * .34);
    return vec4(position + vec3(f * f * 3. + sin(i + seconds) * f * .5, ${t===`pool`?`2.8`:`7.`} * f, f * sin(i * 5.)), f);
  `,`clamp((.38 + f * 2.8) * 630. / max(.1,gl_Position.w), 1., 124.)`,`.15 * (1. - f) * smoothstep(0.,.09,f)`,n);return r.geometry.setAttribute(`position`,new O(new Float32Array(e*36),3)),r}function nt(){let e=[-.45,.45].flatMap(e=>[D(E(1.28,.06,.08,0,.12,e),2566961),...[-.54,.54].map(t=>D(E(.1,.22,.09,t,0,e),2568505))]);for(let t of[-.31,-.17,.17,.31]){let n=t<0?0xb83219:3307933;e.push(D(E(.104,.026,1.73,t,.17,0),n),D(E(.1,.029,.18).rotateX(.45).translate(t,.21,-.94),n));for(let n of[-.16,.17])e.push(D(E(.085,.087,.13,t,.22,n),3420726))}return new f(ie(e),new T({vertexColors:!0}),32,!0)}var I=[{body:`saloon`,size:[.97,1],long:4.6,wide:1.85},{body:`hatchback`,size:[.99,1.13],long:4.55,wide:1.85},{body:`hatchback`,size:[.92,1],long:4.05,wide:1.75},{body:`pickup`,size:[.95,1],long:5.75,wide:2.05},{body:`offroad`,size:[.92,.97],long:4.75,wide:2.05},{body:`truck`,size:[.94,1],long:6.3,wide:2.3},{body:`bus`,size:[1,.97],long:11.8,wide:2.6},{body:`ambulance`,size:[.92,.97],long:6.8,wide:2.3},{body:`fire`,size:[.9,.95],long:9.9,wide:2.5}],L={us:[270,370,100,170,35,35,14,4,2],ca:[260,370,140,150,25,35,14,4,2],au:[240,330,210,130,30,40,14,4,2],mx:[340,240,260,80,15,40,20,4,1],br:[300,220,370,50,5,30,20,4,1],cn:[440,330,150,8,7,40,20,4,1],in:[280,220,420,8,12,35,20,4,1],jp:[300,210,410,0,0,60,15,4,1],"":[270,260,380,6,9,50,20,4,1]};function R(e,t,n=!1){let r=L[e]??L[``],i=n?5:r.length,a=0;for(let e=0;e<i;e++)a+=r[e];let o=t*a,s=0;for(;s<i-1&&(o-=r[s])>=0;)s++;return s}var z=(e,t)=>I[R(e,Math.fround(t),!0)],rt=.42;function B(e,t,n,r,i,a,o){let s=e.x-n,c=e.z-r;if(s*s+c*c>(a+3)**2)return;let l=Math.sin(i),u=-Math.cos(i),d=s*l+c*u,f=c*l-s*u,p=a+t,m=o/2+t;if(e.bike){let n=Math.sin(e.bike.yaw-i),r=Math.cos(e.bike.yaw-i),s=Math.abs(e.bike.lean??0),c=f*r-d*n,l=t+s+a*Math.abs(n)+o/2*Math.abs(r)-Math.abs(c);if(l<=0)return;if(d+=.08*r,f+=.08*n,p+=.58*Math.abs(r)+s*Math.abs(n),m+=.58*Math.abs(n)+s*Math.abs(r),l<Math.min(p-Math.abs(d),m-Math.abs(f))){let t=c<0?-1:1;return{depth:l,x:Math.cos(e.bike.yaw)*t,z:Math.sin(e.bike.yaw)*t}}}if(p-=Math.abs(d),m-=Math.abs(f),p<=0||m<=0)return;let h=(p<m?d:f)<0?-1:1;return p<m?{depth:p,x:l*h,z:u*h}:{depth:m,x:-u*h,z:l*h}}var it=[[1.4,1.56,.06],[1.52,1.77,.15],[1.36,1.58,.13],[1.72,1.89,.18],[1.46,1.55,.15],[.83,1.1,.06],[0,3.3,.12,2.09],[1.32,1.5,.14],[.9,1.07,.09]],at={bus:[-.24,.25,.23,1.79],van:[.98,1.16,.21],lorry:[1.66,1.84,.18,1.93],garbage:[7.6,9,.15],joint:null,other:null};function ot(e,t,n,r,i,a,o,s,c=0){if(!e.bike)return B(e,t*.6,n,r,i,a,o);let l=s===`bus`?.27:s===`joint`?1.15:.07,u=s===`garbage`?.46:.07,d=(l-u)/2,f=Math.sin(i),p=-Math.cos(i),m=n+f*d,h=r+p*d,g=a+(l+u)/2,_=B(e,t,m,h,i,g,o),v=typeof s==`number`?it[s]:at[s];if(!v)return _;let[y,b,x,S]=v,C=a-(y+b)/2;if(S&&c+1.65<S)return _;let w=B(e,t,n+f*C,r+p*C,i,(b-y)/2,o+x*2);return!w||!_?w??_:B(e,t,m,h,i,g,o+x*2)}var V=[0xe4e5e3,0xe4e5e3,0xe4e5e3,0xdcdedd,0xdedbd2,1052947,1052947,1382170,1184790,4935507,4935507,6119781,3750976,0xa3a7aa,0xa3a7aa,9146515,1780288,2373455,4150893,6034712,8067612,2898483,7300953],H=e=>Math.floor(e*997%V.length),U=L.us.slice(0,5),st=U.reduce((e,t)=>e+t),ct=U.map((e,t)=>Math.ceil(U.slice(0,t).reduce((e,t)=>e+t,0)*997/st));function lt(e,t,n){let r=ct[e];return Math.fround((r+(t-r%V.length+V.length)%V.length+.1+.8*n)/997)}function ut(e,t,n,r,i,a=0,o=0){let s=t[n]-a,c=t[n+2]-o,l=Math.sin(t[n+3]),u=Math.cos(t[n+3]),{long:d,wide:f}=z(e,t[n+5]),p=d/2;for(let e of[-f/2,0,f/2])r[i++]=s+u*e-l*p,r[i++]=c+l*e+u*p,r[i++]=s+u*e+l*p,r[i++]=c+l*e-u*p}function W(e,t,n,r=0){let i=t[n],a=t[n+2],o=Math.cos(t[n+3]),s=Math.sin(t[n+3]),c=z(e,t[n+5]),l=c.wide/2+.2+r,u=c.long/2+.1+r;return(e,t,n,r)=>{let c=(e-i)*o+(t-a)*s,d=(t-a)*o-(e-i)*s,f=(n-i)*o+(r-a)*s,p=(r-a)*o-(n-i)*s;return Math.min(c,f)<=l&&Math.max(c,f)>=-l&&Math.min(d,p)<=u&&Math.max(d,p)>=-u&&Math.abs(c*p-d*f)<=l*Math.abs(p-d)+u*Math.abs(f-c)}}function G(e,t){let{cars:n,solid:r,fixed:i,kerb:a=0}=e,o=0,s=a;for(let e=0;e<n.length;e+=7)if(t(e))e<a&&(s-=7);else{if(o!==e){n.copyWithin(o,e,e+7);let t=i+e/7*12;r.copyWithin(i+o/7*12,t,t+12)}o+=7}o!==n.length&&(e.kerb=s,e.cars=n.subarray(0,o),e.solid=r.subarray(0,i+o/7*12))}function dt(e,t,n){let{cars:r,solid:i}=e;G(e,e=>{let a=n.get(r[e],r[e+2]);if(!a.length)return!1;let o=W(t,r,e);return a.some(e=>o(i[e],i[e+1],i[e+2],i[e+3]))})}function en(e,t){let{cars:n,solid:r,fixed:i,kerb:a=0}=e,o=[],s=(t,n)=>Math.max(e.x-t,e.z-n,t-e.x-e.size,n-e.z-e.size),c=e=>{let t=R(`us`,e,!0);return t===1||t===2?6:1<<t};for(let n=-1;n<=1;n++)for(let r=-1;r<=1;r++)if(n||r){let i=t(e.tx+n,e.ty+r);if(!i?.kerb)continue;for(let e=0;e<i.kerb;e+=7)s(i.cars[e],i.cars[e+2])<40&&o.push(i.cars[e],i.cars[e+2],c(i.cars[e+5]))}if(!o.length)return;let l=[];for(let e=0;e<a;e+=7){let t=-s(n[e],n[e+2]);t<40?l.push(e):t<80&&o.push(n[e],n[e+2],c(n[e+5]))}l.sort((e,t)=>s(n[t],n[t+2])-s(n[e],n[e+2]));let u=!1;for(let e of l){let t=n[e],a=n[e+2],s=n[e+5],l=0;for(let e=0;e<o.length;e+=3)(o[e]-t)**2+(o[e+1]-a)**2<1600&&(l|=o[e+2]);if(l&c(s)){let t=U.findIndex((e,t)=>!(l&1<<t));if(t<0){n[e+5]=-1,u=!0;continue}n[e+5]=lt(t,H(s),s),ut(`us`,n,e,r,i+e/7*12)}o.push(t,a,c(n[e+5]))}u&&G(e,e=>n[e+5]<0)}var tn=new URL(`ambulance-CKd2hQK-.webp`,import.meta.url).href,nn=new URL(`bus-DuL1hls4.webp`,import.meta.url).href,rn=new URL(`cars-Bpmio_tS.bin`,import.meta.url).href,an=new URL(`fire-B2TvZbL3.webp`,import.meta.url).href,on=new URL(`hatchback-CtOuBcZl.webp`,import.meta.url).href,sn=new URL(`offroad-UP-E5rBK.webp`,import.meta.url).href,cn=new URL(`pickup-Rtdl1Qjp.webp`,import.meta.url).href,ln=new URL(`saloon-BKw2HV7Y.webp`,import.meta.url).href,un=new URL(`truck-BXo7q2Af.webp`,import.meta.url).href,dn=Object.assign({"../assets/cars/ambulance.webp":tn,"../assets/cars/bus.webp":nn,"../assets/cars/cars.bin":rn,"../assets/cars/fire.webp":an,"../assets/cars/hatchback.webp":on,"../assets/cars/offroad.webp":sn,"../assets/cars/pickup.webp":cn,"../assets/cars/saloon.webp":ln,"../assets/cars/truck.webp":un}),K={value:new ne(.49,.263,.166)},q={value:new re(.2,.062)},er=`
// The same serial on both ends, even when the car moves to another batch.
vec3 registration_(vec2 q) {
  float x = (q.x - .055) * 8.2;
  float gap = step(3., x) * step(x, 3.3);
  if (x > 3.) x -= .3;
  int n = int(vWhich) * 19 + 13931, i = int(clamp(floor(x), 0., 6.));
  int divisor[7] = int[7](4000000, 200000, 10000, 1000, 100, 10, 1);
  int glyph = i < 3 ? 10 + (n / divisor[i]) % 20 : (n / divisor[i]) % 10;
  vec2 cell = vec2(float(glyph % 8), float(glyph / 8)), p = abs(q - .5);
  float y = (q.y - (uPanel.y > .07 ? .425 : .5)) / .72 + .5;
  float lod = clamp(log2(max(1., fwidth(q.y) * 68.)), 0., 3.);
  vec2 uv = (cell + vec2(fract(x), clamp(1. - y, .0, 1.))) * vec2(32., 52.);
  float ink = textureLod(uLetters, uv / 256., lod).a * (1. - gap) * step(0., x) * step(x, 7.) * step(abs(y - .5), .5);
  vec3 paper = mix(vec3(.76, .78, .75), vec3(.022, .044, .098), ink);
  if (uPanel.y > .07 && q.y > .7 && p.x < .33) {
    vec2 title = vec2((q.x - .17) / .66, (208. + (1. - q.y) * 160.) / 256.);
    paper = mix(paper, vec3(.42, .035, .022), textureLod(uLetters, title, lod).a);
  }
  float edge = min((.5 - p.x) * uPanel.x, (.5 - p.y) * uPanel.y);
  if (length((p - vec2(.29, .365)) * uPanel) < .002) paper = vec3(.12);
  return mix(vec3(.018), paper, smoothstep(.001, .0028, edge));
}
vec3 lxLamps(vec3 p, vec3 flat_, vec3 n);
/** What varnish mirrors: the sky as it is in that direction, the houses that really stand there, and the road. A bent sheet draws all of it out into long soft bands, so nothing in it is as small as a window.
 * other: light and roofs of the houses, see lxAcross. lamps: light of lamps and shops from there. */
vec3 gloss_(vec3 r, float dull, vec4 other, vec3 lamps) {
  float flat_ = length(r.xz) + 1e-3, high = r.y / flat_, a = atan(r.x, r.z) * 5.5, e = .07 + dull * .3; vec2 d = r.xz / flat_;
  float roof = other.a * (.75 + .5 * vnoise(d * 2.1 + 9.));
  vec3 there = mix(vec3(grey(other.rgb)), other.rgb, .45), sky = lxSkyAt(r, 1. + dull * 2.), front = there * mix(vec3(1.1, .97, .86), vec3(.9, .98, 1.08), vnoise(d * 3.4 + 21.)) * (.65 + .6 * vnoise(vec2(a * .8, high * 2.5)) * (1. - dull)), road = vec3(grey(there)) * vec3(.36, .36, .37);
  // Lamps and shops are one bright band low down.
  front += lamps * .5 * (1. - smoothstep(.05, .7, high)) * (.4 + .8 * vnoise(vec2(a * .7, 5.)));
  return mix(road, mix(front, sky, smoothstep(roof - e, roof + e, high)), smoothstep(-.02 - e, .01 + e, high)) + uSunColour * pow(max(dot(r, uSun), 0.), 1400.) * 22. * (1. - dull);
}
// A seat leans back. Work in that frame so all the cushions and posts share one reciprocal.
float box_(vec3 o, vec3 inv, vec3 r) {
  vec3 mid = -o * inv, half_ = abs(inv) * r, a = mid - half_, b = mid + half_;
  float t = max(0., max(a.x, max(a.y, a.z)));
  return t < min(b.x, min(b.y, b.z)) ? t : 30.;
}
float ball_(vec3 o, vec3 d, vec3 r) {
  vec3 p = o / r, q = d / r;
  float b = dot(p, q), a = dot(q, q), h = b * b - a * (dot(p, p) - 1.);
  return b < 0. && h > 0. ? (-b - sqrt(max(h, 0.))) / a : 30.;
}
// Light through the windscreen and side windows, with a little bounce up off the dash.
float shade_(vec3 n) {
  vec3 light = mix(vec3(vGo.x, uSun.y, vGo.w), vec3(.4, -.45, -.8), uNight);
  return .45 + .28 * n.y - .18 * n.z + .86 * max(dot(n, light), .0);
}
float soft_(vec2 p, vec2 r) {
  vec2 q = p / r;
  return 1. - smoothstep(.06, 1.4, dot(q, q));
}
// Work in the turning head's frame, in metres from the middle of the skull.
vec3 face_(vec3 p, vec3 n, vec3 flesh, float cut, float beard) {
  float x = abs(p.x), y = p.y, front = smoothstep(.006, .065, -p.z);
  vec3 skin = flesh, hair = mix(vec3(.012, .009, .008), vec3(.123, .076, .043), cut * cut * cut);
  float line = .031 - .57 * p.z - .038 * smoothstep(.05, .075, x) + p.x * (.32 - cut * .5);
  float fringe = smoothstep(line - .012, line, y + .014 * cut);
  fringe = max(fringe, smoothstep(-.025, -.008, p.z) * smoothstep(-.072, -.049, y + .05 * step(.74, cut)));
  float jaw = smoothstep(.055, .084, -y + .55 * x) * (1. - soft_(vec2(x, y + .063), vec2(.032, .018)));
  float moustache = soft_(vec2(x, y + .047 + .14 * x), vec2(.034, .008));
  skin = mix(skin, hair, max(fringe, smoothstep(.41, .96, beard) * max(jaw, .66 * moustache)));
  if (front > .0) {
    vec2 eye = vec2(x - .032, y + .003);
    float socket = soft_(eye, vec2(.026, .021)), lid = soft_(eye, vec2(.016, .0045));
    float brow = soft_(eye - vec2(.0, .016 - 12. * eye.x * eye.x), vec2(.022, .006));
    float lip = soft_(vec2(x, y + .061 - .12 * x), vec2(.026, .006));
    float bridge = soft_(vec2(x, y + .015), vec2(.011, .03));
    skin *= 1. + front * (.32 * bridge - .41 * socket - .51 * brow - .64 * lip);
    skin = mix(skin, skin * (.12 + .51 * smoothstep(.003, .012, abs(eye.x))), front * lid);
    skin *= 1. - .42 * soft_(vec2(x, y + .036), vec2(.016, .007));
  }
  float ear = soft_(vec2(p.z, y + .014), vec2(.018, .031));
  skin = mix(skin, flesh * (.65 + .44 * smoothstep(.0, .75, ear)), ear);
  return skin * shade_(n);
}
void driver_(vec3 a, vec3 d, float detail, inout float nearest, inout vec3 colour) {
  // One stable set of colours per car, independent of the lane or batch.
  vec4 style = fract(vWhich * vec4(.000173, .000331, .000479, .000719));
  vec3 skin = mix(vec3(.087, .034, .019), uSkin, style.x);
  vec3 shirt = style.w < .3 ? vec3(.093, .037, .03) : style.w < .6 ? vec3(.035, .043, .041) : vec3(.044, .075, .12);
  vec3 h = a - vec3(.0, .225, -.214), ray = d;
  mat2 rot = mat2(1.);
  if (detail > .0) {
    float turn = vFeel.z * .58 * detail;
    rot = mat2(cos(turn), -sin(turn), sin(turn), cos(turn));
    h.xz = rot * h.xz; ray.xz = rot * ray.xz;
  }
  vec3 skull = vec3(.085, .119, .105);
  // The jaw sits farther forward than the crown.
  vec3 q = vec3(h.xy, h.z - .24 * h.y), l = vec3(ray.xy, ray.z - .24 * ray.y);
  float t = ball_(q, l, skull);
  if (detail > .0) {
    vec3 nose = vec3(.0, -.017, -.103), r = vec3(.015, .024, .019);
    float tip = ball_(h - nose, ray, r);
    if (tip < min(t, nearest)) {
      vec3 n = normalize((h + ray * tip - nose) / (r * r)); n.xz = n.xz * rot;
      nearest = tip; colour = skin * shade_(n) * (.86 + .32 * n.y);
    }
  }
  if (t < nearest) {
    vec3 p = h + ray * t;
    nearest = t; colour = p.y + .55 * p.z > .01 ? vec3(.027, .019, .014) : skin;
    if (detail > .0) {
      vec3 n = (q + l * t) / (skull * skull); n.y -= .24 * n.z; n.xz = n.xz * rot;
      colour = mix(colour, face_(p, normalize(n), skin, style.y, style.z), detail);
    }
  }
  vec3 body = a - vec3(.0, -.153, -.17);
  t = ball_(body, d, vec3(.239, .29, .14));
  if (t < nearest) {
    nearest = t; colour = shirt;
    if (detail > .0) {
      vec3 p = body + d * t;
      // The belt comes over the shoulder nearest the door.
      float strap = abs(vGo.z * p.x - .76 * p.y + .085);
      colour = mix(vec3(.013, .015, .019), shirt, smoothstep(.024, .03, strap));
      colour *= shade_(normalize(p * vec3(.34, .23, 1.))) * (.36 + .64 * smoothstep(.055, .14, length(p.xz)));
    }
  }
  if (detail > .0) {
    t = ball_(a - vec3(.0, .116, -.19), d, vec3(.06, .086, .06));
    if (t < nearest) { nearest = t; colour = skin * .39; }
  }
  // Bent sleeves rise from the elbows to the wheel. The thumb wraps inside the rim.
  vec3 sleeve = vec3(d.x, d.y + .355 * d.z, d.z);
  for (int j = -1; j <= 1; j += 2) {
    float side = float(j);
    if (detail > .0) {
      vec3 shoulder = a - vec3(.18 * side, -.05, -.211);
      t = ball_(shoulder, d, vec3(.071, .149, .09));
      if (t < nearest) {
        vec3 p = shoulder + t * d;
        nearest = t; colour = shirt * shade_(normalize(p * vec3(1., .23, .62))) * (.6 + .4 * smoothstep(-.05, .08, p.y));
      }
    }
    vec3 arm = a - vec3(.186 * side, -.008, -.385);
    arm.y += .355 * arm.z;
    t = ball_(arm, sleeve, vec3(.06, .058, .211));
    if (t < nearest) {
      nearest = t; colour = shirt;
      if (detail > .0) {
        vec3 p = arm + sleeve * t;
        colour *= shade_(normalize(vec3(p.xy, .08 * p.z))) * (.55 + .45 * smoothstep(-.174, -.155, p.z));
      }
    }
    vec3 hand = a - vec3(.166 * side, .063, -.602);
    t = ball_(hand, d, vec3(.034, .047, .06));
    if (t < nearest) {
      nearest = t; colour = skin;
      if (detail > .0) {
        vec3 p = hand + d * t;
        colour *= shade_(normalize(p * vec3(1., .6, .41)));
        colour *= 1. - .24 * smoothstep(.0, .032, -p.z) * smoothstep(.2, .9, cos(355. * (p.y - side * p.x * .33)));
      }
    }
    if (detail > .0) {
      vec3 thumb = hand - vec3(-.03 * side, -.008, .018);
      t = ball_(thumb, d, vec3(.022, .014, .028));
      if (t < nearest) { nearest = t; colour = skin * shade_(normalize((thumb + d * t) * vec3(.45, 1., .25))); }
    }
  }
  float den = d.z - d.y * .38;
  if (abs(den) > .001) {
    float wheel = (-.635 - a.z + a.y * .38) / den;
    vec2 p = a.xy + wheel * d.xy;
    float rim = abs(length(p) - .175);
    if (wheel > 0. && wheel < nearest && (rim < .017 || (abs(p.x) < .174 && abs(p.y) < .022) || length(p) < .077)) {
      float pad = 1. - smoothstep(.052, .076, length(p));
      nearest = wheel; colour = vec3(.009 + .024 * (1. - smoothstep(.0, .017, rim)) + .013 * pad + .06 * max(.0, p.y));
    }
  }
}
/** The nearest upholstery stops the ray. Only the far windows let the street through. */
vec3 cabin_(vec3 o, vec3 d, float detail, out float through) {
  vec3 dir = vec3(d.xy, d.z - .2 * d.y), inv = (step(0., dir) * 2. - 1.) / max(abs(dir), vec3(.00001));
  float nearest = 30., cloth = .0, span = uCab.w - uCab.z, front = uCab.z + min(1.34, span * .53);
  // The back bench sits lower. A short cab has just one row.
  for (int i = 0; i < 4; i++) {
    bool rear = i >= 2;
    if (rear && span < 1.9) break;
    vec3 q = o - vec3((i & 1) == 0 ? -.5 * uCabX : .5 * uCabX, uCab.x - (rear ? .105 : .0), rear ? min(uCab.w - .2, front + .97) : front);
    q.z -= .2 * q.y;
    if (box_(q, inv, vec3(.236, .305, .068)) >= nearest) continue;
    float t = box_(q + vec3(.0, .08, .0), inv, vec3(.236, .224, .068));
    if (t < nearest) {
      vec3 p = q + dir * t;
      // Round the shoulder only. The foot of the seat continues below the sill.
      float side = abs(p.x);
      if (side + p.y < .343 + .045 * abs(dir.x)) {
        nearest = t; cloth = .023 + .024 * smoothstep(.075, .155, p.y);
        if (detail > .0) {
          float bolster = smoothstep(.14, .17, side) - smoothstep(.18, .236, side);
          float seam = 1. - smoothstep(.0, .008, abs(side - .144));
          cloth *= 1. + detail * (.58 * bolster - .45 * seam - .52 * smoothstep(.19, .236, side) - .58 * smoothstep(.01, .25, -p.y));
        }
      }
    }
    // A shallow pad on two steel rods, with 45 mm of air below it.
    vec3 h = q - vec3(.0, .244, .0);
    t = box_(h, inv, vec3(.139, .055, .052));
    if (t < nearest) {
      vec3 p = h + dir * t;
      if (abs(p.x) + abs(p.y) < .18 + .018 * abs(dir.x) && abs(p.z) + abs(p.y) < .095 + .018 * abs(dir.z)) {
        nearest = t; cloth = (.018 + .045 * smoothstep(-.05, .058, p.y)) * (1. - .48 * smoothstep(.10, .14, abs(p.x)));
      }
    }
    for (int j = -1; j <= 1; j += 2) {
      t = box_(q - vec3(float(j) * .073, .166, .0), inv, vec3(.007, .024, .007));
      if (t < nearest) { nearest = t; cloth = .115; }
    }
  }
  through = 0.;
  vec3 colour = vec3(.72, .83, .98) * cloth * max(.42, 1. - .24 * nearest);
  if (detail > .0) {
    // Top and rolled lip of the dash, just beyond the wheel.
    vec3 dash = o - vec3(.0, uCab.x - .13, front - 1.07);
    float t = box_(dash, vec3(inv.xy, (d.z < .0 ? -1. : 1.) / max(abs(d.z), .00001)), vec3(uCabX, .15, .34));
    if (t < nearest) {
      vec3 p = dash + d * t;
      float lip = 1. - smoothstep(.0, .026, abs(p.z - .317));
      float vent = smoothstep(.024, .029, abs(p.z + .06)) + smoothstep(.58, .64, abs(p.x));
      float light = smoothstep(.124, .151, p.y) * smoothstep(-.42, .3, p.z) + .45 * lip;
      nearest = t; colour = vec3(.024, .029, .036) * (.34 + light) * (.51 + .49 * min(1., vent));
    }
  }
  if (abs(vGo.z) > .5) {
    vec3 a = o - vec3(vGo.z * .5 * uCabX, uCab.x, front);
    if (box_(vec3(a.xy, a.z - .2 * a.y + .35), inv, vec3(.25, .35, .4)) < nearest)
      driver_(a, d, detail, nearest, colour);
  }
  if (nearest < 30.) return colour;
  float t = (sign(d.x) * uCabX - o.x) * inv.x;
  vec3 e = o + t * d;
  float y = e.y - uCab.x, deep = e.z - uCab.z;
  // Sill, pillars and the rake of the windscreen on the other side.
  if (o.x * d.x < 0. && t > .2 && y > .024 && e.y < uCab.y - .042 && deep > .18 + y * 1.45 && deep < span - .22 - y * .7 && abs(e.z - front - .18 + y * .14) > .067) through = .27 * smoothstep(.24, .85, abs(d.x));
  if (uTrim > .5 && abs(d.z) > .45) {
    float farZ = d.z < 0. ? uCab.z + .49 : uCab.w - .32;
    vec3 end = o + d * ((farZ - o.z) / d.z);
    if ((farZ - o.z) * d.z > .4 && abs(end.x) < .75 * uCabX && end.y > uCab.x + .06 && end.y < uCab.y - .08) through = .21 * smoothstep(.45, .9, abs(d.z));
  }
  float trim = .44 + .52 * smoothstep(-.12, .045, y);
  if (detail > .0 && t > .0 && deep > .0 && deep < span) {
    float rail = 1. - smoothstep(.0, .03, abs(y + .023));
    float latch = soft_(vec2(abs(e.z - front) - .49, y + .105), vec2(.094, .019));
    trim += detail * (.9 * rail + 2.4 * latch);
  }
  return vec3(.018, .022, .029) * trim;
}`,J={value:null},Y=``;function tr(){let e=document.createElement(`canvas`);e.width=e.height=256;let t=e.getContext(`2d`);t.textAlign=`center`,t.textBaseline=`middle`,t.font=`bold 48px sans-serif`,[...`0123456789BCDFGHJKLMNPRSTVWXYZ`].forEach((e,n)=>t.fillText(e,n%8*32+16,(n>>3)*52+28,26)),t.font=`bold 35px sans-serif`,t.fillText(Y,128,234,246);let n=new b(e);n.flipY=!1,J.value?.dispose(),J.value=n}var nr={value:Array.from({length:6},()=>new k)};function rr(e,t,n){oe.includes(t)?K.value.set(.185,.078,.042):K.value.set(.49,.263,.166),Y!==n&&(Y=n,J.value&&tr()),n||[`us`,`ca`,`mx`,`jp`].includes(t)?q.value.set(.1525,.07625):q.value.set(.2,.062),e.slice(0,6).forEach((e,t)=>{let n=new g(e.two??0);nr.value[t].set(n.r,n.g,n.b,e.where?[`doors`,`roof`,`stripe`].indexOf(e.where)+1:0)})}function ir(i,a,o){let[s,l,u,d,f]=i.cabin,p=a[1],m=(i.long*p/2).toFixed(4),h=i.id===`hatchback`?new k(.125,.94,1.03,1):i.id===`saloon`?new k(-.03,.85,1.03,.9):new k(0,-1,0,-1),g=new k;X[i.id]&&g.fromArray(X[i.id],6).multiply(new k(a[0],p,a[0],p));let _={uMirror:{value:g},uPickup:{value:+(i.id===`pickup`)},uLetters:J,uPanel:q,uSkin:K,uAlong:{value:p},uPull:{value:h.multiplyScalar(p)},uPic:{value:o},uCab:{value:new k(s*p,l*p,u*p,d*p)},uCabX:{value:f*a[0]},uHalf:{value:+m},uTrim:{value:+(i.high<2.2)},uTwo:nr,uTrack:{value:.42*Math.min(i.wide,2.3)*a[0]},...t};return c(e(new T({envMapIntensity:.9})),`car`,[n+` uniform vec3 uSun; uniform vec2 uPanel; uniform float uAlong, uTrack; attribute float part; attribute vec2 hub; attribute vec4 go; attribute vec4 feel; varying vec4 vFeel; varying float vPart, vCab, vMirror, vAir; flat varying float vWhich; varying vec3 vAt, vRay; varying vec4 vGo; varying vec2 vPic;`,`
    vMirror = part == 0. && hub.x != 0. ? normal.z : 0.;
    vAir = go.w; vPart = part; vAt = position; vPic = uv; vCab = floor((go.z + 2.) / 4.);
    // Keep the sun direction in car space beside the brake and driver.
    vGo = vec4(dot(instanceMatrix[0].xyz, uSun), go.y, go.z - 4. * vCab, dot(instanceMatrix[2].xyz, uSun)); vWhich = floor(feel.w * .25 + .5);
    if (part > 1.5 && part < 3.5) { float a = vGo.z == 0. ? go.x : -go.x / max(hub.x, .2), c = cos(a), s_ = sin(a); vec2 q = position.yz - hub; transformed.yz = hub + vec2(q.x * c - q.y * s_, q.x * s_ + q.y * c);
      // Parked wheels use the steering channel for suspension travel, in world metres.
      if (vGo.z == 0.) transformed -= vec3(instanceMatrix[0].y, instanceMatrix[1].y, instanceMatrix[2].y) * (sign(position.x * hub.y) * feel.z);
      else if (hub.y < 0. && abs(feel.z) > .002) { vec2 o = vec2(sign(position.x) * uTrack, hub.y), w = transformed.xz - o; float k = cos(feel.z), m_ = sin(feel.z); transformed.xz = o + vec2(w.x * k - w.y * m_, w.x * m_ + w.y * k); } }
    else {
      if (part == 0. && hub.x != 0.) {
        // The glass has its own plane, even where the casing curves away.
        vec3 n = vMirror > .35 ? vec3(-.28 * sign(hub.x), .0, 1.) : normal;
        if (vGo.z == 0.) {
          float s = sign(hub.x) * .94;
          mat2 fold = mat2(.342, s, -s, .342);
          transformed.xz = hub + fold * (position.xz - hub);
          n.xz = fold * n.xz;
        }
        vNormal = normalize(normalMatrix * mat3(instanceMatrix) * n);
      }
      if (part == 4. || part == 6.) {
        transformed.x = sign(position.x) * uPanel.x;
        transformed.yz += hub * (uPanel.y / (.07625 * uAlong) - 1.);
      }
      transformed.y += (position.z * feel.x - position.x * feel.y) * smoothstep(.15, .5, position.y); transformed.x += feel.y * (position.y - .4);
    }
    vFeel = vec4(feel.xyz, feel.w - 4. * vWhich);
    vRay = position - (inverse(modelMatrix * instanceMatrix) * vec4(cameraPosition, 1.)).xyz; ${r}`],[`varying vec4 vFeel; varying float vPart, vCab, vMirror, vAir; flat varying float vWhich; uniform vec4 uTwo[6]; varying vec3 vAt, vRay; varying vec4 vGo; varying vec2 vPic; uniform sampler2D uPic, uLetters; uniform vec2 uPanel; uniform vec3 uSkin; uniform vec4 uCab, uPull, uMirror; uniform float uCabX, uHalf, uTrim, uPickup;
${er}`,`
    float sRough = .5, sMetal = 0., pane = 0., lack = 0., part = floor(vPart + .5), away = length(vViewPosition); vec3 sGlow = vec3(0.); vec4 t = texture2D(uPic, vPic); vec3 c = t.rgb;
    float mirror = 0.; vec2 glass = vec2(0.);
    float near_ = 1. - smoothstep(3., 4., away), through = 0.;
    // Width of a pixel in normalized device coordinates, before any discard.
    float pixel_ = dFdx(vNow.x * gl_FragCoord.w);
    vec2 picStep = fwidth(vPic) * vec2(1280., 1024.);
    // Both pickup lenses have their own island on the sheet. The cover stays put as the bowls behind it shift.
    bool pickup = uPickup > .5 && away < 70.;
    vec2 lens = vec2(826. - vPic.y * 1024., 1004. - vPic.x * 1280.);
    if (pickup && part < .5 && vAt.z < -2.2 && all(greaterThan(lens, vec2(-4.))) && all(lessThan(lens, vec2(101., 79.)))) {
      vec3 ray = normalize(vRay);
      vec2 tilt = vec2(.83 * ray.x * sign(vAt.x) + .55 * ray.z, .95 * ray.y + .31 * ray.z);
      vec2 q = lens + tilt * 5.;
      vec2 bowl = q.x < 37. ? (q - vec2(19., 45.)) / 17. : (q - vec2(52., 45.)) / 14.;
      float r = length(bowl), rim = 1. - smoothstep(.96, 1.06, r), core = 1. - smoothstep(.27, .39, r);
      float strip = (1. - smoothstep(5., 6., abs(q.y - 13.))) * (1. - smoothstep(12., 14., abs(q.x - 17.)));
      float amber = smoothstep(67., 70., lens.x), glint = 1. - smoothstep(.0, .45, length(bowl - tilt * .72 + vec2(.0, .31)));
      float silver = .19 + .4 * abs(bowl.y) + glint * .75 + .07 * cos(28. * r);
      c = mix(vec3(.048, .053, .062), vec3(.9, .94, 1.) * silver, rim);
      c = mix(c, vec3(.35, .38, .42), max(strip, core));
      c = mix(c, vec3(.73, .21, .026) * (.83 + .14 * cos(lens.x * 2.4)), amber);
      float on = step(.5, abs(vGo.z)), flash = step(.5, sign(vAt.x) * vFeel.w) * step(.45, fract(uTime * 1.4 + vWhich / 4194304.));
      sGlow = on * (vec3(1., .95, .86) * (core + .28 * rim + .16 * strip) * (1. - amber) * (1. + uNight * 5.) + vec3(1., .26, .018) * amber * (.22 * uNight + 3. * flash));
      sRough = .105; sMetal = .32 * rim; lack = 1.;
    } else if (part < 1.5) {
      lack = smoothstep(.53, .72, t.a); pane = part > .5 ? 1. : 1. - smoothstep(.12, .4, t.a);
      // The bus windscreen reaches below the side windows. Leave the lenses lower down alone.
      if (near_ > 0. && part < .5 && t.a < .5 && vAt.y > min(uCab.x - .1, 1.25)) {
        // Smooth the steps before cutting a fine edge against the rubber. Phones start one level smaller.
        float mask_ = textureLod(uPic, vPic, textureSize(uPic, 0).x > 640 ? 1.75 : .75).a;
        float w = clamp(.11 * max(picStep.x, picStep.y), .01, .14);
        pane = mix(pane, 1. - smoothstep(.26 - w, .26 + w, mask_), near_);
      }
      vec3 coat = vColor.rgb;
      if (vCab > .5) { // a taxi in two colours
        vec4 two = uTwo[int(vCab + .5) - 1]; float side = step(uCabX * .8, abs(vAt.x)), belt = uCab.x - .05, deep = uCab.w - uCab.z;
        float there = two.w < .5 ? 0. : two.w < 1.5 ? side * step(vAt.y, belt) * step(.3, vAt.y) * step(uCab.z + .2 * deep, vAt.z) * step(vAt.z, uCab.w - .16 * deep) : two.w < 2.5 ? smoothstep(-.01, .01, vAt.y - mix(uCab.x, uCab.y, .72)) : side * step(abs(vAt.y - belt + .22), .075);
        coat = mix(coat, two.rgb, there);
      }
      c = mix(c, c * coat * 1.04, lack); sRough = mix(.42, .34, lack); sMetal = lack * mix(.45, .08, smoothstep(.12, .5, grey(coat))); { float edge_ = 1. - abs(dot(normalize(vNormal), normalize(vViewPosition))), sparkle = away < 7. ? h21(floor(vAt.xy * 900.) + floor(vAt.z * 900.) * 7.) : .5; c *= 1. - lack * (.45 * edge_ - .1 * (sparkle - .5) * (1. - smoothstep(2., 7., away))); }
      c = mix(c, vec3(.018), uTrim * (1. - lack) * smoothstep(uCab.x - .09, uCab.x - .05, vAt.y));
      // The recess stays in the door. The pull stands 22 mm proud of it.
      if (uPull.y > 0. && away < 24. && abs(vAt.x) > .88 * uCabX) {
        vec2 q = vAt.zy - (vAt.z < .55 ? uPull.xy : uPull.zw);
        if (abs(q.y) < .085 && abs(q.x) < .16) {
          float w = .001 + away * .00065, hollow = length(q * vec2(.54, 1.) + vec2(0., .006));
          float shade = 1. - smoothstep(.042 - w, .042 + w, hollow);
          c = mix(c, c * (.21 - 2. * q.y) + .009, shade);
          vec2 h = q - vRay.zy * (.022 / max(abs(vRay.x), max(.01, .45 * away)));
          float bar = length(vec2(max(abs(h.x) - .075, 0.), h.y)) - .016;
          float trim = 1. - smoothstep(-w, w, abs(h.y - .009) - .003);
          c = mix(c, vec3(.009), 1. - smoothstep(.003 - w, .003 + w, bar));
          c = mix(c, coat * (.47 + 12. * h.y) + vec3(.053 + .39 * trim), 1. - smoothstep(-w, w, bar));
          lack *= 1. - .8 * shade * smoothstep(.0, .007, bar);
        }
      }
      // Dust from the road, low down.
      float mud = (1. - smoothstep(.14, .42, vAt.y)) * (.35 + .65 * vnoise(vAt.zy * 7. + vAt.x)) * (1. - pane); c = mix(c, vec3(.13, .12, .105), mud * .32); sRough += mud * .35; float shine = 1. - mud * .7;
      float end = uHalf - abs(vAt.z);
      if (lack < .3 && pane < .3 && end < 1.1 && (!pickup || vAt.z > 0.)) {
        float red = smoothstep(.22, .4, t.r) * smoothstep(2.2, 3.4, t.r / (max(t.g, t.b) + .02)), white = smoothstep(.35, .6, min(t.r, min(t.g, t.b)));
        // Whoever drives has the lamps on, dimly by day.
        float on = step(.5, abs(vGo.z)); if (vAt.z > 0.) sGlow += c * red * (.05 + on * (.3 + uNight * 4.5) + vGo.y * 3.6); else if (vAt.y > .42 && vAt.y < 1.25 && abs(vAt.x) > uCabX * .45) sGlow += vec3(1., .95, .86) * white * on * (.9 + uNight * 4.);
        if (abs(vFeel.w) > .5) sGlow = mix(sGlow, vec3(3.2, .95, .04), max(red, white) * step(uCabX * .62, vAt.x * vFeel.w) * step(.45, fract(uTime * 1.4 + vWhich / 4194304.)));
        shine = max(shine, .8 * max(red, white)); sRough = mix(sRough, .14, max(red, white));
      }
      // Only the rear face of the hinged casing. Cut a soft gasket inside the rim.
      if (vMirror > .5 && away < 9.) {
        glass = (vec2(abs(vAt.x), vAt.y) - uMirror.xy) / uMirror.zw;
        float edge = length(max(abs(glass) - vec2(.66, .56), .0) * vec2(1.34, 1.));
        edge = max(edge, glass.y + .42 * glass.x - .64);
        float w = .018 + away * .014;
        mirror = (1. - smoothstep(.41 - w, .41 + w, edge)) * (1. - smoothstep(6., 9., away));
        c = vec3(.009); pane = lack = 0.; sMetal = mirror; sRough = .37 - .28 * mirror;
      }
      if (pane > .01) {
        vec3 inside_ = vec3(.016, .018, .02);
        if (away < 26.) {
          float fade = 1. - smoothstep(18., 26., away);
          float detail = 1. - smoothstep(6., 9., away);
          vec3 room = cabin_(vAt, normalize(vRay), detail, through);
          sGlow += room * vec3(.043, .059, .082) * (uNight * detail * pane);
          through *= fade;
          inside_ = mix(inside_, room * vec3(.62, .68, .66), fade);
        }
        c = mix(c, inside_, pane);
      }
      sRough = mix(sRough, .05, pane); sMetal *= 1. - pane; lack = max(lack, .25) * shine * (1. - pane);
    } else if (part < 2.5) {
      c = vec3(.017) * (.8 + .4 * vnoise(vec2(atan(vAt.y, vAt.z) * 9., vAt.x * 60.))); sRough = .88;
      if (vPic.y == 0. && vPic.x < .595) {
        float disc = step(.22, vPic.x) * step(vPic.x, .51);
        c = mix(vec3(.012), vec3(.072, .065, .058), disc); sMetal = .65; sRough = .62 - .25 * disc;
      }
    }
    else if (part < 3.5) { sRough = .32; sMetal = .75; c = c * 1.15; }
    else if (part > 4.5) { c = vec3(.012); sRough = .95; }
    else { c = registration_(vPic); sRough = .45; }
    diffuseColor.rgb = c;`,`if (lack + pane + mirror > .01) {
    vec3 vw = normalize(vViewPosition), rw = normalize((vec4(reflect(-vw, normal), 0.) * viewMatrix).xyz);
    vec3 at_ = cameraPosition + (vec4(-vViewPosition, 0.) * viewMatrix).xyz, nw = normalize((vec4(normal, 0.) * viewMatrix).xyz);
    // The convex wing mirror takes in a wider angle, including the street below the horizon.
    if (mirror > .0) {
      rw.xz += vec2(rw.z, -rw.x) * (.39 * sign(vAt.x) * glass.x);
      rw = normalize(vec3(rw.x, .16 + .45 * glass.y + .18 * rw.y, rw.z));
    }
    vec4 other = lxAcross(at_, nw, rw);
    if (mirror > .0) {
      other.a = min(.32, other.a);
      other.rgb += (uLow + .23 * uSunColour + .045) * (.19 * (1. - smoothstep(-.1, .0, rw.y)));
    }
    vec3 mi = gloss_(rw, clamp(away / 90., 0., .8), other, lxLamps(at_, nw, normalize(vec3(rw.x, .15, rw.z))));
    float to = 1. - max(dot(vw, normal), 0.);
    sGlow += mix(mi, vec3(grey(mi)), .25 * pane) * (mix(lack * mix(.075, .95, pow(to, 3.6)), mix(.08, .95, pow(to, 3.6)), pane) + .76 * mirror);
  }`],e=>e.replace(`#include <opaque_fragment>`,`
    // The other pixels belong to the simple body above the street.
    if (vAir > sift_()) discard;
    // Wait for snow, lamp glints and the sky. Only rays that cleared the seats and far frame can open.
    if (away >= 4.) { if (through * pane > sift_()) discard; }
    else if (through > 0.) {
      float glare_ = grey(sGlow + totalSpecular) * mix(1., 2.5, uNight);
      float clear_ = smoothstep(.14, .22, dot(geometryNormal, geometryViewDir)) * (1. - smoothstep(.2, .27, glare_));
      // By day a sloping pane mirrors the sky. It would open only in ragged spots between the clouds.
      clear_ *= 1. - (1. - uNight) * smoothstep(.4, .6, (vec4(geometryNormal, 0.) * viewMatrix).y);
      float cut_ = pane * mix(clear_, through, smoothstep(3.6, 4., away));
      if (cut_ >= 1.) discard;
      if (cut_ > 0.) {
        // Use Steady's horizontal jitter in pixels. Scramble the diagonal bands a little.
        float jitter_ = projectionMatrix[2].x / max(pixel_, 1e-6);
        float grain_ = fract(dot(gl_FragCoord.xy, vec2(.06711056, .00583715)));
        if (cut_ > fract(52.9829189 * grain_ + .32 * h21(gl_FragCoord.xy) + jitter_)) discard;
      }
    }
    #include <opaque_fragment>`),_)}var X={saloon:[.85,-.84,448,44,758,322,.876,1.021,.111,.054],hatchback:[.88,-.6,10,769,185,851,.967,1.026,.089,.058],pickup:[1.01,-1.09,62,211,213,510,1.115,1.38,.116,.086],offroad:[1.07,-.9,897,156,1019,251,1.147,1.565,.101,.049]},Z=u(async()=>{let{head:e,view:t}=await o(dn[`../assets/cars/cars.bin`]),n=l(),r=new Map(await Promise.all(e.cars.map(async e=>[e.id,{p:e,pic:await s(dn[`../assets/cars/${e.id}.webp`],n?[480,384]:void 0)}])));return tr(),I.map(({body:e,size:[n,i]})=>{let{p:a,pic:o}=r.get(e);return{shapes:a.lods.map(r=>{let o=new A,s=Float32Array.from(t(Int8Array,r.nor),(e,t)=>e/(t%3?i:n));if(o.setAttribute(`position`,new O(Float32Array.from(t(Int16Array,r.pos),(e,t)=>e/4e3*(t%3?i:n)),3)),o.setAttribute(`normal`,new O(s,3)),o.normalizeNormals(),o.setAttribute(`uv`,new O(t(Uint16Array,r.uv),2,!0)),o.setAttribute(`part`,new O(Float32Array.from(t(Uint8Array,r.part)),1)),o.setAttribute(`hub`,new O(Float32Array.from(t(Int16Array,r.hub),e=>e/4e3*i),2)),X[e]&&r!==a.lods[2]){let[t,r,a,s,c,l]=X[e],{position:u,part:d,uv:f,hub:p}=o.attributes;for(let e=0;e<u.count;e++){if(d.getX(e)||u.getY(e)<.85*i)continue;let o=f.getX(e)*1280,m=f.getY(e)*1024;o>a&&o<c&&m>s&&m<l&&p.setXY(e,Math.sign(u.getX(e))*t*n,r*i)}}return o.setIndex(new O(t(Uint16Array,r.index),1))}),look:ir(a,[n,i],o),roof:[a.cabin[1]*i,((a.cabin[2]+a.cabin[3])/2-.15)*i]}})},se.cars>0);function ar(){let e=document.createElement(`canvas`),t=e.getContext(`2d`);e.width=128,e.height=48,t.fillStyle=`#fff`,t.fillRect(0,0,128,48),t.fillStyle=`#15171a`,t.font=`700 38px "Overpass Variable", sans-serif`,t.textAlign=`center`,t.textBaseline=`middle`,t.fillText(`TAXI`,64,27,112);let n=new b(e),r=new te(.46,.16,.17).translate(0,.1,0),i=r.attributes.uv;n.colorSpace=S,n.anisotropy=4;for(let e=0;e<16;e++)i.setXY(e,.02,.02);return[r,d(new T({map:n,color:0xffe9b0,emissiveMap:n,emissive:0xffd98a,roughness:.4}))]}var or=(e,t,n,r,i,a,o,s,c=j(n*10,i*10,e))=>({kind:e,seed:c,colour:t,x:n,y:r,z:i,yaw:a,pitch:o,roll:s,rolled:0,brake:0,driver:0,taxi:0,dip:0,lean:0,steer:0,blink:0}),Q=class extends f{rest;feel;go;constructor(e,t,n,r=0){super(e,t,n,!1,!0,void 0,!0),this.rest=r;let i=()=>new ae(new Float32Array(n*4),4).setUsage(w);e.setAttribute(`go`,this.go=i()),e.setAttribute(`feel`,this.feel=i())}put(e,t=0){let n=this.add(e.x,e.y,e.z,e.yaw,e.pitch,1,e.roll);return this.tint(n,e.colour),this.go.setXYZW(n,e.driver?e.rolled:this.rest,e.brake,e.driver+4*e.taxi,t),this.feel.setXYZW(n,e.dip,e.lean,e.travel??e.steer,4*Math.floor(e.seed*4194304)+e.blink),this.follow(n,e.who??null,e.yaw),n}done(){super.done(),this.n&&(p(this.go,this.n),p(this.feel,this.n))}};function sr(){let i=[],o=[],s=(e,t,n,r,a)=>{let s=(e,t,n)=>[[-e,t,-n],[-e,t,n],[e,t,n],[e,t,-n]],c=s(n,e,r),l=s(n-a*.5,t,r-a),u=(...e)=>{let t=i.length/3;i.push(...e.flat()),o.push(t,t+1,t+2,t,t+2,t+3)};u(...l);for(let e=0;e<4;e++){let t=(e+1)%4;u(c[e],c[t],l[t],l[e])}};s(.02,.64,.52,.515,.055),s(.64,1,.45,.34,.12);let c=new A().setIndex(o);c.setAttribute(`position`,new ee(i,3)),c.computeVertexNormals();let l={value:1},u=e(new h({alphaToCoverage:!0}));u.onBeforeCompile=e=>{Object.assign(e.uniforms,t,{uHeight:l,uSnow:a.snow}),e.vertexShader=e.vertexShader.replace(`#include <common>`,`#include <common>
      ${n} attribute vec3 cab; uniform float uHeight, uSnow;`).replace(`#include <begin_vertex>`,`#include <begin_vertex>
      bool glass = normal.y < .99 && normal.y > .1;
      if (glass || position.y > .64) transformed.z += cab.y;
      vec3 coat = glass ? vec3(.045, .059, .08) : vColor.rgb * smoothstep(.0, .55, position.y);
      float cap = normal.y > .99 ? .82 : glass && cab.z == 0. ? .35 : 0.;
      vColor.rgb = uSnow > 0. ? mix(coat, vec3(.71, .8, .94), cap) : coat;
      // Length and width in the finished picture, including the angle of view.
      mat4 car = modelViewMatrix * instanceMatrix;
      float depth = max(1., -car[3].z);
      vec2 offset = car[3].xy / depth;
      float span = max(length(car[0].xy + offset * car[0].z), length(car[2].xy + offset * car[2].z));
      float pixels = .5 * uHeight * projectionMatrix[1][1] * span / depth;
      vColor.a = cab.x * smoothstep(1., 2., pixels);
      ${r}`)};let d=new f(c,u,3072,!1,!0,`cab`,!0);return d.mesh.onBeforeRender=e=>{l.value=e.domElement.height},d}var $=400,cr=class{group;eye;street;parked=[];moving=[];rack;air;rows=[];dark=[];under=new m(140);cabs;roofs=[];cancel;closest=24;get ready(){return this.rows.length>0}spread=0;constructor(t,n,r,i,a=!1){this.group=t,this.eye=n,this.street=r,a&&(this.rack=nt(),t.add(this.rack.mesh)),this.cabs=new f(...ar(),60,!1,!1,void 0,!0),this.group.add(this.under.mesh,this.cabs.mesh),this.cancel=Z(n=>{this.rows=n.map(t=>{let n=a?t.look.clone():t.look;return a&&(e(n).onBeforeCompile=t.look.onBeforeCompile,n.customProgramCacheKey=t.look.customProgramCacheKey,N(n,`car`)),t.shapes.map((e,t)=>new Q(e.clone(),n,[20,90,260][t],[0,Math.PI/18,Math.PI/6][t]))}),this.air=sr(),t.add(this.air.mesh),this.roofs=n.map(e=>e.roof),this.dark=n.map(e=>{let t=new f(e.shapes[2].clone(),new _,60,!0);return t.mesh.layers.set(31),t});for(let e of[...this.rows.flat(),...this.dark])e.done(),t.add(e.mesh);i?.()})}reach(e,t){return this.spread=M(25,95,e),this.spread?$+t+10:this.street}show(){let{eye:e,rows:t,air:n}=this;if(!n)return;n.n=0;for(let e of[...t.flat(),...this.dark,this.under,this.cabs])e.n=0;this.rack&&(this.rack.n=0);let r=0;for(let i of[this.moving,this.parked])for(let a of i){let o=a.x-e.at.x,s=a.z-e.at.z,c=Math.sqrt(o*o+s*s),{long:l,wide:u}=I[a.kind];if(c<48&&!this.dark[a.kind].full&&this.dark[a.kind].add(a.x,a.y,a.z,a.yaw,a.pitch,1,a.roll),!e.in(a.x,a.y+1,a.z,l*.6))continue;let d=e.at.y-a.y,f=M(115,150,d),p=f;if(this.spread&&i===this.parked&&c>this.street){if(c>=$||n.full)continue;let e=M(this.street,this.street+32*this.spread,c);f+=(1-f)*e,p+=(this.spread*M($,280,c)-p)*e}if(f&&!n.full){let[e,t]=this.roofs[a.kind],r=n.add(a.x,a.y,a.z,a.yaw,a.pitch,u,a.roll,e/u),i=n.mesh.instanceMatrix.array;for(let e=r*16+8;e<r*16+11;e++)i[e]*=l/u;if(n.tint(r,a.colour),n.own.setXYZ(r,p,a.kind<5?t/l:0,a.driver),f===1){n.follow(r,a.who??null,a.yaw);continue}}else f=0;let m=d>40?Math.hypot(c,d-40):c,h=m<this.closest?0:m<75?1:2,g=t[a.kind],_=g[h].full?g[2]:g[h];if(_.full)continue;h||r++;let v=_.put(a,f);if(f){let e=_.drift.array,t=v*4;n.drift.setXYZW(n.n-1,e[t],e[t+1],e[t+2],e[t+3])}c<90&&this.under.put(u*1.3,l*1.1,.72*(1-f),a.x,a.y,a.z,a.yaw,a.pitch,a.roll);let y=a.taxi?this.cabs:this.rack&&!a.who&&a.kind!==3&&c<85&&a.seed*421%1<.22?this.rack:null;if(!y||y.full)continue;let b=_.mesh.instanceMatrix.array,x=v*16,[S,C]=this.roofs[a.kind];y.add(a.x+b[x+4]*S+b[x+8]*C,a.y+b[x+5]*S+b[x+9]*C,a.z+b[x+6]*S+b[x+10]*C,a.yaw,a.pitch,1-f,a.roll)}this.closest=Math.max(8,Math.min(22,this.closest+(r>7?-.4:.2)));for(let e of[...t.flat(),...this.dark,this.under,this.cabs])e.done();n.done(),n.mesh.visible=!0,this.rack?.done(),this.cabs.mesh.material.emissiveIntensity=.2+a.night.value*1.6}close(){if(this.cancel(),this.air){let e=this.air.mesh;e.removeFromParent(),e.geometry.dispose(),e.material.dispose(),e.dispose()}if(this.rack){let e=this.rack.mesh;e.removeFromParent(),e.geometry.dispose(),e.material.dispose(),e.dispose();for(let e of this.rows)e[0].mesh.material.dispose()}let e=this.cabs.mesh.material;e.map?.dispose(),e.dispose();for(let e of[...this.rows.flat(),...this.dark,this.under,this.cabs])e.mesh.removeFromParent(),e.mesh.geometry.dispose(),e.mesh.dispose()}},lr=V.map(e=>new g(e)),ur=(e,t)=>lr[e>6||e>4&&t*613%1<.7?0:H(t)];export{et as _,or as a,rt as c,en as d,R as f,tt as g,W as h,ur as i,dt as l,z as m,Q as n,rr as o,ot as p,Z as r,I as s,cr as t,B as u,N as v,F as y};