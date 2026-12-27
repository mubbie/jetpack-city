import{ot as e}from"./first-DWWPnSuM.js";import{D as t,Ht as n,Tt as r,W as i,_r as a,jt as o,st as s}from"./models-Db9SH5-L.js";import{o as c}from"./materials-Bpq2SoUo.js";var l=0,u=.5,d=1,f=e?112:320,p=new r,m=new a,h=new t,g=new a,_=new a,v=new a(0,1,0);function y(){let e=new n(2,2);for(let t=0;t<4;t++)e.attributes.normal.setXYZ(t,0,1,0);let t=c(new o({transparent:!0,depthWrite:!1,side:2}),`splashes`,[`varying vec2 corner;`,`
      corner = position.xy;
      if (instanceColor.g == .5) transformed = vec3(position.y + .6 * position.x, position.y, position.x);
      else transformed = vec3(position.x, 0., instanceColor.g > .75 ? -position.y : position.y);
    `],[`varying vec2 corner;`,`
      float sMetal = 0., sRough = .7, seed = vColor.b * 73., alpha;
      vec2 p = corner;
      if (vColor.g > .75) {
        float bend = vnoise(vec2(p.y * 5., seed)) - .5;
        vec2 q = vec2(p.x + bend * .55, p.y);
        float threads = vnoise(q * vec2(4., 5.) + seed) * .6 + vnoise(q * vec2(11., 18.) - seed) * .4;
        alpha = (1. - smoothstep(.05, .95, abs(q.x))) * (1. - smoothstep(.25, 1., abs(q.y))) * smoothstep(.32, .8, threads);
      } else if (vColor.g > .25) {
        float crest = vnoise(vec2(p.x * 6., seed)) + .35 * vnoise(p * 16. + seed);
        alpha = (1. - smoothstep(.12, .98, abs(p.x))) * (1. - smoothstep(crest - .5, crest, p.y)) * smoothstep(-1., -.58, p.y);
        alpha *= .3 + .9 * vnoise(p * vec2(11., 3.) + seed);
      } else {
        p.x *= 1.1 - .4 * p.y;
        alpha = (.82 + .18 * p.y) * (1. - smoothstep(.03, .9, dot(p, p)));
      }
      vec3 pale = mix(vec3(.34, .68, .78), vec3(.92, .97, 1.), vColor.g > .75 ? 1. : smoothstep(-.65, .5, p.y));
      diffuseColor = vec4(pale, alpha * vColor.r);
      vec3 sGlow = pale * mix(.6, .018, uNight);
    `,``]);t.forceSinglePass=!0,t.defines={...t.defines,SHEET:``};let r=new s(e,t,f);return r.setColorAt(0,h),r.instanceColor.setUsage(i),r.instanceMatrix.setUsage(i),r.frustumCulled=r.visible=!1,r.count=0,r.renderOrder=6,r}var b=class{mesh=y();drops=Array.from({length:f},()=>({pos:new a,v:new a,level:0,size:0,seed:0,kind:l,yaw:0,age:1}));next=0;due=0;wet=!1;update(t,n){let r=Math.abs(n.v),i=n.splash!==void 0;if(!i&&!this.mesh.count){this.mesh.visible=n.washed,this.wet=!1;return}if(i&&r>.1){let i=Math.sin(n.yaw),a=-Math.cos(n.yaw),o=Math.sqrt(Math.min(1,r/6)),s=!this.wet&&!n.calm;this.due+=(e?.35:1)*(n.calm?.22:1)*(t*Math.min(540,r*165)+(s?130*o:0));let c=n.wheels,p=n.submerged(c.front)>0,m=n.submerged(c.rear)>0;for(;this.due>=1;){this.due--;let e=this.next,t=this.drops[e],r=e&2?1:-1;this.next=(e+1)%f;let h=m&&(!p||e%2)?c.rear:c.front,g=n.x-i*h,_=n.z-a*h,v=!n.calm&&e%9==0,y=!v&&Math.random()<(n.calm?.44:s?.04:.17),b=o*(v?.83+.17*Math.random():.44+.56*Math.random())*(n.calm?.4:s?v?1.15:1.6:1);t.seed=Math.random(),t.age=0,t.kind=y?d:v?u:l,t.level=n.water,t.yaw=n.yaw+(r<0?Math.PI:0),t.size=y?.04+.055*Math.random():v?.12+.07*b:.005+.013*Math.random();let x=n.v*(y?-.04:.16+Math.random()*.52),S=r*(y?.14+.38*Math.random():b*(1.7+1.1*Math.random()));t.pos.set(g-a*r*.045,t.level+.04,_+i*r*.045),t.v.set(i*x-a*S,y?0:b*(v?2.5:3.4),a*x+i*S)}}this.wet=i,n.camera.getWorldPosition(g);let a=0;for(let e=0;e<f;e++){let n=this.drops[e];if(n.age>=1)continue;let r=n.kind===d,i=n.kind===u;if(n.age+=t/(r?.72:i?.23:1),n.pos.addScaledVector(n.v,t),r||(n.v.y-=t*9.81),n.age>=1||n.pos.y<n.level){n.age=1;continue}let o=n.size,s=n.pos.y-n.level;r?p.makeRotationY(-n.yaw).scale(m.set(o,1,.18+.19*n.age)):i?p.makeRotationY(-n.yaw).scale(m.set(s*1.2,s,o)):(_.crossVectors(n.v,m.subVectors(g,n.pos)).setLength(o),p.makeBasis(_,v,m.copy(n.v).multiplyScalar(.01+o*.32))),this.mesh.setMatrixAt(a,p.setPosition(n.pos)),this.mesh.setColorAt(a++,h.setRGB((1-n.age)*(r?.73:i?.65:1),n.kind,n.seed))}this.mesh.visible=a>0,this.mesh.count=a,a&&(this.mesh.instanceMatrix.needsUpdate=this.mesh.instanceColor.needsUpdate=!0)}close(){this.mesh.removeFromParent(),this.mesh.dispose(),this.mesh.geometry.dispose(),this.mesh.material.dispose()}};export{b as Splashes};