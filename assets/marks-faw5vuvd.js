import{$t as e,Et as t,Kn as n,L as r,Qn as i,Tt as a,X as o}from"./models-Db9SH5-L.js";import{c as s,xt as c}from"./materials-Bpq2SoUo.js";var l=c;l.fog_pars_vertex=`
#ifdef USE_FOG
  varying float vFogDepth;
#endif
#ifdef MOVES
  uniform mat4 uPast; varying vec3 vNow, vThen;
  #ifdef RIGID
    uniform mat4 uShift;
    #ifdef USE_SKINNING
      uniform mat4 uModelWas, uBindWas; uniform highp sampler2D uBones;
      mat4 boneWas(float i) { int n = textureSize(uBones, 0).x, j = int(i) * 4, x = j % n, y = j / n; return mat4(texelFetch(uBones, ivec2(x, y), 0), texelFetch(uBones, ivec2(x + 1, y), 0), texelFetch(uBones, ivec2(x + 2, y), 0), texelFetch(uBones, ivec2(x + 3, y), 0)); }
    #endif
  #endif
#endif`,l.fog_vertex=`
#ifdef USE_FOG
  vFogDepth = -mvPosition.z;
#endif
#ifdef MOVES
  {
    #ifdef RIGID
      vec4 at_ = vec4(transformed, 1.);
      #ifdef USE_INSTANCING
        at_ = instanceMatrix * at_;
      #endif
      vec3 moved_ = (uShift * at_).xyz;
      #ifdef USE_SKINNING // limbs also move within the body
        vec4 p_ = bindMatrix * vec4(rest_, 1.), q_ = vec4(0.); for (int i = 0; i < 4; i++) q_ += boneWas(skinIndex[i]) * p_ * skinWeight[i];
        moved_ += mat3(uModelWas) * (transformed - (uBindWas * q_).xyz);
      #endif
    #endif
    vec4 then_ = uPast * vec4(mvPosition.xyz - mat3(viewMatrix) * moved_, 1.);
    vNow = vec3(projectionMatrix[0][0] * mvPosition.x, projectionMatrix[1][1] * mvPosition.y, gl_Position.w); vThen = then_.xyw;
  }
#endif`,l.skinning_vertex=`#if defined(USE_SKINNING) && defined(RIGID)
  vec3 rest_ = transformed;
#endif
${l.skinning_vertex}`,l.fog_pars_fragment+=`
layout(location = 1) out highp vec4 gMark;
#if !defined(STANDARD) && !defined(LAMBERT) && !defined(PHONG) && !defined(TOON) // those have it from light.ts
  uniform highp mat4 projectionMatrix;
#endif
#ifdef MOVES
  varying vec3 vNow, vThen;
#endif
/** Even noise, another pattern each frame: the camera trembles by parts of a pixel, which tells the frames apart. */
#define sift_() fract(52.9829189 * fract(dot(gl_FragCoord.xy + 5.588238 * floor(fract(dot(projectionMatrix[2].xy, vec2(9173.13, 6131.7))) * 64.), vec2(.06711056, .00583715))))`,l.fog_fragment=`
#ifdef MOVES
  gMark = vec4((vNow.xy / vNow.z - vThen.xy / vThen.z) * .5, MOVES, 1.);
  #ifdef CROWN
    gMark.zw = vec2(1.25, 2.); // both, to tell them from the rider and from wet ground
  #endif
#elif defined(MIRROR)
  { // Of a rough surface not the slope of each grain counts, but that of the whole.
    vec2 got_ = vec2(MIRROR); float r_ = roughnessFactor / .6; vec3 n_ = (vec4(normalize(mix(normal, normalize(vNormal), min(r_ * 1.5, 1.))), 0.) * viewMatrix).xyz;
    gMark = r_ < 1. && n_.y > .7 && got_.x > 0. ? vec4(n_.xz, .49 * got_.y / (1. + got_.y), floor(r_ * 7.99) + clamp(got_.y / got_.x, 0., .98)) : vec4(0.);
  }
#else
  gMark = vec4(0.);
#endif`,l.alphatest_fragment=`
#ifdef USE_ALPHATEST
  #ifdef ALPHA_TO_COVERAGE
    if (smoothstep(alphaTest, alphaTest + max(fwidth(diffuseColor.a), 1e-5), diffuseColor.a) <= sift_()) discard;
    diffuseColor.a = 1.;
  #else
    if (diffuseColor.a < alphaTest) discard;
  #endif
#endif`,l.opaque_fragment=`
#if defined(ALPHA_TO_COVERAGE) && !defined(USE_ALPHATEST)
  if (diffuseColor.a <= sift_()) discard;
  diffuseColor.a = 1.;
#endif
${l.opaque_fragment}`,n.prototype.onBeforeCompile=function(e){!e.fragmentShader.includes(`layout(location`)&&!e.fragmentShader.includes(`#include <fog_pars_fragment>`)&&(e.fragmentShader=`layout(location = 1) out highp vec4 gMark;
${e.fragmentShader.replace(/void\s+main\s*\(\s*(void)?\s*\)\s*\{/,`$& gMark = vec4(0.);`)}`)};var u=`attribute vec4 drift;`,d=`vec3 moved_; { vec3 r = mat3(instanceMatrix) * transformed; moved_ = drift.xyz + drift.w * vec3(-r.z, 0., r.x); }`;function f(e){return e.defines={...e.defines,MOVES:`1.`},e}var p={uPast:s.back},m=class{what;parts=new Map;owner=new Map;plain=new Map;bones=new Map;constructor(e=2){this.what=e}update(e){let n=new Set,r=!1;return e.traverse(e=>{if(!(e instanceof t)||Array.isArray(e.material)||e.material.transparent)return;let o=e instanceof i?e:null,s=this.parts.get(e);if(s||this.parts.set(e,s={was:e.matrixWorld.clone(),shift:new a,model:new a,bind:(o?.bindMatrixInverse??e.matrixWorld).clone(),bindWas:new a,bones:{value:null}}),this.what<2&&!this.owner.has(e.material)&&s.was.equals(e.matrixWorld))return;this.owner.get(e.material)!==e&&(this.take(e,s),r=!0),s.model.copy(s.was);let c=e.matrixWorld.elements,l=s.was.elements,u=s.shift.elements;for(let e=0;e<16;e++)u[e]=c[e]-l[e],l[e]=c[e];o&&(s.bindWas.copy(s.bind),s.bind.copy(o.bindMatrixInverse),n.has(o.skeleton)||(n.add(o.skeleton),this.keep(o.skeleton)),s.bones.value=this.bones.get(o.skeleton)??null)}),r}keep(t){if(!t.boneTexture||!t.boneMatrices)return;let n=t.boneMatrices,i=this.bones.get(t);if(!i||i.image.data.length!==n.length){i?.dispose();let a=t.boneTexture.image.width;i=new r(new Float32Array(n.length),a,a,e,o),this.bones.set(t,i)}i.image.data.set(n),i.needsUpdate=!0}take(e,t){let n=e.material,[r,i]=this.plain.get(n)??[n.onBeforeCompile,n.customProgramCacheKey];(this.owner.has(n)||this.what<2)&&(e.material=n=n.clone()),this.owner.set(n,e),this.plain.set(n,[r,i]);let a=n;n.onBeforeCompile=(e,n)=>{r.call(a,e,n),Object.assign(e.uniforms,p,{uShift:{value:t.shift},uModelWas:{value:t.model},uBindWas:{value:t.bindWas},uBones:t.bones})},n.customProgramCacheKey=()=>`${i.call({onBeforeCompile:r})} body`,n.defines={...n.defines,MOVES:`${this.what}.`,RIGID:``},n.needsUpdate=!0}};export{f as a,p as i,u as n,d as r,m as t};