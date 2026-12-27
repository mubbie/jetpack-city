import{L as e,W as t,X as n,Y as r,Z as i,c as a,o}from"./materials-Bpq2SoUo.js";import{Ht as s,In as c,Kn as l,Tt as u,_t as d,br as f,et as p,jt as m,nt as h,vr as g,vt as _}from"./models-Db9SH5-L.js";import{K as v}from"./first-DWWPnSuM.js";import{n as y}from"./many-Cc4qEWu5.js";var b=`
void stream(vec2 p, vec2 flow, float edge, float ford, float far_, vec3 light, inout vec3 slope, inout vec3 under) {
  // Three overlapping drifts. Their weights and their squared weights both add to a constant,
  // so turning a corner neither stretches the pattern nor makes the ripples beat.
  vec2 n = vec2(0.);
  for (int i = 0; i < 3; i++) {
    float a = fract(uTime / 4. + float(i) / 3.);
    vec2 q = p - flow * ((a - .5) * 2.6) + float(i) * 23.7;
    n += (1. - cos(6.2831853 * a)) * (vec2(vnoise(q * 4.), vnoise(q * 7.3 + 6.)) - .5);
  }
  float near_ = 1. - smoothstep(22., 85., far_);
  slope.xy = slope.xy * .42 + near_ * (.095 * n + .075 * flow * n.x);
  vec2 bed = (p + slope.xy * .38) * vec2(6.5, 7.3);
  bed += vec2(vnoise(bed * .73), vnoise(bed * .81 + 7.)) * .53;
  vec2 cell = floor(bed), f = fract(bed);
  float pebble = .5, best = 2.;
  for (int j = -1; j <= 1; j++) for (int i = -1; i <= 1; i++) {
    vec2 b = vec2(i, j); float seed = h21(cell + b);
    vec2 d = f - b - .15 - .7 * vec2(seed, fract(seed * 57.3));
    float r = dot(d, d) / (.38 + .62 * fract(seed * 17.));
    if (r < best) { best = r; pebble = (.32 + .8 * fract(seed * 31.)) * (1. - .55 * d.y); }
  }
  vec3 gravel = mix(vec3(.1,.115,.095), vec3(.49,.39,.25), vnoise(p * 1.3));
  gravel *= mix(.57, pebble * (1. - .76 * smoothstep(.15, .51, best)), near_);
  under = light * (mix(vec3(.026,.104,.107), gravel, .33 + .52 * edge * edge) * (1. + n.y * .32 * near_));
  under = mix(under, light * .85, smoothstep(.48, .83, ford) * smoothstep(-.35, .65, n.y + n.x) * near_);
}`,x=[157,37,8.3,1.9],S=26,C=256,w=[.0011,.0034,.0048,.0042],T=225*Math.PI/180,E=class{to=new f(C,C,{count:2,type:h,depthBuffer:!1,wrapS:c,wrapT:c,minFilter:_,magFilter:d,generateMipmaps:!0,anisotropy:8});wave=[];speed=[];quad;constructor(){x.forEach((e,t)=>{let n=[],r=0;for(let e=0;e<S;e++){let i=2.2+13*((e+v(e,t,1))/S)**1.15,a=(v(e,t,2)+v(e,t,3)-1)*(.9+t*.5)+(v(e,t,5)<.12?Math.PI:0),o=Math.round(Math.cos(a)*i),s=Math.round(Math.sin(a)*i),c=(Math.hypot(o,s)||1)**-.35;n.push([o||+!s,s,c]),r+=c*c/2}for(let[i,[a,o,s]]of n.entries()){let n=2*Math.PI*Math.hypot(a,o)/e;this.wave.push(new g(a,o,s*Math.sqrt(w[t]/r),v(i,t,4)*6.283)),this.speed.push(Math.sqrt(9.81*n+74e-6*n**3))}});for(let e of this.to.textures)e.generateMipmaps=!0;this.quad=new i(new l({glslVersion:p,depthTest:!1,depthWrite:!1,blending:0,uniforms:{uWave:{value:this.wave.map(e=>e.clone())}},vertexShader:`out vec2 vUv; void main(){ vUv = uv; gl_Position = vec4(position.xy, 0., 1.); }`,fragmentShader:`
        layout(location = 0) out vec4 a; layout(location = 1) out vec4 b; in vec2 vUv; uniform vec4 uWave[104];
        vec2 sheet(int s) { vec2 o = vec2(0.); for (int i = s * ${S}; i < (s + 1) * ${S}; i++) { vec4 w = uWave[i]; o += normalize(w.xy) * w.z * cos(6.2831853 * dot(w.xy, vUv) + w.w); } return o; }
        void main(){ a = vec4(sheet(0), sheet(1)); b = vec4(sheet(2), sheet(3)); }`})),n.add(this.quad),O.uWaveA.value=this.to.textures[0],O.uWaveB.value=this.to.textures[1]}draw(e,t){let n=this.quad.material.uniforms.uWave.value;for(let e=0;e<n.length;e++)n[e].w=this.wave[e].w-this.speed[e]*t%6.2831853;e.setRenderTarget(this.to),this.quad.render(e)}},D=class{to=new f(4,4,{type:h,depthBuffer:!1,minFilter:d});pass;constructor(e){this.pass=new t({tPic:{value:null},tDepth:e.tDepth,uLens:e.uLens,uLensFar:e.uLensFar},`
      varying vec2 vUv; uniform sampler2D tPic; ${r}
      void main(){ float d = texture2D(tDepth, vUv).x; gl_FragColor = vec4(min(texture2D(tPic, vUv).rgb, vec3(6.)), d > .999999 ? 60000. : min(60000., away(d))); }`)}keep(e,t,n){let r=t.image,i=Math.max(2,r.width>>1),a=Math.max(2,r.height>>1);(this.to.width!==i||this.to.height!==a)&&this.to.setSize(i,a),this.pass.on.tPic.value=t,this.pass.run(e,this.to),O.uMirror.value=this.to.texture,O.uMirrorM.value.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse)}},O={uWaveA:{value:null},uWaveB:{value:null},uMirror:{value:null},uMirrorM:{value:new u},uSteps:{value:14}},k=new E,A,j=2;function M(e){A=new D(e)}function N(e){j>0&&k.draw(e,a.time.value)}function P(e,t,n){j-->0&&A.keep(e,t,n)}var F=`
uniform sampler2D uWaveA, uWaveB, uMirror; uniform mat4 uMirrorM; uniform int uSteps;
const vec2 WIND = vec2(${(-Math.sin(T)).toFixed(4)}, ${Math.cos(T).toFixed(4)});
/** The slope of the surface at a point, and how much slope there is in waves too small to be seen from here. rest: 1 in a breeze, less where it is sheltered. */
vec3 wavesAt(vec2 p, float rest) {
  vec2 q = vec2(dot(p, WIND), dot(p, vec2(-WIND.y, WIND.x))), dx = dFdx(p), dy = dFdy(p); float a = dot(dx, dx), b = dot(dy, dy), px = pow(max(a * b, 1e-12), .25);
  // Gusts pass over the water, and between them lie long calm streaks.
  float gust = vnoise(q / vec2(210., 120.) - vec2(uTime * .02, 0.)) * .65 + vnoise(q / vec2(47., 31.) - vec2(uTime * .06, 0.)) * .35, bend = vnoise(q / 260.) * 60.;
  float slick = smoothstep(.56, .72, vnoise(vec2(q.x / 620., (q.y + bend) / 34.)) * .7 + vnoise(vec2(q.x / 190. + 9., (q.y + bend) / 13.)) * .3), wind = rest * mix(.45, 1.35, gust);
  vec4 k = vec4(rest, wind, wind * (1. - .7 * slick), wind * (1. - .88 * slick));
  // From a low angle a pixel is long and narrow. Waves that are only a little longer than it are left out, or they would sparkle as hard dashes.
  vec4 lod = log2(max(px, 1e-4) * vec4(${x.map(e=>(C*1.5/e).toFixed(3)).join(`, `)}));
  vec2 s = textureLod(uWaveA, q / ${x[0].toFixed(1)}, lod.x).xy * k.x + textureLod(uWaveA, q / ${x[1].toFixed(1)} + .37, lod.y).zw * k.y + textureLod(uWaveB, q / ${x[2].toFixed(1)}, lod.z).xy * k.z + textureLod(uWaveB, q / ${x[3].toFixed(1)} + .61, lod.w).zw * k.w;
  vec4 seen = exp(-pow(px * vec4(${x.map(e=>(13/e).toFixed(4)).join(`, `)}) * 1.1, vec4(2.)));
  return vec3(WIND * s.x + vec2(-WIND.y, WIND.x) * s.y, dot(vec4(${w.join(`, `)}) * k * k, 1. - seen));
}
vec3 skyFrom(vec3 r, float rough) {
  #ifdef ENVMAP_TYPE_PMREM
    return textureLod(envMap, envMapRotation * r, roughnessToMip(rough)).rgb;
  #else
    return fogColor;
  #endif
}
/** The distance of whatever stands at a point of the last picture. Never blended: between a tree and the water behind it there is nothing. */
float pastAt(vec2 u) { ivec2 s = textureSize(uMirror, 0); return texelFetch(uMirror, min(ivec2(u * vec2(s)), s - 1), 0).a; }
/** What comes to a point of the water out of a direction. sg: how much the small waves spread it, which draws every reflection out up and down. */
vec3 mirrorAt(vec3 at, vec3 r, float sg, float away_) {
  vec3 c = skyFrom(r, clamp(sg * 1.5, .06, .4)), sum = vec3(0.); float all = 0.;
  if (uSteps == 0) return c;
  // Things close by: go along the ray until it passes behind something in the picture.
  float t = max(.6, away_ * .025), step_ = 1.55, hit = 0.; vec3 found = vec3(0.);
  // Farther out the picture is too coarse for that, and there the next step finds the same things.
  float close_ = 1. - smoothstep(140., 260., away_);
  if (close_ > 0.) for (int i = 0; i < 16; i++) {
    if (i >= uSteps) break;
    vec4 q = uMirrorM * vec4(at + r * t, 1.); vec2 u = q.xy / q.w * .5 + .5; if (q.w < .1 || u.x < 0. || u.x > 1. || u.y > 1.) break;
    float o = pastAt(u), behind = q.w - o;
    // Whatever stands no higher than the water is the water itself, just behind the wave.
    float tall = cameraPosition.y + (at.y + r.y * t - cameraPosition.y) * o / q.w - at.y;
    if (behind > 0. && behind < t * .6 + 1.5 && o > 2.5 && tall > .15 + o * .01) { found = textureLod(uMirror, u, 0.).rgb; hit = close_ * smoothstep(0., .06, min(min(u.x, 1. - u.x), 1. - u.y)); break; }
    t *= step_;
  }
  // Things far away: they stand in the picture where the ray points to.
  if (hit < 1.) for (int i = 0; i < 4; i++) {
    vec3 d = r + vec3(0., sg * (float(i) * .8 - .7), 0.); d.y = max(d.y, .004 + .004 * float(i)); vec4 q = uMirrorM * vec4(normalize(d), 0.); if (q.w <= 0.) continue;
    vec2 u = q.xy / q.w * .5 + .5; float ok = smoothstep(0., .08, min(u.x, 1. - u.x)) * smoothstep(0., .05, 1. - u.y) * step(0., u.y); if (ok <= 0.) continue;
    ok *= step(max(away_ * 1.02, 2.5), pastAt(u)); sum += min(textureLod(uMirror, u, 0.).rgb, vec3(2.2)) * ok; all += ok;
  }
  c = mix(c, sum / max(all, .001), all / 4.);
  return mix(c, found, hit);
}
/**
 * The light that comes from water. at: the point; v: the way to the eye; s: its slope and the slopes too small to see; under: light out of the water itself;
 * l and sun: the way to the sun and its light.
 */
vec3 waterLight(vec3 at, vec3 v, float away_, vec3 s, vec3 under, vec3 l, vec3 sun) {
  // From low down the backs of the waves are hidden, and what is seen leans towards the eye. So distant water mirrors the sky some way up, and is darker than the horizon.
  float sg = sqrt(s.z + 2e-4), low = max(v.y, 0.), lean = sg * 1.05 * exp(-low / (sg * 2.2 + .01)); vec2 way = v.xz / max(length(v.xz), 1e-3);
  vec3 n = normalize(vec3(-s.x + way.x * lean, 1., -s.y + way.y * lean)); float nv = dot(n, v), bent = .5 * (nv + sqrt(nv * nv + .0016)); n = normalize(n + v * (bent - nv)); nv = bent; // never quite from behind
  float shine = .02 + .98 * pow(1. - nv, 5. * exp(-2.69 * sg)) / (1. + 22.7 * pow(sg, 1.5));
  vec3 r = reflect(-v, n); r = normalize(vec3(r.x, sqrt(r.y * r.y + 4e-4), r.z));
  vec3 c = mix(under, mirrorAt(at, r, sg, away_), shine);
  // The sun, once in each wave that has the right slope: close by single flashes, far away a broad road of light.
  vec3 h = normalize(l + v); float var = s.z + .0009; vec2 off = h.xz / max(h.y, .05) + s.xy; float p = exp(-dot(off, off) / (2. * var)) / (6.2832 * var), f = .02 + .98 * pow(1. - max(dot(v, h), 0.), 5.);
  c += sun * min(p * f / (4. * pow(max(h.y, .2), 4.) * max(low + sg * .6, .04)), 26.) * smoothstep(-.02, .03, l.y);
  return c;
}`;function I(){let t=new m({envMapIntensity:0,polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-14});return t.onBeforeRender=()=>{j=3},o(t,`water`,[`attribute vec4 tint; attribute vec2 grid; varying vec4 vTint; varying vec2 vGrid; varying vec3 vAt;`,`vTint = tint; vGrid = grid; vAt = (modelMatrix * vec4(position, 1.)).xyz;`],[`varying vec4 vTint; varying vec2 vGrid; varying vec3 vAt;`,`float sRough = 1., sMetal = 0.; vec3 sGlow = vec3(0.); diffuseColor.rgb = pow(vTint.rgb, vec3(2.2)) * .55;`,``],t=>t.replace(`#include <lights_pars_begin>`,`#include <lights_pars_begin>
${F}
${b}`).replace(`#include <opaque_fragment>`,`
    { float away_ = length(vViewPosition); vec3 v = normalize(cameraPosition - vAt), s = wavesAt(vAt.xz, mix(1., .12, min(1., vTint.a * 255. / 64.)));
      // A stream between walls lies in the light of the town, not in that of the open water.
      bool running = vTint.a * 255. > 72.;
      vec3 under = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse * (running ? vec3(1.) : uLxAll[${e.apart}].rgb), white = under / max(diffuseColor.rgb, vec3(1e-3)), l = vec3(0., 1., 0.), sun = vec3(0.);
      #if NUM_DIR_LIGHTS > 0
        l = transformDirectionByInverseViewMatrix(directionalLights[0].direction, viewMatrix); sun = directionalLights[0].color;
        // No glitter in the shade of a house: how much of the sun reached the water says so.
        sun *= clamp(reflectedLight.directDiffuse.g * PI / max(diffuseColor.g * sun.g * max(l.y, .03), 1e-5), 0., 1.);
      #endif
      if (uRain > .01 && away_ < 40.) { // rings where drops fall
        for (int k = 0; k < 2; k++) { vec2 p = vAt.xz * (1.7 + float(k) * 1.1) + float(k) * 7.3, i = floor(p); float o = h21(i + float(k)), t = fract(uTime * .9 + o * 9.); vec2 d = fract(p) - .5 - (vec2(h21(i + 3.), h21(i + 5.)) - .5) * .5; float e = length(d) - t * .42;
          s.xy += d / (length(d) + .02) * sin(e * 60.) * exp(-e * e * 700.) * (1. - t) * .3 * uRain * (1. - smoothstep(12., 40., away_)); }
      }
      if (running) stream(vAt.xz, normalize(vGrid), abs(vTint.a * 255. - 88.) / 8., vTint.r, away_, white, s, under);
      outgoingLight = waterLight(vAt, v, away_, s, under, l, sun);
      if (!running && vGrid.y < 50.) { // where it runs up against the shore and drains off again
        float d = vGrid.y, turn = uTime * .55 + vnoise(vec2(vGrid.x * .06, 3.)) * 9., reach = .5 + .75 * (.5 + .5 * sin(turn)) + .8 * vnoise(vec2(vGrid.x * .35, uTime * .12)), lace = vnoise(vAt.xz * 3.1 + s.xy * 4.) * .6 + vnoise(vAt.xz * 9.7 - uTime * .1) * .4;
        float foam = (1. - smoothstep(reach - .3, reach + .25, d)) * smoothstep(.36, .66, lace + .3 * (1. - smoothstep(0., .5, d))) + .55 * smoothstep(.62, .8, lace) * (1. - smoothstep(reach, reach * 2.8, d));
        outgoingLight = mix(outgoingLight, white * .62, clamp(foam, 0., .9) * (1. - smoothstep(45., 160., away_)));
      } }
    #include <opaque_fragment>`),O)}function L(e){let t=o(new m({transparent:!0,depthWrite:!1,envMapIntensity:0,polygonOffset:!0,polygonOffsetFactor:-3,polygonOffsetUnits:-60}),`wake`,[`attribute vec3 go; varying vec3 vBoat; varying vec2 vLane; varying vec2 vSea;`,`
    float s = (position.z + .5) * (go.x + go.z * 16.); vLane = vec2(position.x * 2. * (go.y * .5 + s * .4), s); vBoat = go; transformed = vec3(vLane.x, .06, s - go.x * .5); vSea = (modelMatrix * instanceMatrix * vec4(transformed, 1.)).xz;`],[`varying vec3 vBoat; varying vec2 vLane; varying vec2 vSea;`,`
    float sRough = .9, sMetal = 0.; vec3 sGlow = vec3(0.); diffuseColor.rgb = vec3(.58, .62, .62);
    float s = vLane.y, x = abs(vLane.x), v = vBoat.z, end = vBoat.x + v * 16., behind = max(0., s - vBoat.x), fine = 1. - smoothstep(300., 1500., length(vViewPosition)), lace = mix(.55, vnoise(vSea * 1.3) * .6 + vnoise(vSea * 4.1) * .4, fine);
    float lane = (1. - smoothstep(vBoat.y * .2, vBoat.y * .45 + behind * .016, x)) * exp(-behind / (v * 4.5)) * smoothstep(.25, .7, lace + .35 * exp(-behind / (v * 2.)));
    float arm = vBoat.y * .3 + s * .33, crest = exp(-pow(abs((x - arm) / (.5 + s * .02)), 2.)) * (.6 + .4 * sin(s * 6.283 / (1.2 + v * .5) - x * 1.4)) * exp(-s / (end * .22)) * smoothstep(.2, .7, lace + .15);
    diffuseColor.a = clamp(lane * .8 + crest * .75, 0., .9) * smoothstep(0., 2., s) * (1. - smoothstep(.7, 1., s / end)) * smoothstep(1.5, 5., v);`,``]),n=new y(new s(1,1,1,12).rotateX(-Math.PI/2),t,e,!1,!1,`go`);return{mesh:n.mesh,clear(){n.n=0},add(e,t,r,i,a,o,s){n.full||n.own.setXYZ(n.add(e,t,r,i),a,o,s)},done(){n.done()}}}export{L as a,N as i,P as n,O as o,M as r,I as s,F as t};