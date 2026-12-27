import{J as e,Q as t}from"./first-DWWPnSuM.js";import{Et as n,Kn as r,Y as i,tt as a,y as o}from"./models-Db9SH5-L.js";var s=40.4834964,c=-106.8391684,l=`
  uniform float night;
  varying vec2 hill;
  varying vec3 eye;

  // One pair of skis. A blue cut with a little ridge of loose snow on the sunward side.
  float skis(float x, float d, float start, float turn, float stop) {
    float t = smoothstep(start, stop, d);
    float offset = x - turn*t*t + .14*sin(.13*d + turn);
    float worn = .8 + .2*sin(.43*d - turn);
    float r = abs(offset) - (.16 + .08 * t);
    float w = .052 + .5 * fwidth(offset);
    float depth = .052 * worn / w;
    float lip = abs(abs(offset + .079) - (.16 + .08 * t));
    return smoothstep(start, start+6., d) * (1. - smoothstep(stop-9., stop, d))
      * depth * (.19 * (1.-smoothstep(0., 1.4*w, lip)) - .39 * (1.-smoothstep(.25*w, 1.5*w, abs(r))));
  }

  void main() {
    float d = hill.y;
    float wide = mix(16.9, 13.02 + .031*(d-137.51), smoothstep(79., 137.51, d));
    float small = (-1.12 + .093*(d-134.36)) * smoothstep(87., 134.36, d);
    bool big = hill.x > mix(small, wide, .45);
    float x = hill.x - (big ? wide : small);
    float end = big ? 203. : 187.;
    float width = big ? mix(4.3, 6.4, smoothstep(18., 78., d)) : mix(4., 5.05, smoothstep(52., 107., d));
    width -= 1.3*smoothstep(143., end, d);
    float run = big ? d : d+31.;
    float pass = x + .12*sin(run*.09) + .032*sin(run*.27);
    float span = big ? 4.26 : 3.1;
    float lane = pass / span;
    float join = (fract(lane) - .5) * span;
    float fade = big ? smoothstep(19., 55., d) : smoothstep(71., 89., d-.85*x);
    fade *= 1.-smoothstep(end-22., end, d + .42*x*x + 4.*sin(2.*lane));
    fade *= 1.-smoothstep(width-1.6, width, abs(pass) + .08*sin(run*1.4) + .17*sin(run*.33+lane));

    // The comb fades into the broader passes as soon as its teeth get smaller than a pixel.
    float rib = pass * 13.;
    // At night the floodlight already supplies the fine ribs. Two combs would make a grid.
    float teeth = cos(6.283185*rib) * (1.-smoothstep(.17, .5, fwidth(rib))) * (1.-night);
    float shine = 1. - abs(normalize(eye).y);
    float tone = .08*cos(lane*3.14 + .35*sin(run*.13)) + teeth*(.06 + .018*sin(run*.69+lane))
      - .2 * (1.-smoothstep(.01, .23, abs(join)))
      + .19 * (1.-smoothstep(.01, .24, abs(join+.21)));
    tone += skis(x+.82, d, 69., big ? -3.1 : -1.5, end-21.)
          + skis(x-.06, d, 62., big ? 1.1 : 3., end-9.)
          + .84*skis(x-1., d, 82., big ? 3.8 : -2.9, end-34.);
    vec3 change = vec3(-.26,-.19,-.11) + .09*shine + tone*vec3(1.1,1.,.83);
    gl_FragColor = vec4(fade*change, 0.);
  }
`,u=[{name:`Howelsen landing snow`,lat:s,lon:c,build:function(){let u=e(s,c),d=2**21,f=t(u,21),p=39*Math.PI/180,m=Math.cos(p),h=Math.sin(p),g=[],_=[],v=[];for(let e=-6;e<=9;e++)for(let t=0;t<14;t++){let n=(t-7-u.x*d%1)*f,r=(e-u.y*d%1)*f,i=13.02+m*n+h*r,a=137.51+h*n-m*r,o=g.length/3;g.push(n,0,r),_.push(i,a),t+1<14&&e<9&&i>-7-f*(h+m)&&i<25&&a>7&&a<215&&v.push(o,o+14,o+1,o+1,o+14,o+14+1)}let y=new o;y.setAttribute(`position`,new i(g,3)),y.setAttribute(`uv`,new i(_,2)),y.setIndex(v);let b=new r({vertexShader:`
      varying vec2 hill;
      varying vec3 eye;
      void main() {
        hill = uv;
        eye = cameraPosition - (modelMatrix * vec4(position, 1.)).xyz;
        gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.);
      }`,fragmentShader:l,uniforms:{night:{value:0}},depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-1.2,polygonOffsetUnits:-16,blending:5,blendSrc:208,blendDst:201}),x=new n(y,b);return x.renderOrder=8.4,new a().add(x)},fit(e,t){let n=e.children[0].geometry,r=n.attributes.position;for(let n=0;n<r.count;n++){let i=t(e.position.x+r.getX(n),e.position.z+r.getZ(n));i!==null&&r.setY(n,i-e.position.y)}r.needsUpdate=!0,n.computeBoundingSphere()},visit(e,t,n,r,i,a){let o=e.children[0];return o.visible=a.region.snow>0,o.material.uniforms.night.value=n,!1}}];export{u as default};