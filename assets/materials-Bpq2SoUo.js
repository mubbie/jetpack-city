import{ot as e,st as t}from"./first-DWWPnSuM.js";import{$ as n,$t as r,A as i,An as a,Ar as o,B as s,Bt as c,Cr as l,D as u,Dr as d,E as f,Er as p,Et as m,F as h,Fn as g,Ft as _,Ht as v,I as y,In as b,Jt as x,K as S,Kn as C,L as w,Ln as T,M as E,Mn as D,Mr as O,Mt as k,Nr as A,Nt as j,O as M,Or as N,Ot as ee,Pn as te,Pt as P,Q as ne,Rt as re,S as ie,Sr as F,Tr as I,Tt as ae,U as oe,Un as L,V as R,Vt as z,Wn as se,X as ce,Y as le,_ as ue,_r as B,_t as de,ar as fe,br as V,bt as pe,cr as me,en as he,fr as ge,ft as _e,gr as H,hr as et,j as tt,jn as nt,jr as rt,jt as it,kr as at,kt as ot,mr as st,nr as ct,nt as lt,or as ut,p as dt,pr as ft,q as pt,sr as mt,ur as ht,v as gt,vr as U,vt as _t,wr as en,wt as W,x as tn,xr as nn,xt as G,y as rn,yr as an,yt as on,z as sn}from"./models-Db9SH5-L.js";function cn(){let e=null,t=!1,n=null,r=null;function i(t,a){r=e.requestAnimationFrame(i),n(t,a)}return{start:function(){t!==!0&&n!==null&&e!==null&&(r=e.requestAnimationFrame(i),t=!0)},stop:function(){e!==null&&e.cancelAnimationFrame(r),t=!1},setAnimationLoop:function(e){n=e},setContext:function(t){e=t}}}function ln(e){let t=new WeakMap;function n(t,n){let r=t.array,i=t.usage,a=r.byteLength,o=e.createBuffer(),s;if(e.bindBuffer(n,o),e.bufferData(n,r,i),t.onUploadCallback(),r instanceof Float32Array)s=e.FLOAT;else if(typeof Float16Array<`u`&&r instanceof Float16Array)s=e.HALF_FLOAT;else if(r instanceof Uint16Array)s=e.UNSIGNED_SHORT;else if(r instanceof Int16Array)s=e.SHORT;else if(r instanceof Uint32Array)s=e.UNSIGNED_INT;else if(r instanceof Int32Array)s=e.INT;else if(r instanceof Int8Array)s=e.BYTE;else if(r instanceof Uint8Array)s=e.UNSIGNED_BYTE;else if(r instanceof Uint8ClampedArray)s=e.UNSIGNED_BYTE;else throw Error(`THREE.WebGLAttributes: Unsupported buffer data format: `+r);return{buffer:o,type:s,bytesPerElement:r.BYTES_PER_ELEMENT,version:t.version,size:a}}function r(t,n,r){let a=n.array,o=n.updateRanges;if(e.bindBuffer(r,t),o.length===0)e.bufferSubData(r,0,a);else{o.sort(i);let t=0;for(let e=1;e<o.length;e++){let n=o[t],r=o[e];r.start<=n.start+n.count+1?n.count=Math.max(n.count,r.start+r.count-n.start):(++t,o[t]=r)}o.length=t+1;for(let t=0,n=o.length;t<n;t++){let n=o[t];e.bufferSubData(r,n.start*a.BYTES_PER_ELEMENT,a,n.start,n.count)}n.clearUpdateRanges()}n.onUploadCallback()}function i(e,t){return e.start-t.start}return{get:function(e){return e.isInterleavedBufferAttribute&&(e=e.data),t.get(e)},remove:function(n){n.isInterleavedBufferAttribute&&(n=n.data);let r=t.get(n);r&&(e.deleteBuffer(r.buffer),t.delete(n))},update:function(e,i){if(e.isInterleavedBufferAttribute&&(e=e.data),e.isGLBufferAttribute){let n=t.get(e);(!n||n.version<e.version)&&t.set(e,{buffer:e.buffer,type:e.type,bytesPerElement:e.elementSize,version:e.version});return}let a=t.get(e);if(a===void 0)t.set(e,n(e,i));else if(a.version<e.version){if(a.size!==e.array.byteLength)throw Error(`THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.`);r(a.buffer,e,i),a.version=e.version}}}}var K={alphahash_fragment:`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,alphahash_pars_fragment:`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,alphamap_fragment:`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,alphamap_pars_fragment:`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,alphatest_fragment:`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,alphatest_pars_fragment:`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,aomap_fragment:`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	#if defined( STANDARD )
		reflectedLight.indirectDiffuse *= computeMultiBounceOcclusion( ambientOcclusion, material.diffuseContribution );
	#else
		reflectedLight.indirectDiffuse *= ambientOcclusion;
	#endif
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= computeSpecularOcclusion( saturate( dot( geometryClearcoatNormal, geometryViewDir ) ), ambientOcclusion, material.clearcoatRoughness );
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		float specularOcclusion = computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
		reflectedLight.indirectSpecular *= computeMultiBounceOcclusion( specularOcclusion, material.specularColorBlended );
	#endif
#endif`,aomap_pars_fragment:`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,batching_pars_vertex:`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec4 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 );
	}
#endif`,batching_vertex:`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,begin_vertex:`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,beginnormal_vertex:`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,bsdfs:`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,iridescence_fragment:`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,bumpmap_pars_fragment:`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,clipping_planes_fragment:`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,clipping_planes_pars_fragment:`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,clipping_planes_pars_vertex:`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,clipping_planes_vertex:`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,color_fragment:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,color_pars_fragment:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,color_pars_vertex:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,color_vertex:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec4( 1.0 );
#endif
#ifdef USE_COLOR_ALPHA
	vColor *= color;
#elif defined( USE_COLOR )
	vColor.rgb *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.rgb *= instanceColor.rgb;
#endif
#ifdef USE_BATCHING_COLOR
	vColor *= getBatchingColor( getIndirectIndex( gl_DrawID ) );
#endif`,common:`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
#define inverseTransformDirection transformDirectionByInverseViewMatrix
vec3 transformNormalByInverseViewMatrix( in vec3 normal, in mat4 viewMatrix ) {
	return normalize( ( vec4( normal, 0.0 ) * viewMatrix ).xyz );
}
vec3 transformDirectionByInverseViewMatrix( in vec3 dir, in mat4 viewMatrix ) {
	return normalize( ( vec4( dir, 0.0 ) * viewMatrix ).xyz );
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,defaultnormal_vertex:`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
#endif`,displacementmap_pars_vertex:`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,displacementmap_vertex:`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,emissivemap_fragment:`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,emissivemap_pars_fragment:`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,colorspace_fragment:`gl_FragColor = linearToOutputTexel( gl_FragColor );`,colorspace_pars_fragment:`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,envmap_fragment:`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * reflectVec );
		#ifdef ENVMAP_BLENDING_MULTIPLY
			outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_MIX )
			outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_ADD )
			outgoingLight += envColor.xyz * specularStrength * reflectivity;
		#endif
	#endif
#endif`,envmap_common_pars_fragment:`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,envmap_pars_fragment:`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,envmap_pars_vertex:`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,envmap_physical_pars_fragment:`#ifdef USE_ANISOTROPY
	vec3 getAnisotropyBentNormal( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
		vec3 bentNormal = cross( bitangent, viewDir );
		bentNormal = normalize( cross( bentNormal, bitangent ) );
		return normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
	}
#endif
#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * worldNormal, ENVMAP_MAX_LOD );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, pow4( roughness ) ) );
			reflectVec = transformDirectionByInverseViewMatrix( reflectVec, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * reflectVec, roughnessToMip( roughness ) );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_RETROREFLECTION
		vec3 getIBLRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 retroVec = normalize( mix( viewDir, normal, pow4( roughness ) ) );
				retroVec = transformDirectionByInverseViewMatrix( retroVec, viewMatrix );
				vec4 envMapColor = textureLod( envMap, envMapRotation * retroVec, roughnessToMip( roughness ) );
				return envMapColor.rgb * envMapIntensity;
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_PMREM
				return getIBLRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_PMREM
					return getIBLRetroRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
				#else
					return vec3( 0.0 );
				#endif
			}
		#endif
	#endif
#endif`,envmap_vertex:`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,fog_vertex:`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,fog_pars_vertex:`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,fog_fragment:`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,fog_pars_fragment:`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,gradientmap_pars_fragment:`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( textureLod( gradientMap, coord, 0.0 ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,lightmap_pars_fragment:`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,lights_lambert_fragment:`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,lights_lambert_pars_fragment:`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,lights_pars_begin:`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_SUN_LIGHTS > 0
	struct SunLight {
		vec3 direction;
		vec3 color;
	};
	uniform SunLight sunLights[ NUM_SUN_LIGHTS ];
	void getSunLightInfo( const in SunLight sunLight, out IncidentLight light ) {
		light.color = sunLight.color;
		light.direction = sunLight.direction;
		light.visible = true;
	}
#endif
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
	vec3 getHemisphereLightRadiance( const in HemisphereLight hemiLight, const in vec3 radianceVec, const in float roughness ) {
		float alpha = pow2( roughness );
		float t = 2.0 * alpha / ( 1.0 + alpha );
		float dotRL = dot( radianceVec, hemiLight.direction );
		float pixelHalfWidth = 0.5 * length( vec2( dFdx( dotRL ), dFdy( dotRL ) ) );
		float lobeWidth2 = pow2( t ) * ( 1.0 - pow2( dotRL ) );
		float upper = sqrt( pow2( dotRL + pixelHalfWidth ) + lobeWidth2 );
		float lower = sqrt( pow2( dotRL - pixelHalfWidth ) + lobeWidth2 );
		float hemiSpecularWeight = saturate( dotRL / max( upper + lower, 2e-4 ) + 0.5 );
		return mix( hemiLight.groundColor, hemiLight.skyColor, hemiSpecularWeight ) * RECIPROCAL_PI;
	}
#endif
vec3 getIndirectLightRadiance( const in vec3 lookupVec, const in vec3 lookupNormal, const in float roughness ) {
	vec3 radiance = getAmbientLightIrradiance( ambientLightColor ) * RECIPROCAL_PI;
	#if ( NUM_HEMI_LIGHTS > 0 )
		vec3 radianceVec = normalize( mix( lookupVec, lookupNormal, pow4( roughness ) ) );
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			radiance += getHemisphereLightRadiance( hemisphereLights[ i ], radianceVec, roughness );
		}
		#pragma unroll_loop_end
	#endif
	return radiance;
}
#include <lightprobes_pars_fragment>`,lights_toon_fragment:`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,lights_toon_pars_fragment:`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,lights_phong_fragment:`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,lights_phong_pars_fragment:`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,lights_physical_fragment:`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.diffuseContribution = diffuseColor.rgb * ( 1.0 - metalnessFactor );
material.metalness = metalnessFactor;
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.045 );
material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef USE_DIFFUSE_ROUGHNESS
	float diffuseRoughnessFactor = diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		diffuseRoughnessFactor *= texture2D( diffuseRoughnessMap, vDiffuseRoughnessMapUv ).r;
	#endif
	material.diffuseRoughness = saturate( diffuseRoughnessFactor );
#endif
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor;
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = vec3( 0.04 );
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.045 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_RETROREFLECTION
	material.retroreflectivity = retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.0001, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,lights_physical_pars_fragment:`uniform sampler2D dfgLUT;
struct PhysicalMaterial {
	vec3 diffuseColor;
	vec3 diffuseContribution;
	vec3 specularColor;
	vec3 specularColorBlended;
	float roughness;
	float metalness;
	float specularF90;
	float dispersion;
	vec2 dfg;
	vec3 multiScatteringCompensation;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float diffuseRoughness;
	#endif
	#ifdef USE_RETROREFLECTION
		float retroreflectivity;
	#endif
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0Dielectric;
		vec3 iridescenceF0Metallic;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
#ifdef USE_DIFFUSE_ROUGHNESS
	const float EON_EPSILON = 1e-7;
	float FON_DirectionalAlbedo( const in float mu, const in float roughness, const in float A ) {
		float muComp = 1.0 - mu;
		float gOverPi = muComp * ( 0.0571085289 + muComp * ( 0.491881867 + muComp * ( - 0.332181442 + muComp * 0.0714429953 ) ) );
		return A * ( 1.0 + roughness * gOverPi );
	}
	vec3 BRDF_EON( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 diffuseColor, const in float roughness ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return BRDF_Lambert( rho );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float s = dot( lightDir, viewDir ) - dotNL * dotNV;
		float sOverT = ( s > 0.0 ) ? s / max( max( dotNL, dotNV ), EON_EPSILON ) : s;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		vec3 singleScatter = rho * RECIPROCAL_PI * A * ( 1.0 + roughness * sOverT );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		float albedoV = FON_DirectionalAlbedo( dotNV, roughness, A );
		float albedoL = FON_DirectionalAlbedo( dotNL, roughness, A );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		vec3 multiScatter = rhoMultiScatter * RECIPROCAL_PI
			* max( EON_EPSILON, 1.0 - albedoV )
			* max( EON_EPSILON, 1.0 - albedoL )
			/ max( EON_EPSILON, 1.0 - averageAlbedo );
		return singleScatter + multiScatter;
	}
	vec3 EON_DirectionalAlbedo( const in vec3 diffuseColor, const in float roughness, const in float dotNV ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return rho;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		float directionalAlbedo = FON_DirectionalAlbedo( dotNV, roughness, A );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		return rho * directionalAlbedo + rhoMultiScatter * ( 1.0 - directionalAlbedo );
	}
#endif
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		return 0.5 / max( gv + gl, EPSILON );
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = max( material.clearcoatRoughness, 0.045 );
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColorBlended;
	float f90 = material.specularF90;
	float roughness = max( material.roughness, 0.045 );
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float alphaT = max( material.alphaT, alpha );
		float V = V_GGX_SmithCorrelated_Anisotropic( alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transpose( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float rInv = 1.0 / ( roughness + 0.1 );
	float a = -1.9362 + 1.0678 * roughness + 0.4573 * r2 - 0.8469 * rInv;
	float b = -0.6014 + 0.5538 * roughness - 0.4670 * r2 - 0.1255 * rInv;
	float DG = exp( a * dotNV + b );
	return saturate( DG );
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 fab = textureLod( dfgLUT, vec2( roughness, dotNV ), 0.0 ).rg;
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec2 fab, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec2 fab, const in vec3 specularColor, const in float specularF90, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = textureLod( ltc_1, uv, 0.0 );
		vec4 t2 = textureLod( ltc_2, uv, 0.0 );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColorBlended * t2.x + ( material.specularF90 - material.specularColorBlended ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseContribution * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
		#ifdef USE_CLEARCOAT
			vec3 Ncc = geometryClearcoatNormal;
			vec2 uvClearcoat = LTC_Uv( Ncc, viewDir, material.clearcoatRoughness );
			vec4 t1Clearcoat = textureLod( ltc_1, uvClearcoat, 0.0 );
			vec4 t2Clearcoat = textureLod( ltc_2, uvClearcoat, 0.0 );
			mat3 mInvClearcoat = mat3(
				vec3( t1Clearcoat.x, 0, t1Clearcoat.y ),
				vec3(             0, 1,             0 ),
				vec3( t1Clearcoat.z, 0, t1Clearcoat.w )
			);
			vec3 fresnelClearcoat = material.clearcoatF0 * t2Clearcoat.x + ( material.clearcoatF90 - material.clearcoatF0 ) * t2Clearcoat.y;
			clearcoatSpecularDirect += lightColor * fresnelClearcoat * LTC_Evaluate( Ncc, viewDir, position, mInvClearcoat, rectCoords );
		#endif
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
 
 		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
 
 		float sheenAlbedoV = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
 		float sheenAlbedoL = IBLSheenBRDF( geometryNormal, directLight.direction, material.sheenRoughness );
 
 		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * max( sheenAlbedoV, sheenAlbedoL );
 
 		irradiance *= sheenEnergyComp;
 
 	#endif
	vec3 specularBRDF = BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	#ifdef USE_RETROREFLECTION
		vec3 retroViewDir = reflect( - geometryViewDir, geometryNormal );
		vec3 retroSpecularBRDF = BRDF_GGX( directLight.direction, retroViewDir, geometryNormal, material );
		specularBRDF = mix( specularBRDF, retroSpecularBRDF, saturate( material.retroreflectivity ) );
	#endif
	reflectedLight.directSpecular += irradiance * specularBRDF * material.multiScatteringCompensation;
	vec3 halfDir = normalize( directLight.direction + geometryViewDir );
	float dotVH = saturate( dot( geometryViewDir, halfDir ) );
	vec3 F = F_Schlick( material.specularColor, material.specularF90, dotVH );
	#ifdef USE_RETROREFLECTION
		vec3 retroHalfDir = normalize( directLight.direction + retroViewDir );
		float dotRetroVH = saturate( dot( retroViewDir, retroHalfDir ) );
		vec3 retroF = F_Schlick( material.specularColor, material.specularF90, dotRetroVH );
		F = mix( F, retroF, saturate( material.retroreflectivity ) );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		vec3 diffuseBRDF = BRDF_EON( directLight.direction, geometryViewDir, geometryNormal, material.diffuseColor, material.diffuseRoughness ) * ( 1.0 - material.metalness );
	#else
		vec3 diffuseBRDF = BRDF_Lambert( material.diffuseContribution );
	#endif
	reflectedLight.directDiffuse += irradiance * diffuseBRDF * ( 1.0 - F );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScattering, multiScattering );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScattering, multiScattering );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuseAlbedo = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness );
		vec3 diffuse = irradiance * RECIPROCAL_PI * diffuseAlbedo * ( 1.0 - singleScattering - multiScattering );
	#else
		vec3 diffuse = irradiance * BRDF_Lambert( material.diffuseContribution ) * ( 1.0 - singleScattering - multiScattering );
	#endif
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		sheenSpecularIndirect += irradiance * material.sheenColor * sheenAlbedo * RECIPROCAL_PI;
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		diffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectDiffuse += diffuse;
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	vec3 singleScatteringDielectric = vec3( 0.0 );
	vec3 multiScatteringDielectric = vec3( 0.0 );
	vec3 singleScatteringMetallic = vec3( 0.0 );
	vec3 multiScatteringMetallic = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscatteringIridescence( material.dfg, material.diffuseColor, material.specularF90, material.iridescence, material.iridescenceF0Metallic, singleScatteringMetallic, multiScatteringMetallic );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscattering( material.dfg, material.diffuseColor, material.specularF90, singleScatteringMetallic, multiScatteringMetallic );
	#endif
	vec3 singleScattering = mix( singleScatteringDielectric, singleScatteringMetallic, material.metalness );
	vec3 multiScattering = mix( multiScatteringDielectric, multiScatteringMetallic, material.metalness );
	vec3 indirectSpecular = radiance * ( singleScattering + multiScattering );
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}
vec3 computeMultiBounceOcclusion( const in float visibility, const in vec3 albedo ) {
	vec3 a = 2.0404 * albedo - 0.3324;
	vec3 b = - 4.7951 * albedo + 0.6417;
	vec3 c = 2.7552 * albedo + 0.6903;
	return max( vec3( visibility ), ( ( visibility * a + b ) * visibility + c ) * visibility );
}`,lights_fragment_begin:`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		vec3 iridescenceFresnelDielectric = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		vec3 iridescenceFresnelMetallic = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.diffuseColor );
		material.iridescenceFresnel = mix( iridescenceFresnelDielectric, iridescenceFresnelMetallic, material.metalness );
		material.iridescenceF0Dielectric = Schlick_to_F0( iridescenceFresnelDielectric, 1.0, dotNVi );
		material.iridescenceF0Metallic = Schlick_to_F0( iridescenceFresnelMetallic, 1.0, dotNVi );
	}
#endif
#ifdef STANDARD
	float dotNVms = saturate( dot( geometryNormal, geometryViewDir ) );
	material.dfg = textureLod( dfgLUT, vec2( material.roughness, dotNVms ), 0.0 ).rg;
	#if ( NUM_SUN_LIGHTS > 0 || NUM_DIR_LIGHTS > 0 || NUM_POINT_LIGHTS > 0 || NUM_SPOT_LIGHTS > 0 )
		float EssMs = material.dfg.x + material.dfg.y;
		material.multiScatteringCompensation = 1.0 + material.specularColorBlended * ( 1.0 / EssMs - 1.0 );
	#endif
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS ) && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SUN_LIGHTS > 0 ) && defined( RE_Direct )
	SunLight sunLight;
	#if defined( USE_SHADOWMAP ) && NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHTS; i ++ ) {
		sunLight = sunLights[ i ];
		getSunLightInfo( sunLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SUN_LIGHT_SHADOWS )
		sunLightShadow = sunLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getSunShadow( sunShadowMap[ i ], sunLightShadow, UNROLLED_LOOP_INDEX ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_LIGHT_PROBE_GRIDS > 0
		vec3 probeWorldPos = ( ( vec4( geometryPosition, 1.0 ) - viewMatrix[ 3 ] ) * viewMatrix ).xyz;
		vec3 probeWorldNormal = transformNormalByInverseViewMatrix( geometryNormal, viewMatrix );
		int probeGrid = - 1;
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( isInsideLightProbeGrid( probeWorldPos, probeWorldNormal, probesMin[ i ], probesMax[ i ], probesResolution[ i ] ) ) probeGrid = UNROLLED_LOOP_INDEX;
		}
		#pragma unroll_loop_end
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( probeGrid == UNROLLED_LOOP_INDEX ) irradiance += getLightProbeGridIrradiance( probesSH[ i ], probesMin[ i ], probesMax[ i ], probesResolution[ i ], probeWorldPos, probeWorldNormal ) * probesIntensity[ i ];
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 radianceNormal = getAnisotropyBentNormal( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 radianceNormal = geometryNormal;
	#endif
	vec3 radiance = getIndirectLightRadiance( reflect( - geometryViewDir, radianceNormal ), radianceNormal, material.roughness );
	#ifdef USE_RETROREFLECTION
		radiance = mix( radiance, getIndirectLightRadiance( geometryViewDir, radianceNormal, material.roughness ), saturate( material.retroreflectivity ) );
	#endif
	vec3 clearcoatRadiance = vec3( 0.0 );
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIndirectLightRadiance( reflect( - geometryViewDir, geometryClearcoatNormal ), geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,lights_fragment_maps:`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_PMREM )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			irradiance += getIBLIrradiance( geometryNormal );
		#endif
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 iblRadiance = getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 iblRadiance = getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_RETROREFLECTION
		#ifdef USE_ANISOTROPY
			vec3 retroIBLRadiance = getIBLAnisotropyRetroRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
		#else
			vec3 retroIBLRadiance = getIBLRetroRadiance( geometryViewDir, geometryNormal, material.roughness );
		#endif
		iblRadiance = mix( iblRadiance, retroIBLRadiance, saturate( material.retroreflectivity ) );
	#endif
	radiance += iblRadiance;
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,lights_fragment_end:`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,lightprobes_pars_fragment:`#if NUM_LIGHT_PROBE_GRIDS > 0
uniform highp sampler3D probesSH[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMin[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMax[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesResolution[ NUM_LIGHT_PROBE_GRIDS ];
uniform float probesIntensity[ NUM_LIGHT_PROBE_GRIDS ];
bool isInsideLightProbeGrid( vec3 worldPos, vec3 worldNormal, vec3 probesMin, vec3 probesMax, vec3 probesResolution ) {
	vec3 spacing = ( probesMax - probesMin ) / probesResolution;
	vec3 samplePos = worldPos + worldNormal * spacing * 0.5 * step( 1.5, probesResolution );
	vec3 margin = spacing * 0.01;
	return all( greaterThanEqual( samplePos, probesMin - margin ) ) && all( lessThanEqual( samplePos, probesMax + margin ) );
}
vec3 getLightProbeGridIrradiance( highp sampler3D probesSH, vec3 probesMin, vec3 probesMax, vec3 probesResolution, vec3 worldPos, vec3 worldNormal ) {
	vec3 res = probesResolution;
	vec3 gridRange = probesMax - probesMin;
	vec3 probeSpacing = gridRange / res;
	vec3 samplePos = worldPos + worldNormal * probeSpacing * 0.5;
	vec3 uvw = clamp( ( samplePos - probesMin ) / gridRange, 0.5 / res, 1.0 - 0.5 / res );
	float nz          = res.z;
	float paddedSlices = nz + 2.0;
	float atlasDepth  = 7.0 * paddedSlices;
	float uvZBase     = uvw.z * nz + 1.0;
	vec4 s0 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ), 0.0 );
	vec4 s1 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s2 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s3 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s4 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s5 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s6 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec3 c0 = s0.xyz;
	vec3 c1 = vec3( s0.w, s1.xy );
	vec3 c2 = vec3( s1.zw, s2.x );
	vec3 c3 = s2.yzw;
	vec3 c4 = s3.xyz;
	vec3 c5 = vec3( s3.w, s4.xy );
	vec3 c6 = vec3( s4.zw, s5.x );
	vec3 c7 = s5.yzw;
	vec3 c8 = s6.xyz;
	float x = worldNormal.x, y = worldNormal.y, z = worldNormal.z;
	vec3 result = c0 * 0.886227;
	result += c1 * 2.0 * 0.511664 * y;
	result += c2 * 2.0 * 0.511664 * z;
	result += c3 * 2.0 * 0.511664 * x;
	result += c4 * 2.0 * 0.429043 * x * y;
	result += c5 * 2.0 * 0.429043 * y * z;
	result += c6 * ( 0.743125 * z * z - 0.247708 );
	result += c7 * 2.0 * 0.429043 * x * z;
	result += c8 * 0.429043 * ( x * x - y * y );
	return max( result, vec3( 0.0 ) );
}
#endif`,logdepthbuf_fragment:`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,logdepthbuf_pars_fragment:`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,logdepthbuf_pars_vertex:`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,logdepthbuf_vertex:`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,map_fragment:`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,map_pars_fragment:`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,map_particle_fragment:`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,map_particle_pars_fragment:`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,metalnessmap_fragment:`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,metalnessmap_pars_fragment:`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,morphinstance_vertex:`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,morphcolor_vertex:`#if defined( USE_MORPHCOLORS )
	#if defined( USE_COLOR_ALPHA )
		vColor *= morphTargetBaseInfluence;
	#elif defined( USE_COLOR )
		vColor.rgb *= morphTargetBaseInfluence;
	#endif
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor.rgb += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,morphnormal_vertex:`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,morphtarget_pars_vertex:`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,morphtarget_vertex:`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,normal_fragment_begin:`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#ifdef DOUBLE_SIDED
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#ifdef DOUBLE_SIDED
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,normal_fragment_maps:`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#if defined( USE_PACKED_NORMALMAP )
		mapN = vec3( mapN.xy, sqrt( saturate( 1.0 - dot( mapN.xy, mapN.xy ) ) ) );
	#endif
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,normal_pars_fragment:`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,normal_pars_vertex:`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,normal_vertex:`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,normalmap_pars_fragment:`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,clearcoat_normal_fragment_begin:`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,clearcoat_normal_fragment_maps:`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,clearcoat_pars_fragment:`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,iridescence_pars_fragment:`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,opaque_fragment:`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,packing:`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	#ifdef USE_REVERSED_DEPTH_BUFFER
	
		return depth * ( far - near ) - far;
	#else
		return depth * ( near - far ) - near;
	#endif
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	
	#ifdef USE_REVERSED_DEPTH_BUFFER
		return ( near * far ) / ( ( near - far ) * depth - near );
	#else
		return ( near * far ) / ( ( far - near ) * depth - far );
	#endif
}`,premultiplied_alpha_fragment:`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,project_vertex:`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,dithering_fragment:`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,dithering_pars_fragment:`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,roughnessmap_fragment:`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,roughnessmap_pars_fragment:`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,shadowmap_pars_fragment:`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		#define SUN_LIGHT_CASCADES 2
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#else
			uniform sampler2D sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#endif
		uniform mat4 sunShadowMatrix[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		uniform vec4 sunShadowCascade[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
		struct SunLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SunLightShadow sunLightShadows[ NUM_SUN_LIGHT_SHADOWS ];
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#else
			uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#endif
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#else
			uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#endif
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform samplerCubeShadow pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#elif defined( SHADOWMAP_TYPE_BASIC )
			uniform samplerCube pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#endif
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float interleavedGradientNoise( vec2 position ) {
			return fract( 52.9829189 * fract( dot( position, vec2( 0.06711056, 0.00583715 ) ) ) );
		}
		vec2 vogelDiskSample( int sampleIndex, int samplesCount, float phi ) {
			const float goldenAngle = 2.399963229728653;
			float r = sqrt( ( float( sampleIndex ) + 0.5 ) / float( samplesCount ) );
			float theta = float( sampleIndex ) * goldenAngle + phi;
			return vec2( cos( theta ), sin( theta ) ) * r;
		}
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float getShadow( sampler2DShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
				vec2 radius = shadowRadius * texelSize;
				float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
				shadow = (
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 0, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 1, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 2, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 3, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 4, 5, phi ) * radius, shadowCoord.z ) )
				) * 0.2;
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#elif defined( SHADOWMAP_TYPE_VSM )
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 distribution = textureLod( shadowMap, shadowCoord.xy, 0.0 ).rg;
				float mean = distribution.x;
				float variance = distribution.y * distribution.y;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					float hard_shadow = step( mean, shadowCoord.z );
				#else
					float hard_shadow = step( shadowCoord.z, mean );
				#endif
				
				if ( hard_shadow == 1.0 ) {
					shadow = 1.0;
				} else {
					variance = max( variance, 0.0000001 );
					float d = shadowCoord.z - mean;
					float p_max = variance / ( variance + d * d );
					p_max = clamp( ( p_max - 0.3 ) / 0.65, 0.0, 1.0 );
					shadow = max( hard_shadow, p_max );
				}
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#else
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				float depth = textureLod( shadowMap, shadowCoord.xy, 0.0 ).r;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					shadow = step( depth, shadowCoord.z );
				#else
					shadow = step( shadowCoord.z, depth );
				#endif
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#endif
	#if NUM_SUN_LIGHT_SHADOWS > 0
		float getSunShadow(
			#if defined( SHADOWMAP_TYPE_PCF )
				sampler2DShadow shadowMap,
			#else
				sampler2D shadowMap,
			#endif
			SunLightShadow sunLightShadow,
			int shadowIndex
		) {
			vec4 shadowWorldPosition = vec4( vSunShadowWorldPosition.xyz + vSunShadowWorldNormal * sunLightShadow.shadowNormalBias, 1.0 );
			float viewDepth = vSunShadowWorldPosition.w;
			int cascadeOffset = shadowIndex * SUN_LIGHT_CASCADES;
			float shadow = 1.0;
			for ( int i = SUN_LIGHT_CASCADES - 1; i >= 0; i -- ) {
				vec4 cascade = sunShadowCascade[ cascadeOffset + i ];
				if ( viewDepth >= cascade.x && viewDepth < cascade.y ) {
					float cascadeShadow = getShadow(
						shadowMap,
						sunLightShadow.shadowMapSize,
						sunLightShadow.shadowIntensity,
						sunLightShadow.shadowBias,
						sunLightShadow.shadowRadius,
						sunShadowMatrix[ cascadeOffset + i ] * shadowWorldPosition
					);
					shadow = mix( cascadeShadow, shadow, smoothstep( cascade.z, cascade.y, viewDepth ) );
				}
			}
			return shadow;
		}
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	#if defined( SHADOWMAP_TYPE_PCF )
	float getPointShadow( samplerCubeShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 bd3D = normalize( lightToPosition );
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float lightDistance = length( lightToPosition );
			float depthRange = shadowCameraFar - shadowCameraNear;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				float depthA = - shadowCameraNear / depthRange - shadowBias;
				float depthB = shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#else
				float depthA = shadowCameraFar / depthRange + shadowBias;
				float depthB = - shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#endif
			float texelSize = shadowRadius / shadowMapSize.x;
			vec3 absDir = abs( bd3D );
			vec3 tangent = absDir.x > absDir.z ? vec3( 0.0, 1.0, 0.0 ) : vec3( 1.0, 0.0, 0.0 );
			tangent = normalize( cross( bd3D, tangent ) );
			vec3 bitangent = cross( bd3D, tangent );
			float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
			shadow = 0.0;
			for ( int i = 0; i < 5; i ++ ) {
				vec2 offset = vogelDiskSample( i, 5, phi );
				vec3 direction = bd3D + ( tangent * offset.x + bitangent * offset.y ) * texelSize;
				vec3 absDirection = abs( direction );
				float dp = depthA + depthB / max( max( absDirection.x, absDirection.y ), absDirection.z );
				shadow += texture( shadowMap, vec4( direction, dp ) );
			}
			shadow *= 0.2;
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#elif defined( SHADOWMAP_TYPE_BASIC )
	float getPointShadow( samplerCube shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			float depth = textureLod( shadowMap, bd3D, 0.0 ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,shadowmap_pars_vertex:`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,shadowmap_vertex:`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	#ifdef HAS_NORMAL
		vec3 shadowWorldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
	#else
		vec3 shadowWorldNormal = vec3( 0.0 );
	#endif
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_SUN_LIGHT_SHADOWS > 0
		vSunShadowWorldPosition = vec4( worldPosition.xyz, - mvPosition.z );
		vSunShadowWorldNormal = shadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,shadowmask_pars_fragment:`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHT_SHADOWS; i ++ ) {
		sunLight = sunLightShadows[ i ];
		shadow *= receiveShadow ? getSunShadow( sunShadowMap[ i ], sunLight, UNROLLED_LOOP_INDEX ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0 && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,skinbase_vertex:`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,skinning_pars_vertex:`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,skinning_vertex:`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,skinnormal_vertex:`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,specularmap_fragment:`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,specularmap_pars_fragment:`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,tonemapping_fragment:`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,tonemapping_pars_fragment:`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,transmission_fragment:`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseContribution, material.specularColorBlended, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,transmission_pars_fragment:`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		#else
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,uv_pars_fragment:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	varying vec2 vDiffuseRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,uv_pars_vertex:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	uniform mat3 diffuseRoughnessMapTransform;
	varying vec2 vDiffuseRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,uv_vertex:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	vDiffuseRoughnessMapUv = ( diffuseRoughnessMapTransform * vec3( DIFFUSE_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,worldpos_vertex:`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,background_vert:`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,background_frag:`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,backgroundCube_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,backgroundCube_frag:`uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <envmap_common_pars_fragment>
#ifndef ENVMAP_TYPE_PMREM
vec3 cubeDirection( int axis, float side, vec2 uv ) {
	vec3 d = vec3( 2.0 * uv - 1.0, side );
	return axis == 0 ? d.zxy : axis == 1 ? d.yzx : d;
}
vec4 sampleBlurred( vec3 direction ) {
	vec3 a = abs( direction );
	int axis = a.x > a.z && a.x > a.y ? 0 : a.z > a.y ? 2 : 1;
	vec3 d = direction / max( max( a.x, a.y ), a.z );
	float side = d[ axis ];
	vec2 uv = 0.5 * ( axis == 0 ? d.yz : axis == 1 ? d.zx : d.xy ) + 0.5;
	float size = float( textureSize( envMap, 0 ).x );
	vec2 p = uv * size - 0.5;
	vec2 i = floor( p );
	vec2 f = p - i;
	vec2 s1 = ( 1.0 + f * ( 3.0 + f * ( 3.0 - 2.0 * f ) ) ) / 6.0;
	vec2 s0 = 1.0 - s1;
	vec2 q = 1.0 - f;
	vec2 t0 = ( i + 0.5 - q * q * q / ( 6.0 * s0 ) ) / size;
	vec2 t1 = ( i + 1.5 + f * f * f / ( 6.0 * s1 ) ) / size;
	return mix(
		mix( textureCube( envMap, cubeDirection( axis, side, t0 ) ), textureCube( envMap, cubeDirection( axis, side, vec2( t1.x, t0.y ) ) ), s1.x ),
		mix( textureCube( envMap, cubeDirection( axis, side, vec2( t0.x, t1.y ) ) ), textureCube( envMap, cubeDirection( axis, side, t1 ) ), s1.x ),
		s1.y
	);
}
#endif
void main() {
	#ifdef ENVMAP_TYPE_PMREM
		vec4 texColor = textureLod( envMap, backgroundRotation * vWorldDirection, roughnessToMip( backgroundBlurriness ) );
	#else
		vec3 direction = backgroundRotation * vWorldDirection;
		vec4 texColor;
		if ( backgroundBlurriness > 0.0 ) {
			texColor = sampleBlurred( direction );
		} else {
			texColor = textureCube( envMap, direction );
		}
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,cube_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,cube_frag:`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,depth_vert:`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,depth_frag:`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	#ifdef USE_REVERSED_DEPTH_BUFFER
		float fragCoordZ = vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ];
	#else
		float fragCoordZ = 0.5 * vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ] + 0.5;
	#endif
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,distance_vert:`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,distance_frag:`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = vec4( dist, 0.0, 0.0, 1.0 );
}`,equirect_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,equirect_frag:`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,linedashed_vert:`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,linedashed_frag:`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,meshbasic_vert:`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,meshbasic_frag:`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshlambert_vert:`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,meshlambert_frag:`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshmatcap_vert:`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,meshmatcap_frag:`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshnormal_vert:`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,meshnormal_frag:`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( normalize( normal ) * 0.5 + 0.5, diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,meshphong_vert:`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,meshphong_frag:`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshphysical_vert:`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,meshphysical_frag:`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DIFFUSE_ROUGHNESS
	uniform float diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		uniform sampler2D diffuseRoughnessMap;
	#endif
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_RETROREFLECTION
	uniform float retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
 
		outgoingLight = outgoingLight + sheenSpecularDirect + sheenSpecularIndirect;
 
 	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshtoon_vert:`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,meshtoon_frag:`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,points_vert:`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,points_frag:`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,shadow_vert:`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,shadow_frag:`uniform vec3 color;
uniform float opacity;
#include <common>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,sprite_vert:`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,sprite_frag:`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`},un=class extends V{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},r=[n,n,n,n,n,n];this.texture=new E(r),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},r=new ue(5,5,5),a=new C({name:`CubemapFromEquirect`,uniforms:F(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:1,blending:0});a.uniforms.tEquirect.value=t;let o=new m(r,a),s=t.minFilter;return t.minFilter===1008&&(t.minFilter=de),new i(1,10,this).update(e,o),t.minFilter=s,o.geometry.dispose(),o.material.dispose(),this}clear(e,t=!0,n=!0,r=!0){let i=e.getRenderTarget();for(let i=0;i<6;i++)e.setRenderTarget(this,i),e.clear(t,n,r);e.setRenderTarget(i)}},q=class{constructor(e,t){this._renderer=e,this._name=t,this._cubeCamera=new i(1,10,null),this._boxMesh=new m(new ue(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(e,t){let n;return e.mapping===301||e.mapping===302?(this._cubemapMaterial===null&&(this._cubemapMaterial=pn(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=fn(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=e,this.render(t,0,n),t}render(e,t,n){let r=this._boxMesh,i=this._cubeCamera;r.material=n,i.renderTarget=e,i.activeMipmapLevel=t;let a=e.width>>t;e.viewport.set(0,0,a,a),i.update(this._renderer,r),e.viewport.set(0,0,e.width,e.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=pn(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=fn(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function J(e,t,n){return new un(e,{minFilter:_t,generateMipmaps:t,type:lt,colorSpace:pe,depthBuffer:n})}function dn(e,t,n){return new C({name:e,uniforms:t,vertexShader:K.cube_vert,fragmentShader:n,side:1,blending:0,depthTest:!1,depthWrite:!1})}function fn(e){return dn(e+`EquirectangularToCubemap`,{envMap:{value:null}},`

		varying vec3 vWorldDirection;

		uniform sampler2D envMap;

		#include <common>

		void main() {

			// Average four subpixel samples to preserve small, bright features.
			vec3 direction = normalize( vWorldDirection );
			vec3 dx = dFdx( direction ) * 0.25;
			vec3 dy = dFdy( direction ) * 0.25;

			vec3 color = textureLod( envMap, equirectUv( normalize( direction - dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction - dx + dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx + dy ) ), 0.0 ).rgb;
			gl_FragColor = vec4( color * 0.25, 1.0 );

		}
	`)}function pn(e){return dn(e+`CubemapToCubemap`,{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var mn=256,hn=256,gn=512,_n=class{constructor(e){this._cubeMapGenerator=new q(e,`BackgroundBlur`),this._sourceTarget=null,this._blurMaterial=null}fromTexture(e,t,n=null){let r=t*9-1,i=(r<0?Math.max(r+1,0):2**r)/64,a=Math.min(Math.max(p(6/i),16),mn),o=Math.min(2*a,hn),s=2/o,c=2/a,l=Math.max(Math.sqrt(Math.max(i*i-c*c/3-s*s/6,0)),.25*c);n!==null&&n.width!==a&&(n.dispose(),n=null),n===null&&(n=J(a,!1,!1),n.texture.minFilter=de);let u=this._getSourceTarget(e);this._blurMaterial===null&&(this._blurMaterial=er());let d=this._blurMaterial.uniforms;return d.envMap.value=u.texture,d.falloff.value=-.5/(l*l),d.level.value=Math.log2(u.width/o),d.sourceSize.value=o,d.radius.value=a>16?Math.ceil(4*l/s):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(e){let t=e.image,n=e.mapping===301||e.mapping===302?t[0].width||t[0].image.width:t.width/8,r=Math.min(Math.max(p(n),hn),gn);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=J(r,!0,!1)),this._cubeMapGenerator.fromTexture(e,this._sourceTarget),this._sourceTarget}};function er(){return dn(`BackgroundBlur`,{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

		#include <common>

		uniform samplerCube envMap;
		uniform float falloff;
		uniform float level;
		uniform int sourceSize;
		uniform int radius;

		varying vec3 vWorldDirection;

		// The texels of a cube map get smaller towards the edges of a face.
		// Taps read a coarser level there, so that they do not skip texels.
		vec3 sampleSource( vec3 tap ) {

			vec3 a = abs( tap );

			float m = max( a.x, max( a.y, a.z ) );

			return textureLod( envMap, tap, m < 1.0 ? level - 2.0 * log2( m ) : level ).rgb;

		}

		void main() {

			vec3 direction = normalize( vWorldDirection );
			float spacing = 2.0 / float( sourceSize );
			vec3 color = vec3( 0.0 );
			float weightSum = 0.0;

			if ( radius > 0 ) {

				vec3 up = abs( direction.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
				vec3 tangent = normalize( cross( up, direction ) );
				vec3 bitangent = cross( direction, tangent );

				// Weight tangent-plane taps by angular Gaussian and solid angle.
				// Uniform bounds prevent loop unrolling.
				int radius2 = radius * radius;

				for ( int i = - radius; i <= radius; i ++ ) {

					int jMax = int( sqrt( float( radius2 - i * i ) + 0.5 ) );
					float ox = float( i ) * spacing;
					vec3 row = direction + ox * tangent;

					for ( int j = 0; j <= jMax; j ++ ) {

						float oy = float( j ) * spacing;
						float r2 = ox * ox + oy * oy;
						float theta = atan( sqrt( r2 ) );
						float invR = inversesqrt( 1.0 + r2 );
						float weight = exp( falloff * theta * theta ) * invR * invR * invR;
						vec3 dy = oy * bitangent;

						color += weight * sampleSource( row + dy );
						weightSum += weight;

						// Mirrored taps share Gaussian and solid angle weights.
						if ( j > 0 ) {

							color += weight * sampleSource( row - dy );
							weightSum += weight;

						}

					}

				}

			} else {

				// Wide blurs pair every texel of the source with its antipode.
				for ( int axis = 0; axis < 3; axis ++ ) {

					for ( int y = 0; y < sourceSize; y ++ ) {

						for ( int x = 0; x < sourceSize; x ++ ) {

							vec2 st = ( vec2( float( x ), float( y ) ) + 0.5 ) * spacing - 1.0;

							vec3 d = axis == 0 ? vec3( 1.0, st ) : axis == 1 ? vec3( st.x, 1.0, st.y ) : vec3( st, 1.0 );
							float r2 = dot( d, d );
							float solidAngle = inversesqrt( r2 * r2 * r2 );
							float theta = acos( clamp( dot( direction, d * inversesqrt( r2 ) ), - 1.0, 1.0 ) );
							float weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, d, level ).rgb;
							weightSum += weight;

							theta = PI - theta;
							weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, - d, level ).rgb;
							weightSum += weight;

						}

					}

				}

			}

			gl_FragColor = vec4( color / weightSum, 1.0 );

		}
	`)}var Y={common:{diffuse:{value:new u(0xffffff)},opacity:{value:1},map:{value:null},mapTransform:{value:new W},alphaMap:{value:null},alphaMapTransform:{value:new W},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new W}},envmap:{envMap:{value:null},envMapRotation:{value:new W},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new W}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new W}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new W},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new W},normalScale:{value:new H(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new W},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new W}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new W}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new W}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new u(0xffffff)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new u(0xffffff)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new W},alphaTest:{value:0},uvTransform:{value:new W}},sprite:{diffuse:{value:new u(0xffffff)},opacity:{value:1},center:{value:new H(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new W},alphaMap:{value:null},alphaMapTransform:{value:new W},alphaTest:{value:0}}},X={basic:{uniforms:o([Y.common,Y.specularmap,Y.envmap,Y.aomap,Y.lightmap,Y.fog]),vertexShader:K.meshbasic_vert,fragmentShader:K.meshbasic_frag},lambert:{uniforms:o([Y.common,Y.specularmap,Y.envmap,Y.aomap,Y.lightmap,Y.emissivemap,Y.bumpmap,Y.normalmap,Y.displacementmap,Y.fog,Y.lights,{emissive:{value:new u(0)},envMapIntensity:{value:1}}]),vertexShader:K.meshlambert_vert,fragmentShader:K.meshlambert_frag},phong:{uniforms:o([Y.common,Y.specularmap,Y.envmap,Y.aomap,Y.lightmap,Y.emissivemap,Y.bumpmap,Y.normalmap,Y.displacementmap,Y.fog,Y.lights,{emissive:{value:new u(0)},specular:{value:new u(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:K.meshphong_vert,fragmentShader:K.meshphong_frag},standard:{uniforms:o([Y.common,Y.envmap,Y.aomap,Y.lightmap,Y.emissivemap,Y.bumpmap,Y.normalmap,Y.displacementmap,Y.roughnessmap,Y.metalnessmap,Y.fog,Y.lights,{emissive:{value:new u(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:K.meshphysical_vert,fragmentShader:K.meshphysical_frag},toon:{uniforms:o([Y.common,Y.aomap,Y.lightmap,Y.emissivemap,Y.bumpmap,Y.normalmap,Y.displacementmap,Y.gradientmap,Y.fog,Y.lights,{emissive:{value:new u(0)}}]),vertexShader:K.meshtoon_vert,fragmentShader:K.meshtoon_frag},matcap:{uniforms:o([Y.common,Y.bumpmap,Y.normalmap,Y.displacementmap,Y.fog,{matcap:{value:null}}]),vertexShader:K.meshmatcap_vert,fragmentShader:K.meshmatcap_frag},points:{uniforms:o([Y.points,Y.fog]),vertexShader:K.points_vert,fragmentShader:K.points_frag},dashed:{uniforms:o([Y.common,Y.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:K.linedashed_vert,fragmentShader:K.linedashed_frag},depth:{uniforms:o([Y.common,Y.displacementmap]),vertexShader:K.depth_vert,fragmentShader:K.depth_frag},normal:{uniforms:o([Y.common,Y.bumpmap,Y.normalmap,Y.displacementmap,{opacity:{value:1}}]),vertexShader:K.meshnormal_vert,fragmentShader:K.meshnormal_frag},sprite:{uniforms:o([Y.sprite,Y.fog]),vertexShader:K.sprite_vert,fragmentShader:K.sprite_frag},background:{uniforms:{uvTransform:{value:new W},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:K.background_vert,fragmentShader:K.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new W}},vertexShader:K.backgroundCube_vert,fragmentShader:K.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:K.cube_vert,fragmentShader:K.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:K.equirect_vert,fragmentShader:K.equirect_frag},distance:{uniforms:o([Y.common,Y.displacementmap,{referencePosition:{value:new B},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:K.distance_vert,fragmentShader:K.distance_frag},shadow:{uniforms:o([Y.lights,Y.fog,{color:{value:new u(0)},opacity:{value:1}}]),vertexShader:K.shadow_vert,fragmentShader:K.shadow_frag}};X.physical={uniforms:o([X.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new W},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new W},clearcoatNormalScale:{value:new H(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new W},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new W},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new W},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new W},sheen:{value:0},sheenColor:{value:new u(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new W},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new W},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new W},transmissionSamplerSize:{value:new H},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new W},attenuationDistance:{value:0},attenuationColor:{value:new u(0)},specularColor:{value:new u(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new W},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new W},anisotropyVector:{value:new H},anisotropyMap:{value:null},anisotropyMapTransform:{value:new W}}]),vertexShader:K.meshphysical_vert,fragmentShader:K.meshphysical_frag};var tr={r:0,b:0,g:0},nr=new ae,rr=new W;rr.set(-1,0,0,0,1,0,0,0,1);function ir(e,t,n,r,i,a){let o=new u(0),s=i===!0?0:1,c,l,d=null,f=0,p=null,h=new WeakMap,g=null;function _(e){let n=e.isScene===!0?e.background:null;if(n&&n.isTexture){let r=n.mapping;n=(r===301||r===302||r===303||r===304)&&e.backgroundBlurriness>0&&n.isPMREMTexture===!1?y(e):t.get(n)}return n}function y(t){let n=t.background,r=h.get(t);r===void 0&&(r={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){r.texture.removeEventListener(`dispose`,r.onTextureDispose),r.texture=null,r.renderTarget.dispose(),r.renderTarget=null}},h.set(t,r));let i=t.backgroundBlurriness;if(r.texture!==n||r.version!==n.pmremVersion||r.blurriness!==i){let t=n.image;if(!(t&&(n.isCubeTexture===!0?t.length===6&&t.includes(void 0)===!1:t.height>0)))return null;g===null&&(g=new _n(e)),r.renderTarget=g.fromTexture(n,i,r.renderTarget),r.texture!==n&&(r.texture!==null&&r.texture.removeEventListener(`dispose`,r.onTextureDispose),n.addEventListener(`dispose`,r.onTextureDispose),r.texture=n),r.version=n.pmremVersion,r.blurriness=i}return r.renderTarget.texture}function b(t,r){t.getRGB(tr,N(e)),n.buffers.color.setClear(tr.r,tr.g,tr.b,r,a)}return{getClearColor:function(){return o},setClearColor:function(e,t=1){o.set(e),s=t,b(o,s)},getClearAlpha:function(){return s},setClearAlpha:function(e){s=e,b(o,s)},render:function(t){let r=!1,i=_(t);i===null?b(o,s):i&&i.isColor&&(b(i,1),r=!0);let c=e.xr.getEnvironmentBlendMode();c===`additive`?n.buffers.color.setClear(0,0,0,1,a):c===`alpha-blend`&&n.buffers.color.setClear(0,0,0,0,a),(e.autoClear||r)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil))},addToRenderList:function(t,n){let i=_(n);i&&i.isCubeTexture?(l===void 0&&(l=new m(new ue(1,1,1),new C({name:`BackgroundCubeMaterial`,uniforms:F(X.backgroundCube.uniforms),vertexShader:X.backgroundCube.vertexShader,fragmentShader:X.backgroundCube.fragmentShader,side:1,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute(`normal`),l.geometry.deleteAttribute(`uv`),l.onBeforeRender=function(e,t,n){this.matrixWorld.copyPosition(n.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(l)),l.material.uniforms.envMap.value=i,l.material.uniforms.backgroundBlurriness.value=n.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=n.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(nr.makeRotationFromEuler(n.backgroundRotation)).transpose(),i.isRenderTargetTexture===!1&&l.material.uniforms.backgroundRotation.value.premultiply(rr),l.material.toneMapped=M.getTransfer(i.colorSpace)!==se,(d!==i||f!==i.version||p!==e.toneMapping)&&(l.material.needsUpdate=!0,d=i,f=i.version,p=e.toneMapping),l.layers.enableAll(),t.unshift(l,l.geometry,l.material,0,0,null)):i&&i.isTexture&&(c===void 0&&(c=new m(new v(2,2),new C({name:`BackgroundMaterial`,uniforms:F(X.background.uniforms),vertexShader:X.background.vertexShader,fragmentShader:X.background.fragmentShader,side:0,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute(`normal`),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(c)),c.material.uniforms.t2D.value=i,c.material.uniforms.backgroundIntensity.value=n.backgroundIntensity,c.material.toneMapped=M.getTransfer(i.colorSpace)!==se,i.matrixAutoUpdate===!0&&i.updateMatrix(),c.material.uniforms.uvTransform.value.copy(i.matrix),(d!==i||f!==i.version||p!==e.toneMapping)&&(c.material.needsUpdate=!0,d=i,f=i.version,p=e.toneMapping),c.layers.enableAll(),t.unshift(c,c.geometry,c.material,0,0,null))},dispose:function(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),h=new WeakMap,g!==null&&(g.dispose(),g=null)}}}function ar(e,t){let n=e.getParameter(e.MAX_VERTEX_ATTRIBS),r={},i=u(null),a=i,o=!1;function s(t){return e.bindVertexArray(t)}function c(t){return e.deleteVertexArray(t)}function l(t,n,i,a){let o=a.wireframe===!0,s=r[n.id];s===void 0&&(s={},r[n.id]=s);let c=t.isInstancedMesh===!0?t.id:0,l=s[c];l===void 0&&(l={},s[c]=l);let d=l[i.id];d===void 0&&(d={},l[i.id]=d);let f=d[o];return f===void 0&&(f=u(e.createVertexArray()),d[o]=f),f}function u(e){let t=[],r=[],i=[];for(let e=0;e<n;e++)t[e]=0,r[e]=0,i[e]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:t,enabledAttributes:r,attributeDivisors:i,object:e,attributes:{},index:null}}function d(e,t,n,r){let i=a.attributes,o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=i[t],r=o[t];if(r===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(r=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(r=e.instanceColor)),n===void 0||n.attribute!==r||r&&n.data!==r.data)return!0;s++}return a.attributesNum!==s||a.index!==r}function f(e,t,n,r){let i={},o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=o[t];n===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(n=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(n=e.instanceColor));let r={};r.attribute=n,n&&n.data&&(r.data=n.data),i[t]=r,s++}a.attributes=i,a.attributesNum=s,a.index=r}function p(){let e=a.newAttributes;for(let t=0,n=e.length;t<n;t++)e[t]=0}function m(e){h(e,0)}function h(t,n){let r=a.newAttributes,i=a.enabledAttributes,o=a.attributeDivisors;r[t]=1,i[t]===0&&(e.enableVertexAttribArray(t),i[t]=1),o[t]!==n&&(e.vertexAttribDivisor(t,n),o[t]=n)}function g(){let t=a.newAttributes,n=a.enabledAttributes;for(let r=0,i=n.length;r<i;r++)n[r]!==t[r]&&(e.disableVertexAttribArray(r),n[r]=0)}function _(t,n,r,i,a,o,s){s===!0?e.vertexAttribIPointer(t,n,r,a,o):e.vertexAttribPointer(t,n,r,i,a,o)}function v(n,r,i,a){p();let o=a.attributes,s=i.getAttributes(),c=r.defaultAttributeValues;for(let r in s){let i=s[r];if(i.location>=0){let s=o[r];if(s===void 0&&(r===`instanceMatrix`&&n.instanceMatrix&&(s=n.instanceMatrix),r===`instanceColor`&&n.instanceColor&&(s=n.instanceColor)),s!==void 0){let r=s.normalized,o=s.itemSize,c=t.get(s);if(c===void 0)continue;let l=c.buffer,u=c.type,d=c.bytesPerElement,f=u===e.INT||u===e.UNSIGNED_INT||s.gpuType===1013;if(s.isInterleavedBufferAttribute){let t=s.data,c=t.isInterleavedBuffer===!0?t.stride:t.itemSize,p=s.offset;if(t.isInstancedInterleavedBuffer||t.isInstancedBufferAttribute){for(let e=0;e<i.locationSize;e++)h(i.location+e,t.meshPerAttribute);n.isInstancedMesh!==!0&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=t.meshPerAttribute*t.count)}else for(let e=0;e<i.locationSize;e++)m(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)_(i.location+e,o/i.locationSize,u,r,c*d,(p+o/i.locationSize*e)*d,f)}else{if(s.isInstancedBufferAttribute){for(let e=0;e<i.locationSize;e++)h(i.location+e,s.meshPerAttribute);n.isInstancedMesh!==!0&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=s.meshPerAttribute*s.count)}else for(let e=0;e<i.locationSize;e++)m(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)_(i.location+e,o/i.locationSize,u,r,o*d,o/i.locationSize*e*d,f)}}else if(c!==void 0){let t=c[r];if(t!==void 0)switch(t.length){case 2:e.vertexAttrib2fv(i.location,t);break;case 3:e.vertexAttrib3fv(i.location,t);break;case 4:e.vertexAttrib4fv(i.location,t);break;default:e.vertexAttrib1fv(i.location,t)}}}}g()}function y(){b(),o=!0,a!==i&&(a=i,s(a.object))}function b(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:function(n,r,i,c,u){let p=!1,m=l(n,c,i,r);a!==m&&(a=m,s(a.object)),(p=d(n,c,i,u))&&f(n,c,i,u),u!==null&&t.update(u,e.ELEMENT_ARRAY_BUFFER),(p||o)&&(o=!1,v(n,r,i,c),u!==null&&e.bindBuffer(e.ELEMENT_ARRAY_BUFFER,t.get(u).buffer))},reset:y,resetDefaultState:b,dispose:function(){y();for(let e in r){let t=r[e];for(let e in t){let n=t[e];for(let e in n){let t=n[e];for(let e in t)c(t[e].object),delete t[e];delete n[e]}}delete r[e]}},releaseStatesOfGeometry:function(e){if(r[e.id]===void 0)return;let t=r[e.id];for(let e in t){let n=t[e];for(let e in n){let t=n[e];for(let e in t)c(t[e].object),delete t[e];delete n[e]}}delete r[e.id]},releaseStatesOfObject:function(e){for(let t in r){let n=r[t],i=e.isInstancedMesh===!0?e.id:0,a=n[i];if(a!==void 0){for(let e in a){let t=a[e];for(let e in t)c(t[e].object),delete t[e];delete a[e]}delete n[i],Object.keys(n).length===0&&delete r[t]}}},releaseStatesOfProgram:function(e){for(let t in r){let n=r[t];for(let t in n){let r=n[t];if(r[e.id]===void 0)continue;let i=r[e.id];for(let e in i)c(i[e].object),delete i[e];delete r[e.id]}}},initAttributes:p,enableAttribute:m,disableUnusedAttributes:g}}function or(e,t,n){let r;this.setMode=function(e){r=e},this.render=function(t,i){e.drawArrays(r,t,i),n.update(i,r,1)},this.renderInstances=function(t,i,a){a!==0&&(e.drawArraysInstanced(r,t,i,a),n.update(i,r,a))},this.renderMultiDraw=function(e,i,a){if(a===0)return;t.get(`WEBGL_multi_draw`).multiDrawArraysWEBGL(r,e,0,i,0,a);let o=0;for(let e=0;e<a;e++)o+=i[e];n.update(o,r,1)}}function sr(e,t,n,r){let i;function a(t){if(t===`highp`){if(e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.HIGH_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.HIGH_FLOAT).precision>0)return`highp`;t=`mediump`}return t===`mediump`&&e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.MEDIUM_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.MEDIUM_FLOAT).precision>0?`mediump`:`lowp`}let o=n.precision===void 0?`highp`:n.precision,s=a(o);s!==o&&(O(`WebGLRenderer:`,o,`not supported, using`,s,`instead.`),o=s);let c=n.reversedDepthBuffer===!0&&t.has(`EXT_clip_control`),l=n.logarithmicDepthBuffer===!0&&c===!1;n.reversedDepthBuffer===!0&&c===!1&&O(`WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer.`),n.logarithmicDepthBuffer===!0&&c===!0&&O(`WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.`);let u=e.getParameter(e.MAX_TEXTURE_IMAGE_UNITS),d=e.getParameter(e.MAX_VERTEX_TEXTURE_IMAGE_UNITS),f=e.getParameter(e.MAX_TEXTURE_SIZE),p=e.getParameter(e.MAX_CUBE_MAP_TEXTURE_SIZE),m=e.getParameter(e.MAX_VERTEX_ATTRIBS),h=e.getParameter(e.MAX_VERTEX_UNIFORM_VECTORS),g=e.getParameter(e.MAX_VARYING_VECTORS),_=e.getParameter(e.MAX_FRAGMENT_UNIFORM_VECTORS),v=e.getParameter(e.MAX_SAMPLES),y=e.getParameter(e.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:function(){if(i!==void 0)return i;if(t.has(`EXT_texture_filter_anisotropic`)===!0){let n=t.get(`EXT_texture_filter_anisotropic`);i=e.getParameter(n.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i},getMaxPrecision:a,textureFormatReadable:function(t){return t===1023||r.convert(t)===e.getParameter(e.IMPLEMENTATION_COLOR_READ_FORMAT)},textureTypeReadable:function(n){let i=n===1016&&(t.has(`EXT_color_buffer_half_float`)||t.has(`EXT_color_buffer_float`));return!(n!==1009&&n!==1015&&!i&&r.convert(n)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_TYPE))},precision:o,logarithmicDepthBuffer:l,reversedDepthBuffer:c,maxTextures:u,maxVertexTextures:d,maxTextureSize:f,maxCubemapSize:p,maxAttributes:m,maxVertexUniforms:h,maxVaryings:g,maxFragmentUniforms:_,maxSamples:v,samples:y}}function cr(e){let t=this,n=null,r=0,i=!1,a=!1,o=new z,s=new W,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(e,t){let n=e.length!==0||t||r!==0||i;return i=t,r=e.length,n},this.beginShadows=function(){a=!0,l(null)},this.endShadows=function(){a=!1},this.setGlobalState=function(e,t){n=l(e,t,0)},this.setState=function(o,s,u){let d=o.clippingPlanes,f=o.clipIntersection,p=o.clipShadows,m=e.get(o);if(!i||d===null||d.length===0||a&&!p)a?l(null):(c.value!==n&&(c.value=n,c.needsUpdate=r>0),t.numPlanes=r,t.numIntersection=0);else{let e=a?0:r,t=e*4,i=m.clippingState||null;c.value=i,i=l(d,s,t,u);for(let e=0;e!==t;++e)i[e]=n[e];m.clippingState=i,this.numIntersection=f?this.numPlanes:0,this.numPlanes+=e}};function l(e,n,r,i){let a=e===null?0:e.length,l=null;if(a!==0){if(l=c.value,i!==!0||l===null){let t=r+a*4,i=n.matrixWorldInverse;s.getNormalMatrix(i),(l===null||l.length<t)&&(l=new Float32Array(t));for(let t=0,n=r;t!==a;++t,n+=4)o.copy(e[t]).applyMatrix4(i,s),o.normal.toArray(l,n),l[n+3]=o.constant}c.value=l,c.needsUpdate=!0}return t.numPlanes=a,t.numIntersection=0,l}}var lr=256,ur=3,dr=20,fr=256,pr=16,mr=3,hr=new B,gr=new u,_r=class e{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new q(e,`PMREM`),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,r=100,a={}){let{size:o=256,position:s=hr}=a,c=this._renderer;this._setSize(o);let l=this._allocateTarget(),u=this._getSourceTarget(!0);t>0&&(u.texture.mipmapsAutoUpdate=!1);let d=c.autoClear,f=c.autoClearColor,p=c.autoClearDepth,m=c.autoClearStencil,h=e.background;c.autoClear=!0,c.autoClearColor=!0,c.autoClearDepth=!0,c.autoClearStencil=!0,h===null&&(e.background=c.getClearColor(gr));let g=new i(n,r,u);return g.position.copy(s),g.update(c,e),c.autoClear=d,c.autoClearColor=f,c.autoClearDepth=p,c.autoClearStencil=m,e.background=h,t>0&&(u.texture.mipmapsAutoUpdate=!0,this._blur(l,t)),this._applyPMREM(l),l}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(lr,p(e))}_fromTexture(e,t){e.mapping===301||e.mapping===302?this._setSize(e.image.length===0?lr:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._cubeMapGenerator.fromTexture(e,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=J(e,!1,!1),n=Math.log2(e)-ur;for(let r=0;r<=n;r++)t.texture.mipmaps.push({width:e>>r,height:e>>r});return t.texture.name=`PMREM`,t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=J(t,!0,e)),this._sourceTarget}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=ei(),this._integrationMaterial=ti());let n=this._cubeSize,r=t.texture.mipmaps.length-1,i=this._ggxMaterial.uniforms;i.envMap.value=this._sourceTarget.texture;let a=this._integrationMaterial.uniforms;a.envMap.value=this._sourceTarget.texture,a.sourceLod.value=Math.log2(n/pr);for(let o=0;o<=r;o++){let s=e.lodToRoughness(o,r);if(o>r-mr)a.roughness.value=s,this._cubeMapGenerator.render(t,o,this._integrationMaterial);else{let e=s>0?Math.log2(n)+.5*Math.log2(6/(fr*s**4))+.5:0;i.roughness.value=s,i.lodBias.value=e,this._cubeMapGenerator.render(t,o,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=ni());let n=this._blurMaterial,r=n.uniforms,i=this._sourceTarget;r.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,r.envMap.value=i.texture,this._cubeMapGenerator.render(e,0,n),r.envMap.value=e.texture,this._cubeMapGenerator.render(i,0,n)}};function ei(){return dn(`PMREMGGXConvolution`,{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${fr}u

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float lodBias;

		#include <common>

		// Van der Corput radical inverse
		float radicalInverse_VdC( uint bits ) {

			bits = ( bits << 16u ) | ( bits >> 16u );
			bits = ( ( bits & 0x55555555u ) << 1u ) | ( ( bits & 0xAAAAAAAAu ) >> 1u );
			bits = ( ( bits & 0x33333333u ) << 2u ) | ( ( bits & 0xCCCCCCCCu ) >> 2u );
			bits = ( ( bits & 0x0F0F0F0Fu ) << 4u ) | ( ( bits & 0xF0F0F0F0u ) >> 4u );
			bits = ( ( bits & 0x00FF00FFu ) << 8u ) | ( ( bits & 0xFF00FF00u ) >> 8u );
			return float( bits ) * 2.3283064365386963e-10; // / 0x100000000

		}

		// Hammersley sequence
		vec2 hammersley( uint i, uint N ) {

			return vec2( float( i ) / float( N ), radicalInverse_VdC( i ) );

		}

		void main() {

			vec3 N = normalize( vWorldDirection );

			// For very low roughness, just sample the environment directly
			if ( roughness < 0.001 ) {

				gl_FragColor = vec4( textureLod( envMap, N, 0.0 ).rgb, 1.0 );
				return;

			}

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			// Tangent space basis for VNDF sampling
			vec3 up = abs( N.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, N ) );
			vec3 bitangent = cross( N, tangent );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			for ( uint i = 0u; i < GGX_SAMPLES; i ++ ) {

				vec2 Xi = hammersley( i, GGX_SAMPLES );

				// With V = N, sample the reflected direction directly.
				float invQ = 1.0 / ( 1.0 - Xi.x + alpha2 * Xi.x );
				float NdotL = ( 1.0 - Xi.x - alpha2 * Xi.x ) * invQ;

				if ( NdotL > 0.0 ) {

					float phi = 2.0 * PI * Xi.y;
					float sinTheta = 2.0 * alpha * sqrt( Xi.x * ( 1.0 - Xi.x ) ) * invQ;
					vec3 L = N * NdotL + ( tangent * cos( phi ) + bitangent * sin( phi ) ) * sinTheta;

					// Match the source mip to the sample's solid angle. The terms
					// independent of the sample are precomputed in lodBias.
					float d = alpha2 * invQ;
					float lod = max( log2( d ) + lodBias, 0.0 );

					// Weight by NdotL for the split-sum approximation
					prefilteredColor += textureLod( envMap, L, lod ).rgb * NdotL;
					totalWeight += NdotL;

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function ti(){return dn(`PMREMGGXIntegration`,{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:pr}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float sourceLod;
		uniform int sourceSize;

		void main() {

			vec3 N = normalize( vWorldDirection );

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			float texelSize = 2.0 / float( sourceSize );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			// Pair opposite texels: only the one in N's hemisphere contributes.
			for ( int face = 0; face < 3; face ++ ) {

				for ( int y = 0; y < sourceSize; y ++ ) {

					for ( int x = 0; x < sourceSize; x ++ ) {

						vec2 uv = ( vec2( x, y ) + 0.5 ) * texelSize - 1.0;
						vec3 texelDirection = face == 0 ? vec3( 1.0, uv ) : ( face == 1 ? vec3( uv.x, 1.0, uv.y ) : vec3( uv, 1.0 ) );

						float invDistance = inversesqrt( 1.0 + dot( uv, uv ) );
						float NdotL = dot( N, texelDirection );
						texelDirection *= NdotL < 0.0 ? - 1.0 : 1.0;
						NdotL = abs( NdotL ) * invDistance;

						// With V = N, NdotH squared is ( 1 + NdotL ) / 2. Common factors
						// in the GGX distribution and texel solid angle cancel when normalized.
						float d = 1.0 + alpha2 + ( alpha2 - 1.0 ) * NdotL;
						float weight = NdotL * invDistance * invDistance * invDistance / ( d * d );

						prefilteredColor += textureLod( envMap, texelDirection, sourceLod ).rgb * weight;
						totalWeight += weight;

					}

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function ni(){return dn(`PMREMSphericalGaussianBlur`,{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${dr}
		#define GOLDEN_ANGLE 2.39996322973

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float sigma;

		#include <common>

		void main() {

			vec3 outputDirection = normalize( vWorldDirection );

			vec3 up = abs( outputDirection.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, outputDirection ) );
			vec3 bitangent = cross( outputDirection, tangent );

			// Truncate the kernel at three standard deviations or at the antipode.
			float thetaMax = min( 3.0 * sigma, PI );
			float truncation = 1.0 - exp( - 0.5 * thetaMax * thetaMax / ( sigma * sigma ) );

			vec3 accumColor = vec3( 0.0 );
			float accumWeight = 0.0;

			for ( int i = 0; i < SAMPLES; i ++ ) {

				// Stratified inverse-CDF sampling of the Gaussian, placed on a golden-angle spiral.
				float stratum = ( float( i ) + 0.5 ) / float( SAMPLES );
				float theta = sigma * sqrt( - 2.0 * log( 1.0 - stratum * truncation ) );
				float phi = float( i ) * GOLDEN_ANGLE;

				vec3 offset = cos( phi ) * tangent + sin( phi ) * bitangent;
				vec3 sampleDirection = cos( theta ) * outputDirection + sin( theta ) * offset;

				// Correct the planar sample density to solid angle.
				float weight = sin( theta ) / theta;

				accumColor += weight * textureLod( envMap, sampleDirection, 0.0 ).rgb;
				accumWeight += weight;

			}

			gl_FragColor = vec4( accumColor / accumWeight, 1.0 );

		}
	`)}function ri(e){let t=new WeakMap,n=new WeakMap,r=null;function i(n){if(n&&n.isTexture){let r=n.mapping;if(r===303||r===304){if(t.has(n))return o(t.get(n).texture,n.mapping);{let r=n.image;if(r&&r.height>0){let i=new un(r.height);return i.fromEquirectangularTexture(e,n),t.set(n,i),n.addEventListener(`dispose`,c),o(i.texture,n.mapping)}return null}}}return n}function a(t){if(t&&t.isTexture&&t.isPMREMTexture!==!0){let i=t.mapping,a=i===303||i===304,o=i===301||i===302;if(a||o){let i=n.get(t),c=i===void 0?0:i.texture.pmremVersion;if(t.isRenderTargetTexture&&t.pmremVersion!==c)return r===null&&(r=new _r(e)),i=a?r.fromEquirectangular(t,i):r.fromCubemap(t,i),i.texture.pmremVersion=t.pmremVersion,n.set(t,i),i.texture;if(i!==void 0)return i.texture;{let c=t.image;return a&&c&&c.height>0||o&&c&&s(c)?(r===null&&(r=new _r(e)),i=a?r.fromEquirectangular(t):r.fromCubemap(t),i.texture.pmremVersion=t.pmremVersion,n.set(t,i),t.addEventListener(`dispose`,l),i.texture):null}}}return t}function o(e,t){return t===303?e.mapping=301:t===304&&(e.mapping=302),e}function s(e){let t=0;for(let n=0;n<6;n++)e[n]!==void 0&&t++;return t===6}function c(e){let n=e.target;n.removeEventListener(`dispose`,c);let r=t.get(n);r!==void 0&&(t.delete(n),r.dispose())}function l(e){let t=e.target;t.removeEventListener(`dispose`,l);let r=n.get(t);r!==void 0&&(n.delete(t),r.dispose())}return{get:function(e,t=!1){return e==null?null:t?a(e):i(e)},dispose:function(){t=new WeakMap,n=new WeakMap,r!==null&&(r.dispose(),r=null)}}}function ii(e){let t={};function n(n){if(t[n]!==void 0)return t[n];let r=e.getExtension(n);return t[n]=r,r}return{has:function(e){return n(e)!==null},init:function(){n(`EXT_color_buffer_float`),n(`WEBGL_clip_cull_distance`),n(`OES_texture_float_linear`),n(`EXT_color_buffer_half_float`),n(`WEBGL_multisampled_render_to_texture`),n(`WEBGL_render_shared_exponent`)},get:function(e){let t=n(e);return t===null&&A(`WebGLRenderer: `+e+` extension not supported.`),t}}}function ai(e,t,n,r){let i={},a=new WeakMap,o=new FinalizationRegistry(e=>delete i[e]);function s(e){c(e.target)}function c(e){e.index!==null&&t.remove(e.index);for(let n in e.attributes)t.remove(e.attributes[n]);e.removeEventListener(`dispose`,s),delete i[e.id],o.unregister(e);let c=a.get(e);c&&(t.remove(c),a.delete(e)),r.releaseStatesOfGeometry(e),e.isInstancedBufferGeometry===!0&&delete e._maxInstanceCount,n.memory.geometries--}function l(e){let n=e.index,r=e.attributes.position,i=0;if(r===void 0)return;let o=n===null?r.count-1:n.count,s=new(r.count>=65535?ut:fe)(Math.ceil(o/3)*6,1),c=s.array;if(n!==null){let e=n.array;i=n.version;for(let t=0,n=0;t<o;t+=3){let r=e[t+0],i=e[t+1],a=e[t+2];c[n++]=r,c[n++]=i,c[n++]=i,c[n++]=a,c[n++]=a,c[n++]=r}}else{i=r.version;for(let e=0,t=0;e<o;e+=3){let n=e+0,r=e+1,i=e+2;c[t++]=n,c[t++]=r,c[t++]=r,c[t++]=i,c[t++]=i,c[t++]=n}}s.version=i;let l=a.get(e);l&&t.remove(l),a.set(e,s)}return{get:function(e,t){return i[t.id]===void 0&&(t.addEventListener(`dispose`,s),i[t.id]=new WeakRef(t),o.register(t,t.id,t),n.memory.geometries++),t},update:function(n){let r=n.attributes;for(let n in r)t.update(r[n],e.ARRAY_BUFFER)},getWireframeAttribute:function(e){let t=a.get(e);if(t){let n=e.index;n!==null&&t.version<n.version&&l(e)}else l(e);return a.get(e)},dispose:function(){for(let e in i){let t=i[e].deref();t!==void 0&&c(t)}}}}function oi(e,t,n){let r,i,a;this.setMode=function(e){r=e},this.setIndex=function(e){i=e.type,a=e.bytesPerElement},this.render=function(t,o){e.drawElements(r,o,i,t*a),n.update(o,r,1)},this.renderInstances=function(t,o,s){s!==0&&(e.drawElementsInstanced(r,o,i,t*a,s),n.update(o,r,s))},this.renderMultiDraw=function(e,a,o){if(o===0)return;t.get(`WEBGL_multi_draw`).multiDrawElementsWEBGL(r,a,0,i,e,0,o);let s=0;for(let e=0;e<o;e++)s+=a[e];n.update(s,r,1)}}function si(e){let t={geometries:0,textures:0},n={frame:0,calls:0,triangles:0,points:0,lines:0};return{memory:t,render:n,programs:null,autoReset:!0,reset:function(){n.calls=0,n.triangles=0,n.points=0,n.lines=0},update:function(t,r,i){switch(n.calls++,r){case e.TRIANGLES:n.triangles+=t/3*i;break;case e.LINES:n.lines+=t/2*i;break;case e.LINE_STRIP:n.lines+=i*(t-1);break;case e.LINE_LOOP:n.lines+=i*t;break;case e.POINTS:n.points+=i*t;break;default:I(`WebGLInfo: Unknown draw mode:`,r)}}}}function ci(e,t,n){let r=new WeakMap,i=new U;return{update:function(a,o,s){let c=a.morphTargetInfluences,l=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=l===void 0?0:l.length,d=r.get(o);if(d===void 0||d.count!==u){d!==void 0&&d.texture.dispose();let e=o.morphAttributes.position!==void 0,n=o.morphAttributes.normal!==void 0,a=o.morphAttributes.color!==void 0,s=o.morphAttributes.position||[],c=o.morphAttributes.normal||[],l=o.morphAttributes.color||[],f=0;e===!0&&(f=1),n===!0&&(f=2),a===!0&&(f=3);let p=o.attributes.position.count*f,m=1;p>t.maxTextureSize&&(m=Math.ceil(p/t.maxTextureSize),p=t.maxTextureSize);let h=new Float32Array(p*m*4*u),g=new y(h,p,m,u);g.type=ce,g.needsUpdate=!0;let _=f*4;for(let t=0;t<u;t++){let r=s[t],o=c[t],u=l[t],d=p*m*4*t;for(let t=0;t<r.count;t++){let s=t*_;e===!0&&(i.fromBufferAttribute(r,t),h[d+s+0]=i.x,h[d+s+1]=i.y,h[d+s+2]=i.z,h[d+s+3]=0),n===!0&&(i.fromBufferAttribute(o,t),h[d+s+4]=i.x,h[d+s+5]=i.y,h[d+s+6]=i.z,h[d+s+7]=0),a===!0&&(i.fromBufferAttribute(u,t),h[d+s+8]=i.x,h[d+s+9]=i.y,h[d+s+10]=i.z,h[d+s+11]=u.itemSize===4?i.w:1)}}d={count:u,texture:g,size:new H(p,m)},r.set(o,d);function v(){g.dispose(),r.delete(o),o.removeEventListener(`dispose`,v)}o.addEventListener(`dispose`,v)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)s.getUniforms().setValue(e,`morphTexture`,a.morphTexture,n);else{let t=0;for(let e=0;e<c.length;e++)t+=c[e];let n=o.morphTargetsRelative?1:1-t;s.getUniforms().setValue(e,`morphTargetBaseInfluence`,n),s.getUniforms().setValue(e,`morphTargetInfluences`,c)}s.getUniforms().setValue(e,`morphTargetsTexture`,d.texture,n),s.getUniforms().setValue(e,`morphTargetsTextureSize`,d.size)}}}function li(e,t,n,r,i){let a=new WeakMap;function o(e){let t=e.target;t.removeEventListener(`dispose`,o),r.releaseStatesOfObject(t),n.remove(t.instanceMatrix),t.instanceColor!==null&&n.remove(t.instanceColor)}return{update:function(r){let s=i.render.frame,c=r.geometry,l=t.get(r,c);if(a.get(l)!==s&&(t.update(l),a.set(l,s)),r.isInstancedMesh&&(r.hasEventListener(`dispose`,o)===!1&&r.addEventListener(`dispose`,o),a.get(r)!==s&&(n.update(r.instanceMatrix,e.ARRAY_BUFFER),r.instanceColor!==null&&n.update(r.instanceColor,e.ARRAY_BUFFER),a.set(r,s))),r.isSkinnedMesh){let e=r.skeleton;a.get(e)!==s&&(e.update(),a.set(e,s))}return l},dispose:function(){a=new WeakMap}}}var ui={1:`LINEAR_TONE_MAPPING`,2:`REINHARD_TONE_MAPPING`,3:`CINEON_TONE_MAPPING`,4:`ACES_FILMIC_TONE_MAPPING`,6:`AGX_TONE_MAPPING`,7:`NEUTRAL_TONE_MAPPING`,5:`CUSTOM_TONE_MAPPING`};function di(e,t,n,r,i,a){let o=new V(t,n,{type:e,depthBuffer:i,stencilBuffer:a,samples:r?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),c=null,l=null,u=null,d=new rn;d.setAttribute(`position`,new le([-1,3,0,-1,-1,0,3,-1,0],3)),d.setAttribute(`uv`,new le([0,2,0,0,2,0],2));let f=new D({uniforms:{tDiffuse:{value:null}},vertexShader:`
			precision highp float;

			uniform mat4 modelViewMatrix;
			uniform mat4 projectionMatrix;

			attribute vec3 position;
			attribute vec2 uv;

			varying vec2 vUv;

			void main() {
				vUv = uv;
				gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
			}`,fragmentShader:`
			precision highp float;

			uniform sampler2D tDiffuse;

			varying vec2 vUv;

			#include <tonemapping_pars_fragment>
			#include <colorspace_pars_fragment>

			void main() {
				gl_FragColor = texture2D( tDiffuse, vUv );

				#ifdef LINEAR_TONE_MAPPING
					gl_FragColor.rgb = LinearToneMapping( gl_FragColor.rgb );
				#elif defined( REINHARD_TONE_MAPPING )
					gl_FragColor.rgb = ReinhardToneMapping( gl_FragColor.rgb );
				#elif defined( CINEON_TONE_MAPPING )
					gl_FragColor.rgb = CineonToneMapping( gl_FragColor.rgb );
				#elif defined( ACES_FILMIC_TONE_MAPPING )
					gl_FragColor.rgb = ACESFilmicToneMapping( gl_FragColor.rgb );
				#elif defined( AGX_TONE_MAPPING )
					gl_FragColor.rgb = AgXToneMapping( gl_FragColor.rgb );
				#elif defined( NEUTRAL_TONE_MAPPING )
					gl_FragColor.rgb = NeutralToneMapping( gl_FragColor.rgb );
				#elif defined( CUSTOM_TONE_MAPPING )
					gl_FragColor.rgb = CustomToneMapping( gl_FragColor.rgb );
				#endif

				#ifdef SRGB_TRANSFER
					gl_FragColor = sRGBTransferOETF( gl_FragColor );
				#endif
			}`,depthTest:!1,depthWrite:!1}),p=new m(d,f),h=new re(-1,1,1,-1,0,1),g=null,_=null,v=!1,y,b=null,x=[],S=!1,C=performance.now();this.setSize=function(e,t){o.setSize(e,t),c!==null&&c.setSize(e,t),l!==null&&l.setSize(e,t);for(let n=0;n<x.length;n++){let r=x[n];r.setSize&&r.setSize(e,t)}},this.setEffects=function(e){x=e,S=x.length>0&&x[0].isRenderPass===!0;let t=o.width,n=o.height;x.length>0&&c===null&&(c=new V(t,n,{type:lt,depthBuffer:!1,stencilBuffer:!1}),l=new V(t,n,{type:lt,depthBuffer:!1,stencilBuffer:!1}));let r=i===!0&&x.some(e=>e.needsDepthTexture===!0);r!==(o.depthTexture!==null)&&(r===!0&&u===null&&(u=new R(t,n),a===!0&&(u.format=s,u.type=ht)),o.dispose(),o.depthTexture=r?u:null,o.resolveDepthBuffer=r,o.storeMultisampledDepthBuffer=r);for(let e=0;e<x.length;e++){let i=x[e];i.setSize&&i.setSize(t,n),r&&i.needsDepthTexture===!0&&i.setDepthTexture&&i.setDepthTexture(u)}},this.begin=function(e,t){if(v||e.toneMapping===0&&x.length===0)return!1;if(b=t,t!==null){let e=t.width,n=t.height;(o.width!==e||o.height!==n)&&this.setSize(e,n)}return S===!1&&e.setRenderTarget(o),y=e.toneMapping,e.toneMapping=0,!0},this.hasRenderPass=function(){return S},this.end=function(e){e.toneMapping=y,v=!0;let t=performance.now(),n=(t-C)/1e3;C=t;let r=o,i=c;for(let t=0;t<x.length;t++){let a=x[t];a.enabled!==!1&&(a.render(e,i,r,n),a.needsSwap!==!1&&(r=i,i=i===c?l:c))}if(g!==e.outputColorSpace||_!==e.toneMapping){g=e.outputColorSpace,_=e.toneMapping,f.defines={},M.getTransfer(g)===`srgb`&&(f.defines.SRGB_TRANSFER=``);let t=ui[_];t&&(f.defines[t]=``),f.needsUpdate=!0}f.uniforms.tDiffuse.value=r.texture,e.setRenderTarget(b),e.render(p,h),b=null,v=!1},this.isCompositing=function(){return v},this.dispose=function(){o.dispose(),c!==null&&c.dispose(),l!==null&&l.dispose(),u!==null&&u.dispose(),d.dispose(),f.dispose()}}var fi=new ct,pi=new R(1,1),mi=new tt(1),hi=new y,gi=new h,_i=new E,ea=[],ta=[],na=new Float32Array(16),ra=new Float32Array(9),ia=new Float32Array(4);function aa(e,t,n){let r=e[0];if(r<=0||r>0)return e;let i=t*n,a=ea[i];if(a===void 0&&(a=new Float32Array(i),ea[i]=a),t!==0){r.toArray(a,0);for(let r=1,i=0;r!==t;++r)i+=n,e[r].toArray(a,i)}return a}function oa(e,t){if(e.length!==t.length)return!1;for(let n=0,r=e.length;n<r;n++)if(e[n]!==t[n])return!1;return!0}function sa(e,t){for(let n=0,r=t.length;n<r;n++)e[n]=t[n]}function ca(e,t){let n=ta[t];n===void 0&&(n=new Int32Array(t),ta[t]=n);for(let r=0;r!==t;++r)n[r]=e.allocateTextureUnit();return n}function la(e,t){let n=this.cache;n[0]!==t&&(e.uniform1f(this.addr,t),n[0]=t)}function ua(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2f(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(oa(n,t))return;e.uniform2fv(this.addr,t),sa(n,t)}}function da(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3f(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else if(t.r!==void 0)(n[0]!==t.r||n[1]!==t.g||n[2]!==t.b)&&(e.uniform3f(this.addr,t.r,t.g,t.b),n[0]=t.r,n[1]=t.g,n[2]=t.b);else{if(oa(n,t))return;e.uniform3fv(this.addr,t),sa(n,t)}}function fa(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4f(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(oa(n,t))return;e.uniform4fv(this.addr,t),sa(n,t)}}function pa(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(oa(n,t))return;e.uniformMatrix2fv(this.addr,!1,t),sa(n,t)}else{if(oa(n,r))return;ia.set(r),e.uniformMatrix2fv(this.addr,!1,ia),sa(n,r)}}function ma(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(oa(n,t))return;e.uniformMatrix3fv(this.addr,!1,t),sa(n,t)}else{if(oa(n,r))return;ra.set(r),e.uniformMatrix3fv(this.addr,!1,ra),sa(n,r)}}function ha(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(oa(n,t))return;e.uniformMatrix4fv(this.addr,!1,t),sa(n,t)}else{if(oa(n,r))return;na.set(r),e.uniformMatrix4fv(this.addr,!1,na),sa(n,r)}}function ga(e,t){let n=this.cache;t=Number(t),n[0]!==t&&(e.uniform1i(this.addr,t),n[0]=t)}function _a(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2i(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(oa(n,t))return;e.uniform2iv(this.addr,t),sa(n,t)}}function eo(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3i(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(oa(n,t))return;e.uniform3iv(this.addr,t),sa(n,t)}}function to(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4i(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(oa(n,t))return;e.uniform4iv(this.addr,t),sa(n,t)}}function no(e,t){let n=this.cache;n[0]!==t&&(e.uniform1ui(this.addr,t),n[0]=t)}function ro(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2ui(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(oa(n,t))return;e.uniform2uiv(this.addr,t),sa(n,t)}}function io(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3ui(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(oa(n,t))return;e.uniform3uiv(this.addr,t),sa(n,t)}}function ao(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4ui(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(oa(n,t))return;e.uniform4uiv(this.addr,t),sa(n,t)}}function oo(e){return e.version===0&&(e.compareFunction=519,e.needsUpdate=!0),e}function so(e,t,n){let r=this.cache,i=n.allocateTextureUnit(),a;r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),a=this.type===e.SAMPLER_2D_SHADOW?oo(pi):fi,n.setTexture2D(t||a,i)}function co(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture3D(t||gi,i)}function lo(e,t,n){let r=this.cache,i=n.allocateTextureUnit(),a;r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),a=this.type===e.SAMPLER_CUBE_SHADOW?oo(mi):_i,n.setTextureCube(t||a,i)}function uo(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture2DArray(t||hi,i)}function fo(e){switch(e){case 5126:return la;case 35664:return ua;case 35665:return da;case 35666:return fa;case 35674:return pa;case 35675:return ma;case 35676:return ha;case 5124:case 35670:return ga;case 35667:case 35671:return _a;case 35668:case 35672:return eo;case 35669:case 35673:return to;case 5125:return no;case 36294:return ro;case 36295:return io;case 36296:return ao;case 35678:case 36198:case 36298:case 36306:case 35682:return so;case 35679:case 36299:case 36307:return co;case 35680:case 36300:case 36308:case 36293:return lo;case 36289:case 36303:case 36311:case 36292:return uo}}function po(e,t){e.uniform1fv(this.addr,t)}function mo(e,t){let n=aa(t,this.size,2);e.uniform2fv(this.addr,n)}function ho(e,t){let n=aa(t,this.size,3);e.uniform3fv(this.addr,n)}function go(e,t){let n=aa(t,this.size,4);e.uniform4fv(this.addr,n)}function _o(e,t){let n=aa(t,this.size,4);e.uniformMatrix2fv(this.addr,!1,n)}function es(e,t){let n=aa(t,this.size,9);e.uniformMatrix3fv(this.addr,!1,n)}function ts(e,t){let n=aa(t,this.size,16);e.uniformMatrix4fv(this.addr,!1,n)}function ns(e,t){e.uniform1iv(this.addr,t)}function rs(e,t){e.uniform2iv(this.addr,t)}function is(e,t){e.uniform3iv(this.addr,t)}function as(e,t){e.uniform4iv(this.addr,t)}function os(e,t){e.uniform1uiv(this.addr,t)}function ss(e,t){e.uniform2uiv(this.addr,t)}function cs(e,t){e.uniform3uiv(this.addr,t)}function ls(e,t){e.uniform4uiv(this.addr,t)}function us(e,t,n){let r=this.cache,i=t.length,a=ca(n,i),o;oa(r,a)||(e.uniform1iv(this.addr,a),sa(r,a)),o=this.type===e.SAMPLER_2D_SHADOW?oo(pi):fi;for(let e=0;e!==i;++e)n.setTexture2D(t[e]||o,a[e])}function ds(e,t,n){let r=this.cache,i=t.length,a=ca(n,i);oa(r,a)||(e.uniform1iv(this.addr,a),sa(r,a));for(let e=0;e!==i;++e)n.setTexture3D(t[e]||gi,a[e])}function fs(e,t,n){let r=this.cache,i=t.length,a=ca(n,i),o;oa(r,a)||(e.uniform1iv(this.addr,a),sa(r,a)),o=this.type===e.SAMPLER_CUBE_SHADOW?oo(mi):_i;for(let e=0;e!==i;++e)n.setTextureCube(t[e]||o,a[e])}function ps(e,t,n){let r=this.cache,i=t.length,a=ca(n,i);oa(r,a)||(e.uniform1iv(this.addr,a),sa(r,a));for(let e=0;e!==i;++e)n.setTexture2DArray(t[e]||hi,a[e])}function ms(e){switch(e){case 5126:return po;case 35664:return mo;case 35665:return ho;case 35666:return go;case 35674:return _o;case 35675:return es;case 35676:return ts;case 5124:case 35670:return ns;case 35667:case 35671:return rs;case 35668:case 35672:return is;case 35669:case 35673:return as;case 5125:return os;case 36294:return ss;case 36295:return cs;case 36296:return ls;case 35678:case 36198:case 36298:case 36306:case 35682:return us;case 35679:case 36299:case 36307:return ds;case 35680:case 36300:case 36308:case 36293:return fs;case 36289:case 36303:case 36311:case 36292:return ps}}var hs=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=fo(t.type)}},gs=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=ms(t.type)}},_s=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let r=this.seq;for(let i=0,a=r.length;i!==a;++i){let a=r[i];a.setValue(e,t[a.id],n)}}},ec=/(\w+)(\])?(\[|\.)?/g;function tc(e,t){e.seq.push(t),e.map[t.id]=t}function nc(e,t,n){let r=e.name,i=r.length;for(ec.lastIndex=0;;){let a=ec.exec(r),o=ec.lastIndex,s=a[1],c=a[2]===`]`,l=a[3];if(c&&(s|=0),l===void 0||l===`[`&&o+2===i){tc(n,l===void 0?new hs(s,e,t):new gs(s,e,t));break}{let e=n.map[s];e===void 0&&(e=new _s(s),tc(n,e)),n=e}}}var rc=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<n;++r){let n=e.getActiveUniform(t,r);nc(n,e.getUniformLocation(t,n.name),this)}let r=[],i=[];for(let t of this.seq)t.type===e.SAMPLER_2D_SHADOW||t.type===e.SAMPLER_CUBE_SHADOW||t.type===e.SAMPLER_2D_ARRAY_SHADOW?r.push(t):i.push(t);r.length>0&&(this.seq=r.concat(i))}setValue(e,t,n,r){let i=this.map[t];i!==void 0&&i.setValue(e,n,r)}setOptional(e,t,n){let r=t[n];r!==void 0&&this.setValue(e,n,r)}static upload(e,t,n,r){for(let i=0,a=t.length;i!==a;++i){let a=t[i],o=n[a.id];o.needsUpdate!==!1&&a.setValue(e,o.value,r)}}static seqWithValue(e,t){let n=[];for(let r=0,i=e.length;r!==i;++r){let i=e[r];i.id in t&&n.push(i)}return n}};function ic(e,t,n){let r=e.createShader(t);return e.shaderSource(r,n),e.compileShader(r),r}var ac=37297,oc=0;function sc(e,t){let n=e.split(`
`),r=[],i=Math.max(t-6,0),a=Math.min(t+6,n.length);for(let e=i;e<a;e++){let i=e+1;r.push(`${i===t?`>`:` `} ${i}: ${n[e]}`)}return r.join(`
`)}var cc=new W;function lc(e){M._getMatrix(cc,M.workingColorSpace,e);let t=`mat3( ${cc.elements.map(e=>e.toFixed(4))} )`;switch(M.getTransfer(e)){case G:return[t,`LinearTransferOETF`];case se:return[t,`sRGBTransferOETF`];default:return O(`WebGLProgram: Unsupported color space: `,e),[t,`LinearTransferOETF`]}}function uc(e,t,n){let r=e.getShaderParameter(t,e.COMPILE_STATUS),i=(e.getShaderInfoLog(t)||``).trim();if(r&&i===``)return``;let a=/ERROR: 0:(\d+)/.exec(i);if(a){let r=parseInt(a[1]);return n.toUpperCase()+`

`+i+`

`+sc(e.getShaderSource(t),r)}return i}var dc={1:`Linear`,2:`Reinhard`,3:`Cineon`,4:`ACESFilmic`,6:`AgX`,7:`Neutral`,5:`Custom`},fc=new B;function pc(e){let t=[];for(let n in e){let r=e[n];r!==!1&&t.push(`#define `+n+` `+r)}return t.join(`
`)}function mc(e,t){let n={},r=e.getProgramParameter(t,e.ACTIVE_ATTRIBUTES);for(let i=0;i<r;i++){let r=e.getActiveAttrib(t,i),a=r.name,o=1;r.type===e.FLOAT_MAT2&&(o=2),r.type===e.FLOAT_MAT3&&(o=3),r.type===e.FLOAT_MAT4&&(o=4),n[a]={type:r.type,location:e.getAttribLocation(t,a),locationSize:o}}return n}function hc(e){return e!==``}function gc(e,t){let n=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return e.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,n).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function _c(e,t){return e.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var el=/^[ \t]*#include +<([\w\d./]+)>/gm;function tl(e){return e.replace(el,nl)}function nl(e,t){let n=K[t];if(n===void 0)throw Error(`THREE.WebGLProgram: Can not resolve #include <`+t+`>`);return tl(n)}var rl=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function il(e){return e.replace(rl,al)}function al(e,t,n,r){let i=``;for(let e=parseInt(t);e<parseInt(n);e++)i+=r.replace(/\[\s*i\s*\]/g,`[ `+e+` ]`).replace(/UNROLLED_LOOP_INDEX/g,e);return i}function ol(e){let t=`precision ${e.precision} float;
	precision ${e.precision} int;
	precision ${e.precision} sampler2D;
	precision ${e.precision} samplerCube;
	precision ${e.precision} sampler3D;
	precision ${e.precision} sampler2DArray;
	precision ${e.precision} sampler2DShadow;
	precision ${e.precision} samplerCubeShadow;
	precision ${e.precision} sampler2DArrayShadow;
	precision ${e.precision} isampler2D;
	precision ${e.precision} isampler3D;
	precision ${e.precision} isamplerCube;
	precision ${e.precision} isampler2DArray;
	precision ${e.precision} usampler2D;
	precision ${e.precision} usampler3D;
	precision ${e.precision} usamplerCube;
	precision ${e.precision} usampler2DArray;
	`;return e.precision===`highp`?t+=`
#define HIGH_PRECISION`:e.precision===`mediump`?t+=`
#define MEDIUM_PRECISION`:e.precision===`lowp`&&(t+=`
#define LOW_PRECISION`),t}var sl={1:`SHADOWMAP_TYPE_PCF`,3:`SHADOWMAP_TYPE_VSM`},cl={302:`ENVMAP_MODE_REFRACTION`},ll={0:`ENVMAP_BLENDING_MULTIPLY`,1:`ENVMAP_BLENDING_MIX`,2:`ENVMAP_BLENDING_ADD`};function ul(e,t,n,r){let i=e.getContext(),a=n.defines,o=n.vertexShader,s=n.fragmentShader,c=function(e){return sl[e.shadowMapType]||`SHADOWMAP_TYPE_BASIC`}(n),l=n.envMapPMREM===!0?`ENVMAP_TYPE_PMREM`:`ENVMAP_TYPE_CUBE`,u=n.envMap===!1?`ENVMAP_MODE_REFLECTION`:cl[n.envMapMode]||`ENVMAP_MODE_REFLECTION`,d=n.envMap===!1?`ENVMAP_BLENDING_NONE`:ll[n.combine]||`ENVMAP_BLENDING_NONE`,f=[n.extensionClipCullDistance?`#extension GL_ANGLE_clip_cull_distance : require`:``,n.extensionMultiDraw?`#extension GL_ANGLE_multi_draw : require`:``].filter(hc).join(`
`),p=pc(a),m=i.createProgram(),h,g,_=n.glslVersion?`#version `+n.glslVersion+`
`:``;n.isRawShaderMaterial?((h=[`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p].filter(hc).join(`
`)).length>0&&(h+=`
`),(g=[`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p].filter(hc).join(`
`)).length>0&&(g+=`
`)):(h=[ol(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p,n.extensionClipCullDistance?`#define USE_CLIP_DISTANCE`:``,n.batching?`#define USE_BATCHING`:``,n.batchingColor?`#define USE_BATCHING_COLOR`:``,n.instancing?`#define USE_INSTANCING`:``,n.instancingColor?`#define USE_INSTANCING_COLOR`:``,n.instancingMorph?`#define USE_INSTANCING_MORPH`:``,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.map?`#define USE_MAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+u:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.displacementMap?`#define USE_DISPLACEMENTMAP`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.diffuseRoughnessMap?`#define USE_DIFFUSE_ROUGHNESSMAP`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.mapUv?`#define MAP_UV `+n.mapUv:``,n.alphaMapUv?`#define ALPHAMAP_UV `+n.alphaMapUv:``,n.lightMapUv?`#define LIGHTMAP_UV `+n.lightMapUv:``,n.aoMapUv?`#define AOMAP_UV `+n.aoMapUv:``,n.emissiveMapUv?`#define EMISSIVEMAP_UV `+n.emissiveMapUv:``,n.bumpMapUv?`#define BUMPMAP_UV `+n.bumpMapUv:``,n.normalMapUv?`#define NORMALMAP_UV `+n.normalMapUv:``,n.displacementMapUv?`#define DISPLACEMENTMAP_UV `+n.displacementMapUv:``,n.metalnessMapUv?`#define METALNESSMAP_UV `+n.metalnessMapUv:``,n.roughnessMapUv?`#define ROUGHNESSMAP_UV `+n.roughnessMapUv:``,n.anisotropyMapUv?`#define ANISOTROPYMAP_UV `+n.anisotropyMapUv:``,n.clearcoatMapUv?`#define CLEARCOATMAP_UV `+n.clearcoatMapUv:``,n.clearcoatNormalMapUv?`#define CLEARCOAT_NORMALMAP_UV `+n.clearcoatNormalMapUv:``,n.clearcoatRoughnessMapUv?`#define CLEARCOAT_ROUGHNESSMAP_UV `+n.clearcoatRoughnessMapUv:``,n.diffuseRoughnessMapUv?`#define DIFFUSE_ROUGHNESSMAP_UV `+n.diffuseRoughnessMapUv:``,n.iridescenceMapUv?`#define IRIDESCENCEMAP_UV `+n.iridescenceMapUv:``,n.iridescenceThicknessMapUv?`#define IRIDESCENCE_THICKNESSMAP_UV `+n.iridescenceThicknessMapUv:``,n.sheenColorMapUv?`#define SHEEN_COLORMAP_UV `+n.sheenColorMapUv:``,n.sheenRoughnessMapUv?`#define SHEEN_ROUGHNESSMAP_UV `+n.sheenRoughnessMapUv:``,n.specularMapUv?`#define SPECULARMAP_UV `+n.specularMapUv:``,n.specularColorMapUv?`#define SPECULAR_COLORMAP_UV `+n.specularColorMapUv:``,n.specularIntensityMapUv?`#define SPECULAR_INTENSITYMAP_UV `+n.specularIntensityMapUv:``,n.transmissionMapUv?`#define TRANSMISSIONMAP_UV `+n.transmissionMapUv:``,n.thicknessMapUv?`#define THICKNESSMAP_UV `+n.thicknessMapUv:``,n.vertexTangents&&n.flatShading===!1?`#define USE_TANGENT`:``,n.vertexNormals?`#define HAS_NORMAL`:``,n.vertexColors?`#define USE_COLOR`:``,n.vertexAlphas?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.flatShading?`#define FLAT_SHADED`:``,n.skinning?`#define USE_SKINNING`:``,n.morphTargets?`#define USE_MORPHTARGETS`:``,n.morphNormals&&n.flatShading===!1?`#define USE_MORPHNORMALS`:``,n.morphColors?`#define USE_MORPHCOLORS`:``,n.morphTargetsCount>0?`#define MORPHTARGETS_TEXTURE_STRIDE `+n.morphTextureStride:``,n.morphTargetsCount>0?`#define MORPHTARGETS_COUNT `+n.morphTargetsCount:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+c:``,n.sizeAttenuation?`#define USE_SIZEATTENUATION`:``,n.logarithmicDepthBuffer?`#define USE_LOGARITHMIC_DEPTH_BUFFER`:``,n.reversedDepthBuffer?`#define USE_REVERSED_DEPTH_BUFFER`:``,`uniform mat4 modelMatrix;`,`uniform mat4 modelViewMatrix;`,`uniform mat4 projectionMatrix;`,`uniform mat4 viewMatrix;`,`uniform mat3 normalMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,`#ifdef USE_INSTANCING`,`	attribute mat4 instanceMatrix;`,`#endif`,`#ifdef USE_INSTANCING_COLOR`,`	attribute vec3 instanceColor;`,`#endif`,`#ifdef USE_INSTANCING_MORPH`,`	uniform sampler2D morphTexture;`,`#endif`,`attribute vec3 position;`,`attribute vec3 normal;`,`attribute vec2 uv;`,`#ifdef USE_UV1`,`	attribute vec2 uv1;`,`#endif`,`#ifdef USE_UV2`,`	attribute vec2 uv2;`,`#endif`,`#ifdef USE_UV3`,`	attribute vec2 uv3;`,`#endif`,`#ifdef USE_TANGENT`,`	attribute vec4 tangent;`,`#endif`,`#if defined( USE_COLOR_ALPHA )`,`	attribute vec4 color;`,`#elif defined( USE_COLOR )`,`	attribute vec3 color;`,`#endif`,`#ifdef USE_SKINNING`,`	attribute vec4 skinIndex;`,`	attribute vec4 skinWeight;`,`#endif`,`
`].filter(hc).join(`
`),g=[ol(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.alphaToCoverage?`#define ALPHA_TO_COVERAGE`:``,n.map?`#define USE_MAP`:``,n.matcap?`#define USE_MATCAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+l:``,n.envMap?`#define `+u:``,n.envMap?`#define `+d:``,n.envMapPMREM?`#define ENVMAP_MAX_LOD `+n.envMapMaxLod+`.0`:``,n.envMapPMREM?`#define ENVMAP_SIZE `+n.envMapSize+`.0`:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.packedNormalMap?`#define USE_PACKED_NORMALMAP`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoat?`#define USE_CLEARCOAT`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.diffuseRoughness?`#define USE_DIFFUSE_ROUGHNESS`:``,n.diffuseRoughnessMap?`#define USE_DIFFUSE_ROUGHNESSMAP`:``,n.dispersion?`#define USE_DISPERSION`:``,n.retroreflection?`#define USE_RETROREFLECTION`:``,n.iridescence?`#define USE_IRIDESCENCE`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaTest?`#define USE_ALPHATEST`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.sheen?`#define USE_SHEEN`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.vertexTangents&&n.flatShading===!1?`#define USE_TANGENT`:``,n.vertexColors||n.instancingColor?`#define USE_COLOR`:``,n.vertexAlphas||n.batchingColor?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.gradientMap?`#define USE_GRADIENTMAP`:``,n.flatShading?`#define FLAT_SHADED`:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+c:``,n.premultipliedAlpha?`#define PREMULTIPLIED_ALPHA`:``,n.decodeVideoTexture?`#define DECODE_VIDEO_TEXTURE`:``,n.decodeVideoTextureEmissive?`#define DECODE_VIDEO_TEXTURE_EMISSIVE`:``,n.logarithmicDepthBuffer?`#define USE_LOGARITHMIC_DEPTH_BUFFER`:``,n.reversedDepthBuffer?`#define USE_REVERSED_DEPTH_BUFFER`:``,`uniform mat4 viewMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,n.toneMapping===0?``:`#define TONE_MAPPING`,n.toneMapping===0?``:K.tonemapping_pars_fragment,n.toneMapping===0?``:function(e,t){let n=dc[t];return n===void 0?(O(`WebGLProgram: Unsupported toneMapping:`,t),`vec3 toneMapping( vec3 color ) { return LinearToneMapping( color ); }`):`vec3 toneMapping( vec3 color ) { return `+n+`ToneMapping( color ); }`}(`toneMapping`,n.toneMapping),n.dithering?`#define DITHERING`:``,n.opaque?`#define OPAQUE`:``,K.colorspace_pars_fragment,function(e,t){let n=lc(t);return[`vec4 ${e}( vec4 value ) {`,`	return ${n[1]}( vec4( ${n[0]} * value.rgb, value.a ) );`,`}`].join(`
`)}(`linearToOutputTexel`,n.outputColorSpace),(M.getLuminanceCoefficients(fc),[`float luminance( const in vec3 rgb ) {`,`	const vec3 weights = vec3( ${fc.x.toFixed(4)}, ${fc.y.toFixed(4)}, ${fc.z.toFixed(4)} );`,`	return dot( weights, rgb );`,`}`].join(`
`)),n.useDepthPacking?`#define DEPTH_PACKING `+n.depthPacking:``,`
`].filter(hc).join(`
`)),o=tl(o),o=gc(o,n),o=_c(o,n),s=tl(s),s=gc(s,n),s=_c(s,n),o=il(o),s=il(s),n.isRawShaderMaterial!==!0&&(_=`#version 300 es
`,h=[f,`#define attribute in`,`#define varying out`,`#define texture2D texture`].join(`
`)+`
`+h,g=[`#define varying in`,n.glslVersion===`300 es`?``:`layout(location = 0) out highp vec4 pc_fragColor;`,n.glslVersion===`300 es`?``:`#define gl_FragColor pc_fragColor`,`#define gl_FragDepthEXT gl_FragDepth`,`#define texture2D texture`,`#define textureCube texture`,`#define texture2DProj textureProj`,`#define texture2DLodEXT textureLod`,`#define texture2DProjLodEXT textureProjLod`,`#define textureCubeLodEXT textureLod`,`#define texture2DGradEXT textureGrad`,`#define texture2DProjGradEXT textureProjGrad`,`#define textureCubeGradEXT textureGrad`].join(`
`)+`
`+g);let v=_+h+o,y=_+g+s,b=ic(i,i.VERTEX_SHADER,v),x=ic(i,i.FRAGMENT_SHADER,y);i.attachShader(m,b),i.attachShader(m,x),n.index0AttributeName===void 0?n.hasPositionAttribute===!0&&i.bindAttribLocation(m,0,`position`):i.bindAttribLocation(m,0,n.index0AttributeName),i.linkProgram(m);function S(t){if(e.debug.checkShaderErrors){let n=i.getProgramInfoLog(m)||``,r=i.getShaderInfoLog(b)||``,a=i.getShaderInfoLog(x)||``,o=n.trim(),s=r.trim(),c=a.trim(),l=!0,u=!0;if(i.getProgramParameter(m,i.LINK_STATUS)===!1){if(l=!1,typeof e.debug.onShaderError==`function`)e.debug.onShaderError(i,m,b,x);else{let e=uc(i,b,`vertex`),n=uc(i,x,`fragment`);I(`WebGLProgram: Shader Error `+i.getError()+` - VALIDATE_STATUS `+i.getProgramParameter(m,i.VALIDATE_STATUS)+`

Material Name: `+t.name+`
Material Type: `+t.type+`

Program Info Log: `+o+`
`+e+`
`+n)}}else o===``?(s===``||c===``)&&(u=!1):O(`WebGLProgram: Program Info Log:`,o);u&&(t.diagnostics={runnable:l,programLog:o,vertexShader:{log:s,prefix:h},fragmentShader:{log:c,prefix:g}})}i.deleteShader(b),i.deleteShader(x),C=new rc(i,m),w=mc(i,m)}let C;this.getUniforms=function(){return C===void 0&&S(this),C};let w;this.getAttributes=function(){return w===void 0&&S(this),w};let T=n.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return T===!1&&(T=i.getProgramParameter(m,ac)),T},this.destroy=function(){r.releaseStatesOfProgram(this),i.deleteProgram(m),this.program=void 0},this.type=n.shaderType,this.name=n.shaderName,this.id=oc++,this.cacheKey=t,this.usedTimes=1,this.program=m,this.vertexShader=b,this.fragmentShader=x,this}var dl=0,fl=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let r=this._getShaderCacheForMaterial(e);return r.has(t)===!1&&(r.add(t),t.usedTimes++),r.has(n)===!1&&(r.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let e of t)e.usedTimes--,e.usedTimes===0&&this.shaderCache.delete(e.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new pl(e),t.set(e,n)),n}},pl=class{constructor(e){this.id=dl++,this.code=e,this.usedTimes=0}};function ml(e,t,n,r,i,a){let o=new _e,s=new fl,c=new Set,l=[],u=new Map,d=r.logarithmicDepthBuffer,f={MeshDepthMaterial:`depth`,MeshDistanceMaterial:`distance`,MeshNormalMaterial:`normal`,MeshBasicMaterial:`basic`,MeshLambertMaterial:`lambert`,MeshPhongMaterial:`phong`,MeshToonMaterial:`toon`,MeshStandardMaterial:`physical`,MeshPhysicalMaterial:`physical`,MeshMatcapMaterial:`matcap`,LineBasicMaterial:`basic`,LineDashedMaterial:`dashed`,PointsMaterial:`points`,ShadowMaterial:`shadow`,SpriteMaterial:`sprite`};function p(e){return c.add(e),e===0?`uv`:`uv${e}`}function m(e,t){e.push(t.precision),e.push(t.outputColorSpace),e.push(t.envMapMode),e.push(t.envMapPMREM),e.push(t.envMapMaxLod),e.push(t.envMapSize),e.push(t.mapUv),e.push(t.alphaMapUv),e.push(t.lightMapUv),e.push(t.aoMapUv),e.push(t.bumpMapUv),e.push(t.normalMapUv),e.push(t.displacementMapUv),e.push(t.emissiveMapUv),e.push(t.metalnessMapUv),e.push(t.roughnessMapUv),e.push(t.anisotropyMapUv),e.push(t.clearcoatMapUv),e.push(t.clearcoatNormalMapUv),e.push(t.clearcoatRoughnessMapUv),e.push(t.diffuseRoughnessMapUv),e.push(t.iridescenceMapUv),e.push(t.iridescenceThicknessMapUv),e.push(t.sheenColorMapUv),e.push(t.sheenRoughnessMapUv),e.push(t.specularMapUv),e.push(t.specularColorMapUv),e.push(t.specularIntensityMapUv),e.push(t.transmissionMapUv),e.push(t.thicknessMapUv),e.push(t.combine),e.push(t.fogExp2),e.push(t.sizeAttenuation),e.push(t.morphTargetsCount),e.push(t.numSunLights),e.push(t.numDirLights),e.push(t.numPointLights),e.push(t.numSpotLights),e.push(t.numSpotLightMaps),e.push(t.numHemiLights),e.push(t.numRectAreaLights),e.push(t.numSunLightShadows),e.push(t.numDirLightShadows),e.push(t.numPointLightShadows),e.push(t.numSpotLightShadows),e.push(t.numSpotLightShadowsWithMaps),e.push(t.numLightProbeGrids),e.push(t.shadowMapType),e.push(t.toneMapping),e.push(t.numClippingPlanes),e.push(t.numClipIntersection),e.push(t.depthPacking)}function h(e,t){o.disableAll(),t.instancing&&o.enable(0),t.instancingColor&&o.enable(1),t.instancingMorph&&o.enable(2),t.matcap&&o.enable(3),t.envMap&&o.enable(4),t.normalMapObjectSpace&&o.enable(5),t.normalMapTangentSpace&&o.enable(6),t.clearcoat&&o.enable(7),t.iridescence&&o.enable(8),t.alphaTest&&o.enable(9),t.vertexColors&&o.enable(10),t.vertexAlphas&&o.enable(11),t.vertexUv1s&&o.enable(12),t.vertexUv2s&&o.enable(13),t.vertexUv3s&&o.enable(14),t.vertexTangents&&o.enable(15),t.anisotropy&&o.enable(16),t.alphaHash&&o.enable(17),t.batching&&o.enable(18),t.dispersion&&o.enable(19),t.retroreflection&&o.enable(24),t.diffuseRoughness&&o.enable(25),t.batchingColor&&o.enable(20),t.gradientMap&&o.enable(21),t.packedNormalMap&&o.enable(22),t.vertexNormals&&o.enable(23),e.push(o.mask),o.disableAll(),t.fog&&o.enable(0),t.useFog&&o.enable(1),t.flatShading&&o.enable(2),t.logarithmicDepthBuffer&&o.enable(3),t.reversedDepthBuffer&&o.enable(4),t.skinning&&o.enable(5),t.morphTargets&&o.enable(6),t.morphNormals&&o.enable(7),t.morphColors&&o.enable(8),t.premultipliedAlpha&&o.enable(9),t.shadowMapEnabled&&o.enable(10),t.doubleSided&&o.enable(11),t.flipSided&&o.enable(12),t.useDepthPacking&&o.enable(13),t.dithering&&o.enable(14),t.transmission&&o.enable(15),t.sheen&&o.enable(16),t.opaque&&o.enable(17),t.pointsUvs&&o.enable(18),t.decodeVideoTexture&&o.enable(19),t.decodeVideoTextureEmissive&&o.enable(20),t.alphaToCoverage&&o.enable(21),t.numLightProbeGrids>0&&o.enable(22),t.hasPositionAttribute&&o.enable(23),e.push(o.mask)}return{getParameters:function(i,o,l,u,m,h){var g;let _=u.fog,v=m.geometry,y=i.isMeshStandardMaterial||i.isMeshLambertMaterial||i.isMeshPhongMaterial?u.environment:null,b=i.isMeshStandardMaterial||i.isMeshLambertMaterial&&!i.envMap||i.isMeshPhongMaterial&&!i.envMap,x=t.get(i.envMap||y,b),S=f[i.type],C=r.precision;i.precision!==null&&(C=r.getMaxPrecision(i.precision))!==i.precision&&O(`WebGLProgram.getParameters:`,i.precision,`not supported, using`,C,`instead.`);let w=v.morphAttributes.position||v.morphAttributes.normal||v.morphAttributes.color,T=w===void 0?0:w.length,E=0,D,k,A,j;if(v.morphAttributes.position!==void 0&&(E=1),v.morphAttributes.normal!==void 0&&(E=2),v.morphAttributes.color!==void 0&&(E=3),S){let e=X[S];D=e.vertexShader,k=e.fragmentShader}else{D=i.vertexShader,k=i.fragmentShader;let e=s.getVertexShaderStage(i),t=s.getFragmentShaderStage(i);s.update(i,e,t),A=e.id,j=t.id}let N=e.getRenderTarget(),ee=e.state.buffers.depth.getReversed(),te=m.isInstancedMesh===!0,P=m.isBatchedMesh===!0,ne=!!i.map,re=!!i.matcap,ie=!!x,F=ie&&x.isPMREMTexture===!0,I=!!i.aoMap,ae=!!i.lightMap,oe=!!i.bumpMap&&i.wireframe===!1,L=!!i.normalMap,R=!!i.displacementMap,z=!!i.emissiveMap,se=!!i.metalnessMap,ce=!!i.roughnessMap,le=i.anisotropy>0,ue=i.clearcoat>0,B=i.diffuseRoughness>0,de=i.dispersion>0,fe=i.retroreflectivity>0,V=i.iridescence>0,pe=i.sheen>0,me=i.transmission>0,he=le&&!!i.anisotropyMap,ge=ue&&!!i.clearcoatMap,_e=ue&&!!i.clearcoatNormalMap,H=ue&&!!i.clearcoatRoughnessMap,et=B&&!!i.diffuseRoughnessMap,tt=V&&!!i.iridescenceMap,nt=V&&!!i.iridescenceThicknessMap,rt=pe&&!!i.sheenColorMap,it=pe&&!!i.sheenRoughnessMap,at=!!i.specularMap,ot=!!i.specularColorMap,st=!!i.specularIntensityMap,ct=me&&!!i.transmissionMap,lt=me&&!!i.thicknessMap,ut=!!i.gradientMap,dt=!!i.alphaMap,ft=i.alphaTest>0,pt=!!i.alphaHash,mt=!!i.extensions,ht=0;i.toneMapped&&(N===null||N.isXRRenderTarget===!0)&&(ht=e.toneMapping);let gt=F?x.isCompressedCubeTexture?x.image[0].mipmaps:x.mipmaps:null,U={shaderID:S,shaderType:i.type,shaderName:i.name,vertexShader:D,fragmentShader:k,defines:i.defines,customVertexShaderID:A,customFragmentShaderID:j,isRawShaderMaterial:i.isRawShaderMaterial===!0,glslVersion:i.glslVersion,precision:C,batching:P,batchingColor:P&&m._colorsTexture!==null,instancing:te,instancingColor:te&&m.instanceColor!==null,instancingMorph:te&&m.morphTexture!==null,outputColorSpace:N===null?e.outputColorSpace:N.isXRRenderTarget===!0?N.texture.colorSpace:M.workingColorSpace,alphaToCoverage:!!i.alphaToCoverage,map:ne,matcap:re,envMap:ie,envMapMode:ie&&x.mapping,envMapPMREM:F,envMapMaxLod:F?gt.length-1:null,envMapSize:F?gt[0].width:null,aoMap:I,lightMap:ae,bumpMap:oe,normalMap:L,displacementMap:R,emissiveMap:z,normalMapObjectSpace:L&&i.normalMapType===1,normalMapTangentSpace:L&&i.normalMapType===0,packedNormalMap:L&&i.normalMapType===0&&((g=i.normalMap.format)===1030||g===37490||g===36285),metalnessMap:se,roughnessMap:ce,anisotropy:le,anisotropyMap:he,clearcoat:ue,clearcoatMap:ge,clearcoatNormalMap:_e,clearcoatRoughnessMap:H,diffuseRoughness:B,diffuseRoughnessMap:et,dispersion:de,retroreflection:fe,iridescence:V,iridescenceMap:tt,iridescenceThicknessMap:nt,sheen:pe,sheenColorMap:rt,sheenRoughnessMap:it,specularMap:at,specularColorMap:ot,specularIntensityMap:st,transmission:me,transmissionMap:ct,thicknessMap:lt,gradientMap:ut,opaque:i.transparent===!1&&i.blending===1&&i.alphaToCoverage===!1,alphaMap:dt,alphaTest:ft,alphaHash:pt,combine:i.combine,mapUv:ne&&p(i.map.channel),aoMapUv:I&&p(i.aoMap.channel),lightMapUv:ae&&p(i.lightMap.channel),bumpMapUv:oe&&p(i.bumpMap.channel),normalMapUv:L&&p(i.normalMap.channel),displacementMapUv:R&&p(i.displacementMap.channel),emissiveMapUv:z&&p(i.emissiveMap.channel),metalnessMapUv:se&&p(i.metalnessMap.channel),roughnessMapUv:ce&&p(i.roughnessMap.channel),anisotropyMapUv:he&&p(i.anisotropyMap.channel),clearcoatMapUv:ge&&p(i.clearcoatMap.channel),clearcoatNormalMapUv:_e&&p(i.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:H&&p(i.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:et&&p(i.diffuseRoughnessMap.channel),iridescenceMapUv:tt&&p(i.iridescenceMap.channel),iridescenceThicknessMapUv:nt&&p(i.iridescenceThicknessMap.channel),sheenColorMapUv:rt&&p(i.sheenColorMap.channel),sheenRoughnessMapUv:it&&p(i.sheenRoughnessMap.channel),specularMapUv:at&&p(i.specularMap.channel),specularColorMapUv:ot&&p(i.specularColorMap.channel),specularIntensityMapUv:st&&p(i.specularIntensityMap.channel),transmissionMapUv:ct&&p(i.transmissionMap.channel),thicknessMapUv:lt&&p(i.thicknessMap.channel),alphaMapUv:dt&&p(i.alphaMap.channel),vertexTangents:!!v.attributes.tangent&&(L||le),vertexNormals:!!v.attributes.normal,vertexColors:i.vertexColors,vertexAlphas:i.vertexColors===!0&&!!v.attributes.color&&v.attributes.color.itemSize===4,pointsUvs:m.isPoints===!0&&!!v.attributes.uv&&(ne||dt),fog:!!_,useFog:i.fog===!0,fogExp2:!!_&&_.isFogExp2,flatShading:i.wireframe===!1&&(i.flatShading===!0||v.attributes.normal===void 0&&L===!1&&(i.isMeshLambertMaterial||i.isMeshPhongMaterial||i.isMeshStandardMaterial||i.isMeshPhysicalMaterial)),sizeAttenuation:i.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:ee,skinning:m.isSkinnedMesh===!0,hasPositionAttribute:v.attributes.position!==void 0,morphTargets:v.morphAttributes.position!==void 0,morphNormals:v.morphAttributes.normal!==void 0,morphColors:v.morphAttributes.color!==void 0,morphTargetsCount:T,morphTextureStride:E,numSunLights:o.sun.length,numDirLights:o.directional.length,numPointLights:o.point.length,numSpotLights:o.spot.length,numSpotLightMaps:o.spotLightMap.length,numRectAreaLights:o.rectArea.length,numHemiLights:o.hemi.length,numSunLightShadows:o.sunShadowMap.length,numDirLightShadows:o.directionalShadowMap.length,numPointLightShadows:o.pointShadowMap.length,numSpotLightShadows:o.spotShadowMap.length,numSpotLightShadowsWithMaps:o.numSpotLightShadowsWithMaps,numLightProbeGrids:h.filter(e=>e.texture!==null).length,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:i.dithering,shadowMapEnabled:e.shadowMap.enabled&&l.length>0,shadowMapType:e.shadowMap.type,toneMapping:ht,decodeVideoTexture:ne&&i.map.isVideoTexture===!0&&M.getTransfer(i.map.colorSpace)===`srgb`,decodeVideoTextureEmissive:z&&i.emissiveMap.isVideoTexture===!0&&M.getTransfer(i.emissiveMap.colorSpace)===`srgb`,premultipliedAlpha:i.premultipliedAlpha,doubleSided:i.side===2,flipSided:i.side===1,useDepthPacking:i.depthPacking>=0,depthPacking:i.depthPacking||0,index0AttributeName:i.index0AttributeName,extensionClipCullDistance:mt&&i.extensions.clipCullDistance===!0&&n.has(`WEBGL_clip_cull_distance`),extensionMultiDraw:(mt&&i.extensions.multiDraw===!0||P)&&n.has(`WEBGL_multi_draw`),rendererExtensionParallelShaderCompile:n.has(`KHR_parallel_shader_compile`),customProgramCacheKey:i.customProgramCacheKey()};return U.vertexUv1s=c.has(1),U.vertexUv2s=c.has(2),U.vertexUv3s=c.has(3),c.clear(),U},getProgramCacheKey:function(e){let t=[];if(e.shaderID?t.push(e.shaderID):(t.push(e.customVertexShaderID),t.push(e.customFragmentShaderID)),e.defines!==void 0)for(let n in e.defines)t.push(n),t.push(e.defines[n]);return e.isRawShaderMaterial===!1&&(m(t,e),h(t,e)),t.push(e.customProgramCacheKey),t.join()},getUniforms:function(e){let t=f[e.type],n;if(t){let e=X[t];n=mt.clone(e.uniforms)}else n=e.uniforms;return n},acquireProgram:function(t,n){let r=u.get(n);return r===void 0?(r=new ul(e,n,t,i),l.push(r),u.set(n,r)):++r.usedTimes,r},releaseProgram:function(e){if(--e.usedTimes===0){let t=l.indexOf(e);l[t]=l[l.length-1],l.pop(),u.delete(e.cacheKey),e.destroy()}},releaseShaderCache:function(e){s.remove(e)},programs:l,dispose:function(){s.dispose()}}}function hl(){let e=new WeakMap;return{has:function(t){return e.has(t)},get:function(t){let n=e.get(t);return n===void 0&&(n={},e.set(t,n)),n},remove:function(t){e.delete(t)},update:function(t,n,r){e.get(t)[n]=r},dispose:function(){e=new WeakMap}}}function gl(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.material.id===t.material.id?e.materialVariant===t.materialVariant?e.z===t.z?e.id-t.id:e.z-t.z:e.materialVariant-t.materialVariant:e.material.id-t.material.id:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function _l(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.z===t.z?e.id-t.id:t.z-e.z:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function eu(){let e=[],t=0,n=[],r=[],i=[];function a(e){let t=0;return e.isInstancedMesh&&(t+=2),e.isSkinnedMesh&&(t+=1),t}function o(n,r,i,o,s,c){let l=e[t];return l===void 0?(l={id:n.id,object:n,geometry:r,material:i,materialVariant:a(n),groupOrder:o,renderOrder:n.renderOrder,z:s,group:c},e[t]=l):(l.id=n.id,l.object=n,l.geometry=r,l.material=i,l.materialVariant=a(n),l.groupOrder=o,l.renderOrder=n.renderOrder,l.z=s,l.group=c),t++,l}return{opaque:n,transmissive:r,transparent:i,init:function(){t=0,n.length=0,r.length=0,i.length=0},push:function(e,t,a,s,c,l,u){u.reversedDepth===!0&&(c=-c);let d=o(e,t,a,s,c,l);a.transmission>0?r.push(d):a.transparent===!0?i.push(d):n.push(d)},unshift:function(e,t,a,s,c,l){let u=o(e,t,a,s,c,l);a.transmission>0?r.unshift(u):a.transparent===!0?i.unshift(u):n.unshift(u)},finish:function(){for(let n=t,r=e.length;n<r;n++){let t=e[n];if(t.id===null)break;t.id=null,t.object=null,t.geometry=null,t.material=null,t.group=null}},sort:function(e,t){n.length>1&&n.sort(e||gl),r.length>1&&r.sort(t||_l),i.length>1&&i.sort(t||_l)}}}function tu(){let e=new WeakMap;return{get:function(t,n){let r=e.get(t),i;return r===void 0?(i=new eu,e.set(t,[i])):n>=r.length?(i=new eu,r.push(i)):i=r[n],i},dispose:function(){e=new WeakMap}}}function nu(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`SunLight`:case`DirectionalLight`:n={direction:new B,color:new u};break;case`SpotLight`:n={position:new B,direction:new B,color:new u,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case`PointLight`:n={position:new B,color:new u,distance:0,decay:0};break;case`HemisphereLight`:n={direction:new B,skyColor:new u,groundColor:new u};break;case`RectAreaLight`:n={color:new u,position:new B,halfWidth:new B,halfHeight:new B}}return e[t.id]=n,n}}}function ru(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`SunLight`:case`DirectionalLight`:case`SpotLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new H};break;case`PointLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new H,shadowCameraNear:1,shadowCameraFar:1e3}}return e[t.id]=n,n}}}var iu=0;function au(e,t){return(t.castShadow?2:0)-(e.castShadow?2:0)+ +!!t.map-!!e.map}function ou(e){let t=new nu,n=ru(),r={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},i=new B,a=new ae,o=new ae;return{setup:function(i){let a=0,o=0,s=0,c=0,l=0,u=0,d=0,f=0,p=0,m=0,h=0,g=0,_=0,v=0,y=0,b=0;i.sort(au);for(let e=0,x=i.length;e<x;e++){let x=i[e],S=x.color,C=x.intensity,w=x.distance,T=null;if(x.shadow&&x.shadow.map&&(T=x.shadow.map.texture.format===1030?x.shadow.map.texture:x.shadow.map.depthTexture||x.shadow.map.texture),x.isAmbientLight)a+=S.r*C,o+=S.g*C,s+=S.b*C;else if(x.isSunLight){let e=t.get(x);if(e.color.copy(x.color).multiplyScalar(x.intensity),x.castShadow){let e=x.shadow,t=n.get(x);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize.copy(e.mapSize).multiply(e.getFrameExtents()),r.sunShadow[l]=t,r.sunShadowMap[l]=T;let i=e.getViewportCount();for(let t=0;t<i;t++)r.sunShadowMatrix[u+t]=e.getMatrix(t),r.sunShadowCascade[u+t]=e._cascadeData[t];u+=i,l++}r.sun[c]=e,c++}else if(x.isDirectionalLight){let e=t.get(x);if(e.color.copy(x.color).multiplyScalar(x.intensity),x.castShadow){let e=x.shadow,t=n.get(x);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize=e.mapSize,r.directionalShadow[d]=t,r.directionalShadowMap[d]=T,r.directionalShadowMatrix[d]=x.shadow.matrix,g++}r.directional[d]=e,d++}else if(x.isSpotLight){let e=t.get(x);e.position.setFromMatrixPosition(x.matrixWorld),e.color.copy(S).multiplyScalar(C),e.distance=w,e.coneCos=Math.cos(x.angle),e.penumbraCos=Math.cos(x.angle*(1-x.penumbra)),e.decay=x.decay,r.spot[p]=e;let i=x.shadow;if(x.map&&(r.spotLightMap[y]=x.map,y++,i.updateMatrices(x),x.castShadow&&b++),r.spotLightMatrix[p]=i.matrix,x.castShadow){let e=n.get(x);e.shadowIntensity=i.intensity,e.shadowBias=i.bias,e.shadowNormalBias=i.normalBias,e.shadowRadius=i.radius,e.shadowMapSize=i.mapSize,r.spotShadow[p]=e,r.spotShadowMap[p]=T,v++}p++}else if(x.isRectAreaLight){let e=t.get(x);e.color.copy(S).multiplyScalar(C),e.halfWidth.set(x.width*.5,0,0),e.halfHeight.set(0,x.height*.5,0),r.rectArea[m]=e,m++}else if(x.isPointLight){let e=t.get(x);if(e.color.copy(x.color).multiplyScalar(x.intensity),e.distance=x.distance,e.decay=x.decay,x.castShadow){let e=x.shadow,t=n.get(x);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize=e.mapSize,t.shadowCameraNear=e.camera.near,t.shadowCameraFar=e.camera.far,r.pointShadow[f]=t,r.pointShadowMap[f]=T,r.pointShadowMatrix[f]=x.shadow.matrix,_++}r.point[f]=e,f++}else if(x.isHemisphereLight){let e=t.get(x);e.skyColor.copy(x.color).multiplyScalar(C),e.groundColor.copy(x.groundColor).multiplyScalar(C),r.hemi[h]=e,h++}}m>0&&(e.has(`OES_texture_float_linear`)===!0?(r.rectAreaLTC1=Y.LTC_FLOAT_1,r.rectAreaLTC2=Y.LTC_FLOAT_2):(r.rectAreaLTC1=Y.LTC_HALF_1,r.rectAreaLTC2=Y.LTC_HALF_2)),r.ambient[0]=a,r.ambient[1]=o,r.ambient[2]=s;let x=r.hash;(x.sunLength!==c||x.directionalLength!==d||x.pointLength!==f||x.spotLength!==p||x.rectAreaLength!==m||x.hemiLength!==h||x.numSunShadows!==l||x.numDirectionalShadows!==g||x.numPointShadows!==_||x.numSpotShadows!==v||x.numSpotMaps!==y)&&(r.sun.length=c,r.directional.length=d,r.spot.length=p,r.rectArea.length=m,r.point.length=f,r.hemi.length=h,r.sunShadow.length=l,r.sunShadowMap.length=l,r.sunShadowMatrix.length=u,r.sunShadowCascade.length=u,r.directionalShadow.length=g,r.directionalShadowMap.length=g,r.directionalShadowMatrix.length=g,r.pointShadow.length=_,r.pointShadowMap.length=_,r.pointShadowMatrix.length=_,r.spotShadow.length=v,r.spotShadowMap.length=v,r.spotLightMatrix.length=v+y-b,r.spotLightMap.length=y,r.numSpotLightShadowsWithMaps=b,x.sunLength=c,x.directionalLength=d,x.pointLength=f,x.spotLength=p,x.rectAreaLength=m,x.hemiLength=h,x.numSunShadows=l,x.numDirectionalShadows=g,x.numPointShadows=_,x.numSpotShadows=v,x.numSpotMaps=y,r.version=iu++)},setupView:function(e,t){let n=0,s=0,c=0,l=0,u=0,d=0,f=t.matrixWorldInverse;for(let t=0,p=e.length;t<p;t++){let p=e[t];if(p.isSunLight){let e=r.sun[n];e.direction.setFromMatrixPosition(p.matrixWorld),e.direction.transformDirection(f),n++}else if(p.isDirectionalLight){let e=r.directional[s];e.direction.setFromMatrixPosition(p.matrixWorld),i.setFromMatrixPosition(p.target.matrixWorld),e.direction.sub(i),e.direction.transformDirection(f),s++}else if(p.isSpotLight){let e=r.spot[l];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),e.direction.setFromMatrixPosition(p.matrixWorld),i.setFromMatrixPosition(p.target.matrixWorld),e.direction.sub(i),e.direction.transformDirection(f),l++}else if(p.isRectAreaLight){let e=r.rectArea[u];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),o.identity(),a.copy(p.matrixWorld),a.premultiply(f),o.extractRotation(a),e.halfWidth.set(p.width*.5,0,0),e.halfHeight.set(0,p.height*.5,0),e.halfWidth.applyMatrix4(o),e.halfHeight.applyMatrix4(o),u++}else if(p.isPointLight){let e=r.point[c];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),c++}else if(p.isHemisphereLight){let e=r.hemi[d];e.direction.setFromMatrixPosition(p.matrixWorld),e.direction.transformDirection(f),d++}}},state:r}}function su(e){let t=new ou(e),n=[],r=[],i=[],a={lightsArray:n,shadowsArray:r,lightProbeGridArray:i,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:function(e){a.camera=e,n.length=0,r.length=0,i.length=0},state:a,setupLights:function(){t.setup(n),i.sort((e,t)=>e.priority-t.priority||e.id-t.id)},setupLightsView:function(e){t.setupView(n,e)},pushLight:function(e){e.isLightProbeGrid?i.push(e):n.push(e)},pushShadow:function(e){r.push(e)}}}function cu(e){let t=new WeakMap;return{get:function(n,r=0){let i=t.get(n),a;return i===void 0?(a=new su(e),t.set(n,[a])):r>=i.length?(a=new su(e),i.push(a)):a=i[r],a},dispose:function(){t=new WeakMap}}}var lu=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,uu=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution, 0.0 ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution, 0.0 ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,du=[new B(1,0,0),new B(-1,0,0),new B(0,1,0),new B(0,-1,0),new B(0,0,1),new B(0,0,-1)],fu=[new B(0,-1,0),new B(0,-1,0),new B(0,0,1),new B(0,0,-1),new B(0,-1,0),new B(0,-1,0)],pu=new ae,mu=new B,hu=new B;function gu(e,t,n){let r=new ne,i=new H,o=new H,s=new U,c=new ee,l=new ot,u={},d=n.maxTextureSize,f={0:1,1:0,2:2},p=new C({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new H},radius:{value:4}},vertexShader:lu,fragmentShader:uu}),h=p.clone();h.defines.HORIZONTAL_PASS=1;let g=new rn;g.setAttribute(`position`,new gt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let _=new m(g,p),v=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=1;let y=this.type;this.render=function(t,n,c){if(v.enabled===!1||v.autoUpdate===!1&&v.needsUpdate===!1||t.length===0)return;this.type===2&&(O(`WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead.`),this.type=1);let l=e.getRenderTarget(),u=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),p=e.state;p.setBlending(0),p.buffers.depth.getReversed()===!0?p.buffers.color.setClear(0,0,0,0):p.buffers.color.setClear(1,1,1,1),p.buffers.depth.setTest(!0),p.setScissorTest(!1);let m=y!==this.type;m&&n.traverse(function(e){e.material&&(Array.isArray(e.material)?e.material.forEach(e=>e.needsUpdate=!0):e.material.needsUpdate=!0)});for(let l=0,u=t.length;l<u;l++){let u=t[l],f=u.shadow;if(f===void 0){O(`WebGLShadowMap:`,u,`has no shadow.`);continue}if(f.autoUpdate===!1&&f.needsUpdate===!1)continue;i.copy(f.mapSize);let h=f.getFrameExtents();i.multiply(h),o.copy(f.mapSize),(i.x>d||i.y>d)&&(i.x>d&&(o.x=Math.floor(d/h.x),i.x=o.x*h.x,f.mapSize.x=o.x),i.y>d&&(o.y=Math.floor(d/h.y),i.y=o.y*h.y,f.mapSize.y=o.y));let g=e.state.buffers.depth.getReversed();if(f.camera._reversedDepth=g,f.map===null||m===!0){if(f.map!==null&&(f.map.depthTexture!==null&&(f.map.depthTexture.dispose(),f.map.depthTexture=null),f.map.dispose()),this.type===3){if(u.isPointLight){O(`WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.`);continue}f.map=new V(i.x,i.y,{format:a,type:lt,minFilter:de,magFilter:de,generateMipmaps:!1}),f.map.texture.name=u.name+`.shadowMap`,f.map.depthTexture=new R(i.x,i.y,ce),f.map.depthTexture.name=u.name+`.shadowMapDepth`,f.map.depthTexture.format=sn,f.map.depthTexture.compareFunction=null,f.map.depthTexture.minFilter=j,f.map.depthTexture.magFilter=j}else u.isPointLight?(f.map=new un(i.x),f.map.depthTexture=new tt(i.x,ge)):(f.map=new V(i.x,i.y),f.map.depthTexture=new R(i.x,i.y,ge)),f.map.depthTexture.name=u.name+`.shadowMap`,f.map.depthTexture.format=sn,this.type===1?(f.map.depthTexture.compareFunction=g?518:515,f.map.depthTexture.minFilter=de,f.map.depthTexture.magFilter=de):(f.map.depthTexture.compareFunction=null,f.map.depthTexture.minFilter=j,f.map.depthTexture.magFilter=j);f.camera.updateProjectionMatrix()}f.map.isWebGLCubeRenderTarget!==!0&&(f.map.width!==i.x||f.map.height!==i.y)&&f.map.setSize(i.x,i.y);let _=f.map.isWebGLCubeRenderTarget?6:f.getViewportCount();u.isPointLight!==!0&&f.updateMatrices(u,c);let v=f.camera.layers.mask&0xfffffffe?f.camera.layers:c.layers;for(let t=0;t<_;t++){let i=f.getCamera(t);if(u.isPointLight){let e=f.camera,n=f.matrix,r=u.distance||e.far;r!==e.far&&(e.far=r,e.updateProjectionMatrix()),mu.setFromMatrixPosition(u.matrixWorld),e.position.copy(mu),hu.copy(e.position),hu.add(du[t]),e.up.copy(fu[t]),e.lookAt(hu),e.updateMatrixWorld(),n.makeTranslation(-mu.x,-mu.y,-mu.z),pu.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),f._frustum.setFromProjectionMatrix(pu,e.coordinateSystem,e.reversedDepth)}if(f.map.isWebGLCubeRenderTarget)e.setRenderTarget(f.map,t),e.clear();else{t===0&&(e.setRenderTarget(f.map),e.clear());let n=f.getViewport(t);s.set(o.x*n.x,o.y*n.y,o.x*n.z,o.y*n.w),p.viewport(s)}r=f.getFrustum(t),S(n,c,i,u,v,this.type)}f.isPointLightShadow!==!0&&this.type===3&&b(f,c),f.needsUpdate=!1}y=this.type,v.needsUpdate=!1,e.setRenderTarget(l,u,f)};function b(n,r){let o=t.update(_);p.defines.VSM_SAMPLES!==n.blurSamples&&(p.defines.VSM_SAMPLES=n.blurSamples,h.defines.VSM_SAMPLES=n.blurSamples,p.needsUpdate=!0,h.needsUpdate=!0),n.mapPass===null?n.mapPass=new V(i.x,i.y,{format:a,type:lt}):(n.mapPass.width!==n.map.width||n.mapPass.height!==n.map.height)&&n.mapPass.setSize(n.map.width,n.map.height),p.uniforms.shadow_pass.value=n.map.depthTexture,p.uniforms.resolution.value.set(n.map.width,n.map.height),p.uniforms.radius.value=n.radius,e.setRenderTarget(n.mapPass),e.clear(),e.renderBufferDirect(r,null,o,p,_,null),h.uniforms.shadow_pass.value=n.mapPass.texture,h.uniforms.resolution.value.set(n.map.width,n.map.height),h.uniforms.radius.value=n.radius,e.setRenderTarget(n.map),e.clear(),e.renderBufferDirect(r,null,o,h,_,null)}function x(t,n,r,i){let a=null,o=r.isPointLight===!0?t.customDistanceMaterial:t.customDepthMaterial;if(o!==void 0)a=o;else if(a=r.isPointLight===!0?l:c,e.localClippingEnabled&&n.clipShadows===!0&&Array.isArray(n.clippingPlanes)&&n.clippingPlanes.length!==0||n.displacementMap&&n.displacementScale!==0||n.alphaMap&&n.alphaTest>0||n.map&&n.alphaTest>0||n.alphaToCoverage===!0){let e=a.uuid,t=n.uuid,r=u[e];r===void 0&&(r={},u[e]=r);let i=r[t];i===void 0&&(i=a.clone(),r[t]=i,n.addEventListener(`dispose`,w)),a=i}if(a.visible=n.visible,a.wireframe=n.wireframe,i===3?a.side=n.shadowSide===null?n.side:n.shadowSide:a.side=n.shadowSide===null?f[n.side]:n.shadowSide,a.alphaMap=n.alphaMap,a.alphaTest=n.alphaToCoverage===!0?.5:n.alphaTest,a.map=n.map,a.clipShadows=n.clipShadows,a.clippingPlanes=n.clippingPlanes,a.clipIntersection=n.clipIntersection,a.displacementMap=n.displacementMap,a.displacementScale=n.displacementScale,a.displacementBias=n.displacementBias,a.wireframeLinewidth=n.wireframeLinewidth,a.linewidth=n.linewidth,r.isPointLight===!0&&a.isMeshDistanceMaterial===!0){let t=e.properties.get(a);t.light=r}return a}function S(n,i,a,o,s,c){if(n.visible===!1)return;if(n.layers.test(s)&&(n.isMesh||n.isLine||n.isPoints)&&(n.castShadow||n.receiveShadow&&c===3)&&(!n.frustumCulled||n.intersectsFrustum(r))){n.modelViewMatrix.multiplyMatrices(a.matrixWorldInverse,n.matrixWorld);let r=t.update(n),s=n.material;if(Array.isArray(s)){let t=r.groups;for(let l=0,u=t.length;l<u;l++){let u=t[l],d=s[u.materialIndex];if(d&&d.visible){let t=x(n,d,o,c);n.onBeforeShadow(e,n,i,a,r,t,u),e.renderBufferDirect(a,null,r,t,n,u),n.onAfterShadow(e,n,i,a,r,t,u)}}}else if(s.visible){let t=x(n,s,o,c);n.onBeforeShadow(e,n,i,a,r,t,null),e.renderBufferDirect(a,null,r,t,n,null),n.onAfterShadow(e,n,i,a,r,t,null)}}let l=n.children;for(let e=0,t=l.length;e<t;e++)S(l[e],i,a,o,s,c)}function w(e){e.target.removeEventListener(`dispose`,w);for(let t in u){let n=u[t],r=e.target.uuid;r in n&&(n[r].dispose(),delete n[r])}}}function _u(e,t){let n=new function(){let t=!1,n=new U,r=null,i=new U(0,0,0,0);return{setMask:function(n){r!==n&&!t&&(e.colorMask(n,n,n,n),r=n)},setLocked:function(e){t=e},setClear:function(t,r,a,o,s){s===!0&&(t*=o,r*=o,a*=o),n.set(t,r,a,o),i.equals(n)===!1&&(e.clearColor(t,r,a,o),i.copy(n))},reset:function(){t=!1,r=null,i.set(-1,0,0,0)}}},r=new function(){let n=!1,r=!1,i=null,a=null,o=null;return{setReversed:function(e){if(r!==e){let n=t.get(`EXT_clip_control`);e?n.clipControlEXT(n.LOWER_LEFT_EXT,n.ZERO_TO_ONE_EXT):n.clipControlEXT(n.LOWER_LEFT_EXT,n.NEGATIVE_ONE_TO_ONE_EXT),r=e;let i=o;o=null,this.setClear(i)}},getReversed:function(){return r},setTest:function(t){t?L(e.DEPTH_TEST):R(e.DEPTH_TEST)},setMask:function(t){i!==t&&!n&&(e.depthMask(t),i=t)},setFunc:function(t){if(r&&(t=T[t]),a!==t){switch(t){case 0:e.depthFunc(e.NEVER);break;case 1:e.depthFunc(e.ALWAYS);break;case 2:e.depthFunc(e.LESS);break;case 3:e.depthFunc(e.LEQUAL);break;case 4:e.depthFunc(e.EQUAL);break;case 5:e.depthFunc(e.GEQUAL);break;case 6:e.depthFunc(e.GREATER);break;case 7:e.depthFunc(e.NOTEQUAL);break;default:e.depthFunc(e.LEQUAL)}a=t}},setLocked:function(e){n=e},setClear:function(t){o!==t&&(o=t,r&&(t=1-t),e.clearDepth(t))},reset:function(){n=!1,i=null,a=null,o=null,r=!1}}},i=new function(){let t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null;return{setTest:function(n){t||(n?L(e.STENCIL_TEST):R(e.STENCIL_TEST))},setMask:function(r){n!==r&&!t&&(e.stencilMask(r),n=r)},setFunc:function(t,n,o){(r!==t||i!==n||a!==o)&&(e.stencilFunc(t,n,o),r=t,i=n,a=o)},setOp:function(t,n,r){(o!==t||s!==n||c!==r)&&(e.stencilOp(t,n,r),o=t,s=n,c=r)},setLocked:function(e){t=e},setClear:function(t){l!==t&&(e.clearStencil(t),l=t)},reset:function(){t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null}}},a={},o=new WeakMap,s={},c={},l={},d=new WeakMap,f=[],p=null,m=!1,h=null,g=null,_=null,v=null,y=null,b=null,x=null,S=new u(0,0,0),C=0,w=!1,E=null,D=null,O=null,k=null,A=null,j=e.getParameter(e.MAX_COMBINED_TEXTURE_IMAGE_UNITS),M=!1,N=0,ee=e.getParameter(e.VERSION);ee.indexOf(`WebGL`)===-1?ee.indexOf(`OpenGL ES`)!==-1&&(N=parseFloat(/^OpenGL ES (\d)/.exec(ee)[1]),M=N>=2):(N=parseFloat(/^WebGL (\d)/.exec(ee)[1]),M=N>=1);let te=null,P={},ne=e.getParameter(e.SCISSOR_BOX),re=e.getParameter(e.VIEWPORT),ie=new U().fromArray(ne),F=new U().fromArray(re);function ae(t,n,r,i){let a=new Uint8Array(4),o=e.createTexture();e.bindTexture(t,o),e.texParameteri(t,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(t,e.TEXTURE_MAG_FILTER,e.NEAREST);for(let o=0;o<r;o++)t===e.TEXTURE_3D||t===e.TEXTURE_2D_ARRAY?e.texImage3D(n,0,e.RGBA,1,1,i,0,e.RGBA,e.UNSIGNED_BYTE,a):e.texImage2D(n+o,0,e.RGBA,1,1,0,e.RGBA,e.UNSIGNED_BYTE,a);return o}let oe={};oe[e.TEXTURE_2D]=ae(e.TEXTURE_2D,e.TEXTURE_2D,1),oe[e.TEXTURE_CUBE_MAP]=ae(e.TEXTURE_CUBE_MAP,e.TEXTURE_CUBE_MAP_POSITIVE_X,6),oe[e.TEXTURE_2D_ARRAY]=ae(e.TEXTURE_2D_ARRAY,e.TEXTURE_2D_ARRAY,1,1),oe[e.TEXTURE_3D]=ae(e.TEXTURE_3D,e.TEXTURE_3D,1,1),n.setClear(0,0,0,1),r.setClear(1),i.setClear(0),L(e.DEPTH_TEST),r.setFunc(3),le(!1),ue(1),L(e.CULL_FACE),ce(0);function L(t){s[t]!==!0&&(e.enable(t),s[t]=!0)}function R(t){s[t]!==!1&&(e.disable(t),s[t]=!1)}let z={100:e.FUNC_ADD,101:e.FUNC_SUBTRACT,102:e.FUNC_REVERSE_SUBTRACT};z[103]=e.MIN,z[104]=e.MAX;let se={200:e.ZERO,201:e.ONE,202:e.SRC_COLOR,204:e.SRC_ALPHA,210:e.SRC_ALPHA_SATURATE,208:e.DST_COLOR,206:e.DST_ALPHA,203:e.ONE_MINUS_SRC_COLOR,205:e.ONE_MINUS_SRC_ALPHA,209:e.ONE_MINUS_DST_COLOR,207:e.ONE_MINUS_DST_ALPHA,211:e.CONSTANT_COLOR,212:e.ONE_MINUS_CONSTANT_COLOR,213:e.CONSTANT_ALPHA,214:e.ONE_MINUS_CONSTANT_ALPHA};function ce(t,n,r,i,a,o,s,c,l,u){if(t===0)m===!0&&(R(e.BLEND),m=!1);else if(m===!1&&(L(e.BLEND),m=!0),t!==5){if(t!==h||u!==w){if((g!==100||y!==100)&&(e.blendEquation(e.FUNC_ADD),g=100,y=100),u)switch(t){case 1:e.blendFuncSeparate(e.ONE,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFunc(e.ONE,e.ONE);break;case 3:e.blendFuncSeparate(e.ZERO,e.ONE_MINUS_SRC_COLOR,e.ZERO,e.ONE);break;case 4:e.blendFuncSeparate(e.DST_COLOR,e.ONE_MINUS_SRC_ALPHA,e.ZERO,e.ONE);break;default:I(`WebGLState: Invalid blending: `,t)}else switch(t){case 1:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE,e.ONE,e.ONE);break;case 3:I(`WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true`);break;case 4:I(`WebGLState: MultiplyBlending requires material.premultipliedAlpha = true`);break;default:I(`WebGLState: Invalid blending: `,t)}_=null,v=null,b=null,x=null,S.set(0,0,0),C=0,h=t,w=u}}else a||=n,o||=r,s||=i,(n!==g||a!==y)&&(e.blendEquationSeparate(z[n],z[a]),g=n,y=a),(r!==_||i!==v||o!==b||s!==x)&&(e.blendFuncSeparate(se[r],se[i],se[o],se[s]),_=r,v=i,b=o,x=s),(c.equals(S)===!1||l!==C)&&(e.blendColor(c.r,c.g,c.b,l),S.copy(c),C=l),h=t,w=!1}function le(t){E!==t&&(t?e.frontFace(e.CW):e.frontFace(e.CCW),E=t)}function ue(t){t===0?R(e.CULL_FACE):(L(e.CULL_FACE),t!==D&&(t===1?e.cullFace(e.BACK):t===2?e.cullFace(e.FRONT):e.cullFace(e.FRONT_AND_BACK))),D=t}function B(t,n,i){t?(L(e.POLYGON_OFFSET_FILL),(k!==n||A!==i)&&(k=n,A=i,r.getReversed()&&(n=-n,i=-i),e.polygonOffset(n,i))):R(e.POLYGON_OFFSET_FILL)}return{buffers:{color:n,depth:r,stencil:i},enable:L,disable:R,bindFramebuffer:function(t,n){return t===e.FRAMEBUFFER?l[e.DRAW_FRAMEBUFFER]===n&&l[e.READ_FRAMEBUFFER]===n?!1:(e.bindFramebuffer(e.FRAMEBUFFER,n),l[e.DRAW_FRAMEBUFFER]=n,l[e.READ_FRAMEBUFFER]=n,!0):l[t]!==n&&(e.bindFramebuffer(t,n),l[t]=n,!0)},getBoundFramebuffer:function(t){return t===e.FRAMEBUFFER&&(t=e.DRAW_FRAMEBUFFER),l[t]||null},drawBuffers:function(t,n){let r=f,i=!1;if(t){(r=d.get(n))===void 0&&(r=[],d.set(n,r));let a=t.textures;if(r.length!==a.length||r[0]!==e.COLOR_ATTACHMENT0){for(let t=0,n=a.length;t<n;t++)r[t]=e.COLOR_ATTACHMENT0+t;r.length=a.length,i=!0}}else r[0]!==e.BACK&&(r[0]=e.BACK,i=!0);i&&e.drawBuffers(r)},useProgram:function(t){return p!==t&&(e.useProgram(t),p=t,!0)},setBlending:ce,setMaterial:function(t,a){t.side===2?R(e.CULL_FACE):L(e.CULL_FACE);let o=t.side===1;a&&(o=!o),le(o),t.blending===1&&t.transparent===!1?ce(0):ce(t.blending,t.blendEquation,t.blendSrc,t.blendDst,t.blendEquationAlpha,t.blendSrcAlpha,t.blendDstAlpha,t.blendColor,t.blendAlpha,t.premultipliedAlpha),r.setFunc(t.depthFunc),r.setTest(t.depthTest),r.setMask(t.depthWrite),n.setMask(t.colorWrite);let s=t.stencilWrite;i.setTest(s),s&&(i.setMask(t.stencilWriteMask),i.setFunc(t.stencilFunc,t.stencilRef,t.stencilFuncMask),i.setOp(t.stencilFail,t.stencilZFail,t.stencilZPass)),B(t.polygonOffset,t.polygonOffsetFactor,t.polygonOffsetUnits),t.alphaToCoverage===!0?L(e.SAMPLE_ALPHA_TO_COVERAGE):R(e.SAMPLE_ALPHA_TO_COVERAGE)},setFlipSided:le,setCullFace:ue,setLineWidth:function(t){t!==O&&(M&&e.lineWidth(t),O=t)},setPolygonOffset:B,setScissorTest:function(t){t?L(e.SCISSOR_TEST):R(e.SCISSOR_TEST)},activeTexture:function(t){t===void 0&&(t=e.TEXTURE0+j-1),te!==t&&(e.activeTexture(t),te=t)},bindTexture:function(t,n,r){r===void 0&&(r=te===null?e.TEXTURE0+j-1:te);let i=P[r];i===void 0&&(i={type:void 0,texture:void 0},P[r]=i),(i.type!==t||i.texture!==n)&&(te!==r&&(e.activeTexture(r),te=r),e.bindTexture(t,n||oe[t]),i.type=t,i.texture=n)},unbindTexture:function(){let t=P[te];t!==void 0&&t.type!==void 0&&(e.bindTexture(t.type,null),t.type=void 0,t.texture=void 0)},compressedTexImage2D:function(){try{e.compressedTexImage2D(...arguments)}catch(e){I(`WebGLState:`,e)}},compressedTexImage3D:function(){try{e.compressedTexImage3D(...arguments)}catch(e){I(`WebGLState:`,e)}},texImage2D:function(){try{e.texImage2D(...arguments)}catch(e){I(`WebGLState:`,e)}},texImage3D:function(){try{e.texImage3D(...arguments)}catch(e){I(`WebGLState:`,e)}},pixelStorei:function(t,n){c[t]!==n&&(e.pixelStorei(t,n),c[t]=n)},getParameter:function(t){return c[t]===void 0?e.getParameter(t):c[t]},updateUBOMapping:function(t,n){let r=o.get(n);r===void 0&&(r=new WeakMap,o.set(n,r));let i=r.get(t);i===void 0&&(i=e.getUniformBlockIndex(n,t.name),e.uniformBlockBinding(n,i,i),r.set(t,i))},uniformBlockBinding:function(t,n,r){let i=o.get(n).get(t);a[i]!==r&&(e.bindBufferBase(e.UNIFORM_BUFFER,i,r),a[i]=r)},texStorage2D:function(){try{e.texStorage2D(...arguments)}catch(e){I(`WebGLState:`,e)}},texStorage3D:function(){try{e.texStorage3D(...arguments)}catch(e){I(`WebGLState:`,e)}},texSubImage2D:function(){try{e.texSubImage2D(...arguments)}catch(e){I(`WebGLState:`,e)}},texSubImage3D:function(){try{e.texSubImage3D(...arguments)}catch(e){I(`WebGLState:`,e)}},compressedTexSubImage2D:function(){try{e.compressedTexSubImage2D(...arguments)}catch(e){I(`WebGLState:`,e)}},compressedTexSubImage3D:function(){try{e.compressedTexSubImage3D(...arguments)}catch(e){I(`WebGLState:`,e)}},scissor:function(t){ie.equals(t)===!1&&(e.scissor(t.x,t.y,t.z,t.w),ie.copy(t))},viewport:function(t){F.equals(t)===!1&&(e.viewport(t.x,t.y,t.z,t.w),F.copy(t))},reset:function(){e.disable(e.BLEND),e.disable(e.CULL_FACE),e.disable(e.DEPTH_TEST),e.disable(e.POLYGON_OFFSET_FILL),e.disable(e.SCISSOR_TEST),e.disable(e.STENCIL_TEST),e.disable(e.SAMPLE_ALPHA_TO_COVERAGE),e.blendEquation(e.FUNC_ADD),e.blendFunc(e.ONE,e.ZERO),e.blendFuncSeparate(e.ONE,e.ZERO,e.ONE,e.ZERO),e.blendColor(0,0,0,0),e.colorMask(!0,!0,!0,!0),e.clearColor(0,0,0,0),e.depthMask(!0),e.depthFunc(e.LESS),r.setReversed(!1),e.clearDepth(1),e.stencilMask(0xffffffff),e.stencilFunc(e.ALWAYS,0,0xffffffff),e.stencilOp(e.KEEP,e.KEEP,e.KEEP),e.clearStencil(0),e.cullFace(e.BACK),e.frontFace(e.CCW),e.polygonOffset(0,0),e.activeTexture(e.TEXTURE0),e.bindFramebuffer(e.FRAMEBUFFER,null),e.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),e.bindFramebuffer(e.READ_FRAMEBUFFER,null),e.useProgram(null),e.lineWidth(1),e.scissor(0,0,e.canvas.width,e.canvas.height),e.viewport(0,0,e.canvas.width,e.canvas.height),e.pixelStorei(e.PACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,!1),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),e.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,e.BROWSER_DEFAULT_WEBGL),e.pixelStorei(e.PACK_ROW_LENGTH,0),e.pixelStorei(e.PACK_SKIP_PIXELS,0),e.pixelStorei(e.PACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_ROW_LENGTH,0),e.pixelStorei(e.UNPACK_IMAGE_HEIGHT,0),e.pixelStorei(e.UNPACK_SKIP_PIXELS,0),e.pixelStorei(e.UNPACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_SKIP_IMAGES,0),s={},c={},te=null,P={},l={},a={},d=new WeakMap,f=[],p=null,m=!1,h=null,g=null,_=null,v=null,y=null,b=null,x=null,S=new u(0,0,0),C=0,w=!1,E=null,D=null,O=null,k=null,A=null,ie.set(0,0,e.canvas.width,e.canvas.height),F.set(0,0,e.canvas.width,e.canvas.height),n.reset(),r.reset(),i.reset()}}}function ed(e,t,n,r,i,a,o){let c=t.has(`WEBGL_multisampled_render_to_texture`)?t.get(`WEBGL_multisampled_render_to_texture`):null,l=typeof navigator>`u`?!1:/OculusBrowser/g.test(navigator.userAgent),u=new H,p=new WeakMap,m=new Set,h,g=new WeakMap,v=new Set,y=new FinalizationRegistry(e=>v.delete(e)),x=!1;try{x=typeof OffscreenCanvas<`u`&&new OffscreenCanvas(1,1).getContext(`2d`)!==null}catch{}function S(e,t){return x?new OffscreenCanvas(e,t):en(`canvas`)}function C(e,t,n){let r=1,i=ct(e);if((i.width>n||i.height>n)&&(r=n/Math.max(i.width,i.height)),r<1){if(typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap||typeof VideoFrame<`u`&&e instanceof VideoFrame){let n=Math.floor(r*i.width),a=Math.floor(r*i.height);h===void 0&&(h=S(n,a));let o=t?S(n,a):h;return o.width=n,o.height=a,o.getContext(`2d`).drawImage(e,0,0,n,a),O(`WebGLRenderer: Texture has been resized from (`+i.width+`x`+i.height+`) to (`+n+`x`+a+`).`),o}return`data`in e&&O(`WebGLRenderer: Image in DataTexture is too big (`+i.width+`x`+i.height+`).`),e}return e}function w(e){return e.type===1015&&(t.has(`OES_texture_float_linear`)===!1||t.has(`EXT_color_buffer_float`)===!1)?!1:e.generateMipmaps}function T(t){e.generateMipmap(t)}function E(t){return t.isWebGLCubeRenderTarget?e.TEXTURE_CUBE_MAP:t.isWebGL3DRenderTarget?e.TEXTURE_3D:t.isWebGLArrayRenderTarget||t.isCompressedArrayTexture?e.TEXTURE_2D_ARRAY:e.TEXTURE_2D}function D(n,r,i,a,o,s=!1){if(n!==null){if(e[n]!==void 0)return e[n];O(`WebGLRenderer: Attempt to use non-existing WebGL internal format '`+n+`'`)}let c;a&&((c=t.get(`EXT_texture_norm16`))||O(`WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension`));let l=r;if(r===e.RED&&(i===e.FLOAT&&(l=e.R32F),i===e.HALF_FLOAT&&(l=e.R16F),i===e.UNSIGNED_BYTE&&(l=e.R8),i===e.UNSIGNED_SHORT&&c&&(l=c.R16_EXT),i===e.SHORT&&c&&(l=c.R16_SNORM_EXT)),r===e.RED_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.R8UI),i===e.UNSIGNED_SHORT&&(l=e.R16UI),i===e.UNSIGNED_INT&&(l=e.R32UI),i===e.BYTE&&(l=e.R8I),i===e.SHORT&&(l=e.R16I),i===e.INT&&(l=e.R32I)),r===e.RG&&(i===e.FLOAT&&(l=e.RG32F),i===e.HALF_FLOAT&&(l=e.RG16F),i===e.UNSIGNED_BYTE&&(l=e.RG8),i===e.UNSIGNED_SHORT&&c&&(l=c.RG16_EXT),i===e.SHORT&&c&&(l=c.RG16_SNORM_EXT)),r===e.RG_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RG8UI),i===e.UNSIGNED_SHORT&&(l=e.RG16UI),i===e.UNSIGNED_INT&&(l=e.RG32UI),i===e.BYTE&&(l=e.RG8I),i===e.SHORT&&(l=e.RG16I),i===e.INT&&(l=e.RG32I)),r===e.RGB_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RGB8UI),i===e.UNSIGNED_SHORT&&(l=e.RGB16UI),i===e.UNSIGNED_INT&&(l=e.RGB32UI),i===e.BYTE&&(l=e.RGB8I),i===e.SHORT&&(l=e.RGB16I),i===e.INT&&(l=e.RGB32I)),r===e.RGBA_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RGBA8UI),i===e.UNSIGNED_SHORT&&(l=e.RGBA16UI),i===e.UNSIGNED_INT&&(l=e.RGBA32UI),i===e.BYTE&&(l=e.RGBA8I),i===e.SHORT&&(l=e.RGBA16I),i===e.INT&&(l=e.RGBA32I)),r===e.RGB&&(i===e.UNSIGNED_SHORT&&c&&(l=c.RGB16_EXT),i===e.SHORT&&c&&(l=c.RGB16_SNORM_EXT),i===e.UNSIGNED_INT_5_9_9_9_REV&&(l=e.RGB9_E5),i===e.UNSIGNED_INT_10F_11F_11F_REV&&(l=e.R11F_G11F_B10F)),r===e.RGBA){let t=s?G:M.getTransfer(o);i===e.FLOAT&&(l=e.RGBA32F),i===e.HALF_FLOAT&&(l=e.RGBA16F),i===e.UNSIGNED_BYTE&&(l=t===`srgb`?e.SRGB8_ALPHA8:e.RGBA8),i===e.UNSIGNED_SHORT&&c&&(l=c.RGBA16_EXT),i===e.SHORT&&c&&(l=c.RGBA16_SNORM_EXT),i===e.UNSIGNED_SHORT_4_4_4_4&&(l=e.RGBA4),i===e.UNSIGNED_SHORT_5_5_5_1&&(l=e.RGB5_A1)}return(l===e.R16F||l===e.R32F||l===e.RG16F||l===e.RG32F||l===e.RGBA16F||l===e.RGBA32F)&&t.get(`EXT_color_buffer_float`),l}function N(t,n){let r;return t?n===null||n===1014||n===1020?r=e.DEPTH24_STENCIL8:n===1015?r=e.DEPTH32F_STENCIL8:n===1012&&(r=e.DEPTH24_STENCIL8,O(`DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.`)):n===null||n===1014||n===1020?r=e.DEPTH_COMPONENT24:n===1015?r=e.DEPTH_COMPONENT32F:n===1012&&(r=e.DEPTH_COMPONENT16),r}function ee(e,t){return w(e)===!0||e.isFramebufferTexture&&e.minFilter!==1003&&e.minFilter!==1006?Math.log2(Math.max(t.width,t.height))+1:e.mipmaps.length>0?e.mipmaps.length:e.isCompressedTexture&&Array.isArray(e.image)?t.mipmaps.length:1}function te(e){let t=new WeakRef(e);r.get(e).__ref=t,v.add(t),y.register(e,t,t)}function ne(e){let t=r.get(e).__ref;t!==void 0&&(v.delete(t),y.unregister(t))}function re(e){F(e.target)}function ie(e){ae(e.target)}function F(e){e.removeEventListener(`dispose`,re),ne(e),oe(e),e.isVideoTexture&&p.delete(e),e.isHTMLTexture&&m.delete(e)}function ae(e){e.removeEventListener(`dispose`,ie),ne(e),R(e)}function oe(e){let t=r.get(e);if(t.__webglInit===void 0)return;let n=e.source,i=g.get(n);if(i){let r=i[t.__cacheKey];r.usedTimes--,r.usedTimes===0&&L(e),Object.keys(i).length===0&&g.delete(n)}r.remove(e)}function L(t){let n=r.get(t);e.deleteTexture(n.__webglTexture);let i=t.source,a=g.get(i);delete a[n.__cacheKey],o.memory.textures--}function R(t){let n=r.get(t);n.__depthDisposeCallback&&n.__depthDisposeCallback();let i=t.depthTexture;if(i&&i.renderTarget===t&&F(i),t.isWebGLCubeRenderTarget)for(let t=0;t<6;t++){if(Array.isArray(n.__webglFramebuffer[t]))for(let r=0;r<n.__webglFramebuffer[t].length;r++)e.deleteFramebuffer(n.__webglFramebuffer[t][r]);else e.deleteFramebuffer(n.__webglFramebuffer[t]);n.__webglDepthbuffer&&e.deleteRenderbuffer(n.__webglDepthbuffer[t])}else{if(Array.isArray(n.__webglFramebuffer))for(let t=0;t<n.__webglFramebuffer.length;t++)e.deleteFramebuffer(n.__webglFramebuffer[t]);else e.deleteFramebuffer(n.__webglFramebuffer);if(n.__webglDepthbuffer&&e.deleteRenderbuffer(n.__webglDepthbuffer),n.__webglMultisampledFramebuffer&&e.deleteFramebuffer(n.__webglMultisampledFramebuffer),n.__webglColorRenderbuffer)for(let t=0;t<n.__webglColorRenderbuffer.length;t++)n.__webglColorRenderbuffer[t]&&e.deleteRenderbuffer(n.__webglColorRenderbuffer[t]);n.__webglDepthRenderbuffer&&e.deleteRenderbuffer(n.__webglDepthRenderbuffer)}let a=t.textures;for(let t=0,n=a.length;t<n;t++){let n=r.get(a[t]);n.__webglTexture&&(e.deleteTexture(n.__webglTexture),o.memory.textures--),r.remove(a[t])}r.remove(t)}let z=0;function se(e){let t=[];return t.push(e.wrapS),t.push(e.wrapT),t.push(e.wrapR||0),t.push(e.magFilter),t.push(e.minFilter),t.push(e.anisotropy),t.push(e.internalFormat),t.push(e.format),t.push(e.type),t.push(e.generateMipmaps),t.push(e.mipmapsAutoUpdate),t.push(e.premultiplyAlpha),t.push(e.flipY),t.push(e.unpackAlignment),t.push(e.colorSpace),t.join()}function ce(t,i){let a=r.get(t);if(t.isVideoTexture&&function(e){let t=o.render.frame;p.get(e)!==t&&(p.set(e,t),e.update())}(t),t.isRenderTargetTexture===!1&&t.isExternalTexture!==!0&&t.version>0&&a.__version!==t.version){let e=t.image;if(e===null)O(`WebGLRenderer: Texture marked for update but no image data found.`);else if(e.complete===!1)O(`WebGLRenderer: Texture marked for update but image is incomplete`);else{ge(a,t,i);return}}else t.isExternalTexture&&(a.__webglTexture=t.sourceTexture?t.sourceTexture:null);n.bindTexture(e.TEXTURE_2D,a.__webglTexture,e.TEXTURE0+i)}function le(t,i){let a=r.get(t);t.version>0&&a.__version!==t.version?_e(a,t,i):n.bindTexture(e.TEXTURE_CUBE_MAP,a.__webglTexture,e.TEXTURE0+i)}let ue={[b]:e.REPEAT,[f]:e.CLAMP_TO_EDGE,[k]:e.MIRRORED_REPEAT},B={[j]:e.NEAREST,[_]:e.NEAREST_MIPMAP_NEAREST,[P]:e.NEAREST_MIPMAP_LINEAR,[de]:e.LINEAR,[on]:e.LINEAR_MIPMAP_NEAREST,[_t]:e.LINEAR_MIPMAP_LINEAR},fe={512:e.NEVER,519:e.ALWAYS,513:e.LESS,515:e.LEQUAL,514:e.EQUAL,518:e.GEQUAL,516:e.GREATER,517:e.NOTEQUAL};function V(n,a){let o=a.magFilter,s=a.minFilter;if(a.type===1015&&a.format!==1026&&a.format!==1027&&t.has(`OES_texture_float_linear`)===!1&&((o!==1003||s!==1003&&s!==1004)&&A(`WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering.`),o=j,s=s!==1003&&s!==1006&&a.mipmaps.length>0?_:j),e.texParameteri(n,e.TEXTURE_WRAP_S,ue[a.wrapS]),e.texParameteri(n,e.TEXTURE_WRAP_T,ue[a.wrapT]),(n===e.TEXTURE_3D||n===e.TEXTURE_2D_ARRAY)&&e.texParameteri(n,e.TEXTURE_WRAP_R,ue[a.wrapR]),e.texParameteri(n,e.TEXTURE_MAG_FILTER,B[o]),e.texParameteri(n,e.TEXTURE_MIN_FILTER,B[s]),a.compareFunction&&(e.texParameteri(n,e.TEXTURE_COMPARE_MODE,e.COMPARE_REF_TO_TEXTURE),e.texParameteri(n,e.TEXTURE_COMPARE_FUNC,fe[a.compareFunction])),t.has(`EXT_texture_filter_anisotropic`)===!0){if(a.magFilter===1003||a.minFilter!==1005&&a.minFilter!==1008||a.type===1015&&t.has(`OES_texture_float_linear`)===!1)return;if(a.anisotropy>1||r.get(a).__currentAnisotropy){let o=t.get(`EXT_texture_filter_anisotropic`);e.texParameterf(n,o.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(a.anisotropy,i.getMaxAnisotropy())),r.get(a).__currentAnisotropy=a.anisotropy}}}function pe(t,n){let r=!1;t.__webglInit===void 0&&(t.__webglInit=!0,n.addEventListener(`dispose`,re),te(n));let i=n.source,a=g.get(i);a===void 0&&(a={},g.set(i,a));let s=se(n);if(s!==t.__cacheKey){a[s]===void 0&&(a[s]={texture:e.createTexture(),usedTimes:0},o.memory.textures++,r=!0),a[s].usedTimes++;let i=a[t.__cacheKey];i!==void 0&&(a[t.__cacheKey].usedTimes--,i.usedTimes===0&&L(n)),t.__cacheKey=s,t.__webglTexture=a[s].texture}return r}function me(e,t,n){return Math.floor(Math.floor(e/n)/t)}function he(t,r,i,a){let o=t.updateRanges;if(o.length===0)n.texSubImage2D(e.TEXTURE_2D,0,0,0,r.width,r.height,i,a,r.data);else{o.sort((e,t)=>e.start-t.start);let s=0;for(let e=1;e<o.length;e++){let t=o[s],n=o[e],i=t.start+t.count,a=me(n.start,r.width,4),c=me(t.start,r.width,4);n.start<=i+1&&a===c&&me(n.start+n.count-1,r.width,4)===a?t.count=Math.max(t.count,n.start+n.count-t.start):(++s,o[s]=n)}o.length=s+1;let c=n.getParameter(e.UNPACK_ROW_LENGTH),l=n.getParameter(e.UNPACK_SKIP_PIXELS),u=n.getParameter(e.UNPACK_SKIP_ROWS);n.pixelStorei(e.UNPACK_ROW_LENGTH,r.width);for(let t=0,s=o.length;t<s;t++){let s=o[t],c=Math.floor(s.start/4),l=Math.ceil(s.count/4),u=c%r.width,d=Math.floor(c/r.width),f=l;n.pixelStorei(e.UNPACK_SKIP_PIXELS,u),n.pixelStorei(e.UNPACK_SKIP_ROWS,d),n.texSubImage2D(e.TEXTURE_2D,0,u,d,f,1,i,a,r.data)}t.clearUpdateRanges(),n.pixelStorei(e.UNPACK_ROW_LENGTH,c),n.pixelStorei(e.UNPACK_SKIP_PIXELS,l),n.pixelStorei(e.UNPACK_SKIP_ROWS,u)}}function ge(t,o,c){let l=e.TEXTURE_2D;(o.isDataArrayTexture||o.isCompressedArrayTexture)&&(l=e.TEXTURE_2D_ARRAY),o.isData3DTexture&&(l=e.TEXTURE_3D);let u=pe(t,o),f=o.source;n.bindTexture(l,t.__webglTexture,e.TEXTURE0+c);let p=r.get(f);if(f.version!==p.__version||u===!0){if(n.activeTexture(e.TEXTURE0+c),!(typeof ImageBitmap<`u`&&o.image instanceof ImageBitmap)){let t=M.getPrimaries(M.workingColorSpace),r=o.colorSpace===``?null:M.getPrimaries(o.colorSpace),i=o.colorSpace===``||t===r?e.NONE:e.BROWSER_DEFAULT_WEBGL;n.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,o.flipY),n.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,o.premultiplyAlpha),n.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,i)}n.pixelStorei(e.UNPACK_ALIGNMENT,o.unpackAlignment);let r=C(o.image,!1,i.maxTextureSize);r=st(o,r);let h=a.convert(o.format,o.colorSpace),g=a.convert(o.type),_=D(o.internalFormat,h,g,o.normalized,o.colorSpace,o.isVideoTexture);V(l,o);let v,y=o.mipmaps,b=o.isVideoTexture!==!0,x=p.__version===void 0||u===!0,S=f.dataReady,E=ee(o,r);if(o.isDepthTexture)_=N(o.format===s,o.type),x&&(b?n.texStorage2D(e.TEXTURE_2D,1,_,r.width,r.height):n.texImage2D(e.TEXTURE_2D,0,_,r.width,r.height,0,h,g,null));else if(o.isDataTexture){if(y.length>0){b&&x&&n.texStorage2D(e.TEXTURE_2D,E,_,y[0].width,y[0].height);for(let t=0,r=y.length;t<r;t++)v=y[t],b?S&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,v.width,v.height,h,g,v.data):n.texImage2D(e.TEXTURE_2D,t,_,v.width,v.height,0,h,g,v.data);o.generateMipmaps=!1}else b?(x&&n.texStorage2D(e.TEXTURE_2D,E,_,r.width,r.height),S&&he(o,r,h,g)):n.texImage2D(e.TEXTURE_2D,0,_,r.width,r.height,0,h,g,r.data)}else if(o.isCompressedTexture){if(o.isCompressedArrayTexture){b&&x&&n.texStorage3D(e.TEXTURE_2D_ARRAY,E,_,y[0].width,y[0].height,r.depth);for(let t=0,i=y.length;t<i;t++)if(v=y[t],o.format!==1023){if(h!==null){if(b){if(S){if(o.layerUpdates.size>0){let r=d(v.width,v.height,o.format,o.type);for(let i of o.layerUpdates){let a=v.data.subarray(i*r/v.data.BYTES_PER_ELEMENT,(i+1)*r/v.data.BYTES_PER_ELEMENT);n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,t,0,0,i,v.width,v.height,1,h,a)}}else n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,t,0,0,0,v.width,v.height,r.depth,h,v.data)}}else n.compressedTexImage3D(e.TEXTURE_2D_ARRAY,t,_,v.width,v.height,r.depth,0,v.data,0,0)}else O(`WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`)}else b?S&&n.texSubImage3D(e.TEXTURE_2D_ARRAY,t,0,0,0,v.width,v.height,r.depth,h,g,v.data):n.texImage3D(e.TEXTURE_2D_ARRAY,t,_,v.width,v.height,r.depth,0,h,g,v.data);o.layerUpdates.size>0&&o.clearLayerUpdates()}else{b&&x&&n.texStorage2D(e.TEXTURE_2D,E,_,y[0].width,y[0].height);for(let t=0,r=y.length;t<r;t++)v=y[t],o.format===1023?b?S&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,v.width,v.height,h,g,v.data):n.texImage2D(e.TEXTURE_2D,t,_,v.width,v.height,0,h,g,v.data):h===null?O(`WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`):b?S&&n.compressedTexSubImage2D(e.TEXTURE_2D,t,0,0,v.width,v.height,h,v.data):n.compressedTexImage2D(e.TEXTURE_2D,t,_,v.width,v.height,0,v.data)}}else if(o.isDataArrayTexture){if(b){if(x&&n.texStorage3D(e.TEXTURE_2D_ARRAY,E,_,r.width,r.height,r.depth),S){if(o.layerUpdates.size>0){let t=d(r.width,r.height,o.format,o.type);for(let i of o.layerUpdates){let a=r.data.subarray(i*t/r.data.BYTES_PER_ELEMENT,(i+1)*t/r.data.BYTES_PER_ELEMENT);n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,i,r.width,r.height,1,h,g,a)}o.clearLayerUpdates()}else n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,0,r.width,r.height,r.depth,h,g,r.data)}}else n.texImage3D(e.TEXTURE_2D_ARRAY,0,_,r.width,r.height,r.depth,0,h,g,r.data)}else if(o.isData3DTexture)b?(x&&n.texStorage3D(e.TEXTURE_3D,E,_,r.width,r.height,r.depth),S&&n.texSubImage3D(e.TEXTURE_3D,0,0,0,0,r.width,r.height,r.depth,h,g,r.data)):n.texImage3D(e.TEXTURE_3D,0,_,r.width,r.height,r.depth,0,h,g,r.data);else if(o.isFramebufferTexture){if(x){if(b)n.texStorage2D(e.TEXTURE_2D,E,_,r.width,r.height);else{let t=r.width,i=r.height;for(let r=0;r<E;r++)n.texImage2D(e.TEXTURE_2D,r,_,t,i,0,h,g,null),t>>=1,i>>=1}}}else if(o.isHTMLTexture){if(typeof e.texElementSubImage2D==`function`){let i=e.canvas,a;if(i.getAttribute(`content`)!==`drawable`&&i.setAttribute(`content`,`drawable`),r.hasAttribute(`drawable`)||r.setAttribute(`drawable`,``),r.parentNode!==i){i.appendChild(r),m.add(o),i.onpaint=e=>{let t=e.changedElements;for(let e of m)t.includes(e.image)&&(e.needsUpdate=!0)},i.requestPaint();return}try{a=i.getElementImageDefaultSize(r)}catch(e){if(e.name!==`InvalidStateError`)throw e;i.requestPaint();return}let s=Math.ceil(a.width),c=Math.ceil(a.height);if(s===0||c===0)return;(x||t.__width!==s||t.__height!==c)&&(n.texImage2D(e.TEXTURE_2D,0,e.RGBA8,s,c,0,e.RGBA,e.UNSIGNED_BYTE,null),t.__width=s,t.__height=c),e.texElementSubImage2D(e.TEXTURE_2D,0,0,0,r,{width:s,height:c}),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE)}}else if(y.length>0){if(b&&x){let t=ct(y[0]);n.texStorage2D(e.TEXTURE_2D,E,_,t.width,t.height)}for(let t=0,r=y.length;t<r;t++)v=y[t],b?S&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,h,g,v):n.texImage2D(e.TEXTURE_2D,t,_,h,g,v);o.generateMipmaps=!1}else if(b){if(x){let t=ct(r);n.texStorage2D(e.TEXTURE_2D,E,_,t.width,t.height)}S&&n.texSubImage2D(e.TEXTURE_2D,0,0,0,h,g,r)}else n.texImage2D(e.TEXTURE_2D,0,_,h,g,r);w(o)&&o.mipmapsAutoUpdate===!0&&T(l),p.__version=f.version,o.onUpdate&&o.onUpdate(o)}t.__version=o.version}function _e(t,o,c){if(o.image.length!==6)return;let l=pe(t,o),u=o.source;n.bindTexture(e.TEXTURE_CUBE_MAP,t.__webglTexture,e.TEXTURE0+c);let d=r.get(u);if(u.version!==d.__version||l===!0){n.activeTexture(e.TEXTURE0+c);let t=M.getPrimaries(M.workingColorSpace),r=o.colorSpace===``?null:M.getPrimaries(o.colorSpace),f=o.colorSpace===``||t===r?e.NONE:e.BROWSER_DEFAULT_WEBGL;n.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,o.flipY),n.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,o.premultiplyAlpha),n.pixelStorei(e.UNPACK_ALIGNMENT,o.unpackAlignment),n.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,f);let p=o.isCompressedTexture||o.image[0].isCompressedTexture,m=o.image[0]&&o.image[0].isDataTexture,h=[];for(let e=0;e<6;e++)!p&&!m?h[e]=C(o.image[e],!0,i.maxCubemapSize):h[e]=m?o.image[e].image:o.image[e],h[e]=st(o,h[e]);let g=h[0],_=a.convert(o.format,o.colorSpace),v=a.convert(o.type),y=D(o.internalFormat,_,v,o.normalized,o.colorSpace),b=o.isVideoTexture!==!0,x=d.__version===void 0||l===!0,S=u.dataReady,E=ee(o,g),k;if(V(e.TEXTURE_CUBE_MAP,o),o.isDepthTexture){if(y=N(o.format===s,o.type),x){if(b)n.texStorage2D(e.TEXTURE_CUBE_MAP,1,y,g.width,g.height);else for(let t=0;t<6;t++)n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,y,g.width,g.height,0,_,v,null)}}else if(p){b&&x&&n.texStorage2D(e.TEXTURE_CUBE_MAP,E,y,g.width,g.height);for(let t=0;t<6;t++){k=h[t].mipmaps;for(let r=0;r<k.length;r++){let i=k[r];o.format===1023?b?S&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,0,0,i.width,i.height,_,v,i.data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,y,i.width,i.height,0,_,v,i.data):_===null?O(`WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()`):b?S&&n.compressedTexSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,0,0,i.width,i.height,_,i.data):n.compressedTexImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,y,i.width,i.height,0,i.data)}}}else{if(k=o.mipmaps,b&&x){k.length>0&&E++;let t=ct(h[0]);n.texStorage2D(e.TEXTURE_CUBE_MAP,E,y,t.width,t.height)}for(let t=0;t<6;t++)if(m){b?S&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,0,0,h[t].width,h[t].height,_,v,h[t].data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,y,h[t].width,h[t].height,0,_,v,h[t].data);for(let r=0;r<k.length;r++){let i=k[r].image[t].image;b?S&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,0,0,i.width,i.height,_,v,i.data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,y,i.width,i.height,0,_,v,i.data)}}else{b?S&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,0,0,_,v,h[t]):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,y,_,v,h[t]);for(let r=0;r<k.length;r++){let i=k[r];b?S&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,0,0,_,v,i.image[t]):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,y,_,v,i.image[t])}}}w(o)&&o.mipmapsAutoUpdate===!0&&T(e.TEXTURE_CUBE_MAP),d.__version=u.version,o.onUpdate&&o.onUpdate(o)}t.__version=o.version}function et(t,i,o,s,l,u){let d=a.convert(o.format,o.colorSpace),f=a.convert(o.type),p=D(o.internalFormat,d,f,o.normalized,o.colorSpace),m=r.get(i),h=r.get(o);if(h.__renderTarget=i,!m.__hasExternalTextures){let t=Math.max(1,i.width>>u),r=Math.max(1,i.height>>u);l===e.TEXTURE_3D||l===e.TEXTURE_2D_ARRAY?n.texImage3D(l,u,p,t,r,i.depth,0,d,f,null):n.texImage2D(l,u,p,t,r,0,d,f,null)}n.bindFramebuffer(e.FRAMEBUFFER,t),ot(i)?c.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,s,l,h.__webglTexture,0,at(i)):(l===e.TEXTURE_2D||l>=e.TEXTURE_CUBE_MAP_POSITIVE_X&&l<=e.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&e.framebufferTexture2D(e.FRAMEBUFFER,s,l,h.__webglTexture,u),n.bindFramebuffer(e.FRAMEBUFFER,null)}function tt(t,n,r){if(e.bindRenderbuffer(e.RENDERBUFFER,t),n.depthBuffer){let i=n.depthTexture,a=i&&i.isDepthTexture?i.type:null,o=N(n.stencilBuffer,a),s=n.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;ot(n)?c.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,at(n),o,n.width,n.height):r?e.renderbufferStorageMultisample(e.RENDERBUFFER,at(n),o,n.width,n.height):e.renderbufferStorage(e.RENDERBUFFER,o,n.width,n.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,s,e.RENDERBUFFER,t)}else{let t=n.textures;for(let i=0;i<t.length;i++){let o=t[i],s=a.convert(o.format,o.colorSpace),l=a.convert(o.type),u=D(o.internalFormat,s,l,o.normalized,o.colorSpace);ot(n)?c.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,at(n),u,n.width,n.height):r?e.renderbufferStorageMultisample(e.RENDERBUFFER,at(n),u,n.width,n.height):e.renderbufferStorage(e.RENDERBUFFER,u,n.width,n.height)}}e.bindRenderbuffer(e.RENDERBUFFER,null)}function nt(t,i,a){let o=i.isWebGLCubeRenderTarget===!0;if(n.bindFramebuffer(e.FRAMEBUFFER,t),!(i.depthTexture&&i.depthTexture.isDepthTexture))throw Error(`THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.`);let s=r.get(i.depthTexture);s.__renderTarget=i;let l=o?i.depthTexture.image[0]:i.depthTexture.image;s.__webglTexture&&l.width===i.width&&l.height===i.height||(l.width=i.width,l.height=i.height,i.depthTexture.needsUpdate=!0),o?le(i.depthTexture,0):ce(i.depthTexture,0);let u=s.__webglTexture,d=at(i),f=o?e.TEXTURE_CUBE_MAP_POSITIVE_X+a:e.TEXTURE_2D,p=i.depthTexture.format===1027?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;if(i.depthTexture.format===1026)ot(i)?c.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,p,f,u,0,d):e.framebufferTexture2D(e.FRAMEBUFFER,p,f,u,0);else if(i.depthTexture.format===1027)ot(i)?c.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,p,f,u,0,d):e.framebufferTexture2D(e.FRAMEBUFFER,p,f,u,0);else throw Error(`THREE.WebGLTextures: Unknown depthTexture format.`)}function rt(t){let i=r.get(t),a=t.isWebGLCubeRenderTarget===!0;if(i.__boundDepthTexture!==t.depthTexture){let e=t.depthTexture;if(i.__depthDisposeCallback&&i.__depthDisposeCallback(),e){let t=()=>{delete i.__boundDepthTexture,delete i.__depthDisposeCallback,e.removeEventListener(`dispose`,t)};e.addEventListener(`dispose`,t),i.__depthDisposeCallback=t}i.__boundDepthTexture=e}if(t.depthTexture&&!i.__autoAllocateDepthBuffer){if(a)for(let e=0;e<6;e++)nt(i.__webglFramebuffer[e],t,e);else t.texture.mipmaps.length>0?nt(i.__webglFramebuffer[0],t,0):nt(i.__webglFramebuffer,t,0)}else if(a){i.__webglDepthbuffer=[];for(let r=0;r<6;r++)if(n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer[r]),i.__webglDepthbuffer[r]===void 0)i.__webglDepthbuffer[r]=e.createRenderbuffer(),tt(i.__webglDepthbuffer[r],t,!1);else{let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,a=i.__webglDepthbuffer[r];e.bindRenderbuffer(e.RENDERBUFFER,a),e.framebufferRenderbuffer(e.FRAMEBUFFER,n,e.RENDERBUFFER,a)}}else if(t.texture.mipmaps.length>0?n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer[0]):n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer),i.__webglDepthbuffer===void 0)i.__webglDepthbuffer=e.createRenderbuffer(),tt(i.__webglDepthbuffer,t,!1);else{let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,r=i.__webglDepthbuffer;e.bindRenderbuffer(e.RENDERBUFFER,r),e.framebufferRenderbuffer(e.FRAMEBUFFER,n,e.RENDERBUFFER,r)}n.bindFramebuffer(e.FRAMEBUFFER,null)}let it=[];function at(e){return Math.min(i.maxSamples,e.samples)}function ot(e){let n=r.get(e);return e.samples>0&&t.has(`WEBGL_multisampled_render_to_texture`)===!0&&n.__useRenderToTexture!==!1}function st(e,t){let n=e.colorSpace,r=e.format,i=e.type;return e.isCompressedTexture===!0||e.isVideoTexture===!0||n!==`srgb-linear`&&n!==``&&(M.getTransfer(n)===`srgb`?(r!==1023||i!==1009)&&O(`WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType.`):I(`WebGLTextures: Unsupported texture color space:`,n)),t}function ct(e){return typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement?(u.width=e.naturalWidth||e.width,u.height=e.naturalHeight||e.height):typeof VideoFrame<`u`&&e instanceof VideoFrame?(u.width=e.displayWidth,u.height=e.displayHeight):(u.width=e.width,u.height=e.height),u}this.allocateTextureUnit=function(){let e=z;return e>=i.maxTextures&&O(`WebGLTextures: Trying to use `+(e+1)+` texture units while this GPU supports only `+i.maxTextures),z+=1,e},this.resetTextureUnits=function(){z=0},this.getTextureUnits=function(){return z},this.setTextureUnits=function(e){z=e},this.setTexture2D=ce,this.setTexture2DArray=function(t,i){let a=r.get(t);t.isRenderTargetTexture===!1&&t.version>0&&a.__version!==t.version?ge(a,t,i):(t.isExternalTexture&&(a.__webglTexture=t.sourceTexture?t.sourceTexture:null),n.bindTexture(e.TEXTURE_2D_ARRAY,a.__webglTexture,e.TEXTURE0+i))},this.setTexture3D=function(t,i){let a=r.get(t);t.isRenderTargetTexture===!1&&t.version>0&&a.__version!==t.version?ge(a,t,i):n.bindTexture(e.TEXTURE_3D,a.__webglTexture,e.TEXTURE0+i)},this.setTextureCube=le,this.rebindTextures=function(t,n,i){let a=r.get(t);n!==void 0&&et(a.__webglFramebuffer,t,t.texture,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,0),i!==void 0&&rt(t)},this.setupRenderTarget=function(t){let i=t.texture,s=r.get(t),c=r.get(i);t.addEventListener(`dispose`,ie),te(t);let l=t.textures,u=t.isWebGLCubeRenderTarget===!0,d=l.length>1;if(d||(c.__webglTexture===void 0&&(c.__webglTexture=e.createTexture()),c.__version=i.version,o.memory.textures++),u){s.__webglFramebuffer=[];for(let t=0;t<6;t++)if(i.mipmaps.length>0){s.__webglFramebuffer[t]=[];for(let n=0;n<i.mipmaps.length;n++)s.__webglFramebuffer[t][n]=e.createFramebuffer()}else s.__webglFramebuffer[t]=e.createFramebuffer()}else{if(i.mipmaps.length>0){s.__webglFramebuffer=[];for(let t=0;t<i.mipmaps.length;t++)s.__webglFramebuffer[t]=e.createFramebuffer()}else s.__webglFramebuffer=e.createFramebuffer();if(d)for(let t=0,n=l.length;t<n;t++){let n=r.get(l[t]);n.__webglTexture===void 0&&(n.__webglTexture=e.createTexture(),o.memory.textures++)}if(t.samples>0&&ot(t)===!1){s.__webglMultisampledFramebuffer=e.createFramebuffer(),s.__webglColorRenderbuffer=[],n.bindFramebuffer(e.FRAMEBUFFER,s.__webglMultisampledFramebuffer);for(let n=0;n<l.length;n++){let r=l[n];s.__webglColorRenderbuffer[n]=e.createRenderbuffer(),e.bindRenderbuffer(e.RENDERBUFFER,s.__webglColorRenderbuffer[n]);let i=a.convert(r.format,r.colorSpace),o=a.convert(r.type),c=D(r.internalFormat,i,o,r.normalized,r.colorSpace,t.isXRRenderTarget===!0),u=at(t);e.renderbufferStorageMultisample(e.RENDERBUFFER,u,c,t.width,t.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+n,e.RENDERBUFFER,s.__webglColorRenderbuffer[n])}e.bindRenderbuffer(e.RENDERBUFFER,null),t.depthBuffer&&(s.__webglDepthRenderbuffer=e.createRenderbuffer(),tt(s.__webglDepthRenderbuffer,t,!0)),n.bindFramebuffer(e.FRAMEBUFFER,null)}}if(u){n.bindTexture(e.TEXTURE_CUBE_MAP,c.__webglTexture),V(e.TEXTURE_CUBE_MAP,i);for(let n=0;n<6;n++)if(i.mipmaps.length>0)for(let r=0;r<i.mipmaps.length;r++)et(s.__webglFramebuffer[n][r],t,i,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+n,r);else et(s.__webglFramebuffer[n],t,i,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+n,0);w(i)?T(e.TEXTURE_CUBE_MAP):i.mipmaps.length>0&&e.texParameteri(e.TEXTURE_CUBE_MAP,e.TEXTURE_MAX_LEVEL,i.mipmaps.length-1),n.unbindTexture()}else if(d){for(let i=0,a=l.length;i<a;i++){let a=l[i],o=r.get(a),c=e.TEXTURE_2D;(t.isWebGL3DRenderTarget||t.isWebGLArrayRenderTarget)&&(c=t.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),n.bindTexture(c,o.__webglTexture),V(c,a),et(s.__webglFramebuffer,t,a,e.COLOR_ATTACHMENT0+i,c,0),w(a)&&T(c)}n.unbindTexture()}else{let r=e.TEXTURE_2D;if((t.isWebGL3DRenderTarget||t.isWebGLArrayRenderTarget)&&(r=t.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),n.bindTexture(r,c.__webglTexture),V(r,i),i.mipmaps.length>0)for(let n=0;n<i.mipmaps.length;n++)et(s.__webglFramebuffer[n],t,i,e.COLOR_ATTACHMENT0,r,n);else et(s.__webglFramebuffer,t,i,e.COLOR_ATTACHMENT0,r,0);w(i)?T(r):i.mipmaps.length>0&&e.texParameteri(r,e.TEXTURE_MAX_LEVEL,i.mipmaps.length-1),n.unbindTexture()}t.depthBuffer&&rt(t)},this.updateRenderTargetMipmap=function(e){let t=e.textures;for(let i=0,a=t.length;i<a;i++){let a=t[i];if(w(a)&&a.mipmapsAutoUpdate===!0){let t=E(e),i=r.get(a).__webglTexture;n.bindTexture(t,i),T(t),n.unbindTexture()}}},this.updateMultisampleRenderTarget=function(t){if(t.samples>0){if(ot(t)===!1){let i=t.textures,a=t.width,o=t.height,s=e.COLOR_BUFFER_BIT,c=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,u=r.get(t),d=i.length>1;if(d)for(let t=0;t<i.length;t++)n.bindFramebuffer(e.FRAMEBUFFER,u.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.RENDERBUFFER,null),n.bindFramebuffer(e.FRAMEBUFFER,u.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.TEXTURE_2D,null,0);n.bindFramebuffer(e.READ_FRAMEBUFFER,u.__webglMultisampledFramebuffer),t.texture.mipmaps.length>0?n.bindFramebuffer(e.DRAW_FRAMEBUFFER,u.__webglFramebuffer[0]):n.bindFramebuffer(e.DRAW_FRAMEBUFFER,u.__webglFramebuffer);for(let n=0;n<i.length;n++){if(t.resolveDepthBuffer&&(t.depthBuffer&&(s|=e.DEPTH_BUFFER_BIT),t.stencilBuffer&&t.resolveStencilBuffer&&(s|=e.STENCIL_BUFFER_BIT)),d){e.framebufferRenderbuffer(e.READ_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.RENDERBUFFER,u.__webglColorRenderbuffer[n]);let t=r.get(i[n]).__webglTexture;e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,t,0)}e.blitFramebuffer(0,0,a,o,0,0,a,o,s,e.NEAREST),l===!0&&(it.length=0,it.push(e.COLOR_ATTACHMENT0+n),t.depthBuffer&&t.storeMultisampledDepthBuffer===!1&&it.push(c),e.invalidateFramebuffer(e.READ_FRAMEBUFFER,it))}if(n.bindFramebuffer(e.READ_FRAMEBUFFER,null),n.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),d)for(let t=0;t<i.length;t++){n.bindFramebuffer(e.FRAMEBUFFER,u.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.RENDERBUFFER,u.__webglColorRenderbuffer[t]);let a=r.get(i[t]).__webglTexture;n.bindFramebuffer(e.FRAMEBUFFER,u.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.TEXTURE_2D,a,0)}n.bindFramebuffer(e.DRAW_FRAMEBUFFER,u.__webglMultisampledFramebuffer)}else if(t.depthBuffer&&t.storeMultisampledDepthBuffer===!1&&l){let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;e.invalidateFramebuffer(e.DRAW_FRAMEBUFFER,[n])}}},this.setupDepthRenderbuffer=rt,this.setupFrameBufferTexture=et,this.useMultisampledRTT=ot,this.dispose=function(){for(let e of v){let t=e.deref();t!==void 0&&(t.isRenderTarget===!0?ae(t):F(t))}v.clear(),m.clear()}}function td(e,t){return{convert:function(n,r=``){let i,a=M.getTransfer(r);if(n===1009)return e.UNSIGNED_BYTE;if(n===1017)return e.UNSIGNED_SHORT_4_4_4_4;if(n===1018)return e.UNSIGNED_SHORT_5_5_5_1;if(n===35902)return e.UNSIGNED_INT_5_9_9_9_REV;if(n===35899)return e.UNSIGNED_INT_10F_11F_11F_REV;if(n===1010)return e.BYTE;if(n===1011)return e.SHORT;if(n===1012)return e.UNSIGNED_SHORT;if(n===1013)return e.INT;if(n===1014)return e.UNSIGNED_INT;if(n===1015)return e.FLOAT;if(n===1016)return e.HALF_FLOAT;if(n===1021)return e.ALPHA;if(n===1022)return e.RGB;if(n===1023)return e.RGBA;if(n===1026)return e.DEPTH_COMPONENT;if(n===1027)return e.DEPTH_STENCIL;if(n===1028)return e.RED;if(n===1029)return e.RED_INTEGER;if(n===1030)return e.RG;if(n===1031)return e.RG_INTEGER;if(n===1033)return e.RGBA_INTEGER;if(n===33776||n===33777||n===33778||n===33779){if(a===`srgb`){if((i=t.get(`WEBGL_compressed_texture_s3tc_srgb`))!==null){if(n===33776)return i.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===33777)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===33778)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===33779)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null}else if((i=t.get(`WEBGL_compressed_texture_s3tc`))!==null){if(n===33776)return i.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===33777)return i.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===33778)return i.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===33779)return i.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null}if(n===35840||n===35841||n===35842||n===35843){if((i=t.get(`WEBGL_compressed_texture_pvrtc`))!==null){if(n===35840)return i.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===35841)return i.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===35842)return i.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===35843)return i.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null}if(n===36196||n===37492||n===37496||n===37488||n===37489||n===37490||n===37491){if((i=t.get(`WEBGL_compressed_texture_etc`))!==null){if(n===36196||n===37492)return a===`srgb`?i.COMPRESSED_SRGB8_ETC2:i.COMPRESSED_RGB8_ETC2;if(n===37496)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:i.COMPRESSED_RGBA8_ETC2_EAC;if(n===37488)return i.COMPRESSED_R11_EAC;if(n===37489)return i.COMPRESSED_SIGNED_R11_EAC;if(n===37490)return i.COMPRESSED_RG11_EAC;if(n===37491)return i.COMPRESSED_SIGNED_RG11_EAC}else return null}if(n===37808||n===37809||n===37810||n===37811||n===37812||n===37813||n===37814||n===37815||n===37816||n===37817||n===37818||n===37819||n===37820||n===37821){if((i=t.get(`WEBGL_compressed_texture_astc`))!==null){if(n===37808)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:i.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===37809)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:i.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===37810)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:i.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===37811)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:i.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===37812)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:i.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===37813)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:i.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===37814)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:i.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===37815)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:i.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===37816)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:i.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===37817)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:i.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===37818)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:i.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===37819)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:i.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===37820)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:i.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===37821)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:i.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null}if(n===36492||n===36494||n===36495){if((i=t.get(`EXT_texture_compression_bptc`))!==null){if(n===36492)return a===`srgb`?i.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:i.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===36494)return i.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===36495)return i.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null}if(n===36283||n===36284||n===36285||n===36286){if((i=t.get(`EXT_texture_compression_rgtc`))!==null){if(n===36283)return i.COMPRESSED_RED_RGTC1_EXT;if(n===36284)return i.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===36285)return i.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===36286)return i.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null}return n===1020?e.UNSIGNED_INT_24_8:e[n]===void 0?null:e[n]}}}var nd=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,rd=`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`,id=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new pt(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new C({vertexShader:nd,fragmentShader:rd,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new m(new v(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},ad=class extends S{constructor(e,t){super();let n=this,i=null,a=1,o=null,l=`local-floor`,u=1,d=null,f=null,p=null,m=null,h=null,g=null,_=typeof XRWebGLBinding<`u`,v=new id,y={},b=t.getContextAttributes(),S=null,C=null,w=[],T=[],E=new H,D=null,k=null,A=new c;A.viewport=new U;let j=new c;j.viewport=new U;let M=[A,j],N=new dt,ee=null,te=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(e){let t=w[e];return t===void 0&&(t=new nn,w[e]=t),t.getTargetRaySpace()},this.getControllerGrip=function(e){let t=w[e];return t===void 0&&(t=new nn,w[e]=t),t.getGripSpace()},this.getHand=function(e){let t=w[e];return t===void 0&&(t=new nn,w[e]=t),t.getHandSpace()};function P(e){let t=T.indexOf(e.inputSource);if(t===-1)return;let n=w[t];n!==void 0&&(n.update(e.inputSource,e.frame,d||o),n.dispatchEvent({type:e.type,data:e.inputSource}))}function ne(){i.removeEventListener(`select`,P),i.removeEventListener(`selectstart`,P),i.removeEventListener(`selectend`,P),i.removeEventListener(`squeeze`,P),i.removeEventListener(`squeezestart`,P),i.removeEventListener(`squeezeend`,P),i.removeEventListener(`end`,ne),i.removeEventListener(`inputsourceschange`,re);for(let e=0;e<w.length;e++){let t=T[e];t!==null&&(T[e]=null,w[e].disconnect(t))}ee=null,te=null,v.reset();for(let e in y)delete y[e];if(e.setRenderTarget(S),h=null,m=null,p=null,i=null,C=null,ae.stop(),n.isPresenting=!1,e.setPixelRatio(D),e.setSize(E.width,E.height,!1),k!==null){let e=k.camera;e.fov=k.fov,e.zoom=k.zoom,e.updateProjectionMatrix(),k=null}n.dispatchEvent({type:`sessionend`})}this.setFramebufferScaleFactor=function(e){a=e,n.isPresenting===!0&&O(`WebXRManager: Cannot change framebuffer scale while presenting.`)},this.setReferenceSpaceType=function(e){l=e,n.isPresenting===!0&&O(`WebXRManager: Cannot change reference space type while presenting.`)},this.getReferenceSpace=function(){return d||o},this.setReferenceSpace=function(e){d=e},this.getBaseLayer=function(){return m===null?h:m},this.getBinding=function(){return p===null&&_&&(p=new XRWebGLBinding(i,t)),p},this.getFrame=function(){return g},this.getSession=function(){return i},this.setSession=async function(c){if((i=c)!==null){if(S=e.getRenderTarget(),i.addEventListener(`select`,P),i.addEventListener(`selectstart`,P),i.addEventListener(`selectend`,P),i.addEventListener(`squeeze`,P),i.addEventListener(`squeezestart`,P),i.addEventListener(`squeezeend`,P),i.addEventListener(`end`,ne),i.addEventListener(`inputsourceschange`,re),b.xrCompatible!==!0&&await t.makeXRCompatible(),D=e.getPixelRatio(),e.getSize(E),_&&`createProjectionLayer`in XRWebGLBinding.prototype){let n=null,o=null,c=null;b.depth&&(c=b.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,n=b.stencil?s:sn,o=b.stencil?ht:ge);let l={colorFormat:t.RGBA8,depthFormat:c,scaleFactor:a};p=this.getBinding(),m=p.createProjectionLayer(l),i.updateRenderState({layers:[m]}),e.setPixelRatio(1),e.setSize(m.textureWidth,m.textureHeight,!1),C=new V(m.textureWidth,m.textureHeight,{format:r,type:me,depthTexture:new R(m.textureWidth,m.textureHeight,o,void 0,void 0,void 0,void 0,void 0,void 0,n),stencilBuffer:b.stencil,colorSpace:e.outputColorSpace,samples:b.antialias?4:0,resolveDepthBuffer:m.ignoreDepthValues===!1,resolveStencilBuffer:m.ignoreDepthValues===!1,storeMultisampledDepthBuffer:m.ignoreDepthValues===!1,storeMultisampledStencilBuffer:m.ignoreDepthValues===!1})}else{let n={antialias:b.antialias,alpha:!0,depth:b.depth,stencil:b.stencil,framebufferScaleFactor:a};h=new XRWebGLLayer(i,t,n),i.updateRenderState({baseLayer:h}),e.setPixelRatio(1),e.setSize(h.framebufferWidth,h.framebufferHeight,!1),C=new V(h.framebufferWidth,h.framebufferHeight,{format:r,type:me,colorSpace:e.outputColorSpace,stencilBuffer:b.stencil,resolveDepthBuffer:h.ignoreDepthValues===!1,resolveStencilBuffer:h.ignoreDepthValues===!1,storeMultisampledDepthBuffer:h.ignoreDepthValues===!1,storeMultisampledStencilBuffer:h.ignoreDepthValues===!1})}C.isXRRenderTarget=!0,this.setFoveation(u),d=null,o=await i.requestReferenceSpace(l),ae.setContext(i),ae.start(),n.isPresenting=!0,n.dispatchEvent({type:`sessionstart`})}},this.getEnvironmentBlendMode=function(){if(i!==null)return i.environmentBlendMode},this.getDepthTexture=function(){return v.getDepthTexture()};function re(e){for(let t=0;t<e.removed.length;t++){let n=e.removed[t],r=T.indexOf(n);r>=0&&(T[r]=null,w[r].disconnect(n))}for(let t=0;t<e.added.length;t++){let n=e.added[t],r=T.indexOf(n);if(r===-1){for(let e=0;e<w.length;e++)if(e>=T.length){T.push(n),r=e;break}else if(T[e]===null){T[e]=n,r=e;break}if(r===-1)break}let i=w[r];i&&i.connect(n)}}function ie(e,t){t===null?e.matrixWorld.copy(e.matrix):e.matrixWorld.multiplyMatrices(t.matrixWorld,e.matrix),e.matrixWorldInverse.copy(e.matrixWorld).invert()}this.updateCamera=function(e){if(i===null)return;let t=e.near,n=e.far;v.texture!==null&&(v.depthNear>0&&(t=v.depthNear),v.depthFar>0&&(n=v.depthFar)),N.near=j.near=A.near=t,N.far=j.far=A.far=n,(ee!==N.near||te!==N.far)&&(i.updateRenderState({depthNear:N.near,depthFar:N.far}),ee=N.near,te=N.far),N.layers.mask=e.layers.mask|6,A.layers.mask=N.layers.mask&-5,j.layers.mask=N.layers.mask&-3;let r=e.parent,a=N.cameras;ie(N,r);for(let e=0;e<a.length;e++)ie(a[e],r);N.projectionMatrix.copy(A.projectionMatrix),N.projectionMatrixInverse.copy(A.projectionMatrixInverse),k===null&&e.isPerspectiveCamera&&(k={camera:e,fov:e.fov,zoom:e.zoom}),F(e,N,r)};function F(e,t,n){n===null?e.matrix.copy(t.matrixWorld):(e.matrix.copy(n.matrixWorld),e.matrix.invert(),e.matrix.multiply(t.matrixWorld)),e.matrix.decompose(e.position,e.quaternion,e.scale),e.updateMatrixWorld(!0),e.projectionMatrix.copy(t.projectionMatrix),e.projectionMatrixInverse.copy(t.projectionMatrixInverse),e.isPerspectiveCamera&&(e.fov=x*2*Math.atan(1/e.projectionMatrix.elements[5]),e.zoom=1)}this.getCamera=function(){return N},this.getFoveation=function(){if(m!==null||h!==null)return u},this.setFoveation=function(e){u=e,m!==null&&(m.fixedFoveation=e),h!==null&&h.fixedFoveation!==void 0&&(h.fixedFoveation=e)},this.hasDepthSensing=function(){return v.texture!==null},this.getDepthSensingMesh=function(){return v.getMesh(N)},this.getCameraTexture=function(e){return y[e]};let I=null,ae=new cn;ae.setAnimationLoop(function(t,r){if(f=r.getViewerPose(d||o),g=r,f!==null){let t=f.views;h!==null&&(e.setRenderTargetFramebuffer(C,h.framebuffer),e.setRenderTarget(C));let r=!1;t.length!==N.cameras.length&&(N.cameras.length=0,r=!0);for(let n=0;n<t.length;n++){let i=t[n],a=null;if(h!==null)a=h.getViewport(i);else{let t=p.getViewSubImage(m,i);a=t.viewport,n===0&&(e.setRenderTargetTextures(C,t.colorTexture,t.depthStencilTexture),e.setRenderTarget(C))}let o=M[n];o===void 0&&(o=new c,o.layers.enable(n),o.viewport=new U,M[n]=o),o.matrix.fromArray(i.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.projectionMatrix.fromArray(i.projectionMatrix),o.projectionMatrixInverse.copy(o.projectionMatrix).invert(),o.viewport.set(a.x,a.y,a.width,a.height),n===0&&(N.matrix.copy(o.matrix),N.matrix.decompose(N.position,N.quaternion,N.scale)),r===!0&&N.cameras.push(o)}let a=i.enabledFeatures;if(a&&a.includes(`depth-sensing`)&&i.depthUsage==`gpu-optimized`&&_){p=n.getBinding();let e=p.getDepthInformation(t[0]);e&&e.isValid&&e.texture&&v.init(e,i.renderState)}if(a&&a.includes(`camera-access`)&&_){e.state.unbindTexture(),p=n.getBinding();for(let e=0;e<t.length;e++){let n=t[e].camera;if(n){let e=y[n];e||(e=new pt,y[n]=e);let t=p.getCameraImage(n);e.sourceTexture=t}}}}for(let e=0;e<w.length;e++){let t=T[e],n=w[e];t!==null&&n!==void 0&&n.update(t,r,d||o)}I&&I(t,r),r.detectedPlanes&&n.dispatchEvent({type:`planesdetected`,data:r}),g=null}),this.setAnimationLoop=function(e){I=e},this.dispose=function(){}}},od=new ae,sd=new W;sd.set(-1,0,0,0,1,0,0,0,1);function cd(e,t){function n(e,t){e.matrixAutoUpdate===!0&&e.updateMatrix(),t.value.copy(e.matrix)}function r(e,r){e.opacity.value=r.opacity,r.color&&e.diffuse.value.copy(r.color),r.emissive&&e.emissive.value.copy(r.emissive).multiplyScalar(r.emissiveIntensity),r.map&&(e.map.value=r.map,n(r.map,e.mapTransform)),r.alphaMap&&(e.alphaMap.value=r.alphaMap,n(r.alphaMap,e.alphaMapTransform)),r.bumpMap&&(e.bumpMap.value=r.bumpMap,n(r.bumpMap,e.bumpMapTransform),e.bumpScale.value=r.bumpScale,r.side===1&&(e.bumpScale.value*=-1)),r.normalMap&&(e.normalMap.value=r.normalMap,n(r.normalMap,e.normalMapTransform),e.normalScale.value.copy(r.normalScale),r.side===1&&e.normalScale.value.negate()),r.displacementMap&&(e.displacementMap.value=r.displacementMap,n(r.displacementMap,e.displacementMapTransform),e.displacementScale.value=r.displacementScale,e.displacementBias.value=r.displacementBias),r.emissiveMap&&(e.emissiveMap.value=r.emissiveMap,n(r.emissiveMap,e.emissiveMapTransform)),r.specularMap&&(e.specularMap.value=r.specularMap,n(r.specularMap,e.specularMapTransform)),r.alphaTest>0&&(e.alphaTest.value=r.alphaTest);let i=t.get(r),a=i.envMap,o=i.envMapRotation;a&&(e.envMap.value=a,e.envMapRotation.value.setFromMatrix4(od.makeRotationFromEuler(o)).transpose(),a.isCubeTexture&&a.isRenderTargetTexture===!1&&e.envMapRotation.value.premultiply(sd),e.reflectivity.value=r.reflectivity,e.ior.value=r.ior,e.refractionRatio.value=r.refractionRatio),r.lightMap&&(e.lightMap.value=r.lightMap,e.lightMapIntensity.value=r.lightMapIntensity,n(r.lightMap,e.lightMapTransform)),r.aoMap&&(e.aoMap.value=r.aoMap,e.aoMapIntensity.value=r.aoMapIntensity,n(r.aoMap,e.aoMapTransform))}function i(e,t,r,i){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.size.value=t.size*r,e.scale.value=i*.5,t.map&&(e.map.value=t.map,n(t.map,e.uvTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}function a(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.rotation.value=t.rotation,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}function o(e,t){e.metalness.value=t.metalness,t.metalnessMap&&(e.metalnessMap.value=t.metalnessMap,n(t.metalnessMap,e.metalnessMapTransform)),e.roughness.value=t.roughness,t.roughnessMap&&(e.roughnessMap.value=t.roughnessMap,n(t.roughnessMap,e.roughnessMapTransform)),t.envMap&&(e.envMapIntensity.value=t.envMapIntensity)}function s(e,t,r){e.ior.value=t.ior,t.diffuseRoughness>0&&(e.diffuseRoughness.value=t.diffuseRoughness,t.diffuseRoughnessMap&&(e.diffuseRoughnessMap.value=t.diffuseRoughnessMap,n(t.diffuseRoughnessMap,e.diffuseRoughnessMapTransform))),t.sheen>0&&(e.sheenColor.value.copy(t.sheenColor).multiplyScalar(t.sheen),e.sheenRoughness.value=t.sheenRoughness,t.sheenColorMap&&(e.sheenColorMap.value=t.sheenColorMap,n(t.sheenColorMap,e.sheenColorMapTransform)),t.sheenRoughnessMap&&(e.sheenRoughnessMap.value=t.sheenRoughnessMap,n(t.sheenRoughnessMap,e.sheenRoughnessMapTransform))),t.clearcoat>0&&(e.clearcoat.value=t.clearcoat,e.clearcoatRoughness.value=t.clearcoatRoughness,t.clearcoatMap&&(e.clearcoatMap.value=t.clearcoatMap,n(t.clearcoatMap,e.clearcoatMapTransform)),t.clearcoatRoughnessMap&&(e.clearcoatRoughnessMap.value=t.clearcoatRoughnessMap,n(t.clearcoatRoughnessMap,e.clearcoatRoughnessMapTransform)),t.clearcoatNormalMap&&(e.clearcoatNormalMap.value=t.clearcoatNormalMap,n(t.clearcoatNormalMap,e.clearcoatNormalMapTransform),e.clearcoatNormalScale.value.copy(t.clearcoatNormalScale),t.side===1&&e.clearcoatNormalScale.value.negate())),t.dispersion>0&&(e.dispersion.value=t.dispersion),t.retroreflectivity>0&&(e.retroreflectivity.value=t.retroreflectivity),t.iridescence>0&&(e.iridescence.value=t.iridescence,e.iridescenceIOR.value=t.iridescenceIOR,e.iridescenceThicknessMinimum.value=t.iridescenceThicknessMinimum,e.iridescenceThicknessMaximum.value=t.iridescenceThicknessMaximum,t.iridescenceMap&&(e.iridescenceMap.value=t.iridescenceMap,n(t.iridescenceMap,e.iridescenceMapTransform)),t.iridescenceThicknessMap&&(e.iridescenceThicknessMap.value=t.iridescenceThicknessMap,n(t.iridescenceThicknessMap,e.iridescenceThicknessMapTransform))),t.transmission>0&&(e.transmission.value=t.transmission,e.transmissionSamplerMap.value=r.texture,e.transmissionSamplerSize.value.set(r.width,r.height),t.transmissionMap&&(e.transmissionMap.value=t.transmissionMap,n(t.transmissionMap,e.transmissionMapTransform)),e.thickness.value=t.thickness,t.thicknessMap&&(e.thicknessMap.value=t.thicknessMap,n(t.thicknessMap,e.thicknessMapTransform)),e.attenuationDistance.value=t.attenuationDistance,e.attenuationColor.value.copy(t.attenuationColor)),t.anisotropy>0&&(e.anisotropyVector.value.set(t.anisotropy*Math.cos(t.anisotropyRotation),t.anisotropy*Math.sin(t.anisotropyRotation)),t.anisotropyMap&&(e.anisotropyMap.value=t.anisotropyMap,n(t.anisotropyMap,e.anisotropyMapTransform))),e.specularIntensity.value=t.specularIntensity,e.specularColor.value.copy(t.specularColor),t.specularColorMap&&(e.specularColorMap.value=t.specularColorMap,n(t.specularColorMap,e.specularColorMapTransform)),t.specularIntensityMap&&(e.specularIntensityMap.value=t.specularIntensityMap,n(t.specularIntensityMap,e.specularIntensityMapTransform))}return{refreshFogUniforms:function(t,n){n.color.getRGB(t.fogColor.value,N(e)),n.isFog?(t.fogNear.value=n.near,t.fogFar.value=n.far):n.isFogExp2&&(t.fogDensity.value=n.density)},refreshMaterialUniforms:function(e,c,l,u,d){c.isNodeMaterial?c.uniformsNeedUpdate=!1:c.isMeshBasicMaterial?r(e,c):c.isMeshLambertMaterial?(r(e,c),c.envMap&&(e.envMapIntensity.value=c.envMapIntensity)):c.isMeshToonMaterial?(r(e,c),function(e,t){t.gradientMap&&(e.gradientMap.value=t.gradientMap)}(e,c)):c.isMeshPhongMaterial?(r(e,c),function(e,t){e.specular.value.copy(t.specular),e.shininess.value=Math.max(t.shininess,1e-4)}(e,c),c.envMap&&(e.envMapIntensity.value=c.envMapIntensity)):c.isMeshStandardMaterial?(r(e,c),o(e,c),c.isMeshPhysicalMaterial&&s(e,c,d)):c.isMeshMatcapMaterial?(r(e,c),function(e,t){t.matcap&&(e.matcap.value=t.matcap)}(e,c)):c.isMeshDepthMaterial?r(e,c):c.isMeshDistanceMaterial?(r(e,c),function(e,n){let r=t.get(n).light;e.referencePosition.value.setFromMatrixPosition(r.matrixWorld),e.nearDistance.value=r.shadow.camera.near,e.farDistance.value=r.shadow.camera.far}(e,c)):c.isMeshNormalMaterial?r(e,c):c.isLineBasicMaterial?(function(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform))}(e,c),c.isLineDashedMaterial&&function(e,t){e.dashSize.value=t.dashSize,e.totalSize.value=t.dashSize+t.gapSize,e.scale.value=t.scale}(e,c)):c.isPointsMaterial?i(e,c,l,u):c.isSpriteMaterial?a(e,c):c.isShadowMaterial?(e.color.value.copy(c.color),e.opacity.value=c.opacity):c.isShaderMaterial&&(c.uniformsNeedUpdate=!1)}}}function ld(e,t,n,r){let i={},a={};function o(t){let n=i[t.id],r=t.uniforms,a=t.__cache;e.bindBuffer(e.UNIFORM_BUFFER,n);for(let e=0,t=r.length;e<t;e++){let t=r[e];if(Array.isArray(t))for(let n=0,r=t.length;n<r;n++)s(t[n],e,n,a);else s(t,e,0,a)}e.bindBuffer(e.UNIFORM_BUFFER,null)}function s(t,n,r,i){if(l(t,n,r,i)===!0){let n=t.__offset,r=t.value;if(Array.isArray(r)){let e=0;for(let n=0;n<r.length;n++){let i=r[n],a=f(i,!0);c(i,t.__data,e),e+=a.storage/Float32Array.BYTES_PER_ELEMENT}}else c(r,t.__data,0);e.bufferSubData(e.UNIFORM_BUFFER,n,t.__data)}}function c(e,t,n){typeof e==`number`||typeof e==`boolean`?t[n]=e:e.isMatrix3?(t[n]=e.elements[0],t[n+1]=e.elements[1],t[n+2]=e.elements[2],t[n+3]=0,t[n+4]=e.elements[3],t[n+5]=e.elements[4],t[n+6]=e.elements[5],t[n+7]=0,t[n+8]=e.elements[6],t[n+9]=e.elements[7],t[n+10]=e.elements[8],t[n+11]=0):ArrayBuffer.isView(e)?t.set(e.subarray(0,t.length-n),n):e.toArray(t,n)}function l(e,t,n,r){let i=e.value,a=t+`_`+n;if(Array.isArray(i)){r[a]===void 0&&(r[a]=[]);let e=r[a],t=!1;for(let n=0;n<i.length;n++)u(i[n],e,n)===!0&&(t=!0);return t}return u(i,r,a)}function u(e,t,n){if(t[n]===void 0)return t[n]=typeof e==`number`||typeof e==`boolean`?e:ArrayBuffer.isView(e)?e.slice():e.clone(),!0;{let r=t[n];if(typeof e==`number`||typeof e==`boolean`){if(r!==e)return t[n]=e,!0}else if(ArrayBuffer.isView(e))return!0;else if(r.equals(e)===!1)return r.copy(e),!0}return!1}function d(e){let t=e.uniforms,n=0;for(let e=0,r=t.length;e<r;e++){let r=Array.isArray(t[e])?t[e]:[t[e]];for(let i=0,a=r.length;i<a;i++){let a=r[i],o=Array.isArray(a.value)?a.value:[a.value],s=Array.isArray(t[e])||Array.isArray(a.value),c=n;for(let e=0,t=o.length;e<t;e++){let t=f(o[e],s),r=n%16,i=r%t.boundary,a=r+i;n+=i,a!==0&&16-a<t.storage&&(n+=16-a),e===0&&(c=n),n+=t.storage}a.__data=new(a.type===`int`?Int32Array:a.type===`uint`?Uint32Array:Float32Array)((n-c)/Float32Array.BYTES_PER_ELEMENT),a.__offset=c}}let r=n%16;return r>0&&(n+=16-r),e.__size=n,e.__cache={},this}function f(e,t){let n={boundary:0,storage:0};return typeof e==`number`||typeof e==`boolean`?(n.boundary=4,n.storage=4):e.isVector2?(n.boundary=8,n.storage=8):e.isVector3||e.isColor?(n.boundary=16,n.storage=12):e.isVector4?(n.boundary=16,n.storage=16):e.isMatrix3?(n.boundary=16,n.storage=48):e.isMatrix4?(n.boundary=16,n.storage=64):e.isTexture?O(`WebGLRenderer: Texture samplers can not be part of an uniforms group.`):ArrayBuffer.isView(e)?(n.boundary=16,n.storage=e.byteLength):O(`WebGLRenderer: Unsupported uniform value type.`,e),t===!0&&(n.boundary=16,n.storage=Math.ceil(n.storage/16)*16),n}function p(t){let n=t.target;n.removeEventListener(`dispose`,p),e.deleteBuffer(i[n.id]),delete i[n.id],delete a[n.id]}return{bind:function(e,t){let n=t.program;r.uniformBlockBinding(e,n,i[e.id])},update:function(n,s){let c=i[n.id];c===void 0&&(d(n),c=function(t){let n=e.createBuffer(),r=t.__size,i=t.usage;return e.bindBuffer(e.UNIFORM_BUFFER,n),e.bufferData(e.UNIFORM_BUFFER,r,i),e.bindBuffer(e.UNIFORM_BUFFER,null),n}(n),i[n.id]=c,n.addEventListener(`dispose`,p));let l=s.program;r.updateUBOMapping(n,l);let u=t.render.frame;a[n.id]!==u&&(o(n),a[n.id]=u)},dispose:function(){for(let t in i)e.deleteBuffer(i[t]);i={},a={}}}}var ud=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),dd=null;function fd(){return dd===null&&(dd=new w(ud,16,16,a,lt),dd.name=`DFG_LUT`,dd.minFilter=de,dd.magFilter=de,dd.wrapS=f,dd.wrapT=f,dd.generateMipmaps=!1,dd.needsUpdate=!0),dd}var pd=class{constructor(e={}){let{canvas:t=l(),context:r=null,depth:i=!0,stencil:a=!1,alpha:o=!1,antialias:s=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:d=!1,powerPreference:f=`default`,failIfMajorPerformanceCaveat:p=!1,reversedDepthBuffer:m=!1,outputBufferType:h=me}=e;this.isWebGLRenderer=!0;let _;if(r!==null){if(typeof WebGLRenderingContext<`u`&&r instanceof WebGLRenderingContext)throw Error(`THREE.WebGLRenderer: WebGL 1 is not supported since r163.`);_=r.getContextAttributes().alpha}else _=o;let v=h,y=new Set([he,nt,g]),b=new Set([me,ge,et,ht,ft,st]),x=new Uint32Array(4),S=new Int32Array(4),C={textures:[],min:[],max:[],resolution:[],intensity:[]},w=null,T=null,E=[],D=[],k=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=0,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let A=this,j=!1,N=null,ee=null,te=null,P=null;this._outputColorSpace=L;let re=0,ie=0,F=null,oe=-1,R=null,z=new U,se=new U,ce=null,le=new u(0),ue=0,de=t.width,fe=t.height,pe=1,_e=null,H=null,tt=new U(0,0,de,fe),it=new U(0,0,de,fe),ot=!1,ct=new ne,ut=new n,dt=!1,pt=!1,mt=new ae,gt=new B,en=new U,W={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},tn=!1;function nn(){return F===null?pe:1}let G=r;function rn(e,n){return t.getContext(e,n)}let on,sn,K,un,q,J,dn,fn,pn,mn,hn,gn,_n,er,Y,X,tr,nr,rr,lr,ur,dr,fr;try{let e={alpha:!0,depth:i,stencil:a,antialias:s,premultipliedAlpha:c,preserveDrawingBuffer:d,powerPreference:f,failIfMajorPerformanceCaveat:p};if(`setAttribute`in t&&t.setAttribute(`data-engine`,`three.js r188`),t.addEventListener(`webglcontextlost`,hr,!1),t.addEventListener(`webglcontextrestored`,gr,!1),t.addEventListener(`webglcontextcreationerror`,_r,!1),G===null){let t=`webgl2`;if((G=rn(t,e))===null)throw rn(t)?Error(`THREE.WebGLRenderer: Error creating WebGL context with your selected attributes.`):Error(`THREE.WebGLRenderer: Error creating WebGL context.`)}pr()}catch(e){throw t.removeEventListener(`webglcontextlost`,hr,!1),t.removeEventListener(`webglcontextrestored`,gr,!1),t.removeEventListener(`webglcontextcreationerror`,_r,!1),I(`WebGLRenderer: `+e.message),e}function pr(){on=new ii(G),on.init(),ur=new td(G,on),sn=new sr(G,on,e,ur),K=new _u(G,on),sn.reversedDepthBuffer&&m&&K.buffers.depth.setReversed(!0),ee=G.createFramebuffer(),te=G.createFramebuffer(),P=G.createFramebuffer(),un=new si(G),q=new hl,J=new ed(G,on,K,q,sn,ur,un),dn=new ri(A),fn=new ln(G),dr=new ar(G,fn),pn=new ai(G,fn,un,dr),mn=new li(G,pn,fn,dr,un),nr=new ci(G,sn,J),Y=new cr(q),hn=new ml(A,dn,on,sn,dr,Y),gn=new cd(A,q),_n=new tu,er=new cu(on),tr=new ir(A,dn,K,mn,_,c),X=new gu(A,mn,sn),fr=new ld(G,un,sn,K),rr=new or(G,on,un),lr=new oi(G,on,un),un.programs=hn.programs,A.capabilities=sn,A.extensions=on,A.properties=q,A.renderLists=_n,A.shadowMap=X,A.state=K,A.info=un}v!==1009&&(k=new di(v,t.width,t.height,s,i,a));let mr=new ad(A,G);this.xr=mr,this.getContext=function(){return G},this.getContextAttributes=function(){return G.getContextAttributes()},this.forceContextLoss=function(){let e=on.get(`WEBGL_lose_context`);e&&e.loseContext()},this.forceContextRestore=function(){let e=on.get(`WEBGL_lose_context`);e&&e.restoreContext()},this.getPixelRatio=function(){return pe},this.setPixelRatio=function(e){e!==void 0&&e!==pe&&(pe=e,this.setSize(de,fe,!1))},this.getSize=function(e){return e.set(de,fe)},this.setSize=function(e,n,r=!0){mr.isPresenting?O(`WebGLRenderer: Can't change size while VR device is presenting.`):(de=e,fe=n,t.width=Math.floor(e*pe),t.height=Math.floor(n*pe),r===!0&&(t.style.width=e+`px`,t.style.height=n+`px`),k!==null&&k.setSize(t.width,t.height),this.setViewport(0,0,e,n))},this.getDrawingBufferSize=function(e){return e.set(de*pe,fe*pe).floor()},this.setDrawingBufferSize=function(e,n,r){de=e,fe=n,pe=r,t.width=Math.floor(e*r),t.height=Math.floor(n*r),k!==null&&k.setSize(t.width,t.height),this.setViewport(0,0,e,n)},this.setEffects=function(e){if(v===1009)I(`WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.`);else{if(e){for(let t=0;t<e.length;t++)if(e[t].isOutputPass===!0){O(`WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.`);break}}k.setEffects(e||[])}},this.getCurrentViewport=function(e){return e.copy(z)},this.getViewport=function(e){return e.copy(tt)},this.setViewport=function(e,t,n,r){e.isVector4?tt.set(e.x,e.y,e.z,e.w):tt.set(e,t,n,r),K.viewport(z.copy(tt).multiplyScalar(nn()).round())},this.getScissor=function(e){return e.copy(it)},this.setScissor=function(e,t,n,r){e.isVector4?it.set(e.x,e.y,e.z,e.w):it.set(e,t,n,r),K.scissor(se.copy(it).multiplyScalar(nn()).round())},this.getScissorTest=function(){return ot},this.setScissorTest=function(e){K.setScissorTest(ot=e)},this.setOpaqueSort=function(e){_e=e},this.setTransparentSort=function(e){H=e},this.getClearColor=function(e){return e.copy(tr.getClearColor())},this.setClearColor=function(){tr.setClearColor(...arguments)},this.getClearAlpha=function(){return tr.getClearAlpha()},this.setClearAlpha=function(){tr.setClearAlpha(...arguments)},this.clear=function(e=!0,t=!0,n=!0){let r=0;if(e){let e=!1;if(F!==null){let t=F.texture.format;e=y.has(t)}if(e){let e=F.texture.type,t=b.has(e),n=tr.getClearColor(),r=tr.getClearAlpha(),i=n.r,a=n.g,o=n.b;t?(x[0]=i,x[1]=a,x[2]=o,x[3]=r,G.clearBufferuiv(G.COLOR,0,x)):(S[0]=i,S[1]=a,S[2]=o,S[3]=r,G.clearBufferiv(G.COLOR,0,S))}else r|=G.COLOR_BUFFER_BIT}t&&(r|=G.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),n&&(r|=G.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(0xffffffff)),r!==0&&G.clear(r)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(e){e.setRenderer(this),N=e},this.dispose=function(){t.removeEventListener(`webglcontextlost`,hr,!1),t.removeEventListener(`webglcontextrestored`,gr,!1),t.removeEventListener(`webglcontextcreationerror`,_r,!1),k!==null&&k.dispose(),tr.dispose(),_n.dispose(),er.dispose(),J.dispose(),q.dispose(),dn.dispose(),mn.dispose(),pn.dispose(),dr.dispose(),fr.dispose(),hn.dispose(),mr.dispose(),mr.removeEventListener(`sessionstart`,ui),mr.removeEventListener(`sessionend`,fi),pi.stop()};function hr(e){e.preventDefault(),at(`WebGLRenderer: Context Lost.`),j=!0}function gr(){at(`WebGLRenderer: Context Restored.`),j=!1;let e=un.autoReset,t=X.enabled,n=X.autoUpdate,r=X.needsUpdate,i=X.type;pr(),un.autoReset=e,X.enabled=t,X.autoUpdate=n,X.needsUpdate=r,X.type=i}function _r(e){I(`WebGLRenderer: A WebGL context could not be created. Reason: `,e.statusMessage)}function ei(e){let t=e.target;t.removeEventListener(`dispose`,ei),function(e){(function(e){let t=q.get(e).programs;t!==void 0&&(t.forEach(function(e){hn.releaseProgram(e)}),e.isShaderMaterial||e.isNodeMaterial)&&hn.releaseShaderCache(e)})(e),q.remove(e)}(t)}this.renderBufferDirect=function(e,t,n,r,i,a){t===null&&(t=W);let o=i.isMesh&&i.matrixWorld.determinantAffine()<0,s=oa(e,t,n,r,i);K.setMaterial(r,o);let c=n.index,l=1;if(r.wireframe===!0){if((c=pn.getWireframeAttribute(n))===void 0)return;l=2}let u=n.drawRange,d=n.attributes.position,f=u.start*l,p=(u.start+u.count)*l;a!==null&&(f=Math.max(f,a.start*l),p=Math.min(p,(a.start+a.count)*l)),c===null?d!=null&&(f=Math.max(f,0),p=Math.min(p,d.count)):(f=Math.max(f,0),p=Math.min(p,c.count));let m=p-f;if(m<0||m===1/0)return;dr.setup(i,r,s,n,c);let h,g=rr;if(c!==null&&(h=fn.get(c),(g=lr).setIndex(h)),i.isMesh)r.wireframe===!0?(K.setLineWidth(r.wireframeLinewidth*nn()),g.setMode(G.LINES)):g.setMode(G.TRIANGLES);else if(i.isLine){let e=r.linewidth;e===void 0&&(e=1),K.setLineWidth(e*nn()),i.isLineSegments?g.setMode(G.LINES):i.isLineLoop?g.setMode(G.LINE_LOOP):g.setMode(G.LINE_STRIP)}else i.isPoints?g.setMode(G.POINTS):i.isSprite&&g.setMode(G.TRIANGLES);if(i.isBatchedMesh){if(on.get(`WEBGL_multi_draw`))g.renderMultiDraw(i._multiDrawStarts,i._multiDrawCounts,i._multiDrawCount);else{let e=i._multiDrawStarts,t=i._multiDrawCounts,n=i._multiDrawCount,a=c?fn.get(c).bytesPerElement:1,o=q.get(r).currentProgram.getUniforms();for(let r=0;r<n;r++)o.setValue(G,`_gl_DrawID`,r),g.render(e[r]/a,t[r])}}else if(i.isInstancedMesh)g.renderInstances(f,m,i.count);else if(n.isInstancedBufferGeometry){let e=n._maxInstanceCount===void 0?1/0:n._maxInstanceCount,t=Math.min(n.instanceCount,e);g.renderInstances(f,m,t)}else g.render(f,m)};function ti(e,t,n,r){N!==null&&e.isNodeMaterial&&N.setObject(r,e),dt===!0&&Y.setState(e,n,!1),e.transparent===!0&&e.side===2&&e.forceSinglePass===!1?(e.side=1,e.needsUpdate=!0,na(e,t,r),e.side=0,e.needsUpdate=!0,na(e,t,r),e.side=2):na(e,t,r)}this.compile=function(e,t,n=null){n===null&&(n=e),N!==null&&N.renderStart(e,t,n),T=er.get(n),T.init(t),D.push(T),n.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(T.pushLight(e),e.castShadow&&T.pushShadow(e))}),e!==n&&e.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(T.pushLight(e),e.castShadow&&T.pushShadow(e))}),T.setupLights(),N!==null&&N.updateLights(T.state.lightsArray),pt=this.localClippingEnabled,(dt=Y.init(this.clippingPlanes,pt))===!0&&Y.setGlobalState(this.clippingPlanes,t),N!==null&&X.render(T.state.shadowsArray,n,t);let r=new Set;return e.traverse(function(e){if(!(e.isMesh||e.isPoints||e.isLine||e.isSprite))return;let i=e.material;if(i){if(Array.isArray(i))for(let a=0;a<i.length;a++){let o=i[a];ti(o,n,t,e),r.add(o)}else ti(i,n,t,e),r.add(i)}}),T=D.pop(),N!==null&&N.renderEnd(),r},this.compileAsync=function(e,t,n=null){let r=this.compile(e,t,n);return new Promise(t=>{function n(){r.forEach(function(e){let t=q.get(e).currentProgram;(t===void 0||t.isReady())&&r.delete(e)}),r.size===0?t(e):setTimeout(n,10)}on.get(`KHR_parallel_shader_compile`)===null?setTimeout(n,10):n()})};let ni=null;function ui(){pi.stop()}function fi(){pi.start()}let pi=new cn;pi.setAnimationLoop(function(e){ni&&ni(e)}),typeof self<`u`&&pi.setContext(self),this.setAnimationLoop=function(e){ni=e,mr.setAnimationLoop(e),e===null?pi.stop():pi.start()},mr.addEventListener(`sessionstart`,ui),mr.addEventListener(`sessionend`,fi),this.render=function(e,t){if(t!==void 0&&t.isCamera!==!0){I(`WebGLRenderer.render: camera is not an instance of THREE.Camera.`);return}if(j===!0)return;N!==null&&N.renderStart(e,t);let n=mr.enabled===!0&&mr.isPresenting===!0,r=k!==null&&(F===null||n)&&k.begin(A,F);if(e.matrixWorldAutoUpdate===!0&&e.updateMatrixWorld(),t.parent===null&&t.matrixWorldAutoUpdate===!0&&t.updateMatrixWorld(),mr.enabled===!0&&mr.isPresenting===!0&&(k===null||k.isCompositing()===!1)&&(mr.cameraAutoUpdate===!0&&mr.updateCamera(t),t=mr.getCamera()),e.isScene===!0&&e.onBeforeRender(A,e,t,F),T=er.get(e,D.length),T.init(t),T.state.textureUnits=J.getTextureUnits(),D.push(T),mt.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),t.isArrayCamera?ut.setFromArrayCamera(t):ct.setFromProjectionMatrix(mt,an,t.reversedDepth),pt=this.localClippingEnabled,dt=Y.init(this.clippingPlanes,pt),w=_n.get(e,E.length),w.init(),E.push(w),this.info.render.frame++,mr.enabled===!0&&mr.isPresenting===!0){let e=A.xr.getDepthSensingMesh();e!==null&&mi(e,t,-1/0,A.sortObjects)}mi(e,t,0,A.sortObjects),w.finish(),N!==null&&N.updateLights(T.state.lightsArray),A.sortObjects===!0&&w.sort(_e,H),(tn=mr.enabled===!1||mr.isPresenting===!1||mr.hasDepthSensing()===!1)&&tr.addToRenderList(w,e),this.info.autoReset===!0&&this.info.reset(),dt===!0&&Y.beginShadows();let i=T.state.shadowsArray;if(X.render(i,e,t),dt===!0&&Y.endShadows(),(r&&k.hasRenderPass())===!1){let n=w.opaque,r=w.transmissive;if(T.setupLights(),t.isArrayCamera){let i=t.cameras;if(r.length>0)for(let t=0,a=i.length;t<a;t++)gi(n,r,e,i[t]);tn&&tr.render(e);for(let t=0,n=i.length;t<n;t++){let n=i[t];hi(w,e,n,n.viewport)}}else r.length>0&&gi(n,r,e,t),tn&&tr.render(e),hi(w,e,t)}F!==null&&ie===0&&(J.updateMultisampleRenderTarget(F),J.updateRenderTargetMipmap(F)),r&&k.end(A),e.isScene===!0&&e.onAfterRender(A,e,t),dr.resetDefaultState(),oe=-1,R=null,D.pop(),D.length>0?(T=D[D.length-1],J.setTextureUnits(T.state.textureUnits),dt===!0&&Y.setGlobalState(A.clippingPlanes,T.state.camera)):T=null,E.pop(),w=E.length>0?E[E.length-1]:null,N!==null&&N.renderEnd()};function mi(e,t,n,r){if(e.visible===!1)return;if(e.layers.test(t.layers)){if(e.isGroup)n=e.renderOrder;else if(e.isLOD)e.autoUpdate===!0&&e.update(t);else if(e.isLight)T.pushLight(e),e.castShadow&&T.pushShadow(e);else if(e.isSprite){let i=t.isArrayCamera?ut:ct;if(!e.frustumCulled||e.intersectsFrustum(i)){r&&en.setFromMatrixPosition(e.matrixWorld).applyMatrix4(mt);let i=mn.update(e),a=e.material;a.visible&&w.push(e,i,a,n,en.z,null,t)}}else if(e.isMesh||e.isLine||e.isPoints){let i=t.isArrayCamera?ut:ct;if(!e.frustumCulled||e.intersectsFrustum(i)){let i=mn.update(e),a=e.material;if(r&&(e.boundingSphere===void 0?(i.boundingSphere===null&&i.computeBoundingSphere(),en.copy(i.boundingSphere.center)):(e.boundingSphere===null&&e.computeBoundingSphere(),en.copy(e.boundingSphere.center)),en.applyMatrix4(e.matrixWorld).applyMatrix4(mt)),Array.isArray(a)){let r=i.groups;for(let o=0,s=r.length;o<s;o++){let s=r[o],c=a[s.materialIndex];c&&c.visible&&w.push(e,i,c,n,en.z,s,t)}}else a.visible&&w.push(e,i,a,n,en.z,null,t)}}}let i=e.children;for(let e=0,a=i.length;e<a;e++)mi(i[e],t,n,r)}function hi(e,t,n,r){let{opaque:i,transmissive:a,transparent:o}=e;T.setupLightsView(n),dt===!0&&Y.setGlobalState(A.clippingPlanes,n),r&&K.viewport(z.copy(r)),i.length>0&&_i(i,t,n),a.length>0&&_i(a,t,n),o.length>0&&_i(o,t,n),K.buffers.depth.setTest(!0),K.buffers.depth.setMask(!0),K.buffers.color.setMask(!0),K.setPolygonOffset(!1)}function gi(e,t,n,r){if((n.isScene===!0?n.overrideMaterial:null)!==null)return;if(T.state.transmissionRenderTarget[r.id]===void 0){let e=on.has(`EXT_color_buffer_half_float`)||on.has(`EXT_color_buffer_float`);T.state.transmissionRenderTarget[r.id]=new V(1,1,{generateMipmaps:!0,type:e?lt:me,minFilter:_t,samples:Math.max(4,sn.samples),stencilBuffer:a,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:M.workingColorSpace})}let i=T.state.transmissionRenderTarget[r.id],o=r.viewport||z;i.setSize(o.z*A.transmissionResolutionScale,o.w*A.transmissionResolutionScale);let s=A.getRenderTarget(),c=A.getActiveCubeFace(),l=A.getActiveMipmapLevel();A.setRenderTarget(i),A.getClearColor(le),(ue=A.getClearAlpha())<1&&A.setClearColor(0xffffff,.5),A.clear(),tn&&tr.render(n);let u=A.toneMapping;A.toneMapping=0;let d=r.viewport;if(r.viewport!==void 0&&(r.viewport=void 0),T.setupLightsView(r),dt===!0&&Y.setGlobalState(A.clippingPlanes,r),_i(e,n,r),J.updateMultisampleRenderTarget(i),J.updateRenderTargetMipmap(i),on.has(`WEBGL_multisampled_render_to_texture`)===!1){let e=!1;for(let i=0,a=t.length;i<a;i++){let{object:a,geometry:o,material:s,group:c}=t[i];if(s.side===2&&a.layers.test(r.layers)){let t=s.side;s.side=1,s.needsUpdate=!0,ea(a,n,r,o,s,c),s.side=t,s.needsUpdate=!0,e=!0}}e===!0&&(J.updateMultisampleRenderTarget(i),J.updateRenderTargetMipmap(i))}A.setRenderTarget(s,c,l),A.setClearColor(le,ue),d!==void 0&&(r.viewport=d),A.toneMapping=u}function _i(e,t,n){let r=t.isScene===!0?t.overrideMaterial:null;for(let i=0,a=e.length;i<a;i++){let a=e[i],{object:o,geometry:s,group:c}=a,l=a.material;l.allowOverride===!0&&r!==null&&(l=r),o.layers.test(n.layers)&&ea(o,t,n,s,l,c)}}function ea(e,t,n,r,i,a){N!==null&&i.isNodeMaterial&&N.setObject(e,i),e.onBeforeRender(A,t,n,r,i,a),e.modelViewMatrix.multiplyMatrices(n.matrixWorldInverse,e.matrixWorld),e.normalMatrix.getNormalMatrix(e.modelViewMatrix),i.onBeforeRender(A,t,n,r,e,a),i.transparent===!0&&i.side===2&&i.forceSinglePass===!1?(i.side=1,i.needsUpdate=!0,A.renderBufferDirect(n,t,r,i,e,a),i.side=0,i.needsUpdate=!0,A.renderBufferDirect(n,t,r,i,e,a),i.side=2):A.renderBufferDirect(n,t,r,i,e,a),e.onAfterRender(A,t,n,r,i,a)}function ta(e){let t=0;for(let n of e)n.texture!==null&&t++;return t}function na(e,t,n){t.isScene!==!0&&(t=W);let r=q.get(e),i=T.state.lights,a=T.state.shadowsArray,o=i.state.version,s=hn.getParameters(e,i.state,a,t,n,T.state.lightProbeGridArray),c=hn.getProgramCacheKey(s),l=r.programs;r.environment=e.isMeshStandardMaterial||e.isMeshLambertMaterial||e.isMeshPhongMaterial?t.environment:null,r.fog=t.fog;let u=e.isMeshStandardMaterial||e.isMeshLambertMaterial&&!e.envMap||e.isMeshPhongMaterial&&!e.envMap;r.envMap=dn.get(e.envMap||r.environment,u),r.envMapRotation=r.environment!==null&&e.envMap===null?t.environmentRotation:e.envMapRotation,l===void 0&&(e.addEventListener(`dispose`,ei),l=new Map,r.programs=l,r.programVariants=new Map);let d=l.get(c);if(d!==void 0){if(r.currentProgram===d&&r.lightsStateVersion===o)return aa(e,s),d}else s.uniforms=hn.getUniforms(e),N!==null&&e.isNodeMaterial&&N.build(e,n,s),e.onBeforeCompile(s,A),d=hn.acquireProgram(s,c),l.set(c,d),r.uniforms=s.uniforms;let f=r.uniforms;return(!e.isShaderMaterial&&!e.isRawShaderMaterial||e.clipping===!0)&&(f.clippingPlanes=Y.uniform),aa(e,s),r.needsLights=e.isMeshLambertMaterial||e.isMeshToonMaterial||e.isMeshPhongMaterial||e.isMeshStandardMaterial||e.isShadowMaterial||e.isShaderMaterial&&e.lights===!0,r.lightsStateVersion=o,r.needsLights&&(f.ambientLightColor.value=i.state.ambient,f.sunLights.value=i.state.sun,f.sunLightShadows.value=i.state.sunShadow,f.directionalLights.value=i.state.directional,f.directionalLightShadows.value=i.state.directionalShadow,f.spotLights.value=i.state.spot,f.spotLightShadows.value=i.state.spotShadow,f.rectAreaLights.value=i.state.rectArea,f.ltc_1.value=i.state.rectAreaLTC1,f.ltc_2.value=i.state.rectAreaLTC2,f.pointLights.value=i.state.point,f.pointLightShadows.value=i.state.pointShadow,f.hemisphereLights.value=i.state.hemi,f.sunShadowMatrix.value=i.state.sunShadowMatrix,f.sunShadowCascade.value=i.state.sunShadowCascade,f.directionalShadowMatrix.value=i.state.directionalShadowMatrix,f.spotLightMatrix.value=i.state.spotLightMatrix,f.spotLightMap.value=i.state.spotLightMap,f.pointShadowMatrix.value=i.state.pointShadowMatrix),r.numLightProbeGrids=ta(T.state.lightProbeGridArray),r.currentProgram=d,r.uniformsList=null,d}function ra(e,t,n,r,i){let a=q.get(e),o=a.currentProgram.id+`,`+r+`,`+i,s=a.programVariants.get(o);return s===void 0?(s=na(e,t,n),a.programVariants.set(o,s)):(a.currentProgram=s,a.uniformsList=null,a.outputColorSpace=r,a.toneMapping=i),s}function ia(e){if(e.uniformsList===null){let t=e.currentProgram.getUniforms();e.uniformsList=rc.seqWithValue(t.seq,e.uniforms)}return e.uniformsList}function aa(e,t){let n=q.get(e);n.outputColorSpace=t.outputColorSpace,n.batching=t.batching,n.batchingColor=t.batchingColor,n.instancing=t.instancing,n.instancingColor=t.instancingColor,n.instancingMorph=t.instancingMorph,n.skinning=t.skinning,n.morphTargets=t.morphTargets,n.morphNormals=t.morphNormals,n.morphColors=t.morphColors,n.morphTargetsCount=t.morphTargetsCount,n.numClippingPlanes=t.numClippingPlanes,n.numIntersection=t.numClipIntersection,n.vertexAlphas=t.vertexAlphas,n.vertexTangents=t.vertexTangents,n.toneMapping=t.toneMapping}function oa(e,t,n,r,i){t.isScene!==!0&&(t=W),J.resetTextureUnits();let a=t.fog,o=r.isMeshStandardMaterial||r.isMeshLambertMaterial||r.isMeshPhongMaterial?t.environment:null,s=F===null?A.outputColorSpace:F.isXRRenderTarget===!0?F.texture.colorSpace:M.workingColorSpace,c=r.isMeshStandardMaterial||r.isMeshLambertMaterial&&!r.envMap||r.isMeshPhongMaterial&&!r.envMap,l=dn.get(r.envMap||o,c),u=r.vertexColors===!0&&!!n.attributes.color&&n.attributes.color.itemSize===4,d=!!n.attributes.tangent&&(!!r.normalMap||r.anisotropy>0),f=!!n.morphAttributes.position,p=!!n.morphAttributes.normal,m=!!n.morphAttributes.color,h=0;r.toneMapped&&(F===null||F.isXRRenderTarget===!0)&&(h=A.toneMapping);let g=n.morphAttributes.position||n.morphAttributes.normal||n.morphAttributes.color,_=g===void 0?0:g.length,v=q.get(r),y=T.state.lights;if(dt===!0&&(pt===!0||e!==R)){let t=e===R&&r.id===oe;Y.setState(r,e,t)}let b=!1,x=!1;r.version===v.__version?v.needsLights&&v.lightsStateVersion!==y.state.version||i.isBatchedMesh&&v.batching===!1||!i.isBatchedMesh&&v.batching===!0||i.isBatchedMesh&&v.batchingColor===!0&&i._colorsTexture===null||i.isBatchedMesh&&v.batchingColor===!1&&i._colorsTexture!==null||i.isInstancedMesh&&v.instancing===!1||!i.isInstancedMesh&&v.instancing===!0||i.isSkinnedMesh&&v.skinning===!1||!i.isSkinnedMesh&&v.skinning===!0||i.isInstancedMesh&&v.instancingColor===!0&&i.instanceColor===null||i.isInstancedMesh&&v.instancingColor===!1&&i.instanceColor!==null||i.isInstancedMesh&&v.instancingMorph===!0&&i.morphTexture===null||i.isInstancedMesh&&v.instancingMorph===!1&&i.morphTexture!==null?b=!0:v.envMap===l?r.fog===!0&&v.fog!==a||v.numClippingPlanes!==void 0&&(v.numClippingPlanes!==Y.numPlanes||v.numIntersection!==Y.numIntersection)?b=!0:v.vertexAlphas===u&&v.vertexTangents===d&&v.morphTargets===f&&v.morphNormals===p&&v.morphColors===m&&v.morphTargetsCount===_&&v.numLightProbeGrids===ta(T.state.lightProbeGridArray)?(v.outputColorSpace!==s||v.toneMapping!==h)&&(x=!0):b=!0:b=!0:(b=!0,v.__version=r.version);let S=v.currentProgram;(b===!0||x===!0)&&(S=x===!0?ra(r,t,i,s,h):na(r,t,i),N&&r.isNodeMaterial&&N.onUpdateProgram(r,S,v));let w=!1,E=!1,D=!1,O=S.getUniforms(),k=v.uniforms;if(K.useProgram(S.program)&&(D=E=w=!0),r.id!==oe&&(oe=r.id,E=!0),w||R!==e){K.buffers.depth.getReversed()&&e.reversedDepth!==!0&&(e._reversedDepth=!0,e.updateProjectionMatrix()),O.setValue(G,`projectionMatrix`,e.projectionMatrix),O.setValue(G,`viewMatrix`,e.matrixWorldInverse);let t=O.map.cameraPosition;t!==void 0&&t.setValue(G,gt.setFromMatrixPosition(e.matrixWorld)),sn.logarithmicDepthBuffer&&O.setValue(G,`logDepthBufFC`,2/(Math.log(e.far+1)/Math.LN2)),(r.isMeshPhongMaterial||r.isMeshToonMaterial||r.isMeshLambertMaterial||r.isMeshBasicMaterial||r.isMeshStandardMaterial||r.isShaderMaterial)&&O.setValue(G,`isOrthographic`,e.isOrthographicCamera===!0),R!==e&&(R=e,D=E=!0)}if(v.needsLights&&(y.state.sunShadowMap.length>0&&O.setValue(G,`sunShadowMap`,y.state.sunShadowMap,J),y.state.directionalShadowMap.length>0&&O.setValue(G,`directionalShadowMap`,y.state.directionalShadowMap,J),y.state.spotShadowMap.length>0&&O.setValue(G,`spotShadowMap`,y.state.spotShadowMap,J),y.state.pointShadowMap.length>0&&O.setValue(G,`pointShadowMap`,y.state.pointShadowMap,J)),i.isSkinnedMesh){O.setOptional(G,i,`bindMatrix`),O.setOptional(G,i,`bindMatrixInverse`);let e=i.skeleton;e&&(e.boneTexture===null&&e.computeBoneTexture(),O.setValue(G,`boneTexture`,e.boneTexture,J))}i.isBatchedMesh&&(O.setOptional(G,i,`batchingTexture`),O.setValue(G,`batchingTexture`,i._matricesTexture,J),O.setOptional(G,i,`batchingIdTexture`),O.setValue(G,`batchingIdTexture`,i._indirectTexture,J),O.setOptional(G,i,`batchingColorTexture`),i._colorsTexture!==null&&O.setValue(G,`batchingColorTexture`,i._colorsTexture,J));let j=n.morphAttributes;if((j.position!==void 0||j.normal!==void 0||j.color!==void 0)&&nr.update(i,n,S),(E||v.receiveShadow!==i.receiveShadow)&&(v.receiveShadow=i.receiveShadow,O.setValue(G,`receiveShadow`,i.receiveShadow)),(r.isMeshStandardMaterial||r.isMeshLambertMaterial||r.isMeshPhongMaterial)&&r.envMap===null&&t.environment!==null&&(k.envMapIntensity.value=t.environmentIntensity),k.dfgLUT!==void 0&&(k.dfgLUT.value=fd()),E){if(O.setValue(G,`toneMappingExposure`,A.toneMappingExposure),v.needsLights&&sa(k,D),a&&r.fog===!0&&gn.refreshFogUniforms(k,a),gn.refreshMaterialUniforms(k,r,pe,fe,T.state.transmissionRenderTarget[e.id]),v.needsLights&&v.numLightProbeGrids>0){let e=C,t=0;for(let n of T.state.lightProbeGridArray)n.texture!==null&&(e.textures[t]=n.texture,e.min[t]=n.boundingBox.min,e.max[t]=n.boundingBox.max,e.resolution[t]=n.resolution,e.intensity[t]=n.intensity,t++);for(let n in e)e[n].length=t;k.probesSH.value=e.textures,k.probesMin.value=e.min,k.probesMax.value=e.max,k.probesResolution.value=e.resolution,k.probesIntensity.value=e.intensity}rc.upload(G,ia(v),k,J)}if(r.isShaderMaterial&&r.uniformsNeedUpdate===!0&&(rc.upload(G,ia(v),k,J),r.uniformsNeedUpdate=!1),r.isSpriteMaterial&&O.setValue(G,`center`,i.center),O.setValue(G,`modelViewMatrix`,i.modelViewMatrix),O.setValue(G,`normalMatrix`,i.normalMatrix),O.setValue(G,`modelMatrix`,i.matrixWorld),r.uniformsGroups!==void 0){let e=r.uniformsGroups;for(let t=0,n=e.length;t<n;t++){let n=e[t];fr.update(n,S),fr.bind(n,S)}}return S}function sa(e,t){e.ambientLightColor.needsUpdate=t,e.sunLights.needsUpdate=t,e.sunLightShadows.needsUpdate=t,e.directionalLights.needsUpdate=t,e.directionalLightShadows.needsUpdate=t,e.pointLights.needsUpdate=t,e.pointLightShadows.needsUpdate=t,e.spotLights.needsUpdate=t,e.spotLightShadows.needsUpdate=t,e.rectAreaLights.needsUpdate=t,e.hemisphereLights.needsUpdate=t}this.getActiveCubeFace=function(){return re},this.getActiveMipmapLevel=function(){return ie},this.getRenderTarget=function(){return F},this.setRenderTargetTextures=function(e,t,n){let r=q.get(e);r.__autoAllocateDepthBuffer=e.resolveDepthBuffer===!1,r.__autoAllocateDepthBuffer===!1&&(r.__useRenderToTexture=!1),q.get(e.texture).__webglTexture=t,q.get(e.depthTexture).__webglTexture=r.__autoAllocateDepthBuffer?void 0:n,r.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(e,t){let n=q.get(e);n.__webglFramebuffer=t,n.__useDefaultFramebuffer=t===void 0},this.setRenderTarget=function(e,t=0,n=0){F=e,re=t,ie=n;let r=null,i=!1,a=!1;if(e){let o=q.get(e);if(o.__useDefaultFramebuffer!==void 0){K.bindFramebuffer(G.FRAMEBUFFER,o.__webglFramebuffer),z.copy(e.viewport),se.copy(e.scissor),ce=e.scissorTest,K.viewport(z),K.scissor(se),K.setScissorTest(ce),oe=-1;return}if(o.__webglFramebuffer===void 0)J.setupRenderTarget(e);else if(o.__hasExternalTextures)J.rebindTextures(e,q.get(e.texture).__webglTexture,q.get(e.depthTexture).__webglTexture);else if(e.depthBuffer){let t=e.depthTexture;if(o.__boundDepthTexture!==t){if(t!==null&&q.has(t)&&(e.width!==t.image.width||e.height!==t.image.height))throw Error(`THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.`);J.setupDepthRenderbuffer(e)}}let s=e.texture;(s.isData3DTexture||s.isDataArrayTexture||s.isCompressedArrayTexture)&&(a=!0);let c=q.get(e).__webglFramebuffer;e.isWebGLCubeRenderTarget?(r=Array.isArray(c[t])?c[t][n]:c[t],i=!0):r=e.samples>0&&J.useMultisampledRTT(e)===!1?q.get(e).__webglMultisampledFramebuffer:Array.isArray(c)?c[n]:c,z.copy(e.viewport),se.copy(e.scissor),ce=e.scissorTest}else z.copy(tt).multiplyScalar(pe).round(),se.copy(it).multiplyScalar(pe).round(),ce=ot;if(n!==0&&(r=ee),K.bindFramebuffer(G.FRAMEBUFFER,r)&&K.drawBuffers(e,r),K.viewport(z),K.scissor(se),K.setScissorTest(ce),i){let r=q.get(e.texture);G.framebufferTexture2D(G.FRAMEBUFFER,G.COLOR_ATTACHMENT0,G.TEXTURE_CUBE_MAP_POSITIVE_X+t,r.__webglTexture,n)}else if(a){let r=t;for(let t=0;t<e.textures.length;t++){let i=q.get(e.textures[t]);G.framebufferTextureLayer(G.FRAMEBUFFER,G.COLOR_ATTACHMENT0+t,i.__webglTexture,n,r)}}else if(e!==null&&n!==0){let t=q.get(e.texture);G.framebufferTexture2D(G.FRAMEBUFFER,G.COLOR_ATTACHMENT0,G.TEXTURE_2D,t.__webglTexture,n)}oe=-1};function ca(e){let t=q.get(e);return(t.__readFormat!==e.format||t.__readType!==e.type)&&(t.__readFormat=e.format,t.__readType=e.type,t.__formatReadable=sn.textureFormatReadable(e.format),t.__typeReadable=sn.textureTypeReadable(e.type)),t}this.readRenderTargetPixels=function(e,t,n,r,i,a,o,s=0){if(!(e&&e.isWebGLRenderTarget)){I(`WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);return}let c=q.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&o!==void 0&&(c=c[o]),Array.isArray(c)&&(c=c[0]),c){let o=K.getBoundFramebuffer(G.READ_FRAMEBUFFER);K.bindFramebuffer(G.READ_FRAMEBUFFER,c);try{let o=e.textures[s],c=o.format,l=o.type;e.textures.length>1&&G.readBuffer(G.COLOR_ATTACHMENT0+s);let u=ca(o);if(u.__formatReadable===!1){I(`WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.`);return}if(u.__typeReadable===!1){I(`WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.`);return}t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i&&G.readPixels(t,n,r,i,ur.convert(c),ur.convert(l),a)}finally{K.bindFramebuffer(G.READ_FRAMEBUFFER,o)}}},this.readRenderTargetPixelsAsync=async function(e,t,n,r,i,a,o,s=0){if(!(e&&e.isWebGLRenderTarget))throw Error(`THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);let c=q.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&o!==void 0&&(c=c[o]),Array.isArray(c)&&(c=c[0]),c){if(t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i){let o=K.getBoundFramebuffer(G.READ_FRAMEBUFFER);K.bindFramebuffer(G.READ_FRAMEBUFFER,c);let l=e.textures[s],u=l.format,d=l.type;e.textures.length>1&&G.readBuffer(G.COLOR_ATTACHMENT0+s);let f=ca(l);if(f.__formatReadable===!1)throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.`);if(f.__typeReadable===!1)throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.`);let p=G.createBuffer();G.bindBuffer(G.PIXEL_PACK_BUFFER,p),G.bufferData(G.PIXEL_PACK_BUFFER,a.byteLength,G.STREAM_READ),G.readPixels(t,n,r,i,ur.convert(u),ur.convert(d),0),G.bindBuffer(G.PIXEL_PACK_BUFFER,null),K.bindFramebuffer(G.READ_FRAMEBUFFER,o);let m=G.fenceSync(G.SYNC_GPU_COMMANDS_COMPLETE,0);return G.flush(),await rt(G,m,4),G.bindBuffer(G.PIXEL_PACK_BUFFER,p),G.getBufferSubData(G.PIXEL_PACK_BUFFER,0,a),G.bindBuffer(G.PIXEL_PACK_BUFFER,null),G.deleteBuffer(p),G.deleteSync(m),a}throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.`)}},this.copyFramebufferToTexture=function(e,t=null,n=0){let r=2**-n,i=Math.floor(e.image.width*r),a=Math.floor(e.image.height*r),o=t===null?0:t.x,s=t===null?0:t.y;J.setTexture2D(e,0),K.activeTexture(G.TEXTURE0),G.copyTexSubImage2D(G.TEXTURE_2D,n,0,0,o,s,i,a),K.unbindTexture()},this.copyTextureToTexture=function(e,t,n=null,r=null,i=0,a=0){let o,s,c,l,u,d,f,p,m,h=e.isCompressedTexture?e.mipmaps[a]:e.image;if(n!==null)o=n.max.x-n.min.x,s=n.max.y-n.min.y,c=n.isBox3?n.max.z-n.min.z:1,l=n.min.x,u=n.min.y,d=n.isBox3?n.min.z:0;else{let t=2**-i;o=Math.floor(e.width*t),s=Math.floor(e.height*t),c=e.isDataArrayTexture?h.depth:e.isData3DTexture?Math.floor(h.depth*t):1,d=u=l=0}r===null?m=p=f=0:(f=r.x,p=r.y,m=r.z);let g=ur.convert(t.format),_=ur.convert(t.type),v;t.isData3DTexture?(J.setTexture3D(t,0),v=G.TEXTURE_3D):t.isDataArrayTexture||t.isCompressedArrayTexture?(J.setTexture2DArray(t,0),v=G.TEXTURE_2D_ARRAY):(J.setTexture2D(t,0),v=G.TEXTURE_2D),K.activeTexture(G.TEXTURE0),K.pixelStorei(G.UNPACK_FLIP_Y_WEBGL,t.flipY),K.pixelStorei(G.UNPACK_PREMULTIPLY_ALPHA_WEBGL,t.premultiplyAlpha),K.pixelStorei(G.UNPACK_ALIGNMENT,t.unpackAlignment);let y=K.getParameter(G.UNPACK_ROW_LENGTH),b=K.getParameter(G.UNPACK_IMAGE_HEIGHT),x=K.getParameter(G.UNPACK_SKIP_PIXELS),S=K.getParameter(G.UNPACK_SKIP_ROWS),C=K.getParameter(G.UNPACK_SKIP_IMAGES);K.pixelStorei(G.UNPACK_ROW_LENGTH,h.width),K.pixelStorei(G.UNPACK_IMAGE_HEIGHT,h.height),K.pixelStorei(G.UNPACK_SKIP_PIXELS,l),K.pixelStorei(G.UNPACK_SKIP_ROWS,u),K.pixelStorei(G.UNPACK_SKIP_IMAGES,d);let w=e.isDataArrayTexture||e.isData3DTexture,T=t.isDataArrayTexture||t.isData3DTexture;if(e.isDepthTexture){let n=q.get(e),r=q.get(t),h=q.get(n.__renderTarget),g=q.get(r.__renderTarget);K.bindFramebuffer(G.READ_FRAMEBUFFER,h.__webglFramebuffer),K.bindFramebuffer(G.DRAW_FRAMEBUFFER,g.__webglFramebuffer);for(let n=0;n<c;n++)w&&(G.framebufferTextureLayer(G.READ_FRAMEBUFFER,G.COLOR_ATTACHMENT0,q.get(e).__webglTexture,i,d+n),G.framebufferTextureLayer(G.DRAW_FRAMEBUFFER,G.COLOR_ATTACHMENT0,q.get(t).__webglTexture,a,m+n)),G.blitFramebuffer(l,u,l+o,u+s,f,p,f+o,p+s,G.DEPTH_BUFFER_BIT,G.NEAREST);K.bindFramebuffer(G.READ_FRAMEBUFFER,null),K.bindFramebuffer(G.DRAW_FRAMEBUFFER,null)}else if(i!==0||e.isRenderTargetTexture||q.has(e)){let n=q.get(e),r=q.get(t);K.bindFramebuffer(G.READ_FRAMEBUFFER,te),K.bindFramebuffer(G.DRAW_FRAMEBUFFER,P);for(let e=0;e<c;e++)w?G.framebufferTextureLayer(G.READ_FRAMEBUFFER,G.COLOR_ATTACHMENT0,n.__webglTexture,i,d+e):G.framebufferTexture2D(G.READ_FRAMEBUFFER,G.COLOR_ATTACHMENT0,G.TEXTURE_2D,n.__webglTexture,i),T?G.framebufferTextureLayer(G.DRAW_FRAMEBUFFER,G.COLOR_ATTACHMENT0,r.__webglTexture,a,m+e):G.framebufferTexture2D(G.DRAW_FRAMEBUFFER,G.COLOR_ATTACHMENT0,G.TEXTURE_2D,r.__webglTexture,a),i===0?T?G.copyTexSubImage3D(v,a,f,p,m+e,l,u,o,s):G.copyTexSubImage2D(v,a,f,p,l,u,o,s):G.blitFramebuffer(l,u,l+o,u+s,f,p,f+o,p+s,G.COLOR_BUFFER_BIT,G.NEAREST);K.bindFramebuffer(G.READ_FRAMEBUFFER,null),K.bindFramebuffer(G.DRAW_FRAMEBUFFER,null)}else T?e.isDataTexture||e.isData3DTexture?G.texSubImage3D(v,a,f,p,m,o,s,c,g,_,h.data):t.isCompressedArrayTexture?G.compressedTexSubImage3D(v,a,f,p,m,h.width,h.height,c,g,h.data):G.texSubImage3D(v,a,f,p,m,o,s,c,g,_,h):e.isDataTexture?G.texSubImage2D(G.TEXTURE_2D,a,f,p,o,s,g,_,h.data):e.isCompressedTexture?G.compressedTexSubImage2D(G.TEXTURE_2D,a,f,p,h.width,h.height,g,h.data):G.texSubImage2D(G.TEXTURE_2D,a,f,p,o,s,g,_,h);K.pixelStorei(G.UNPACK_ROW_LENGTH,y),K.pixelStorei(G.UNPACK_IMAGE_HEIGHT,b),K.pixelStorei(G.UNPACK_SKIP_PIXELS,x),K.pixelStorei(G.UNPACK_SKIP_ROWS,S),K.pixelStorei(G.UNPACK_SKIP_IMAGES,C),a===0&&t.generateMipmaps===!0&&t.mipmapsAutoUpdate===!0&&G.generateMipmap(v),K.unbindTexture()},this.initRenderTarget=function(e){q.get(e).__webglFramebuffer===void 0&&J.setupRenderTarget(e)},this.initTexture=function(e){e.isCubeTexture?J.setTextureCube(e,0):e.isData3DTexture?J.setTexture3D(e,0):e.isDataArrayTexture||e.isCompressedArrayTexture?J.setTexture2DArray(e,0):J.setTexture2D(e,0),K.unbindTexture()},this.resetState=function(){re=0,ie=0,F=null,K.reset(),dr.reset()},typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}get coordinateSystem(){return an}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=M._getDrawingBufferColorSpace(e),t.unpackColorSpace=M._getUnpackColorSpace()}},md={road:.06,walk:.19,foot:.038},hd=e=>!e.rank&&e.half>2,gd=2.65,_d={hydrant:{id:0,r:.17,h:.75},bin:{id:1,r:.27,h:.92},bench:{id:2,r:.3,h:.5},planter:{id:3,r:.4,h:.6},rack:{id:4,r:.35,h:.95},cabinet:{id:5,r:.35,h:1.25},bollard:{id:6,r:.09,h:.92},cafe:{id:7,r:.5,h:1},table:{id:8,r:.5,h:.8},bikes:{id:9,r:.3,h:1}},ef={leaf:0,fir:1,palm:2,tall:3,fan:4,coco:5,pine:6,cypress:7},tf={[ef.palm]:{h:10.5,lean:0},[ef.fan]:{h:18,lean:0},[ef.coco]:{h:8.6,lean:1.9}},nf={bush:0,bloom:1,fern:2,agave:3,hedge:4,fence:5,picket:6,wall:7},rf=8192,af=32768,of=65536,sf=131072;async function cf(e,t,n){let r=n?.signal??AbortSignal.timeout(4e4);for(let i=0;;i++){let a=null;try{if(a=await fetch(e,{...n,signal:r}),a.ok)return await t(a)}catch(e){if(r.aborted||i===4)throw e}if(a&&!a.ok&&(a.status<500||i===4))throw Error(`${a.status} for ${e}`);await new Promise(e=>setTimeout(e,300*2**i))}}var lf=()=>{},uf=new Promise(e=>{lf=e}),df=()=>lf(),ff=uf;function pf(t){if(!e)return uf.then(t);let n=ff.then(t);return ff=n.catch(()=>{}).then(()=>new Promise(e=>setTimeout(e,1200))),n}async function mf(e){let t=await cf(e,t=>{if(!t.body)throw Error(`${e} is empty`);return new Response(t.body.pipeThrough(new DecompressionStream(`gzip`))).arrayBuffer()},{priority:`low`}),n=new DataView(t).getUint32(0,!0);return{head:JSON.parse(new TextDecoder().decode(new Uint8Array(t,4,n))),view:(e,[r,i])=>new e(t,4+n+r,i)}}async function hf(e,t){let n=await cf(e,e=>e.blob(),{priority:`low`}),r=new ct(await createImageBitmap(n,{premultiplyAlpha:`none`,colorSpaceConversion:`none`,...t?{resizeWidth:t[0],resizeHeight:t[1],resizeQuality:`medium`}:{}}));return r.flipY=!1,r.colorSpace=L,r.anisotropy=4,r.needsUpdate=!0,r}var gf=()=>e;function _f(e,t=!0){let n=null;return r=>{if(!t)return()=>{};let i,a=!1,o=1500,s=()=>{(n??=pf(e).catch(e=>{throw n=null,e})).then(e=>r(e),e=>{a||(console.warn(`models`,e),i=setTimeout(s,o),o=Math.min(3e4,o*2))})};return s(),()=>{a=!0,clearTimeout(i),r=()=>{}}}}var ep=gf()?6:12,tp=Array(ep).fill(null),np={uGroundGrid:{value:new B(0,0,1)},uTreeRange:{value:0},uPlots:{value:null},uPlot:{value:Array.from({length:ep},()=>new U)}};function rp(){if(np.uPlots.value)return np.uPlots.value;let e=gf()?512:1024,t=new y(new Uint8Array(e*e*2*ep),e,e,ep);return Object.assign(t,{format:a,type:me,magFilter:de,minFilter:_t,generateMipmaps:!0,anisotropy:4,needsUpdate:!0}),np.uPlots.value=t}function ip(e,t){let n=e.cover;if(!n)return;let r=rp(),i=r.image.width,a=Math.round(Math.sqrt(n.length/2)),o=a/i,s=r.image.data,c=tp.indexOf(null);if(c<0&&(c=tp.reduce((t,n,r)=>Math.hypot(n.x-e.x,n.z-e.z)>Math.hypot(tp[t].x-e.x,tp[t].z-e.z)?r:t,0)),tp[c]={land:t,x:e.x,z:e.z},o===1)s.set(n,c*i*i*2);else for(let e=0;e<i;e++)for(let t=0;t<i;t++)for(let r of[0,1])s[(c*i*i+e*i+t)*2+r]=n[(Math.floor(e*o)*a+Math.floor(t*o))*2+r];r.addLayerUpdate(c),r.needsUpdate=!0;let{x:l,y:u,z:d}=np.uGroundGrid.value;np.uPlot.value[c].set(e.x*d+l,e.z*d+u,1/(e.size*d),e.paving);let f=t.getAttribute(`grid`);for(let e=0;e<f.count;e++)f.setY(e,c+1);e.cover=void 0}function ap(e){let t=tp.findIndex(t=>t?.land===e);t>=0&&(tp[t]=null)}var op=new re(-1,1,1,-1,0,1),sp=new class extends rn{constructor(){super(),this.setAttribute(`position`,new le([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute(`uv`,new le([0,2,0,0,2,0],2))}},cp=class{constructor(e){this._mesh=new m(sp,e)}dispose(){this._mesh.geometry.dispose()}render(e){e.render(this._mesh,op)}get material(){return this._mesh.material}set material(e){this._mesh.material=e}},lp=.9,up=`varying vec2 vUv; void main(){ vUv = uv; gl_Position = vec4(position.xy, 0., 1.); }`,dp=new rn().setAttribute(`position`,new le([-1,3,0,-1,-1,0,3,-1,0],3)).setAttribute(`uv`,new le([0,2,0,0,2,0],2)),fp=new Set,pp=class{quad;on;constructor(e,t,n=up){let r=new C({uniforms:e,vertexShader:n,fragmentShader:t,depthTest:!1,depthWrite:!1,blending:0,toneMapped:!1});r.onBeforeCompile=()=>{},this.on=e,this.quad=new cp(r),fp.add(this.quad)}get look(){return this.quad.material}run(e,t){e.setRenderTarget(t),this.quad.render(e)}close(){fp.delete(this.quad),this.look.dispose(),this.quad.dispose()}},mp=class{now;was;constructor(e){this.now=new V(4,4,e),this.was=new V(4,4,e)}turn(){[this.now,this.was]=[this.was,this.now]}size(e,t){this.now.setSize(e,t),this.was.setSize(e,t)}},hp=`bool sound(float x) { return (floatBitsToUint(x) & 0x7f800000u) != 0x7f800000u; } bool sound(vec3 c) { return sound(c.r + c.g + c.b); }`,gp=`
uniform highp sampler2D tDepth; uniform vec4 uLens, uLensFar; // 1 / P00, 1 / P11, P22, P32
float away(float d) { return d < ${lp} ? uLens.w / (d * ${(2/lp).toFixed(6)} - 1. + uLens.z) : uLensFar.w / ((d - ${lp}) * ${20.000000000000004.toFixed(6)} - 1. + uLensFar.z); }
vec3 place(vec2 uv, float d) { float z = away(d); return vec3((uv * 2. - 1.) * uLens.xy * z, -z); }`,_p=`
uniform ivec2 uOdd; uniform vec2 uIn;
ivec2 whole_(ivec2 h) { return min(h * 2 + uOdd, ivec2(uIn) - 1); }
// Three numbers by chance, others in each frame. Any four by four points have sixteen that are spread evenly, and that many are smoothed afterwards. So no pattern is left, not even on a road that rushes past.
vec3 luck_(float n) { ivec2 g = ivec2(gl_FragCoord.xy) & 3; return fract((float(g.x + g.y * 4) + 16. * mod(n, 64.) + .5) * vec3(.8191725, .6710436, .5497005)); }`,em=`
float sift(vec2 p, float n) { p += 5.588238 * mod(n, 64.); return fract(52.9829189 * fract(dot(p, vec2(.06711056, .00583715)))); }`,tm=class{gl;ext;open=[];free=[];busy=!1;ms={};best={};constructor(e){this.gl=e.getContext(),this.ext=this.gl.getExtension(`EXT_disjoint_timer_query_webgl2`)}get works(){return!!this.ext}start(e){if(!this.ext||this.busy||this.open.length>60)return;let t=this.free.pop()??this.gl.createQuery();this.gl.beginQuery(this.ext.TIME_ELAPSED_EXT,t),this.busy=!0,this.open.push({q:t,name:e})}stop(){this.ext&&this.busy&&(this.gl.endQuery(this.ext.TIME_ELAPSED_EXT),this.busy=!1)}read(){if(!this.ext)return;let e=this.gl,t=e.getParameter(this.ext.GPU_DISJOINT_EXT);for(;this.open.length&&e.getQueryParameter(this.open[0].q,e.QUERY_RESULT_AVAILABLE);){let{q:n,name:r}=this.open.shift(),i=e.getQueryParameter(n,e.QUERY_RESULT)/1e6;this.free.push(n),t||(this.ms[r]=this.ms[r]===void 0?i:this.ms[r]+(i-this.ms[r])*.08,this.best[r]=Math.min(this.best[r]??1e9,i))}}},nm=new Float32Array(100),Z={sun:0,right:1,up:2,power:3,maps:4,over:7,top:9,low:10,near:11,base:12,wide:13,ground:14,lamps:15,beams:16,gleam:17,hue:22,apart:23,flat:24},rm={all:nm,set(e,t,n,r,i=nm[e*4+3]){nm[e*4]=t,nm[e*4+1]=n,nm[e*4+2]=r,nm[e*4+3]=i}},im=1700,am=1200,om=[1.2,6,18,50],Q=e?256:512,sm=e?5:2.5,cm=e?1024:2048,lm=e?256:512,um=[.3,5.3],dm=.5,fm=Q*2>=1024,pm={type:lt,depthBuffer:!1},mm={around:new V(Q*2,Q*2,{...pm,count:3}),long:new V(Q*2,Q,{...pm,format:te}),lamps:new V(Q*2,Q*2+256,pm),over:new V(lm*2,lm,{...pm,generateMipmaps:!0,minFilter:_t})},hm=e=>(e.isTexture=!1,{value:e}),$=e=>e.toFixed(9),gm=`
uniform vec4 uLxAll[25]; uniform sampler2D uLxOpen, uLxBack, uLxWay, uLxLong, uLxOver, uLxLamps; uniform mat4 projectionMatrix;
/** Another number for each point of the picture, and for each picture while it is smoothed over time. */
float lxGrain() { return fract(52.9829189 * fract(dot(gl_FragCoord.xy, vec2(.06711056, .00583715))) + dot(projectionMatrix[2].xy, vec2(7919., 6101.))); }
/** The highest point at a place that still lies in the shadow of something. Read a step and a half towards the sun, or every wall and roof would lie in its own shadow. */
float lxShaded(vec2 p) {
  vec3 to = uLxAll[${Z.sun}].xyz; float flat_ = max(length(to.xz), .001), rise = to.y / flat_; to /= flat_;
  float a = uLxAll[${Z.base}].z * 1.5, b = 1.5 / (uLxAll[${Z.wide}].z * uLxAll[${Z.base}].y + 1e-9); vec2 u = (p + to.xz * a - uLxAll[${Z.near}].xy) * uLxAll[${Z.near}].z, v = (p + to.xz * b - uLxAll[${Z.wide}].xy) * uLxAll[${Z.wide}].z;
  if (uLxAll[${Z.near}].w > .5 && all(greaterThan(u, vec2(.01))) && all(lessThan(u, vec2(.99)))) return uLxAll[${Z.base}].x + texture2D(uLxLong, vec2(u.x * .5, u.y)).r - a * rise;
  if (uLxAll[${Z.wide}].w > .5 && all(greaterThan(v, vec2(.01))) && all(lessThan(v, vec2(.99)))) return uLxAll[${Z.base}].w + texture2D(uLxLong, vec2(.5 + v.x * .5, v.y)).r - b * rise;
  return -1e4;
}
/** Light from all around that falls on a point p with the direction n, and what can be seen from there: open is the sky, back the light thrown back by what hides it, way where most of that comes from. */
struct LxAround { vec4 open; vec3 back; vec3 way; };
LxAround lxAround(vec3 p, vec3 flat_) {
  vec4 q = uLxAll[${Z.near}], b = uLxAll[${Z.base}]; vec3 sky = uLxAll[${Z.low}].rgb, ground = uLxAll[${Z.ground}].rgb; LxAround o;
  // Where nothing is known: more sky the higher up.
  float free = mix(.72, 1., smoothstep(0., 60., p.y - b.x)); o.open = vec4(0., .5 * free, 0., free); o.back = ground * (1. + .5 * (1. - free)); o.way = vec3(0., -.42, 0.);
  // Read a little in front of a wall, not in it.
  vec2 u = (p.xz + flat_.xz * b.z * .9 - q.xy) * q.z, rim = min(u, 1. - u); float in_ = q.w * smoothstep(.0, .05, min(rim.x, rim.y));
  if (in_ > .001) {
    vec2 c = clamp(u, vec2(.75 / b.y), vec2(1. - .75 / b.y)) * .5; float high = p.y - b.x - texture2D(uLxWay, c).a, l = high < ${$(om[1])} ? (high - ${$(om[0])}) / ${$(om[1]-om[0])} : high < ${$(om[2])} ? 1. + (high - ${$(om[1])}) / ${$(om[2]-om[1])} : 2. + (high - ${$(om[2])}) / ${$(om[3]-om[2])};
    // A roof takes its light from the level above it: the one below is inside the house.
    l = clamp(l, 0., 3.); if (flat_.y > .6 && high > 2.5) l = ceil(l);
    float i = min(floor(l), 2.), f = l - i; vec2 A = c + vec2(mod(i, 2.), floor(i * .5)) * .5, B = c + vec2(mod(i + 1., 2.), floor((i + 1.) * .5)) * .5;
    vec4 open = mix(texture2D(uLxOpen, A), texture2D(uLxOpen, B), f); float above = smoothstep(50., 160., high); vec4 back = mix(mix(texture2D(uLxBack, A), texture2D(uLxBack, B), f), vec4(ground, 1.), above * vec4(.6, .6, .6, 1.));
    // back.a: how much of that light trees let through. To the leaves of a crown more of it comes than to the ground under it.
    #ifdef LEAF
      open *= mix(1., back.a, .2);
    #else
      open *= back.a;
    #endif
    open = mix(open, vec4(0., .5, 0., 1.), above); o.open = mix(o.open, open, in_); o.back = mix(o.back, back.rgb, in_); o.way = mix(o.way, mix(texture2D(uLxWay, A).xyz, texture2D(uLxWay, B).xyz, f), in_);
  }
  return o;
}
/** Deep blue from straight above, paler from the side: a narrow street sees only the first. */
vec3 lxSkyOf(float open) { return mix(uLxAll[${Z.top}].rgb, uLxAll[${Z.low}].rgb, .15 + .45 * open); }
/** Between houses light goes back and forth: the less sky there is, the more often what comes in is thrown on before it is lost. */
vec3 lxLightOn(LxAround o, vec3 n) { float more = 1. / mix(.3, 1., clamp(o.open.w, 0., 1.)); return PI * (lxSkyOf(o.open.w) * mix(vec3(1.), uLxAll[${Z.flat}].rgb, clamp(n.y, 0., 1.)) * max(o.open.w * .5 + dot(o.open.xyz, n), 0.) * more + o.back * max(.5 + dot(o.way, n), 0.) * mix(1., more, .7)); }
/** For windows: the light that comes from the houses in the direction r, and how high their roofs reach, height over distance. */
vec4 lxAcross(vec3 p, vec3 n, vec3 r) {
  LxAround o = lxAround(p, n); vec2 d = r.xz / max(length(r.xz), 1e-3); float hidden = clamp(1. - o.open.w - 2.2 * dot(o.open.xz, d), .02, .97);
  return vec4(o.back * clamp(1. + 1.5 * dot(o.way.xz, d), .4, 2.), hidden / sqrt(1. - hidden * hidden));
}
/** Light of lamps, windows and headlights. way: where it comes from on average, the longer the clearer. */
vec3 lxLampOn(vec3 colour, vec4 way, vec3 n) { vec3 to = way.xyz / max(way.w, 1e-4);
  #ifdef LEAF
    return colour * .5;
  #else
    return colour * max(dot(to, n) + .3 * (1. - length(to)), 0.);
  #endif
}
vec3 lxLamps(vec3 p, vec3 flat_, vec3 n) {
  vec3 sum = vec3(0.); vec4 q = uLxAll[${Z.near}], b = uLxAll[${Z.base}], m = uLxAll[${Z.beams}]; float on = uLxAll[${Z.lamps}].w * q.w; if (on <= 0.) return sum;
  vec2 u = (p.xz + flat_.xz * b.z * .5 - q.xy) * q.z; if (any(lessThan(u, vec2(.005))) || any(greaterThan(u, vec2(.995)))) return sum;
  float high = p.y - b.x - texture2D(uLxWay, u * .5).a, f = clamp((high - ${$(um[0])}) / ${$(um[1]-um[0])}, 0., 1.), rows = ${$(Q*2+256)}; vec2 c = vec2(u.x * .5, u.y * ${$(Q)} / rows), r = vec2(.5, 0.), a = vec2(0., ${$(Q)} / rows);
  f *= f; // under a lamp it gets brighter faster and faster on the way up
  if (high < 18.) sum = lxLampOn(mix(texture2D(uLxLamps, c).rgb, texture2D(uLxLamps, c + r).rgb, f), mix(texture2D(uLxLamps, c + a), texture2D(uLxLamps, c + a + r), f), n) * (1. - smoothstep(7., 18., high));
  vec2 v = (p.xz - m.xy) * m.z;
  // Headlights belong to the level the rider is on.
  float own = uLxAll[${Z.flat}].w, low = own < 9e4 ? abs(p.y - own) : high;
  if (m.w > 0. && low < 4. && all(greaterThan(v, vec2(.01))) && all(lessThan(v, vec2(.99)))) { vec2 d = vec2(v.x * ${$(256/(Q*2))}, (${$(Q*2)} + v.y * ${$(256)}) / rows); sum += lxLampOn(texture2D(uLxLamps, d).rgb, texture2D(uLxLamps, d + vec2(${$(256/(Q*2))}, 0.)), n) * (1. - smoothstep(.8, 2.6, low)); }
  ${fm?`if (uLxAll[${Z.hue}].w > 0.) {
    vec2 d = vec2(.5 + u.x * ${$(256/(Q*2))}, (${$(Q*2)} + u.y * ${$(256)}) / rows); vec4 hue = texture2D(uLxLamps, d), way = texture2D(uLxLamps, d + vec2(${$(256/(Q*2))}, 0.)); float over = p.y - b.x - hue.a / max(way.w, 1e-4);
    sum += lxLampOn(hue.rgb, way, n) * smoothstep(-2.5, -1., over) * (1. - smoothstep(6., 10., over));
  }`:``}
  // Several lights on one spot add up. The more there is, the less another one adds, so that no road turns white and no coat glows.
  float most = max(sum.r, max(sum.g, sum.b)), over = max(most - 2., 0.); return sum * on * (most - over + over / (1. + over * .5)) / max(most, 1e-4);
}
`,_m=Array.from({length:9},(e,t)=>{let n=t*2.399963,r=Math.sqrt(t+.5);return`vec2(${$(Math.cos(n)*r)}, ${$(Math.sin(n)*r)})`}),eh=`
/** How far below the top of whatever shades it the last point asked for lies, in metres along the light. */
float lxDeep = 0.;
const vec2 lxDisc[${_m.length}] = vec2[](${_m.join(`, `)});
#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 2
uniform sampler2DShadow directionalShadowMap[NUM_DIR_LIGHT_SHADOWS];
/** Part of the sun that reaches q through one map. slope: how the surface itself rises towards the sun, so that it does not shade itself. r: width of the soft edge in metres. */
float lxThrough(sampler2DShadow m, vec3 q, vec4 c, vec2 slope, float r, float texel, int n, float turn) {
  float k = .5 / c.w, s = 0., lift = .012 + texel * (.35 + .8 * (abs(slope.x) + abs(slope.y))); vec2 u = (q.xy - c.xy) * k + .5;
  float a = turn * 6.283185; vec2 v = vec2(cos(a), sin(a)) * (r * inversesqrt(float(n)));
  mat2 spin = mat2(v, -v.y, v.x);
  for (int i = 0; i < ${_m.length}; i++) { if (i >= n) break; vec2 o = spin * lxDisc[i]; s += texture(m, vec3(u + o * k, (c.z - q.z - dot(o, slope) - lift) * ${$(1/im)})); }
  return s / float(n);
}
/** A wide soft edge. u: the place in the map from 0 to 1, side: which of the two maps, t: height of the surface along the light, r: width of the edge as a part of the map. */
float lxVeil(vec2 u, float side, float t, float r) {
  float lod = clamp(log2(r * ${$(lm)} * .9), 0., 4.5); vec3 m = vec3(0.);
  for (int i = 0; i < 5; i++) { float a = float(i) * 1.5707963; vec2 v = clamp(u + (i < 4 ? vec2(cos(a), sin(a)) * r * .6 : vec2(0.)), .01, .99); m += textureLod(uLxOver, vec2((v.x + side) * .5, v.y), lod).rgb * .2; }
  if (m.x < .002) return 1.;
  // Whatever covers the spot shades it, if it stands above the surface: by Chebyshev, from its mean height and how much that varies.
  float mid = m.y / m.x, vary = max(m.z / m.x - mid * mid, 6e-5), d = mid - t / 256.;
  return d > 0. ? 1. - m.x * (1. - smoothstep(.3, 1., vary / (vary + d * d))) : 1.;
}
float lxShadow(vec3 p, vec3 n) {
  vec3 q = vec3(dot(p, uLxAll[${Z.right}].xyz), dot(p, uLxAll[${Z.up}].xyz), dot(p, uLxAll[${Z.sun}].xyz)), m = vec3(dot(n, uLxAll[${Z.right}].xyz), dot(n, uLxAll[${Z.up}].xyz), dot(n, uLxAll[${Z.sun}].xyz));
  if (m.z < 0.) m = -m; // the back of a leaf
  vec2 slope = clamp(-m.xy / max(m.z, .1), -7., 7.); float turn = lxGrain(), pick = fract(turn * 7.31) * .06;
  vec2 a = abs(q.xy - uLxAll[${Z.maps}].xy) / uLxAll[${Z.maps}].w, b = abs(q.xy - uLxAll[${Z.maps+1}].xy) / uLxAll[${Z.maps+1}].w, c = abs(q.xy - uLxAll[${Z.maps+2}].xy) / uLxAll[${Z.maps+2}].w;
  bool first = max(a.x, a.y) < .92 + pick;
  if (first || max(b.x, b.y) < .92 + pick) {
    // How far above does the thing that throws the shadow stand? The farther, the softer its edge.
    vec4 o = uLxAll[first ? ${Z.over} : ${Z.over+1}]; vec2 w = clamp((q.xy - o.xy) * (.5 / max(o.w, .001)) + .5, .003, .997); float side = first ? 0. : 1.; float texel = first ? ${$(2/cm)} * uLxAll[${Z.maps}].w : ${$(2/cm)} * uLxAll[${Z.maps+1}].w;
    float high = o.w > 0. ? textureLod(uLxOver, vec2((w.x + side) * .5, w.y), 0.).a + o.z - q.z : 0., r = clamp(high * uLxAll[${Z.sun}].w, texel * 1.3, first ? 1.1 : 2.6);
    lxDeep = max(high, 0.); int many = r < texel * 2.5 ? 5 : 9; float part = r * .5 / max(o.w, .001), wide = o.w > 0. ? smoothstep(${$(2.5/lm)}, ${$(5/lm)}, part) : 0., v = wide > 0. ? lxVeil(w, side, q.z - o.z, part) : 1.;
    if (wide >= 1.) return v;
    return mix(first ? lxThrough(directionalShadowMap[0], q, uLxAll[${Z.maps}], slope, r, texel, many, turn) : lxThrough(directionalShadowMap[1], q, uLxAll[${Z.maps+1}], slope, r, texel, many, turn), v, wide);
  }
  float far_ = max(c.x, c.y), below = lxShaded(p.xz) - p.y, beyond = (1. - smoothstep(-1.2, 1.2, below)); lxDeep = max(below, 0.); if (far_ > 1.) return beyond;
  return mix(lxThrough(directionalShadowMap[2], q, uLxAll[${Z.maps+2}], slope, .5, uLxAll[${Z.maps+2}].w * ${$(2/cm)}, 5, turn), beyond, smoothstep(.88, 1., far_));
}
#else
float lxShadow(vec3 p, vec3 n) { float below = lxShaded(p.xz) - p.y; lxDeep = max(below, 0.); return (1. - smoothstep(-1.5, 1.5, below)); }
#endif
`,th=K;th.lights_pars_begin+=gm,th.shadowmap_pars_vertex=``,th.shadowmap_vertex=``,th.shadowmap_pars_fragment=eh;{let e=th.lights_fragment_begin,t=e.indexOf(`#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )`),n=e.indexOf(`#if ( NUM_RECT_AREA_LIGHTS > 0 )`),r=e.indexOf(`#if defined( RE_IndirectDiffuse )`);if(t<0||n<t||r<n)throw Error(`three has changed its light code`);th.lights_fragment_begin=`${e.slice(0,t)}
#if defined( RE_Direct ) && !defined( INSIDE )
  if (uLxAll[${Z.lamps}].w > 0.) {
    vec3 litSoFar = reflectedLight.directDiffuse;
    for (int i = 0; i < 5; i++) {
      vec4 one = uLxAll[${Z.gleam} + i]; if (one.w == 0.) continue;
      vec3 to = (viewMatrix * vec4(one.xyz, 1.)).xyz + vViewPosition; float away = length(to), edge = clamp(1. - pow(away / 34., 4.), 0., 1.); if (edge <= 0.) continue;
      directLight.direction = to / away; directLight.color = (one.w < 0. ? uLxAll[${Z.hue}].rgb : vec3(1., .584, .254)) * abs(one.w) * edge * edge * pow(away, -1.4); directLight.visible = true;
      RE_Direct(directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight);
    }
    reflectedLight.directDiffuse = litSoFar;
  }
#endif
vec3 litAt = cameraPosition + (vec4(-vViewPosition, 0.) * viewMatrix).xyz, litFlat = cross(dFdx(vViewPosition), dFdy(vViewPosition)); litFlat *= sign(dot(litFlat, vViewPosition)) / max(length(litFlat), 1e-12); litFlat = (vec4(litFlat, 0.) * viewMatrix).xyz;
vec3 litTurn = (vec4(geometryNormal, 0.) * viewMatrix).xyz;
#ifdef SHEET
  litFlat = litTurn;
#endif
LxAround litAround = lxAround(litAt, litFlat);
#ifdef INSIDE
  litAround = LxAround(vec4(0.), vec3(0.), vec3(0.));
#endif
#if NUM_DIR_LIGHTS > 0 && defined( RE_Direct )
  {
    directLight.direction = directionalLights[0].direction; directLight.color = directionalLights[0].color; directLight.visible = true;
    #ifdef LEAF
      float facing = 1.;
    #else
      float facing = smoothstep(-.03, .05, dot(litFlat, uLxAll[${Z.sun}].xyz)) * step(0., dot(geometryNormal, directLight.direction));
    #endif
    #ifdef FLAT
      // The picture of a crown on a card. own_: how far to step towards the sun out of its own shadow, then what part of the sun the crown itself lets through there, how deep inside it that is, and 0 for wood.
      float sun_ = (receiveShadow ? lxShadow(litAt + uLxAll[${Z.sun}].xyz * own_.x, litFlat) : 1.) * own_.y; lxDeep += own_.z;
    #else
      float sun_ = facing > 0. && receiveShadow ? facing * lxShadow(litAt, litFlat) : facing;
    #endif
    directLight.color *= sun_;
    if (sun_ > 0.) RE_Direct(directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight);
    #ifdef LEAF
      // The sun shines through leaves, most of all when you look towards it. Inside the crown a little of it comes from leaf to leaf, less with every metre.
      float behind = max(-dot(litFlat, uLxAll[${Z.sun}].xyz) * sign(dot(litFlat, normalize(cameraPosition - litAt))), 0.), to = max(dot(normalize(litAt - cameraPosition), uLxAll[${Z.sun}].xyz), 0.);
      float thin = .3 + .7 * abs(vShade);
      #ifdef FLAT
        behind = .25 - .25 * dot(litFlat, uLxAll[${Z.sun}].xyz); thin *= own_.w; // its leaves face all ways, not only yours
      #endif
      to *= to * to; reflectedLight.directDiffuse += directionalLights[0].color * diffuseColor.rgb * vec3(1.05, 1.1, .45) * RECIPROCAL_PI * thin * (sun_ * (.16 + .5 * behind + .9 * to) + exp(-.3 * lxDeep) * (.2 + .4 * to));
    #endif
  }
#endif
#if defined( RE_IndirectDiffuse )
  vec3 irradiance = lxLightOn(litAround, litTurn);
  #ifndef INSIDE
    irradiance += lxLamps(litAt, litFlat, litTurn);
  #endif
  #ifdef LEAF
    vec3 other = lxLightOn(litAround, -litTurn) * vec3(.85, .95, .5); // a leaf is thin: what falls on its other side comes through
    #ifdef FLAT
      other *= min(own_.w, 1.);
    #endif
    irradiance += other;
  #endif
#endif
#if defined( RE_IndirectSpecular )
  vec3 radiance = vec3(0.), clearcoatRadiance = vec3(0.);
#endif
`,th.lights_fragment_maps=`
#if defined( RE_IndirectDiffuse ) && defined( USE_LIGHTMAP )
  irradiance += texture2D(lightMap, vLightMapUv).rgb * lightMapIntensity;
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
  { vec3 r = (vec4(reflect(-geometryViewDir, geometryNormal), 0.) * viewMatrix).xyz; float seen = smoothstep(.22, .8, litAround.open.w * .5 + 1.5 * dot(litAround.open.xyz, r) + .12 * (1. - material.roughness));
    radiance += mix(litAround.back * max(.5 + 1.5 * dot(litAround.way, r), .1), getIBLRadiance(geometryViewDir, geometryNormal, material.roughness), seen); }
  #ifdef USE_CLEARCOAT
    clearcoatRadiance += getIBLRadiance(geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness);
  #endif
#endif`}for(let e of[`standard`,`physical`,`lambert`])Object.assign(X[e].uniforms,{uLxAll:{value:nm},uLxOpen:hm(mm.around.textures[0]),uLxBack:hm(mm.around.textures[1]),uLxWay:hm(mm.around.textures[2]),uLxLong:hm(mm.long.texture),uLxOver:hm(mm.over.texture),uLxLamps:hm(mm.lamps.texture)});var nh=`varying vec2 vUv; void main(){ vUv = uv; gl_Position = vec4(position.xy, 0., 1.); }`,rh=(e,t,n={})=>{let r=new cp(new C({uniforms:e,vertexShader:nh,fragmentShader:t,depthTest:!1,depthWrite:!1,blending:0,...n}));return fp.add(r),r};function ih(e,t,n){let r=e.autoClear;e.autoClear=!1,e.setRenderTarget(n),t.render(e),e.autoClear=r}function ah(e,t){let n=new tn,r=e.getRenderTarget(),i=t.map(([t,r])=>(e.setRenderTarget(r),e.compileAsync(new m(dp,t.material),n)));return e.setRenderTarget(r),Promise.all(i)}var oh=class{renderer;wide=[13,56,300];lead=[9,36,0];lights=[0,1,2].map(()=>new oe(0,0));right=new B;up=new B;to=new B;mid=[0,1,2].map(()=>new B);frame=0;age=0;was=-1;fresh=[!1,!1,!1];high;spread;join;other=new V(256,256,{type:lt,format:te,depthBuffer:!1,magFilter:j,minFilter:j});constructor(e,n){this.renderer=e;for(let[e,r]of this.lights.entries())r.castShadow=t.shade,r.shadow.mapSize.set(cm,cm),r.shadow.autoUpdate=!1,r.shadow.bias=r.shadow.normalBias=0,Object.assign(r.shadow.camera,{near:0,far:im}),r.shadow.camera.layers.enable(e===2?1:31),r.layers.enableAll(),n.add(r,r.target);this.high=rh({tDepth:{value:null}},`
      uniform sampler2D tDepth;
      void main(){ ivec2 p = ivec2(floor(gl_FragCoord.xy)) * ${cm/256}; float d = 1.; for (int j = 0; j < 4; j++) for (int i = 0; i < 4; i++) d = min(d, texelFetch(tDepth, p + ivec2(i, j) * ${cm/256/4}, 0).r); gl_FragColor = vec4(${am}. - d * ${im}., 0., 0., 1.); }`),this.spread=rh({tPic:{value:null},uWay:{value:new H},uCell:{value:1},uSoft:{value:0}},`
      uniform sampler2D tPic; uniform vec2 uWay; uniform float uCell, uSoft;
      void main(){ ivec2 p = ivec2(gl_FragCoord.xy); float own = texelFetch(tPic, p, 0).r, top = own;
        for (int i = 1; i < 8; i++) for (int s = -1; s <= 1; s += 2) { ivec2 q = clamp(p + ivec2(uWay) * i * s, ivec2(0), ivec2(255)); float h = texelFetch(tPic, q, 0).r; if ((h - own) * uSoft * 1.1 + uCell > float(i) * uCell) top = max(top, h); }
        gl_FragColor = vec4(top, 0., 0., 1.); }`),this.join=rh({tDepth:{value:null},tPic:{value:null},uFrom:{value:new H}},`
      uniform sampler2D tDepth, tPic; uniform vec2 uFrom;
      void main(){ ivec2 p = ivec2(gl_FragCoord.xy - uFrom); vec3 s = vec3(0.);
        for (int j = 0; j < ${cm/lm}; j++) for (int i = 0; i < ${cm/lm}; i++) { float d = texelFetch(tDepth, p * ${cm/lm} + ivec2(i, j), 0).r; if (d < 1.) { float h = clamp((${am}. - d * ${im}.) / 256., -1., 1.); s += vec3(1., h, h * h); } }
        gl_FragColor = vec4(s / ${((cm/lm)**2).toFixed(1)}, texture2D(tPic, (vec2(p) + .5) / ${lm}.).r); }`)}aim(e){this.to.copy(e),this.right.set(0,1,0).cross(e).normalize(),this.up.copy(e).cross(this.right),rm.set(Z.sun,e.x,e.y,e.z),rm.set(Z.right,this.right.x,this.right.y,this.right.z),rm.set(Z.up,this.up.x,this.up.y,this.up.z),this.age=1e9;for(let e of[0,1])rm.set(Z.over+e,0,0,0,0),this.fresh[e]=!1}follow(e,t,n,r=!1){let i=this.frame++,a=new B;for(let e of[0,1])this.fresh[e]&&this.look(e);this.age>1e8&&(r=!0);for(let[o,s]of this.lights.entries()){let c=this.wide[o],l=c*2/cm;a.copy(e).addScaledVector(t,this.lead[o]);let u=a.dot(this.right),d=a.dot(this.up),f=a.dot(this.to),p=this.mid[o];if(o===2){if(this.age++,!r&&!(Math.hypot(u-p.x,d-p.y)>c*.16&&this.age>12)&&!(n!==this.was&&this.age>45)&&this.age<420)continue;this.was=n,this.age=0}else if(o===1&&!r&&i%2&&Math.hypot(u-p.x,d-p.y)<c*.4)continue;p.set(Math.round(u/l)*l,Math.round(d/l)*l,f),s.target.position.set(0,0,0).addScaledVector(this.right,p.x).addScaledVector(this.up,p.y).addScaledVector(this.to,p.z),s.position.copy(s.target.position).addScaledVector(this.to,am);let m=s.shadow.camera;m.right!==c&&(Object.assign(m,{left:-c,right:c,top:c,bottom:-c}),m.updateProjectionMatrix()),s.shadow.needsUpdate=this.fresh[o]=!0,rm.set(Z.maps+o,p.x,p.y,p.z+am,c)}}look(e){let t=this.renderer,n=this.lights[e].shadow.map?.depthTexture,r=rm.all,i=(Z.maps+e)*4;if(!n||!this.raw(n,!0))return;let a=(e,n)=>ih(t,e,n),o=this.spread.material.uniforms,s=mm.over,c=e*lm,l=this.join.material.uniforms;this.high.material.uniforms.tDepth.value=n,a(this.high,this.other),o.uCell.value=r[i+3]*2/256,o.uSoft.value=r[Z.sun*4+3],o.tPic.value=this.other.texture,o.uWay.value.set(1,0),a(this.spread,this.last??=this.other.clone()),o.tPic.value=this.last.texture,o.uWay.value.set(0,1),a(this.spread,this.other),l.tDepth.value=n,l.tPic.value=this.other.texture,l.uFrom.value.set(c,0),s.viewport.set(c,0,lm,lm),a(this.join,s),this.raw(n,!1),t.setRenderTarget(null),rm.set(Z.over+e,r[i],r[i+1],r[i+2]-am,r[i+3]),this.fresh[e]=!1}last;raw(e,t){let n=this.renderer.getContext(),r=this.renderer.properties.get(e).__webglTexture;if(!r)return!1;this.renderer.state.bindTexture(n.TEXTURE_2D,r),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_COMPARE_MODE,t?n.NONE:n.COMPARE_REF_TO_TEXTURE);for(let e of[n.TEXTURE_MIN_FILTER,n.TEXTURE_MAG_FILTER])n.texParameteri(n.TEXTURE_2D,e,t?n.NEAREST:n.LINEAR);return!0}maps(){return this.lights.flatMap(e=>e.shadow.map?.depthTexture?[{map:e.shadow.map.depthTexture,matrix:e.shadow.matrix,box:[0,0,1,1]}]:[])}},sh=e?2048:4096,ch=e?512:1024,lh=32,uh=8,dh=40,fh=25,ph=`
uniform sampler2D uLxSky;
vec2 lxDomeAt(vec3 d) { return vec2(atan(d.z, d.x) * .15915494 + .5, sqrt(clamp(asin(clamp(d.y, 0., 1.)) * .63661977, 0., 1.))); }
/** The sky that something mirrors. r: unit direction. blur: 0 is a clean pane, 5 is damp ground. */
vec3 lxSkyAt(vec3 r, float blur) { return textureLod(uLxSky, lxDomeAt(r), blur).rgb; }`,mh=`
varying vec2 vUv; uniform vec3 uSun, uLight; uniform vec4 uAir, uCloud, uMore; uniform float uTime; uniform int uFine; uniform sampler2D uPhoto; uniform vec2 uTurn; // uAir: brightness, haze, pale, town; uCloud: cover, thickness, density, cirrus; uMore: glow, base height, softness

float h31(vec3 p) { p = fract(p * .1031); p += dot(p, p.zyx + 31.32); return fract((p.x + p.y) * p.z); }
float n3(vec3 p) { vec3 i = floor(p), f = fract(p); f *= f * (3. - 2. * f); return mix(mix(mix(h31(i), h31(i + vec3(1, 0, 0)), f.x), mix(h31(i + vec3(0, 1, 0)), h31(i + vec3(1, 1, 0)), f.x), f.y), mix(mix(h31(i + vec3(0, 0, 1)), h31(i + vec3(1, 0, 1)), f.x), mix(h31(i + vec3(0, 1, 1)), h31(i + vec3(1, 1, 1)), f.x), f.y), f.z); }
float f3(vec3 p, int n) { float a = .5, s = 0.; for (int i = 0; i < 6; i++) { if (i >= n) break; s += a * n3(p); p = p * 2.07 + 11.3; a *= .5; } return s; }
const float R = 6360e3, TOP = 6440e3;
/** Height over the ground t metres along d. The way over the middle of the earth would be too coarse for 32 bits. */
float highAt(float t, vec3 d) { return 80. + t * d.y + t * t * (1. - d.y * d.y) / (2. * R); }
float outOf(vec3 o, vec3 d, float r) { float b = dot(o, d), c = dot(o, o) - r * r, h = b * b - c; return h < 0. ? -1. : -b + sqrt(h); }
/** How much air, haze and ozone lies at a height. */
vec3 airAt(float h) { return vec3(exp(-h / 8000.), exp(-h / 1300.) * uAir.y, max(0., 1. - abs(h - 25000.) / 15000.)); }
const vec3 BLUE = vec3(5.8e-6, 13.5e-6, 33.1e-6), OZONE = vec3(.65e-6, 1.88e-6, .085e-6); const float DUST = 6e-6;
vec3 lost(vec3 a) { return exp(-(BLUE * a.x + DUST * 1.1 * a.y + OZONE * a.z)); }
vec3 toSun(vec3 p) {
  // The earth is in the way after sunset.
  float b = dot(p, uSun), c = dot(p, p) - R * R; if (b < 0. && b * b > c) return vec3(0.);
  float L = outOf(p, uSun, TOP) / 6.; vec3 a = vec3(0.); for (int i = 0; i < 6; i++) a += airAt(length(p + uSun * (float(i) + .5) * L) - R) * L; return lost(a);
}
float hg(float m, float g) { float k = 1. + g * g - 2. * g * m; return (1. - g * g) / (12.566 * k * sqrt(k)); }
vec3 air(vec3 d) {
  vec3 o = vec3(0., R + 80., 0.); float L = outOf(o, d, TOP), was = 0., m = dot(d, uSun); vec3 sum = vec3(0.), many = vec3(0.), a = vec3(0.);
  float ray = .0596831 * (1. + m * m), mie = mix(hg(m, .76), hg(m, -.1), .25);
  for (int i = 0; i < 18; i++) { // short steps near the ground, where most of the air is
    float t = L * pow((float(i) + 1.) / 18., 2.2), s = t - was; vec3 p = o + d * (was + s * .5), q = airAt(length(p) - R) * s; a += q * .5; vec3 sun = toSun(p), here = lost(a); a += q * .5; was = t;
    sum += here * sun * (BLUE * q.x * ray + DUST * q.y * mie); many += here * (sun + .02) * (BLUE * q.x + DUST * q.y) * .055; // light that is scattered more than once comes from everywhere
  }
  vec3 c = (sum + many) * uAir.x; return mix(c, vec3(dot(c, vec3(.3, .59, .11))), uAir.z);
}
/** How thick the cloud is at a point. h: height in the layer from 0 to 1. */
float cloud(vec3 p, float h, int detail) {
  vec3 w = p + vec3(uTime * 9., 0., uTime * 4.); float big = f3(vec3(w.xz / 5200., 3.7), 3) * 1.14, field = smoothstep(.25, .8, n3(vec3(w.xz / 21000., 9.1))) * .16;
  // Flat below, heaped above: the higher up, the more is needed to be cloud.
  float need = 1. - uCloud.x - field + h * h * .3 * (1. - uCloud.x * .6), d = big - need * .82; if (d < -.12) return 0.;
  d += (f3(w / vec3(900., 700., 900.) + 5., detail > 3 ? 4 : 3) - .47) * .5; if (d <= 0.) return 0.;
  if (detail > 3) { float puff = 1. - abs(2. * f3(w / 230. + 2., 4) * 1.07 - 1.); d -= puff * puff * .2 * (1. - smoothstep(.08, .4, d)); }
  return smoothstep(0., uMore.z, d) * smoothstep(0., .09, h) * (1. - smoothstep(.82, 1., h));
}
void main() {
  float up = vUv.y * vUv.y * 1.5707963, a = (vUv.x - .5) * 6.2831853; vec3 d = vec3(cos(a) * cos(up), sin(up), sin(a) * cos(up));
  if (uTurn.y > 0.) { gl_FragColor = vec4(texture2D(uPhoto, vec2(fract(vUv.x + uTurn.x), .5 + up / 3.14159265)).rgb * uTurn.y, 1.); return; }
  vec3 sky = air(d), o = vec3(0., R + 80., 0.); float m = dot(d, uSun), veil = 1.; vec3 c = sky, above = air(normalize(vec3(.2, 1., .1))) * 3.;
  // After sunset the sun still shines on whatever is high enough.
  float rise = degrees(asin(uSun.y)); vec3 high = mix(uLight, vec3(dot(uLight, vec3(.3, .59, .11))), .3) * uMore.x, sunny = high * smoothstep(-1.8, -.6, rise), iced = high * smoothstep(-4.8, -2.4, rise);
  // Ice clouds: long threads that the wind has drawn out.
  if (uCloud.w > 0. && up > .015) {
    float t = outOf(o, d, R + 9000.); vec2 p = (d * t).xz / 9000.; p = mat2(.82, .57, -.57, .82) * p; vec2 q = p + (vec2(f3(vec3(p * .7, 1.), 4), f3(vec3(p * .7, 8.), 4)) - .5) * .4;
    float thread = f3(vec3(q * vec2(.5, 4.2), 2.), 6) * .72 + f3(vec3(p * 5.5, 4.), 4) * .28, k = smoothstep(.5, .95, thread + .24 * f3(vec3(q * .33, 5.), 3) * 1.1) * smoothstep(.34, .62, f3(vec3(p * .28, 15.), 3) + .1) * uCloud.w;
    k *= .6 * smoothstep(.015, .16, up); c = mix(c, iced * (.13 + .5 * hg(m, .62)) + sky * .6, k); veil *= 1. - k * .75;
  }
  // The clouds below them, step by step from here to there.
  float t0 = outOf(o, d, R + uMore.y), t1 = outOf(o, d, R + uMore.y + uCloud.y);
  if (uCloud.x > 0. && t0 < 95000.) {
    int n = uFine > 0 ? 72 : 20; t1 = min(t1, t0 + uCloud.y * 9.); float s = (t1 - t0) / float(n), t = t0 + s * h31(vec3(gl_FragCoord.xy, 3.)), T = 1., deep = 0., weight = 0.; vec3 sum = vec3(0.);
    float lobe0 = mix(hg(m, .78), hg(m, -.2), .3), lobe1 = mix(hg(m, .5), hg(m, -.1), .4), lobe2 = .0796;
    for (int i = 0; i < 72; i++) {
      if (i >= n || T < .012) break;
      vec3 p = d * t; float h = clamp((highAt(t, d) - uMore.y) / uCloud.y, 0., 1.); p.y = h * uCloud.y; float k = cloud(p, h, uFine > 0 ? 4 : 3);
      if (k > .002) {
        float shade = 0., l = 70.; vec3 q = p;
        for (int j = 0; j < 6; j++) { q += uSun * l; float g = q.y / uCloud.y; if (g > 1. || (g < 0. && uSun.y < 0.)) break; shade += cloud(q, clamp(g, 0., 1.), 3) * l; l *= 1.75; }
        // Light that bounces around in the cloud gets deeper into it than light that comes straight from the sun.
        float o_ = shade * uCloud.z, sun = exp(-o_) * lobe0 + .55 * exp(-o_ * .28) * lobe1 + .55 * exp(-o_ * .09) * lobe2, take = 1. - exp(-k * uCloud.z * s);
        vec3 light = sunny * sun * 3.1 + above * (.07 + .17 * h) + uAir.w * vec3(1., .72, .46) * (1. - h) * .5 + sky * .12;
        sum += T * take * light; deep += T * take * t; weight += T * take; T *= 1. - take;
      }
      t += s;
    }
    if (weight > .001) { float far_ = exp(-pow(deep / weight / 42000., 1.3)); vec3 body = sum / weight; body = mix(vec3(dot(body, vec3(.3, .59, .11))), body, 1. - uAir.z * .6); float k = weight * smoothstep(.0, .03, up); c = mix(c, mix(sky, body, far_), k); veil *= pow(1. - k, 3.); }
  }
  c += uAir.w * vec3(1., .62, .34) * .22 * exp(-up * 7.);
  gl_FragColor = vec4(max(c, 0.), veil);
}`,hh=class{renderer;skies=[0,1].map(()=>new V(sh,ch,{type:lt,depthBuffer:!1,wrapS:b}));rough=new V(512,192,{internalFormat:`RGBA16F`,type:ce,depthBuffer:!1,wrapS:b});mirror=new V(1024,384,{type:lt,depthBuffer:!1,wrapS:b,generateMipmaps:!0,minFilter:_t});quad;copy;both;stale=0;u;now={value:this.skies[0].texture};next={value:this.skies[1].texture};mix={value:0};plain;ready=!1;first=!1;piece=-1;rest=0;fade=fh;clock=300;shown=0;constructor(e){if(this.renderer=e,sh>e.capabilities.maxTextureSize)for(let e of this.skies)e.setSize(sh/2,ch/2);this.u={uSun:{value:new B},uLight:{value:new u},uAir:{value:new U},uCloud:{value:new U},uMore:{value:new U},uTime:{value:0},uFine:{value:0},uPhoto:{value:null},uTurn:{value:new H}},this.quad=rh(this.u,mh),this.copy=rh({tPic:{value:this.rough.texture}},`varying vec2 vUv; uniform sampler2D tPic; void main(){ gl_FragColor = texture2D(tPic, vUv); }`),this.plain=rh({uTop:{value:new u},uLow:{value:new u}},`varying vec2 vUv; uniform vec3 uTop, uLow; void main(){ gl_FragColor = vec4(mix(uLow, uTop, 1. - pow(1. - sin(vUv.y * vUv.y * 1.5707963), 3.2)), 1.); }`),this.both=rh({tNow:this.now,tNext:this.next,uMix:this.mix},`varying vec2 vUv; uniform sampler2D tNow, tNext; uniform float uMix; void main(){ gl_FragColor = mix(texture2D(tNow, vUv), texture2D(tNext, vUv), uMix); }`),ah(e,[[this.quad,this.rough],[this.copy,this.skies[0]],[this.both,this.mirror]]).then(()=>{this.ready=!0})}photo(e,t=0,n=1){this.u.uPhoto.value=e,this.bearing=t,this.u.uTurn.value.y=e?n:0}bearing=0;set(e,t,n,r,i,a){let o=this.u,s=this.renderer,c=Math.hypot(e.x,e.z)||1,l=n.rise*Math.PI/180;o.uSun.value.set(e.x/c*Math.cos(l),Math.sin(l),e.z/c*Math.cos(l)),o.uLight.value.copy(t),o.uAir.value.set(n.sky,n.haze,n.pale,n.town),o.uCloud.value.set(n.cover,n.thick,n.dense,n.cirrus),o.uMore.value.set(n.glow,1100,n.soft,0),o.uTurn.value.x=(this.bearing-90)/360-Math.atan2(e.z,e.x)/(Math.PI*2),o.uFine.value=0,o.uTime.value=this.clock;let u=this.plain.material.uniforms;return u.uTop.value.copy(r),u.uLow.value.copy(i),ih(s,this.ready?this.quad:this.plain,this.rough),ih(s,this.copy,this.skies[this.shown]),this.first=!this.ready,this.piece=0,this.mix.value=0,this.rest=0,this.fade=.5,ih(s,this.both,this.mirror),this.look(a)}look(e=!0){let t=this.renderer,n=async n=>{let r=new Float32Array(2048),i=new u(0);e?await t.readRenderTargetPixelsAsync(this.rough,0,n,512,1,r):t.readRenderTargetPixels(this.rough,0,n,512,1,r);for(let e=0;e<r.length;e+=4)i.r+=r[e]/512,i.g+=r[e+1]/512,i.b+=r[e+2]/512;return i};return t.setRenderTarget(null),Promise.all([n(165),n(34)])}update(e){if(this.clock+=e,!this.ready)return null;if(this.piece>=0){let e=this.skies[1-this.shown],t=e.width/lh,n=e.height/uh;this.u.uFine.value=1,this.piece||(this.u.uTime.value=this.clock),e.scissorTest=!0;for(let r=this.fade<fh?8:1;r&&this.piece>=0;r--)e.scissor.set(this.piece%lh*t,Math.floor(this.piece/lh)*n,t,n),ih(this.renderer,this.quad,e),++this.piece===256&&(this.piece=-1);return e.scissorTest=!1,this.renderer.setRenderTarget(null),null}return this.rest>0?(this.rest-=e,this.rest<=0&&(this.piece=0),null):(this.mix.value=Math.min(1,this.mix.value+e/this.fade),((this.stale+=e)>this.fade/40||this.mix.value===1)&&(this.stale=0,ih(this.renderer,this.both,this.mirror),this.renderer.setRenderTarget(null)),this.mix.value<1||(this.shown=1-this.shown,this.now.value=this.skies[this.shown].texture,this.next.value=this.skies[1-this.shown].texture,this.mix.value=0,this.rest=dh,this.fade=fh,!this.first)?null:(this.first=!1,this.u.uFine.value=0,ih(this.renderer,this.quad,this.rough),this.look()))}},gh=[{name:`broadleaf`,kind:0,trunk:.024},{name:`conifer`,kind:1,trunk:.02},{name:`palm`,kind:2,trunk:.03},{name:`douglas fir`,kind:1,trunk:.02},{name:`red cedar`,kind:1,trunk:.028},{name:`hemlock`,kind:1,trunk:.018},{name:`pine`,kind:1,trunk:.024},{name:`spruce`,kind:1,trunk:.02},{name:`cedar`,kind:1,trunk:.03},{name:`cypress`,kind:1,trunk:.02},{name:`bigleaf maple`,kind:0,trunk:.03},{name:`maple`,kind:0,trunk:.028},{name:`red maple`,kind:0,trunk:.022},{name:`japanese maple`,kind:0,trunk:.025},{name:`plane`,kind:0,trunk:.028},{name:`cherry`,kind:0,trunk:.035},{name:`small blossom`,kind:0,trunk:.025},{name:`pear`,kind:0,trunk:.022},{name:`oak`,kind:0,trunk:.028},{name:`elm`,kind:0,trunk:.026},{name:`birch`,kind:0,trunk:.018},{name:`ash`,kind:0,trunk:.022},{name:`linden`,kind:0,trunk:.024},{name:`hornbeam`,kind:0,trunk:.02},{name:`sweetgum`,kind:0,trunk:.022},{name:`ginkgo`,kind:0,trunk:.02},{name:`poplar`,kind:0,trunk:.022},{name:`alder`,kind:0,trunk:.016},{name:`holly`,kind:0,trunk:.024},{name:`madrona`,kind:0,trunk:.026},{name:`willow`,kind:0,trunk:.04},{name:`chestnut`,kind:0,trunk:.032},{name:`shrub`,kind:0,trunk:.02}],_h=[[7,2.6],[12,2.85],[12.5,2.5],[12,2.4],[19,1.8],[10.5,3.2],[8.3,3.2],[10.9,.95]],eg=e=>gh.findIndex(t=>t.name===e),tg=(e,t,n)=>{let r=Math.sin(Math.floor(e/95)*127.1+Math.floor(t/95)*311.7+n*74.7)*43758.5453;return r-Math.floor(r)},ng=96,rg=4,ig=384,ag=11.25,og=typeof matchMedia<`u`&&matchMedia(`(pointer: coarse)`).matches,sg=og?0:9216,cg=new Uint16Array(sg*4),lg=new Float32Array(sg*4),ug=new Uint8Array(sg),dg=new Uint16Array(sg*4),fg=new Float32Array(dg.buffer);function pg(){let e=new Uint16Array(sg*40);return{head:new Uint8Array(sg*4),pixels:e,out:new Uint32Array(e.buffer)}}var mg=pg(),hg=pg(),gg=new w(mg.head,ng,ng,he,me),_g=new w(mg.pixels,ng,960,he,et);gg.source.dataReady=_g.source.dataReady=!1,gg.needsUpdate=_g.needsUpdate=!0;var e_=new U(0,0,0,0),t_=og?{}:{uGlass:{value:_g},uGlassHeads:{value:gg},uGlassBox:{value:e_}},n_=-1,r_;function i_(e,t,n,r,i,a){og||(t<0?(r_=void 0,n_=-1,e_.w=0):(!r_&&(n_!==t||Math.max(Math.abs(n-e_.x-ig/2),Math.abs(r-e_.y-ig/2))>=36)&&(r_=a_([...e],t,n,r,i)),r_?.next().done&&(r_=void 0),e_.w=n_<0?0:Math.min(a,e_.w+.05)))}function*a_(e,t,n,r,i){let a=Math.round(n/rg)*rg-ig/2,o=Math.round(r/rg)*rg-ig/2,s=Math.floor(i)-128,c=performance.now()+.15;cg.fill(0),lg.fill(1/0);let l=0;for(let t of e.sort((e,t)=>e.z-t.z||e.x-t.x)){let e=t.faces,n=t.x-a,r=t.z-o;if(!(!e||n>424||r>424||n+t.size<-40||r+t.size<-40)){for(let t=0;t<e.length&&l+12<=dg.length;t+=192)performance.now()>=c&&(yield,c=performance.now()+.15),l=d_(e,t,n,r,s,l);for(let e=0;e<t.trees.length&&l+4<=dg.length;e+=192)performance.now()>=c&&(yield,c=performance.now()+.15),l=f_(t,e,a,o,s,l)}}for(let e=0;e<cg.length;e+=1024)performance.now()>=c&&(yield,c=performance.now()+.15),m_(e);[mg,hg]=[hg,mg],gg.image.data=mg.head,_g.image.data=mg.pixels,gg.source.dataReady=_g.source.dataReady=!0,gg.needsUpdate=_g.needsUpdate=!0,e_.set(a,o,s,e_.w),n_=t}var o_=(e,t)=>Math.round((e-ig/2)*t)+32768,s_=(e,t)=>Math.min(65535,Math.max(0,Math.round((e-t)*64))),c_=Math.ceil(ag/2+rg/Math.SQRT2),l_=e=>Math.max(0,Math.floor((e-c_)/rg)),u_=e=>Math.min(95,Math.floor((e+c_)/rg));function d_(e,t,n,r,i,a){let o=Math.min(e.length,t+192);for(let s=t;s<o&&a+12<=dg.length;s+=12){let t=n+e[s],o=t+e[s+2];if(Math.min(t,o)>ig+c_||Math.max(t,o)<-c_)continue;let c=r+e[s+1],l=c+e[s+3],u=e[s+2],d=e[s+3],f=l_(Math.min(t,o)),p=u_(Math.max(t,o)),m=l_(Math.min(c,l)),h=u_(Math.max(c,l));if(f>p||m>h)continue;let g=1/(u*u+d*d),_=a/4+1,v=Math.min(t,c,o,l)<-64||Math.max(t,c,o,l)>=447,y=v?8:128,b=Math.round(Math.atan2(-u,d)*(16/Math.PI))&31;ug[_-1]=b+32*(v?7:Math.min(6,Math.max(1,Math.ceil((e[s+5]-i-128)/8)))),dg[a]=o_(t,y),dg[a+1]=o_(c,y),dg[a+2]=o_(o,y),dg[a+3]=o_(l,y),dg[a+4]=s_(e[s+4],i),dg[a+5]=s_(e[s+5],i);let x=Math.min(2047,e[s+11]);dg[a+6]=Math.round((e[s+5]-e[s+4])/e[s+6])|x<<8,dg[a+7]=s_(e[s+7],i),dg[a+8]=e[s+8],dg[a+9]=(e[s+8]>>>16)+(e[s+9]<<8)+(x>>8<<13),fg[a/2+5]=e[s+10];for(let e=m;e<=h;e++)for(let n=f;n<=p;n++){let r=(n+.5)*rg-t,i=(e+.5)*rg-c,a=Math.max(0,Math.min(1,(r*u+i*d)*g)),o=(r-u*a)**2+(i-d*a)**2,s=(e*ng+n)*4;if(o>c_*c_||o>=lg[s+2])continue;let l=s+2;for(;l>s&&o<lg[l-1];)lg[l]=lg[l-1],cg[l]=cg[l-1],l--;lg[l]=o,cg[l]=_}a+=12}return a}function f_(e,t,n,r,i,a){let{trees:o,forms:s}=e,c=Math.min(o.length,t+192);for(let e=t,l=t/6*4;e<c&&a+4<=dg.length;e+=6,l+=4){let t=o[e]-n,c=o[e+2]-r;if(t<-c_||c<-c_||t>ig+c_||c>ig+c_)continue;let u=_h[o[e+4]],d=s?s[l+1]:u[0]*o[e+3],f=s?s[l+2]:u[1]*o[e+3];if(d<3)continue;let p=a/4+1,m=Math.min(511,Math.round(f*16));ug[p-1]=Math.min(255,Math.max(1,Math.ceil((o[e+1]+d*1.16-i)/2))),dg[a]=o_(t,128),dg[a+1]=o_(c,128),dg[a+2]=Math.min(8191,Math.max(0,Math.round((o[e+1]-i)*8)))|m<<13,dg[a+3]=Math.min(1023,Math.round(d*10))*64+(m>>3);for(let e=l_(c);e<=u_(c);e++)for(let n=l_(t);n<=u_(t);n++){let r=((n+.5)*rg-t)**2+((e+.5)*rg-c)**2,i=(e*ng+n)*4+3;r>c_*c_||r>=lg[i]||(lg[i]=r,cg[i]=p)}a+=4}return a}var p_=new Uint32Array(dg.buffer);function m_(e){let{head:t,out:n}=hg,r=Math.min(e+1024,cg.length);for(let i=e;i<r;i++){let e=cg[i],r=i&3;if(t[i]=e?ug[e-1]:0,!e)continue;let a=(e-1)*2,o=(i-r>>1)+r*sg*2;n[o]=p_[a],n[o+1]=p_[a+1],r!==3&&(n[o+sg*8]=p_[a+2],n[o+sg*8+1]=p_[a+3],n[o+sg*14]=p_[a+4],n[o+sg*14+1]=p_[a+5])}}var h_=`
vec4 lxAcross(vec3 p, vec3 n, vec3 r);
// Sky alpha tells how much sun gets through the clouds.
vec3 openSky(vec3 r) {
  vec4 sky = textureLod(uLxSky, lxDomeAt(r), .6);
  return sky.rgb + uSunColour * sky.a * pow(max(dot(r, uSun), 0.), 1800.) * 18.;
}
// In the distance keep the broad light and roof angle from the lighting grid.
vec3 broad(vec3 p, vec3 r, float slope, float dist, vec3 sky) {
  vec3 n = r + (cameraPosition - p) / max(dist, .001);
  vec4 far_ = lxAcross(p, n / max(length(n), .001), r);
  vec3 town = mix(uLow * .105, far_.rgb, smoothstep(-.12, .02, slope));
  return mix(town, sky, smoothstep(far_.w - .06, far_.w + .06, slope));
}
`,g_=`${h_}
vec3 mirrored(vec3 r, float up, float dull) {
  vec3 p = cameraPosition + (vec4(-vViewPosition, 0.) * viewMatrix).xyz;
  return broad(p, r, r.y / max(length(r.xz), .001), length(vViewPosition), openSky(r));
}
`,__=og?g_:`${h_}
uniform highp usampler2D uGlass, uGlassHeads;
uniform vec4 uGlassBox;
float lxShaded(vec2 p);
uvec4 mirrorAt(ivec2 cell, int slot) { return texelFetch(uGlass, cell + ivec2(0, slot * ${ng}), 0); }

// A side is three texels: the line on the ground, the floors and the finish.
// Project onto that line in metres, then use the same bays and lit rooms as the wall itself.
vec3 opposite(vec3 hit, vec2 n, vec2 grid, vec4 coat, float high, float blur) {
  float style = mod(coat.y, 16.), seed = coat.z;
  if (style > 11.5) style = 0.;
  vec3 rgb = mod(floor(coat.x / vec3(65536., 256., 1.)), 256.) / 255.;
  float facing = max(dot(n, uSun.xz), 0.), sunny = facing > 0. ? facing * smoothstep(-1., 1., hit.y - lxShaded(hit.xz)) : 0.;
  vec3 light = (uTop + uLow) * (.16 + .14 * smoothstep(0., 26., high)) + uSunColour * sunny * 2.4;
  vec3 wall = rgb * rgb * light;
  if (style != 7. && style != 8.) {
    grid.x *= coat.w;
    vec2 cell = floor(grid), f = abs(fract(grid) - .5);
    float lit = h21(cell + seed * 91.), who = h21(cell * 1.7 + seed * 37. + 5.);
    bool shop = coat.y >= 16. && cell.y == 0., tower = style == 3.;
    vec2 size = shop ? vec2(.45, .32) : tower ? vec2(.47, .36) : style == 4. ? vec2(.5, .25) : style == 10. ? vec2(.4, .32) : vec2(.18 + .08 * fract(seed * 7.), .29);
    if (!shop && style == 5.) { f.y = abs(fract(grid.y) - .72); size = vec2(.2, .1); }
    vec2 pane = 1. - smoothstep(size - blur, size + blur, f);
    float glass = pane.x * pane.y * step(0., grid.y) * smoothstep(0., 1.4, high);
    if (!shop && ((style == 0. && lit > .74) || (style == 5. && lit > .35))) glass = 0.;
    if (tower) wall *= .52;
    vec3 window_ = mix(uLow, uTop, .55) * (.045 + .12 * who + .18 * smoothstep(4., 50., high)) * (tower ? rgb * 1.45 : vec3(1.));
    float on = shop ? 1. : step(style > 2.5 ? .58 : .66, lit * .98 + .01);
    vec3 warm = mix(vec3(1., .62, .3), vec3(.85, .92, 1.), step(.7, who) * step(2.5, style));
    wall = mix(wall, window_ + warm * on * uNight * (.06 + .16 * lit), glass);
  }
  return mix(uLow * .105, wall, smoothstep(-.2, 1., high));
}

// dull: small panes lose their picture this many times sooner than shop windows and towers.
vec3 mirrored(vec3 r, float up, float dull) {
  vec3 p = cameraPosition + (vec4(-vViewPosition, 0.) * viewMatrix).xyz;
  float flat_ = max(length(r.xz), .001), slope = r.y / flat_, dist = length(vViewPosition);
  vec2 d = r.xz / flat_, start = p.xz - uGlassBox.xy;
  // From farther away the search is shorter: nobody can make out there what is missing.
  const float most = ${(8*ag).toFixed(2)}, stride = ${ag};
  float reach = most * mix(1., .625, smoothstep(18., 45., dist)), local = uGlassBox.w * (1. - smoothstep(most * .47, most * .8, dist * dull)), best = reach, tree = reach, airy = 2.6, high = 0.;
  vec2 normal_ = vec2(0.), grid = vec2(0.); vec3 leaf = vec3(0.); ivec3 face = ivec3(-1); float bays = 0.;
  if (local > 0.) {
    // Allow a half sector of rounding on both the ray and the wall normal.
    int sector = int(floor(atan(r.z, r.x) * (16. / PI) + .5));
    float baseY = p.y - uGlassBox.z, rise = slope * stride, low = baseY + min(0., rise);
    vec2 across = vec2(d.y, -d.x);
    for (int i = 0; i < 8; i++, low += rise) {
      if (best <= stride * float(i)) break; // also at the end of the search
      float t = stride * (.5 + float(i));
      vec2 at = (start + t * d) / ${rg}.;
      if (any(lessThan(at, vec2(0.))) || any(greaterThanEqual(at, vec2(${ng}.)))) break;
      ivec2 cell = ivec2(at);
      ivec4 info = ivec4(texelFetch(uGlassHeads, cell, 0));
      ivec3 turn = (info.xyz - sector - 8) & 31;
      ivec3 bands = (info.xyz >> 5) * ivec3(lessThanEqual(turn, ivec3(16)));
      int limit = clamp(int(ceil((low - 128.) * .125)), 1, 6);
      if (info.w > 0 && (info.w == 255 || float(info.w) * 2. >= low) && (airy > .53 || tree > t - stride)) {
        uvec4 crown = mirrorAt(cell, 3); vec2 delta = vec2(crown.xy) / 128. - 64. - start;
        float along = dot(delta, d), h = float(crown.w >> 6) * .1;
        float radius = float(((crown.w & 63u) << 3) | (crown.z >> 13)) / 16.;
        vec2 q = vec2(dot(delta, across) / max(radius, .3), (baseY + slope * along - float(crown.z & 8191u) / 8.) / h);
        // Of two trees in a line the denser one counts here, or the nearer one if both are dense. The air beside a crown hides nothing.
        vec2 c = (q - vec2(0., .65)) * vec2(1., 2.65);
        float thin = (abs(q.x) < .075 && q.y < .65 && q.y > -.6 ? .53 : max(dot(c, c), .53)) + .79 * smoothstep(reach * .45, reach, along);
        if (along > .6 && along < best && (thin < airy || (thin == airy && along < tree))) { leaf = vec3(q, float(crown.x) / 128. - 64. + uGlassBox.x); tree = along; airy = thin; }
      }
      if (all(lessThan(bands, ivec3(limit)))) continue;
      for (int j = 0; j < 3; j++) {
        if (bands[j] < limit) continue;
        vec4 line = (vec4(mirrorAt(cell, j)) - 32768.) * (bands[j] == 7 ? 1. / 8. : 1. / 128.) + 192.;
        vec2 n = vec2(line.w - line.y, line.x - line.z), delta = line.xy - start;
        // Test both intervals before dividing. The determinant is negative on the front.
        float det = dot(d, n), tWall = dot(delta, n), along = dot(delta, across);
        if (det >= -.001 || tWall > 1.2 * det || tWall <= best * det || along > 0. || along < det) continue;
        vec4 floors = vec4(mirrorAt(cell, j + 4));
        vec2 meet = vec2(tWall, along) / det; float y = baseY + slope * meet.x;
        if (y > floors.y / 64. || y < floors.w / 64. - .6) continue;
        best = meet.x; face = ivec3(cell, j); normal_ = n; high = y - floors.w / 64.;
        bays = floor(floors.z / 256.);
        grid = vec2(meet.y, (y * 64. - floors.x) * mod(floors.z, 256.) / max(1., floors.y - floors.x));
      }
    }
  }
  float covered = 1. - smoothstep(reach * .76, reach, best);
  vec3 colour = vec3(0.), distant = vec3(0.);
  if (covered < 1. || local < 1.) {
    vec3 sky = openSky(r), road = uLow * .105, haze = mix(road, uLow * .42, smoothstep(-.14, .02, slope));
    colour = mix(haze, sky, smoothstep(-.01, .09, slope + smoothstep(8., 45., up) * .06));
    if (local < 1.) distant = broad(p, r, slope, dist, sky);
  }
  if (face.z >= 0) {
    vec3 hit = p + r * (best / flat_);
    uvec4 paint = mirrorAt(face.xy, face.z + 7);
    vec4 coat = vec4(float(paint.x + ((paint.y & 255u) << 16)), float((paint.y >> 8) & 31u), uintBitsToFloat(paint.z | (paint.w << 16)), bays + float(paint.y >> 13) * 256.);
    vec3 house = opposite(hit, normalize(normal_), grid, coat, high, .025 + .00065 * (dist + best));
    colour = mix(colour, house, covered);
  }
  if (tree < best) {
    vec2 q = (leaf.xy - vec2(0., .65)) * vec2(1., 2.65);
    float tufts = vnoise(q * 4. + leaf.z) * .6 + vnoise(q * 17. + leaf.z) * .4;
    float shade = 1. - smoothstep(.53, 1.32, dot(q, q) + .85 * (tufts - .5));
    float trunk = (1. - smoothstep(.025, .075, abs(q.x))) * step(leaf.y, .65);
    // On a hill the wall behind is drawn down to its lowest corner. Let the trunk go on to where the street begins in the picture.
    if (leaf.y < 0.) trunk *= step(-.6, leaf.y) * mix(smoothstep(-.02, 0., slope), smoothstep(-.2, 0., high), covered);
    vec3 green = mix(vec3(.075, .12, .047), vec3(.32, .12, .025), uFall * smoothstep(.6, .95, fract(leaf.z))) * (uLow + uSunColour * .6) * (.38 + tufts);
    colour = mix(colour, green, max(trunk, shade * .85) * (1. - smoothstep(reach * .45, reach, tree)));
  }
  return mix(distant, colour, local);
}
`,e1=new URL(`asphalt-c-BeOx0szR.webp`,import.meta.url).href,t1=new URL(`asphalt-n-Djv8KDvq.webp`,import.meta.url).href,n1=new URL(`brick-c-BDYOdmR7.webp`,import.meta.url).href,r1=new URL(`brick-n-CyAi8FPH.webp`,import.meta.url).href,i1=new URL(`concrete-c-BK8ZvIHC.webp`,import.meta.url).href,a1=new URL(`concrete-n-CX0JZq0M.webp`,import.meta.url).href,o1=new URL(`earth-c-C1MYd2hC.webp`,import.meta.url).href,s1=new URL(`earth-n-kMJmCYwm.webp`,import.meta.url).href,c1=new URL(`grass-c-BgkfYknQ.webp`,import.meta.url).href,l1=new URL(`grass-n-Bwb4IIwU.webp`,import.meta.url).href,u1=new URL(`gravel-c-c65UDDFc.webp`,import.meta.url).href,d1=new URL(`gravel-n-Car4_DiP.webp`,import.meta.url).href,f1=new URL(`leaves-c-BEN4KoJL.webp`,import.meta.url).href,p1=new URL(`leaves-n-BbhW_Mkw.webp`,import.meta.url).href,m1=new URL(`litter-c-SpyzIAHd.webp`,import.meta.url).href,h1=new URL(`litter-n-BrYGqo6I.webp`,import.meta.url).href,g1=new URL(`mulch-c-COvGk8ln.webp`,import.meta.url).href,_1=new URL(`mulch-n-B4BcsScc.webp`,import.meta.url).href,e0=new URL(`small-c-CS_Z14nV.webp`,import.meta.url).href,t0=new URL(`small-n-J4lGcyWF.webp`,import.meta.url).href,n0=new URL(`bark_platanus-c-MwBqF45o.webp`,import.meta.url).href,r0=new URL(`bark_platanus-n-B_9Js8Wv.webp`,import.meta.url).href,i0=new URL(`brick_wall_001-c-CRyeVs6f.webp`,import.meta.url).href,a0=new URL(`brick_wall_001-n-BrLJgvBe.webp`,import.meta.url).href,o0=new URL(`brick_wall_10-c-Ja2YR6ad.webp`,import.meta.url).href,s0=new URL(`brick_wall_10-n-CkO46OE1.webp`,import.meta.url).href,c0=new URL(`brushed_concrete_03-c-AImicIgk.webp`,import.meta.url).href,l0=new URL(`brushed_concrete_03-n-Di2qlIeP.webp`,import.meta.url).href,u0=new URL(`clay_plaster-c-CMRyVq4E.webp`,import.meta.url).href,d0=new URL(`clay_plaster-n-iDND922g.webp`,import.meta.url).href,f0=new URL(`clay_roof_tiles_02-c--0uIDSUk.webp`,import.meta.url).href,p0=new URL(`clay_roof_tiles_02-n-ByR1jvVq.webp`,import.meta.url).href,m0=new URL(`concrete_brick_wall_001-c-Drr80M4Q.webp`,import.meta.url).href,h0=new URL(`concrete_brick_wall_001-n-Bi8at5VS.webp`,import.meta.url).href,g0=new URL(`concrete_pavement-c-CQs2w_fh.webp`,import.meta.url).href,_0=new URL(`concrete_pavement-n-DVZirvSx.webp`,import.meta.url).href,ev=new URL(`exterior_wall_cladding_02-c-BOnSwWGj.webp`,import.meta.url).href,tv=new URL(`exterior_wall_cladding_02-n-DzvP7iWR.webp`,import.meta.url).href,nv=new URL(`grey_roof_tiles-c-CP__f_ih.webp`,import.meta.url).href,rv=new URL(`grey_roof_tiles-n-DyED0b4a.webp`,import.meta.url).href,iv=new URL(`red_brick_03-c-DD_uUYnA.webp`,import.meta.url).href,av=new URL(`red_brick_03-n-CLkAgATZ.webp`,import.meta.url).href,ov=new URL(`first-c-IjF9KdgZ.webp`,import.meta.url).href,sv=new URL(`first-n-CNgyhkN_.webp`,import.meta.url).href,cv=new Float32Array,lv=[`normal`,`color`,`uv`],uv=new WeakSet,dv=(...e)=>{for(let t of e)uv.add(t)};function fv(t){let n=t.buffer;if(e&&!uv.has(t)&&t.byteLength===n.byteLength)try{n.transfer?.(0)}catch{}}function pv(e,t){let n=t.version;e.onUpload(()=>{if(e.onUpload(()=>{}),t.version!==n)return;let{length:r}=e.array,i=e.array.constructor;e.array=cv,Object.defineProperty(e,"needsUpdate",{configurable:!0,set:()=>{delete e.needsUpdate,e.array=new i(r)}})})}function mv(e,t=!0){let n=new Map,r=e=>{if(!(e instanceof ie))return;let t=e.image;if(t.width*t.height<3e5)return;let r=n.get(t);r||(n.set(t,r=document.createElement(`canvas`)),r.width=t.width>>1,r.height=t.height>>1,r.getContext(`2d`).drawImage(t,0,0,r.width,r.height)),e.image=r,e.needsUpdate=!0};e.traverse(e=>{if(!(e instanceof m))return;let n=e.geometry,i=n.getAttribute(`position`);if(t&&i instanceof gt)for(let e of lv){let t=n.getAttribute(e);t instanceof gt&&pv(t,i)}for(let t of hv(e))r(t)});for(let e of n.keys())e.width=e.height=1}function hv(e){return(Array.isArray(e.material)?e.material:[e.material]).flatMap(e=>[e.map,...Object.values(e.uniforms??{}).map(e=>e.value)])}function gv(e,t){let n=new Map,r=t=>{if(!(t instanceof ie))return;let r=t.image;r.width*r.height>1e5&&n.set(r,n.get(r)!==!1&&e.properties.get(t).__version===t.version)};t.traverse(e=>{e instanceof m&&hv(e).forEach(r)});for(let[e,t]of n)t&&(e.width=e.height=1)}var _v=[``,``,`concrete_pavement`,`brushed_concrete_03`,`brick_wall_001`,`brick_wall_10`,`red_brick_03`,`concrete_brick_wall_001`,`clay_plaster`,``,``,`grey_roof_tiles`,`clay_roof_tiles_02`,`bark_platanus`,`exterior_wall_cladding_02`],ey=[`asphalt`,`concrete`,`brick`,`grass`,`earth`,`leaves`,`gravel`,`litter`,`mulch`],ty=Object.assign({"../assets/ground/asphalt-c.webp":e1,"../assets/ground/asphalt-n.webp":t1,"../assets/ground/brick-c.webp":n1,"../assets/ground/brick-n.webp":r1,"../assets/ground/concrete-c.webp":i1,"../assets/ground/concrete-n.webp":a1,"../assets/ground/earth-c.webp":o1,"../assets/ground/earth-n.webp":s1,"../assets/ground/grass-c.webp":c1,"../assets/ground/grass-n.webp":l1,"../assets/ground/gravel-c.webp":u1,"../assets/ground/gravel-n.webp":d1,"../assets/ground/leaves-c.webp":f1,"../assets/ground/leaves-n.webp":p1,"../assets/ground/litter-c.webp":m1,"../assets/ground/litter-n.webp":h1,"../assets/ground/mulch-c.webp":g1,"../assets/ground/mulch-n.webp":_1,"../assets/ground/small-c.webp":e0,"../assets/ground/small-n.webp":t0,"../assets/mat/bark_platanus-c.webp":n0,"../assets/mat/bark_platanus-n.webp":r0,"../assets/mat/brick_wall_001-c.webp":i0,"../assets/mat/brick_wall_001-n.webp":a0,"../assets/mat/brick_wall_10-c.webp":o0,"../assets/mat/brick_wall_10-n.webp":s0,"../assets/mat/brushed_concrete_03-c.webp":c0,"../assets/mat/brushed_concrete_03-n.webp":l0,"../assets/mat/clay_plaster-c.webp":u0,"../assets/mat/clay_plaster-n.webp":d0,"../assets/mat/clay_roof_tiles_02-c.webp":f0,"../assets/mat/clay_roof_tiles_02-n.webp":p0,"../assets/mat/concrete_brick_wall_001-c.webp":m0,"../assets/mat/concrete_brick_wall_001-n.webp":h0,"../assets/mat/concrete_pavement-c.webp":g0,"../assets/mat/concrete_pavement-n.webp":_0,"../assets/mat/exterior_wall_cladding_02-c.webp":ev,"../assets/mat/exterior_wall_cladding_02-n.webp":tv,"../assets/mat/grey_roof_tiles-c.webp":nv,"../assets/mat/grey_roof_tiles-n.webp":rv,"../assets/mat/red_brick_03-c.webp":iv,"../assets/mat/red_brick_03-n.webp":av}),ny=_v.length;function ry(e,t,n){let i=new y(t,e,e,t.length/e/e/4);return i.format=r,i.wrapS=i.wrapT=b,i.magFilter=de,i.minFilter=_t,i.generateMipmaps=!0,i.anisotropy=8,n&&(i.colorSpace=L),i.needsUpdate=!0,i}var iy=(e,t=ny)=>new Uint8Array(Array.from({length:t},()=>e).flat()),ay={uMatC:{value:ry(1,iy([188,188,188,255]),!0)},uMatN:{value:ry(1,iy([128,128,225,255]),!1)},uMean:{value:Array.from({length:ny},()=>new B(.503,.503,.503))}},oy={uSoilC:{value:ry(1,iy([188,188,188,255],ey.length),!0)},uSoilN:{value:ry(1,iy([128,128,225,0],ey.length),!1)},uSoilMean:{value:Array.from({length:ey.length},()=>new B(.503,.503,.503))},uFine:{value:1},uBlades:{value:0}},sy={c:ay.uMatC,n:ay.uMatN,mean:ay.uMean},cy={c:oy.uSoilC,n:oy.uSoilN,mean:oy.uSoilMean},ly=e=>new URL(e,location.href).href,uy;function dy(e){uy?.(e)}var fy=[];function py(t,n,r){let i=n.sheet??n.urls.length;return new Promise((a,o)=>{let{size:s}=n;if(r!==my||s<t.c.value.image.width)return a();let c=fy.pop()??new Worker(new URL(new URL(`textures-CgdDMWIu.js`,import.meta.url).href,``+import.meta.url),{type:`module`}),l=new Uint8Array(s*s*4*i),u=new Uint8Array(s*s*4*i),d=[],f=i,p=setTimeout(()=>m(`worker timed out`),n.sheet&&!e?5e3:6e4);function m(e){clearTimeout(p),c.terminate(),o(Error(e))}c.onerror=e=>m(e.message||`worker`),c.onmessage=({data:o})=>{if(`error`in o)return m(o.error);if(l.set(o.colour,o.layer*s*s*4),u.set(o.bumps,o.layer*s*s*4),d[o.layer]=new B(...o.mean),--f)return;if(clearTimeout(p),r===my&&fy.length<2&&!e?function(e){e.onmessage=e.onerror=null,fy.push(e),setTimeout(()=>{let t=fy.indexOf(e);t>=0&&(fy.splice(t,1),e.terminate())},15e3)}(c):c.terminate(),r!==my||s<t.c.value.image.width)return a();if(n.at!==void 0){if(s===t.c.value.image.width){for(let[e,r]of[[t.c.value,l],[t.n.value,u]])e.image.data.set(r,n.at*r.length),e.addLayerUpdate(n.at),e.needsUpdate=!0;t.mean.value[n.at]=d[0]}return a()}let h=ry(s,l,!0),g=ry(s,u,!1),_=()=>{t.c.value.dispose(),t.n.value.dispose(),t.c.value=h,t.n.value=g,t.mean.value=d,a()},v=t=>{if(!e)return;let n=t.image;fv(n.data),n.data=new Uint8Array(4)};if(n.sheet)return e&&(h.onUpdate=g.onUpdate=v),_();let y=0;uy=e=>{let t=y<i?h:g,n=Math.min(y+4,y<i?i:2*i);for(;y<n;)t.addLayerUpdate(y++%i);t.needsUpdate=!0,e.initTexture(t),y===2*i&&(uy=void 0,v(h),v(g),_())}},c.postMessage(n)})}var my=0,hy=null,gy=null,_y=null,e2=(e,t)=>t.map(t=>[`${t}-c`,`${t}-n`].map(n=>t&&ly(ty[`../assets/${e}/${n}.webp`]))),t2=new Set(e?[]:[2,11,12,13]);function n2(...e){let n=my;for(let r of e)t2.delete(r)&&_y?.then(()=>py(sy,{size:t.wall,urls:e2(`mat`,[_v[r]]),at:r},n)).catch(e=>console.warn(`sharp material`,e))}function r2(n=!1){n&&(my++,hy=gy=_y=null,uy=void 0);let r=my;oy.uFine.value=t.ground<1024?0:1,hy??=Promise.all([py(sy,{size:256,sheet:ny,urls:[[ly(ov),ly(sv)]]},r),py(cy,{size:256,sheet:ey.length,high:!0,urls:e2(`ground`,[`small`])},r)]).then(()=>void 0,e=>{console.warn(`materials`,e),r===my&&(hy=null)});let i=async()=>{let e=!1,n=t=>{console.warn(`sharp materials`,t),e=!0};await py(cy,{size:t.ground,high:!0,urls:e2(`ground`,ey)},r).catch(n),r===my&&(await(_y=py(sy,{size:t.wall,urls:e2(`mat`,_v).map((e,t)=>t2.has(t)?[`${ly(ov)}#${t}`,`${ly(sv)}#${t}`]:e)},r)).catch(n),e&&r===my&&(gy=null))};return gy??=uf.then(()=>e?new Promise(e=>setTimeout(e,15e3)).then(()=>pf(i)):i()),hy}var i2=`
  float part = byte_ - 192.;
  if (part > 2. && part < 9.) {
    bool stands = part > 4.; vec3 up_ = normalize(vNormal) * mat3(viewMatrix); float ny = up_.y, u = vGrid.x, v = vGrid.y; vec2 b = upright > .5 ? vec2(u, vSpot.y) : at;
    if (close_) { Soil q = soil(CONCRETE, b); s.rel = pow(q.rel, vec3(1.3)); s.n = q.n; }
    float moss = clamp((c.g - max(c.r, c.b)) * 14. + .35, 0., 1.), cloud = vnoise(b * .23 + 5.) * .6 + vnoise(b * .9 + 11.) * .4;
    c *= mix(vec3(1.), s.rel, .8) * (.72 + .46 * cloud); slope = s.n * .7; sRough = .93;
    // Where the boards of the mould met, and the holes of the bolts that held them.
    vec2 g = vec2(.5 - abs(fract(u / 2.44) - .5), .5 - abs(fract((upright > .5 ? vSpot.y : v) / 1.22) - .5)) * vec2(2.44, 1.22);
    if (upright > .5) {
      float seam = 1. - smoothstep(.004, .012 + pp.x, g.x); c *= 1. - .34 * fine * seam;
      vec2 h = abs(fract(vec2(u / 1.22, vSpot.y / .61) + .5) - .5) * vec2(1.22, .61); c *= 1. - .5 * fine * (stands ? 1. : .4) * (1. - smoothstep(.013, .022 + pp.x, length(h)));
      // Rain runs down it in the same places for years.
      float lane_ = vnoise(vec2(u * 1.7, 3.)) * .55 + vnoise(vec2(u * 6.1, 9.)) * .3 + vnoise(vec2(u * 17., 15.)) * .15, wander = vnoise(vec2(u * 3., vSpot.y * .5)) * .12;
      float run = smoothstep(.46, .74, lane_ + wander);
      if (stands) {
        c *= 1. - .42 * run * (.55 + .45 * vnoise(vec2(u * 2.3, vSpot.y * .35)));
        float foot = v + (vnoise(vec2(u * 1.3, 1.)) - .5) * .9; c *= mix(.5, 1., smoothstep(-.1, .95, foot));
        c = mix(c, vec3(.045, .06, .02) * (.7 + .6 * s.r), moss * (1. - smoothstep(.0, .7, foot + run * -.3)) * .75);
      } else {
        float under = step(2.9, v); c *= mix(1. - .62 * run * exp(-v * .75) - .3 * (1. - smoothstep(.0, .1, v)), .5 + .2 * (1. - run), under);
        // A drain every nine metres, and the long dark beard below it.
        float q = abs(mod(u + 2., 9.) - 4.5), beard = (1. - smoothstep(.03, .2 + v * .12, q)) * smoothstep(.55, .75, v) * (1. - under); c *= 1. - .6 * beard;
        c = mix(c, vec3(.05, .068, .022), moss * (1. - smoothstep(.02, .16 + .3 * run, v)) * .6 * (1. - under));
      }
      if (part > 7.) { // ivy, red in places by October
        float reach_ = vnoise(vec2(u * .17, 7.)) * .7 + vnoise(b * .8) * .3 - .1 * v / 4., on_ = smoothstep(.36, .44, reach_ + (vnoise(b * 6.) - .5) * .12); vec2 i = floor(b * 9.), f = fract(b * 9.) - .5; float r = h21(i), far_ = smoothstep(.02, .06, pp.x);
        float leaf = mix((1. - smoothstep(.2, .62, length(f + (vec2(r, h21(i + 3.)) - .5) * .4))), .5, far_); vec3 ivy = mix(vec3(.022, .042, .012), vec3(.06, .085, .022), mix(r, .5, far_)); ivy = mix(ivy, vec3(.19, .03, .018) * (.6 + .8 * r), smoothstep(.55, .7, vnoise(b * .3 + 20.)) * uFall * .8);
        c = mix(c, ivy * (.35 + .95 * leaf), on_); slope = mix(slope, f * leaf * .7 * (1. - far_), on_); sRough = mix(sRough, .62, on_);
      }
      // A roller leaves slightly uneven ends. The cast texture and bolt holes still show through.
      if (part == 5. && dist < 90.) {
        vec2 q = vec2(mod(u, 10.) - 5., v - 1.12);
        float roll = h21(vec2(floor(u * 4.5), sign(q.y))), size_ = h21(vec2(floor(u * .1), 8.));
        vec2 edge = vec2(.72 + .32 * size_, .45 + .14 * size_ + .06 * roll) - abs(q);
        float fade = .006 + max(pp.x, pp.y), paint = smoothstep(-fade, fade, min(edge.x, edge.y) + .02 * (vnoise(b * 55.) - .5));
        c = mix(c, c * vec3(.68, .7, .73) + .024, paint * (1. - smoothstep(55., 90., dist)));
      }
    } else if (ny < 0.) { // the underside: never washed, sooty, white where water has come through
      // The light from below is that of open land, half of it in the sun. Below a deck the ground lies in the shade, so the sun's colour is taken out again.
      vec3 back_ = uLxAll[${Z.ground}].rgb + 1e-5; c = mix(c, vec3(dot(c, vec3(.3, .59, .11))), .6) * mix(vec3(1.), dot(back_, vec3(.3, .59, .11)) / back_, .75); c *= (.5 + .14 * cloud) * (1. - .3 * (1. - smoothstep(.01, .03 + pp.x, g.x))); float leak = smoothstep(.62, .8, vnoise(at * .7 + 21.) * .6 + vnoise(at * 3.) * .4); c = mix(c, vec3(.32, .31, .28), leak * .3);
    } else if (stands) { // the top of a float or a footing
      c *= .7 + .3 * cloud; c = mix(c, vec3(.06, .075, .03), moss * smoothstep(.5, .7, vnoise(at * 1.3)) * .6);
    } else { // a roadway of concrete slabs: joints across it, rubber and oil in the middle of each lane, tar in the cracks
      vec2 e = vec2(.5 - abs(fract(u / 4.6) - .5), .5 - abs(fract(v / 3.4 + .5) - .5)) * vec2(4.6, 3.4); float slab_ = h21(vec2(floor(u / 4.6), floor(v / 3.4 + .5))), way_ = abs(fract(v / 3.4) - .5) * 3.4;
      c *= (.8 + .24 * slab_) * (1. - .22 * (1. - smoothstep(.15, .75, abs(way_ - 1.7) )) ) * (1. - .16 * smoothstep(.45, .7, vnoise(vec2(u * .05, v * 2.))));
      c *= 1. - .5 * fine * (1. - smoothstep(.006, .02 + pp.x, e.x)) - .35 * fine * (1. - smoothstep(.006, .02 + pp.y, e.y));
      c *= 1. - .1 * fine * smoothstep(.3, .5, abs(fract(u * 26.) - .5)) * (1. - smoothstep(8., 20., dist)); // grooves
      float gap_ = abs(mod(u, 32.) - 16.); c = mix(c, vec3(.028), (1. - smoothstep(.05, .07 + pp.x, gap_)) * .92); c = mix(c, vec3(.17, .165, .155), (smoothstep(.07, .08, gap_) - smoothstep(.2, .21 + pp.x, gap_)) * .5);
      float crack = abs(vnoise(vec2(u * .05, v * .7) + 40.) - .5) * .8; c *= 1. - .55 * fine * (1. - smoothstep(.002, .008, crack)) * step(.6, vnoise(at * .06 + 8.));
      slope *= .7; float pool = smoothstep(.56, .68, vnoise(at * .23 + 40.) * .75 + vnoise(at * 1.1) * .25) * gWet; sRough = mix(.9, mix(.4, .05, pool), gWet); slope *= 1. - .9 * pool;
    }
    c *= mix(1., ny > .5 ? .6 : .8, gWet);
  } else`,a2=`
  if (abs(vTint.a * 255. - 180.) < 2.) {
    vec2 g = vGrid, e = fwidth(g) * .7 + 1e-4; vec2 d = abs(fract(vec2(g.x + g.y, g.x - g.y) / .075) - .5) * .053; float wire = 1. - smoothstep(.0022 - e.x * .5, .0022 + e.x, min(d.x, d.y)), post_ = abs(fract(g.x / 3.) - .5) * 3.;
    float frame = max(1. - smoothstep(.025 - e.x, .025 + e.x, post_), 1. - smoothstep(.02 - e.y, .02 + e.y, min(abs(g.y - .06), abs(g.y - 1.94)))), far_ = smoothstep(.012, .04, e.x);
    diffuseColor = vec4(mix(vec3(.2, .21, .21), vec3(.13, .135, .135), frame), max(mix(wire, .2, far_), frame)); sRough = .55; sMetal = .4; slope = vec2(0.);
  }
`,o2=`
uniform highp sampler2D tMark; uniform sampler2D tWas; uniform mat4 uPast; uniform float uSteps, uBase;
float deep(vec2 uv) { return texelFetch(tDepth, clamp(ivec2(uv * uIn), ivec2(0), ivec2(uIn) - 1), 0).x; }
vec4 mirror_(vec2 at, vec3 p, vec4 m, vec3 luck) {
  const vec4 NONE = vec4(0., 0., 0., 1.); vec3 way = normalize(p); float z0 = -p.z, rough = floor(m.w) / 8. * .6;
  // A rough surface throws the light back in many directions. Each point takes one of them, another in each frame.
  vec2 lean = m.xy; { float a = luck.x * 6.283185, k = luck.y; lean += vec2(cos(a), sin(a)) * rough * rough * min(sqrt(k / (1.02 - k)), 1.6); }
  vec3 n = vec3(lean.x, sqrt(max(1. - dot(lean, lean), .01)), lean.y), eye = mat3(uTurn) * way, back = reflect(eye, n); back.y = max(back.y, .015); vec3 r = normalize(back) * mat3(uTurn); if (r.z > -.04) return NONE;

  // On the screen the way back is a straight line to the point that it would reach far away. One over the depth falls evenly along it.
  vec2 end = r.xy / (-r.z * uLens.xy) * .5 + .5, go = end - at, out_ = mix(-at, 1. - at, step(0., go)) / (go + (step(0., go) * 2. - 1.) * 1e-6); float most = min(1., min(out_.x, out_.y)), f0 = 0., f1 = 0., z1 = z0; bool hit = false;
  for (int i = 0; i < 24; i++) {
    if (float(i) >= uSteps) break;
    f1 = most * (float(i) + luck.z) / uSteps; float z = z0 / max(1. - f1, 1e-4), there = away(deep(at + go * f1)), over = z - there;
    if (over > .02 + z * .001 && over < (z - z1) * 1.3 + .3 + there * .03) { hit = true; break; }
    f0 = f1; z1 = z;
  }
  vec2 uv = end;
  if (hit) {
    for (int i = 0; i < 5; i++) { float f = (f0 + f1) * .5; if (z0 / (1. - f) > away(deep(at + go * f)) + .01) f1 = f; else f0 = f; }
    uv = at + go * f1;
  } else if (most < 1. || away(deep(end)) < z1) return NONE;
  float d = deep(uv), sure = smoothstep(0., .12, uv.x) * (1. - smoothstep(.88, 1., uv.x)) * (1. - smoothstep(.86, 1., uv.y));
  vec4 q = uPast * vec4(place(uv, min(d, .999999)), 1.); vec2 was = q.xy / q.w * .5 + .5; if (any(lessThan(was, vec2(0.))) || any(greaterThan(was, vec2(1.)))) return NONE;
  return vec4(min(textureLod(tWas, was, 0.).rgb, mix(16., 5., smoothstep(0., .3, rough)) / uBase) * sure, 1. + sure);
}`,s2=`
uniform highp sampler2D tMark; uniform sampler2D tMirror;
vec3 shine(vec3 c, vec4 m, ivec2 p, float d, vec2 slope, float metres, vec3 dir, out vec3 more) {
  float rough = floor(m.w) / 8., much = fract(m.w), own = m.z / .49; vec4 sum = vec4(0.); float all = 1e-4; ivec2 end = textureSize(tMirror, 0) - 1;
  for (int j = -2; j <= 1; j++) for (int i = -2; i <= 1; i++) {
    ivec2 h = clamp((p - uOdd) / 2 + ivec2(i, j) + ((p - uOdd) & 1), ivec2(0), end), q = whole_(h); vec4 s = texelFetch(tMirror, h, 0); if (s.a < .5) continue; s.a -= 1.; vec2 o = vec2(q - p);
    // Single bright points count less, or they would sparkle.
    float w = exp(-dot(o, o) * mix(.55, .02, min(rough * 6., 1.)) - abs(texelFetch(tDepth, q, 0).x - d - dot(slope, o)) * metres * 9.) / (1. + rough * 3. * dot(s.rgb, vec3(.3, .59, .11))); sum += s * w; all += w;
  }
  sum /= all; more = sum.rgb * much;
  // What the surface was drawn with, sky or houses, has to go. How bright that was is known, but not its colour, so red, green and blue go down alike. Taking away the blue of the sky where it was a brown house left yellow, and then red.
  return c * max(1. - own / max(1. - own, .02) * sum.a / max(dot(c, vec3(.3, .59, .11)), 1e-4), .08);
}`,c2={MIRROR:`grey(radiance), grey(reflectedLight.indirectSpecular)`},l2=`
#define TARMAC 0
#define CONCRETE 1
#define PAVERS 2
#define TURF 3
#define EARTH 4
#define LEAVES 5
#define SHINGLE_ 6
#define LITTER 7
#define CHIPS 8
uniform sampler2DArray uSoilC, uSoilN; uniform vec3 uSoilMean[9]; uniform float uFine, uBlades, uBaseWet;
/** How many metres a scan is wide. */
const float SPAN[9] = float[9](2., 3., 2., 1.4, 2.35, 2.14, 2.17, 2.3, 2.1);
struct Soil { vec3 rel; vec2 n; float r; float h; };
// What every function here needs to know about the point: the way to the eye, straight up from the ground, how far at moves to the next pixel, the distance. sShade: how much sun small bumps leave.
// gLean: how far whatever stands upright here leans the light towards the sun.
// gTurn: cosine and sine of the angle by which m is turned against the world.
vec3 gEye, gUp; vec2 gX, gY, gTurn = vec2(1., 0.); float gFar, sShade = 1., gLean = 0.;
vec2 along_(vec2 v) { return vec2(v.x * gTurn.x - v.y * gTurn.y, v.x * gTurn.y + v.y * gTurn.x); }
vec2 spin(vec2 p, float a) { float s = sin(a), c = cos(a); return vec2(p.x * c - p.y * s, p.x * s + p.y * c); }
/** One copy of a scan, turned and shifted by its number. */
vec3 copy_(int l, vec2 m, float i, out vec2 x, out vec2 y) {
  float a = i * 2.4; vec2 p = spin(m, a) / SPAN[l] + fract(vec2(.37, .71) * i), k = vec2(1., -1.); x = spin(gX, a) / SPAN[l] * k; y = spin(gY, a) / SPAN[l] * k; return vec3(p * k, float(l));
}
float high_(int l, vec2 m, float i) { vec2 x, y; vec3 uv = copy_(l, m, i, x, y); return textureGrad(uSoilN, uv, x, y).a; }
Soil one_(int l, vec2 m, float i) {
  vec2 x, y; vec3 uv = copy_(l, m, i, x, y); vec4 n = textureGrad(uSoilN, uv, x, y); return Soil(textureGrad(uSoilC, uv, x, y).rgb / uSoilMean[l], spin(n.xy * 2. - 1., -i * 2.4), n.z, n.a);
}
float copies_(int l, vec2 m) { return l == PAVERS ? 0. : vnoise(m * (.45 / SPAN[l]) + float(l) * 7.) * 9.; }
/** A scan that never repeats: everywhere lie two of many copies, and what stands out of one covers what lies low in the other. */
Soil soil(int l, vec2 m) {
  float k = copies_(l, m), i = floor(k), f = k - i; Soil a = one_(l, m, f > .84 ? i + 1. : i);
  if (f < .16 || f > .84) return a;
  Soil b = one_(l, m, i + 1.); f = smoothstep(.42, .58, f + (b.h - a.h) * .25); return Soil(mix(a.rel, b.rel, f), mix(a.n, b.n, f), mix(a.r, b.r, f), mix(a.h, b.h, f));
}
/** The same close to the eye, with heights deep metres apart: the line of sight is followed down to where it meets the ground, and from there towards the sun. */
Soil sunk_(int l, vec2 m, float deep) {
  float near_ = uFine * (1. - smoothstep(7., 13., gFar));
  if (near_ > 0.) {
    float k = copies_(l, m), i = floor(k + .5), up = max(dot(gEye, gUp), .1), t = 0., h = 0., t0 = 0., h0 = 1.; vec2 go = -along_((gEye - gUp * dot(gEye, gUp)).xz) / up * deep * near_;
    for (int j = 0; j < 7; j++) { t = float(j) / 6.; h = high_(l, m + go * t, i); if (h >= 1. - t) break; t0 = t; h0 = h; }
    float a = 1. - t0 - h0, b = h - 1. + t; m += go * mix(t0, t, clamp(a / (a + b + 1e-4), 0., 1.));
    float rise = max(uSun.y, .06) / max(length(uSun.xz), .05), far_ = min(deep / rise, .16), dark = 0.; vec2 to = along_(normalize(uSun.xz + 1e-4)); h = high_(l, m, i);
    for (int j = 1; j < 5; j++) { float q = far_ * float(j) * .25; dark = max(dark, (high_(l, m + to * q, i) - h) * deep - q * rise); }
    sShade *= 1. - .85 * near_ * smoothstep(0., deep * .3, dark);
  }
  return soil(l, m);
}
/** A line on the ground, d metres from its middle and w wide to each side. e: half a pixel. What is thinner than that grows pale instead of flickering. */
float ink(float d, float w, float e) { return (1. - smoothstep(w - e, w + e, abs(d))) * min(1., w / e); }
/** How far a crack strays from its way after x metres. */
float stray(float x, float s) { return (vnoise(vec2(x * .23, s)) - .5) * .7 + (vnoise(vec2(x * 1.3, s + 9.)) - .5) * .16 + (vnoise(vec2(x * 6., s + 5.)) - .5) * .035; }
/** How level the ground is: 1 where water stands, 0 where it runs off. gPool: how much of a mirror the place is. gStream: how much water covers the kerbside. */
float gWet, gLevel = 1., gPool = 0., gStream = 0., gReflection = 1.;
/** Rain an hour ago. hold: how well the place keeps water, 0 to 1. x: a damp film, y: water that stands. */
vec2 rain(float wet, float hold) {
  if (gWet < .01) return vec2(0.);
  float l = hold * .55 + wet, dry = 1. - gWet * 1.35, deep = .93 - gWet * .5;
  float off = smoothstep(18., 80., gFar); // far away a pool is a thin bright line at most, and its edge is lost
  return vec2(smoothstep(dry - .13, dry + .13, l), smoothstep(deep - .03, deep + .05 + .12 * off, l) * smoothstep(0., .4, gLevel) * (1. - .5 * off));
}
/** Where the street has sunk beside the kerb. */
float pool(vec2 at) { return gLevel * smoothstep(.44, .6, vnoise(at * .12 + 9.) * .8 + .2 * vnoise(at * .9)); }
/** Water darkens what soaks it up, and smooths it. */
void soak(vec2 w, float dark, inout vec3 c, inout vec2 slope, inout float rough) { c *= mix(1., dark, w.x) * mix(1., .72, w.y); slope *= 1. - .94 * w.y; rough = mix(mix(rough, .42, w.x * .85), .04, w.y); }
`,u2=`
uniform vec2 uRunoff;
// One strand of noise at each corner. Turn about those corners, not the
// origin, so the threads stay together where the slope changes.
vec4 strands_(vec4 p) {
  vec4 f = fract(p), a = fract(floor(p) * .1031), b = fract((floor(p) + 1.) * .1031);
  a *= a + 33.33; b *= b + 33.33;
  return mix(fract(a * (a + a)), fract(b * (b + b)), f * f * (3. - 2. * f)) - .5;
}
vec3 wakes_(vec2 p, vec2 along, bool deep) {
  float bend = vnoise(p * 3.3) - .5;
  float grain = vnoise(p * 14. + bend) - .5;
  if (uFine < .5) return vec3(grain, bend, 0.);
  vec2 f = fract(p), w = smoothstep(0., 1., f);
  vec4 x = f.x - vec4(0., 1., 0., 1.), y = f.y - vec4(0., 0., 1., 1.);
  vec4 share = vec4(1. - w.x, w.x, 1. - w.x, w.x) * vec4(1. - w.yy, w.yy);
  vec4 seed = mod(dot(floor(p), vec2(47., 91.)) + vec4(0., 47., 91., 138.), 4096.);
  vec4 spacing = 22. + 16. * fract(seed * .357);
  float thread = dot(share, strands_(seed + (y * along.x - x * along.y) * spacing + 2.2 * bend + .45 * grain));
  float crest = dot(share, strands_(-seed + (x * along.x + y * along.y) * 14. + grain));
  float broken = deep ? vnoise(p * 78.) - .5 : 0.;
  return vec3(thread + .23 * broken, .35 * grain + .42 * bend + .29 * smoothstep(.27, .48, crest + .23 * grain) + .17 * broken,
              deep ? smoothstep(.42, .73, thread + .7 * broken) : 0.);
}
void runoff_(vec2 at, float kind, float sub, bool stoneRoad, bool rill, bool channel, float big, inout vec2 water, inout vec3 c, inout vec2 slope, inout float rough) {
  bool gutter = kind == 0. && (sub == 2. || channel || rill), street = kind == 0. && sub > 0. && sub != 7. || stoneRoad;
  float half_ = vTint.g * 255. / 8., edge = gutter ? vGrid.y : half_ - abs(vGrid.y);
  if (rill) {
    float end_ = dot(vTint.rg, vec2(256., 1.)) * (255. / 64.);
    edge = length(vec2(max(abs(vGrid.x) - end_, 0.), vGrid.y));
  }
  vec2 step_ = vec2(dFdx(edge), dFdy(edge));
  vec3 dx = dFdx(vSpot), dy = dFdy(vSpot);
  if (gFar >= 48. || gUp.y < .5 || !(kind < 1.5 || kind == 13. || kind == 14.)) return;
  float near_ = 1. - smoothstep(9., mix(22., 48., uFine), gFar), film = (1. - gLevel) * uRunoff.x * near_;
  float reach = uRunoff.y * near_ * float(gutter);
  if (film + reach < .001) return;
  vec2 down = gUp.xz / max(.1, gUp.y), way = down / max(length(down), .001);
  float grade = 0., still = 0., width = 0., stream = 0.;
  vec2 along = vec2(0.);
  if (street) {
    // Follow a line at constant distance from the kerb, including its actual rise.
    vec3 tangent = dx * step_.y - dy * step_.x;
    along = tangent.xz / max(length(tangent.xz), 1e-8);
    vec2 across = vec2(along.y, -along.x) * sign(dx.x * dy.z - dx.z * dy.x);
    way = normalize(way + .34 * across * (gutter ? 1. : smoothstep(0., .8, half_ - edge)) + 1e-6);
    if (reach > 0.) {
      // The kerb steers the water, but turning across a hill doesn't make it level.
      grade = length(down);
      still = gLevel;
      float fall = dot(down, along);
      along = mix(way, along * sign(fall), smoothstep(0., .04, abs(fall)) * float(fall * tangent.y < 0.));
      float spread = .24 + .72 * vTint.b + .27 * still - .06 * smoothstep(.04, .32, grade);
      width = .04 + uRunoff.y * (min(spread, .76 + .3 * still) + .2 * (vnoise(at * 1.7) - .5) + .07 * (vnoise(at * 6.) - .5));
      if (channel) {
        // Away from the kerb both banks wander. Flare over the corner streams.
        float end_ = min(vGrid.x, 1. - vGrid.x), corner = 1. - smoothstep(.03, .23, end_);
        float centre = .69 - .18 * corner + .32 * (vnoise(at * .53 + 8.) - .5) + .09 * (vnoise(at * 2.4) - .5);
        float wide = mix(.67, 1.33, smoothstep(.15, .85, vnoise(at * .72 + 21.)));
        width *= .5 * mix(wide, 1.45, corner);
        reach *= smoothstep(0., .09, end_) * smoothstep(0., .22, min(edge, 1.4 - edge));
        edge = abs(edge - centre);
      }
      stream = 1. - smoothstep(width, width + .17, edge);
    }
  }
  if (film + stream * reach < .001) return;
  float detail = (1. - still * stream) * (1. - smoothstep(.012, channel ? .075 : .043, max(length(dx), length(dy))));
  vec3 wave = vec3(0.); vec2 axis = way;
  if (detail > .001) {
    float speed = min(1.05, .12 + 2.7 * length(down));
    float rush = (1. - still) * (.28 + 1.1 * min(grade * 3., 1.)) * (.72 + .66 * vTint.b) * (.55 + .45 * uRunoff.y);
    vec2 velocity = mix(way * speed, along * rush, stream);
    // Pick a new patch only while the other hides it. Keep the same ripple
    // strength in the overlap, where two unrelated patterns tend to cancel.
    vec2 clock = uTime * .8 + .24 * big + vec2(0., .5), phase = fract(clock) - .5;
    vec2 seed = fract(floor(clock) * vec2(.3727, .618) + vec2(.13, .79)) * 113.;
    float blend = smoothstep(0., .5, abs(phase.x));
    vec2 travel = velocity / .8; axis = normalize(velocity + 1e-6);
    wave = detail * mix(wakes_(at + seed.x - travel * phase.x, axis, stream > 0.), wakes_(at + seed.y - travel * phase.y, axis, stream > 0.), blend);
    wave.xy *= inversesqrt(blend * blend + (1. - blend) * (1. - blend));
  }
  float e = .09 + .6 * length(step_), rim = edge - width + .065 * wave.y;
  vec2 tilt = wave.x * vec2(-axis.y, axis.x) + .62 * wave.y * axis;
  if (channel) {
    // Only a thin mirror. Leave the paving and its paint to the road underneath.
    gStream = .8 * reach * (1. - smoothstep(-.18 - e, .14 + e, rim));
    float glint = smoothstep(-.06, .23, wave.y - dot(tilt, gEye.xz));
    c += normalize(uLow + 1e-5) * (.022 + .085 * glint);
    slope = .27 * tilt;
    rough = .13;
    return;
  }
  // Leave the grain under a moving sheet. Its long ripples catch the sky at a low angle.
  float depth = .72 * vnoise(at * .64 + 13.) + .28 * big + .28 * wave.x;
  float sheet = film * smoothstep(.12, .52, depth) * (kind == 1. ? .7 : 1.);
  float margin = reach * (1. - smoothstep(-e, .13 + e, rim));
  float cover_ = max(sheet, .86 * margin);
  float grazing = 1. - smoothstep(.05, .7, dot(gEye, gUp));
  slope = mix(slope, .42 * slope + .32 * tilt, cover_);
  rough = mix(rough, .32 + .1 * smoothstep(.04, .32, length(down)) + .1 * wave.x - .07 * grazing, cover_);
  c *= 1. - .18 * cover_;
  c += uLow * (.035 * grazing * sheet * smoothstep(-.28, .35, wave.x));
  gStream = reach * (1. - smoothstep(-e, e, rim));
  if (gStream > 0.) {
    water = max(water, vec2(gStream, still * gStream));
    slope = mix(slope, .36 * tilt, gStream);
    rough = mix(rough, mix(.17, .04, still), gStream);
    // A rill lies over the paving. Let the real joints show through it, as in a crossing.
    float deep = 1. - smoothstep(0., width + e, edge);
    float veil = (.42 + .34 * deep) * (1. - .16 * smoothstep(.45, .95, dot(gEye, gUp)));
    if (rill) gStream *= veil;
    else c = mix(c, vec3(.016, .019, .021), gStream * veil);
    float froth = smoothstep(.06, .22, grade) * (1. - .8 * smoothstep(.02, .18, edge));
    float glint = smoothstep(.05, .38, wave.y - dot(tilt, gEye.xz));
    c += (rill ? 1. : gStream) * (uLow * (.035 * grazing + .28 * glint) + vec3(.81, .9, 1.) * .4 * wave.z * froth);
  }
}
`,d2=`
float heaps(vec2 at) { return smoothstep(.5, .85, vnoise(at * .31 + 3.) * .65 + vnoise(at * 1.9 + 8.) * .35); }
/** Leaves cut out of a scan, each with a number: many says which part of them lies here. Two sizes, the larger ones maple. rgb and how surely there is one; dark: their shadow beside them. */
vec4 strewn(vec2 at, float many, out vec2 n, out float dark) {
  vec4 o = vec4(0.); n = vec2(0.); dark = 1.; many = min(many, 1.); if (many < .004) return o;
  float far_ = smoothstep(9., 26., gFar); vec2 k = vec2(1., -1.), sun = normalize(uSun.xz + 1e-4) * .016;
  for (int q = 0; q < 2; q++) {
    float size = SPAN[LEAVES] * (q == 0 ? 1.15 : 2.3), a = q == 0 ? .5 : 2.1; vec2 p = spin(at, a) / size + float(q) * .37, x = spin(gX, a) / size * k, y = spin(gY, a) / size * k; float own = h21(floor(p) + float(q) * 31.);
    vec4 N = textureGrad(uSoilN, vec3(p * k, float(LEAVES)), x, y); float on = smoothstep(.08, .2, N.a) * (1. - smoothstep(many - .012, many + .012, fract(N.b + own))); on = mix(on, .17 * many, far_);
    if (far_ < .9) { vec4 S = textureGrad(uSoilN, vec3((p + spin(sun, a) / size) * k, float(LEAVES)), x, y); dark *= 1. - .6 * (1. - far_) * smoothstep(.1, .3, S.a) * (1. - smoothstep(many - .012, many + .012, fract(S.b + own))); }
    if (on < .01) continue;
    vec3 c = mix(textureGrad(uSoilC, vec3(p * k, float(LEAVES)), x, y).rgb, uSoilMean[LEAVES], far_ * .7); c *= mix(vec3(.62, .6, .5), vec3(.85, .7, .5), own) * (.55 + .6 * N.a);
    o = vec4(mix(o.rgb, c, on), max(o.a, on)); n = mix(n, spin(N.xy * 2. - 1., -a), on);
  }
  return o;
}`,f2=`
uniform sampler2DArray uPlots; uniform vec4 uPlot[${ep}];
/** How surely the ground is paved here and how light it is, from the aerial photo. x is -1 where nothing is known. z is above 0 where there is no photo: then x is a guess, and y says whether the quarter is an old one. */
vec3 photo_(vec2 at, float layer, vec2 dx, vec2 dy) {
  if (layer < .5) return vec3(-1.);
  int i = int(layer - .5); vec2 u = (at - uPlot[i].xy) * uPlot[i].z; if (any(lessThan(u, vec2(-1e-3))) || any(greaterThan(u, vec2(1.001)))) return vec3(-1.);
  return vec3(textureGrad(uPlots, vec3(u, float(i)), dx * uPlot[i].z, dy * uPlot[i].z).rg, uPlot[i].w);
}
/** The green of a photo, that knows no colours but only how dry the place is. */
vec3 photoGreen(float dry) { return mix(vec3(.115, .2, .05), vec3(.235, .215, .1), dry); }
/** Nobody mows a meadow: dry stands beside green hollows, seen from far away too. */
vec3 meadow_(vec2 at, vec3 g) { float low = smoothstep(.42, .7, vnoise(at * .045 + 20.) * .7 + vnoise(at * .4) * .3); return mix(g, g * vec3(.55, .78, .5), low) * (.42 + .62 * vnoise(at * .13 + 3.) + .46 * vnoise(at * vec2(1.1, .6))); }
/** How tall the grass grows. sub 1: a meadow, 2: a playing field. */
float tall_(vec2 at, float sub) { float a = vnoise(at * .23 + 71.), b = vnoise(at * 1.1 + 5.); return sub > 1.5 ? .032 : sub > .5 ? .2 + .4 * a + .12 * b : .042 + .05 * a * a + .035 * smoothstep(.6, .9, b); }
/** The colour of the grass. No lawn is one green: clover, moss where it is damp, yellow where it is thin. worn: bare earth, moss. */
vec3 green_(vec2 at, vec3 c, float dry, out vec2 worn) {
  float a = fbm(at * .5), wide = vnoise(at * .055 + 9.), b = vnoise(at * .21 + 5.), t = vnoise(at * 1.3 + 17.); vec3 g = c * .5;
  g = mix(g, g * vec3(1.3, 1.06, .62), smoothstep(.5, .9, wide + dry * .6) * .55); g = mix(g, g * vec3(.72, .92, .95), smoothstep(.5, .66, b * .7 + t * .3));
  worn = vec2(smoothstep(.77, .92, vnoise(at * .16 + 31.) * .72 + t * .28 + dry * .1), smoothstep(.56, .72, vnoise(at * .17 + 51.) * .7 + t * .3) * (1. - dry));
  return mix(g, vec3(.085, .105, .018), .6 * worn.y) * (.6 + .62 * a + .2 * wide);
}`,p2=`
/** Stones laid in rows: how light the place is (x) and which way it leans (yz). one: length and width of a stone. dx and dy: how far p moves to the next pixel.
 * Joints this fine would flicker, so every pixel takes four looks along its longer side, and what is smaller than that turns into the mean. */
vec3 rows_(vec2 p, vec2 one, float bond, vec2 dx, vec2 dy) {
  vec2 far_ = dot(dx, dx) > dot(dy, dy) ? dx : dy, thin = dot(dx, dx) > dot(dy, dy) ? dy : dx, wide = (abs(far_) * .3 + abs(thin)) / one, seen = 1. - smoothstep(vec2(.22), vec2(.75), wide); vec3 sum = vec3(0.);
  for (int k = 0; k < 4; k++) {
    vec2 q = (p + far_ * (float(k) - 1.5) * .25) / one; float row = floor(q.y); q.x += row * bond + .3 * h21(vec2(row, 3.)); vec2 i = floor(q), f = fract(q) - .5, e = (.5 - abs(f)) * one, gap = 1. - smoothstep(vec2(.003), vec2(.011) + wide * one * .6, e);
    sum += vec3((1. - .62 * max(gap.x * seen.x, gap.y * seen.y)) * (1. + (h21(i + 11.) - .5) * .44 * min(seen.x, seen.y)), sign(f) * smoothstep(vec2(.22), vec2(.5), abs(f)) * seen);
  }
  sum *= .25; sum.x *= 1. - .16 * (1. - min(seen.x, seen.y)); return sum;
}
/** Street bricks, u along the street and v across it: a row of broad ones, a row of narrow ones, each shifted by half a brick. x: how much of it is joint, yz: which way it leans, w: the brick's own number. Four looks for each pixel, as above. */
vec4 courses_(vec2 p, vec2 dx, vec2 dy) {
  const float BROAD = .115, NARROW = .079, LONG = .226; vec4 sum = vec4(0.);
  vec2 far_ = dot(dx, dx) > dot(dy, dy) ? dx : dy, thin = dot(dx, dx) > dot(dy, dy) ? dy : dx, wide = abs(far_) * .3 + abs(thin), seen = 1. - smoothstep(vec2(.22), vec2(.75), wide / vec2(.097, LONG)); float all_ = min(seen.x, seen.y);
  for (int k = 0; k < 4; k++) {
    vec2 q = p + far_ * (float(k) - 1.5) * .25; float two = floor(q.x / (BROAD + NARROW)), x = q.x - two * (BROAD + NARROW), odd = step(BROAD, x), w = mix(BROAD, NARROW, odd), row = two * 2. + odd; x -= odd * BROAD;
    float y = q.y / LONG + .5 * odd + .12 * h21(vec2(row, 3.)), i = floor(y), f = y - i; vec2 e = vec2(min(x, w - x), min(f, 1. - f) * LONG) + .004 * (vec2(h21(vec2(row, i)), h21(vec2(i, row))) - .5), gap = 1. - smoothstep(vec2(.0035), vec2(.0095) + wide * .5, e);
    sum += vec4(max(gap.x * seen.x, gap.y * seen.y), sign(x - w * .5) * smoothstep(.2, .5, abs(x / w - .5)) * seen.x, sign(f - .5) * smoothstep(.4, .5, abs(f - .5)) * seen.y, mix(.5, h21(vec2(row, i) + 11.), all_));
  }
  sum *= .25; sum.x += .13 * (1. - all_); return sum;
}
/** Setts across the street, or in arcs as on old squares; and bricks where the colour is that of bricks. */
vec3 setts_(vec2 p, bool arcs, vec3 c, vec2 dx, vec2 dy) {
  bool brick = c.r > c.g * 1.5; vec2 size = brick ? vec2(.21, .1) : vec2(.19, .145);
  if (arcs && !brick) { float x = (fract(p.x / 1.36) - .5) * 1.36, up = .9 * (1. - sqrt(max(.05, 1. - x * x))); p = vec2(x + floor(p.x / 1.36) * 7.7, p.y - up * 1.25); size = vec2(.1); }
  else { p = p.yx; dx = dx.yx; dy = dy.yx; }
  return rows_(p, size, .5, dx, dy);
}`,m2=`
struct Look { vec3 c; vec2 n; float r; float hold; };
Soil plain_() { return Soil(vec3(1.), vec2(0.), .85, .5); }
vec2 gRoad;
/** Asphalt. live: 1 on the lanes, 0 at the kerb and wherever nobody drives. across: from the middle of the street, wide: half its width. pp: half a pixel along and across. */
Look tarmac(vec2 at, float across, float wide, float live, vec2 pp, bool close_) {
  Soil s = plain_(); if (close_) s = sunk_(TARMAC, at, .005);
  // The age of a stretch of paving, then the smaller scuffs and stains. Turn the grids against one another.
  vec2 p = spin(at, .63);
  float detail = 1. - smoothstep(.12, .4, max(length(gX), length(gY)));
  float age = smoothstep(.18, .82, vnoise(p * .019 + 5.)), mid = vnoise(spin(at, -.39) * .083), grit = vnoise(p * .67), small_ = mix(.5, vnoise(at * 2.3), detail); Look o;
  o.c = vec3(.124, .119, .111) * mix(vec3(1.), s.rel, .95) * (.68 + .35 * age + .19 * mid + .12 * grit + .06 * small_);
  o.n = s.n * .85; o.r = .8 - .1 * s.h; o.hold = .22 + .3 * (1. - s.h);
  if (gLevel > 0. && gWet > .01) o.hold += .62 * gLevel * smoothstep(.61, .77, vnoise(at * .17 + 60.) * .68 + .2 * grit + .12 * mid);
  // The roughness channel holds cracks, already turned and blended with the gravel.
  float worn = smoothstep(.42, .88, age * .55 + mid * .45), net = detail * worn * (1. - smoothstep(.23, .46, s.r));
  float spill = smoothstep(.67, .84, .46 * grit + .38 * small_ + .16 * mid);
  o.c *= 1. - .34 * spill - .44 * net; o.r -= .18 * spill; o.hold += .12 * net;
  if (live > .001) {
    // Distance along a way starts over at a map cut. Keep only distance across it and put all the wear in world metres.
    float lanes = max(1., floor(wide * 2. / 3.3 + .4)), one = wide * 2. / lanes, lane = (abs(across) + wide) / one, y = abs(fract(lane) - .5) * one;
    float track = exp(-pow(abs(y - .82) / .32, 2.)), oil = exp(-pow(y / .4, 2.));
    float rut = vnoise(p * .13 + floor(lane) * 7.), streak = vnoise(at * .07 + abs(across) * vec2(2.3, 1.1)) - .5;
    o.c *= 1. + live * (.12 * track - .2 * oil * (.35 + rut) + .16 * streak);
    o.r -= live * .08 * track; o.hold -= live * (.2 * track + .05);
    o.hold += .6 * gLevel * live * track * smoothstep(.55, .72, rut);
    // A cut for a pipe lies square to the lane. Leave room for its corners even at the greatest shift.
    vec2 cell = floor(p / 14.); float h = h21(cell + 3.);
    if (h < .56) {
      vec2 v = spin(p - (cell + .5) * 14. + (vec2(h21(cell), h21(cell + 7.)) - .5) * 4.8, -.63);
      vec2 q = vec2(dot(v, gRoad), dot(v, vec2(-gRoad.y, gRoad.x)));
      q = abs(q) + .03 * (small_ - .5) - vec2(.8 + 3.2 * h21(cell + 9.), .45 + .75 * h21(cell + 5.));
      vec2 e = pp + .004, inside = 1. - smoothstep(-e, e, q);
      float seal = live * detail * max(ink(q.x, .024, e.x) * inside.y, ink(q.y, .024, e.y) * inside.x);
      o.c *= mix(1., h < .4 ? .68 : 1.16, inside.x * inside.y * live * detail);
      o.c = mix(o.c, vec3(.028), .8 * seal); o.r = mix(o.r, .55, seal);
    }
    // The seam between lanes, sometimes sealed. Here and there a split works its way across the road.
    float side = floor(lane + .5) * one - wide;
    float on = smoothstep(.33, .55, vnoise(at * .043 + side)), sealed = smoothstep(.47, .56, vnoise(p * .024 + side + 40.));
    vec2 drift = vec2(vnoise(at * .34) - .5, grit - .5) * vec2(.31, .22) + .05 * (small_ - .5);
    float d = abs(across + dot(drift, gRoad)) - side - .13 * min(1., side);
    float black = on * (1. - sealed) * ink(d, .007 + .008 * small_, pp.y), tar = on * sealed * ink(d, .023 + .019 * grit, pp.y + .003);
    vec2 i = floor(at / 21.); float k = h21(i + 17.);
    if (k < .74) {
      vec2 v = at - (i + .5) * 21. + (vec2(k / .74, h21(i)) - .5) * 6.;
      float t = dot(v, vec2(-gRoad.y, gRoad.x));
      float split = dot(v + .32 * (vec2(grit, vnoise(at * .58)) - .5) + .07 * (small_ - .5), gRoad);
      float w = detail * ink(split, k < .38 ? .032 : .01, pp.x + .003) * (1. - smoothstep(4., 7., abs(t)));
      if (k < .38) tar = max(tar, w); else black = max(black, w);
    }
    o.c = mix(o.c, vec3(.012), .85 * live * black); o.hold += live * .35 * black; o.c = mix(o.c, vec3(.022, .021, .021), .9 * live * tar); o.r = mix(o.r, .5, live * tar); o.n *= 1. - .7 * live * tar;
  }
  return o;
}
/** Poured concrete in panels one metres long and wide. tone: how light. pp: half a pixel in g. */
Look concrete(vec2 at, vec2 g, vec2 one, float tone, vec2 pp, float seen, bool close_) {
  Soil s = plain_(); if (close_) s = soil(CONCRETE, at); vec2 i = floor(g / one), q = (fract(g / one) - .5) * one, d = one * .5 - abs(q); float h = h21(i + 5.), k = h21(i + 71.), j = min(d.x, d.y); Look o;
  float large = fbm(at * .13 + 8.), dirt = smoothstep(.45, .8, vnoise(at * .9 + 11.) * .6 + vnoise(at * 3.1) * .4);
  o.c = vec3(1.02, 1., .955) * tone * mix(vec3(1.), pow(s.rel, vec3(1.3)), .9) * (.78 + .34 * large) * (h > .86 ? 1.13 : .93 + .1 * h) * (1. - .2 * dirt); o.r = .84 - .08 * dirt; o.hold = .3 + .16 * k;
  // Every panel has sunk a little in its own way, and its edges were rounded off with a trowel.
  o.n = s.n * .55 + (vec2(h, k) - .5) * .035 * seen; vec2 side = d.x < d.y ? vec2(sign(q.x), 0.) : vec2(0., sign(q.y)); o.n += side * .3 * seen * (1. - smoothstep(.008, .03, j));
  if (k > .93 && close_) { float net = textureGrad(uSoilN, vec3(spin(at, k * 90.) / 3.1, float(TARMAC)), spin(gX, k * 90.) / 3.1, spin(gY, k * 90.) / 3.1).b, w = 1. - smoothstep(.16, .36, net); o.c *= 1. - .7 * w; o.hold += .3 * w; }
  // The joint: dirt, and moss where it stays damp.
  float e = d.x < d.y ? pp.x : pp.y, moss = smoothstep(.42, .66, vnoise(at * .37 + 21.)), w = .005 + .012 * moss * vnoise(at * 7.), line = ink(j, w, e + .001), rim = (1. - smoothstep(w, w + .05 + .05 * moss, j)) * seen;
  o.c *= 1. - .22 * rim; o.c = mix(o.c, mix(vec3(.05, .046, .04), vec3(.04, .062, .016), moss), .88 * line); o.hold += .07 * rim; o.c = mix(o.c, vec3(.07, .095, .03), .4 * moss * rim * smoothstep(.45, .7, vnoise(at * 9.)));
  float gum = smoothstep(.87, .9, vnoise(at * 8.) * .8 + .2 * vnoise(at * 29.)) * seen; o.c *= 1. - .35 * gum;
  return o;
}
/** Pale chips in a dark scan would lie there like confetti. */
vec3 calm(vec3 r) { float l = dot(r, vec3(.3, .59, .11)); return mix(vec3(l), r, .45) / (.55 + .45 * max(l, 1.)); }
/** Bare earth: trodden, with small stones, and leaves and roots where nobody walks. */
Look earth(vec2 at, vec3 c, float trodden, bool close_) {
  Look o; o.c = c; o.n = vec2(0.); o.r = .95; o.hold = .45; if (!close_) { o.c *= .8 + .4 * fbm(at * .3); return o; }
  Soil a = sunk_(EARTH, at, .014), b = soil(SHINGLE_, at); float k = smoothstep(.4, .6, vnoise(at * .7 + 3.) * .6 + .55 * trodden - .2 + (b.h - a.h) * .4);
  o.c *= mix(mix(vec3(1.), calm(a.rel), .85), mix(vec3(1.), b.rel, .7) * 1.12, k) * (.74 + .5 * fbm(at * .9)); o.n = mix(a.n, b.n, k) * .9; o.r = mix(a.r, b.r, k) * .3 + .68; o.hold = .4 + .3 * (1. - mix(a.h, b.h, k)); return o;
}
/** A lawn, a meadow (sub 1), a playing field (sub 2). c: the colour of the grass in this country and season. */
Look lawn(vec2 at, vec3 c, float dry, float sub, bool close_) {
  Soil s = plain_(); if (close_) s = sunk_(TURF, at, .025); vec2 worn; Look o; o.hold = .5; o.r = .92; o.n = s.n; vec3 g = green_(at, c, dry, worn); if (sub > .5) worn *= sub > 1.5 ? 0. : .12; o.n *= 1. - .4 * worn.y;
  g *= mix(vec3(1.), mix(vec3(dot(s.rel, vec3(.3, .59, .11))), s.rel, .55), .95); if (sub > .5 && sub < 1.5) g = meadow_(at, mix(g, vec3(dot(g, vec3(.3, .59, .11))) * vec3(1.75, 1.36, .56), .35 * vnoise(at * .4) + .55));
  if (worn.x > 0. && close_) { Soil e = soil(EARTH, at); float bare = smoothstep(.35, .65, worn.x + (e.h - s.h) * .5); g = mix(g, vec3(.1, .074, .048) * calm(e.rel), bare * .85); o.n = mix(o.n, e.n * .8, bare); o.hold += .25 * bare; }
  if (sub > .5 && sub < 1.5) g *= mix(vec3(1.), vec3(.93, .95, .6), smoothstep(8., 23., gFar)); // light that comes through dry blades is golden
  // Blades stand upright and catch a low sun that the ground hardly gets.
  // Between the blades it is dark. Farther off, where there are none, the ground itself has to look like them.
  float gap = sub > .5 && sub < 1.5 ? .34 + .66 * smoothstep(8., 30., gFar) : .58 + .42 * smoothstep(8., 23., gFar); o.c = g * mix(1., gap, uBlades * (1. - worn.x)); gLean += .24 * (1. - worn.x); return o;
}
/** The floor of a wood: old leaves and needles, moss, here and there earth. */
Look woodland(vec2 at, bool close_) {
  Look o; o.r = .93; o.hold = .5; float moss = smoothstep(.48, .7, vnoise(at * .34 + 13.) * .65 + vnoise(at * 1.9) * .35), a = fbm(at * .4); vec3 brown = vec3(.075, .05, .03), green = vec3(.05, .072, .016);
  if (!close_) { o.c = mix(brown, green, moss * .6) * (.7 + .6 * a); o.n = vec2(0.); return o; }
  Soil s = sunk_(LITTER, at, .03), e = soil(EARTH, at); float k = smoothstep(.4, .6, vnoise(at * .27 + 2.) + (e.h - s.h) * .4 - .12); o.c = mix(brown * s.rel, brown * .8 * calm(e.rel), k); o.n = mix(s.n, e.n, k);
  o.c = mix(o.c, green * (.5 + .8 * s.h), .8 * smoothstep(.35, .65, moss + (.5 - s.h) * .5)) * (.66 + .7 * a); return o;
}`,h2=`
  float sRough = .95, sMetal = 0.; vec3 sGlow = vec3(0.);
  float byte_ = floor(vTint.a * 255. + .5), kind = floor(byte_ / 16. + .5), sub = byte_ - kind * 16., dist = length(vViewPosition);
  // The tunnel roof blocks direct sun even where the shadow map leaks at a joint.
  bool covered = sub == 7.;
  gWet = covered ? uBaseWet : uWet;
  if (covered) sub = 0.;
  vec3 c = vTint.rgb; vec2 slope = vec2(0.); vec2 at = vSpot.xz;
  #ifndef DOUBLE_SIDED
  bool channel = kind == 0. && sub == 6., rill = kind == 0. && sub == 4.;
  if ((channel || rill) && uRunoff.y == 0.) discard;
  bool stoneRoad = kind == 13. && sub >= 2.;
  if (stoneRoad) {
    // On these roads the colour bytes carry the gutter instead of the town's usual stones.
    sub -= 2.;
    c = (sub == 1. ? vec3(127., 82., 67.) : floor(sRGBTransferOETF(vec4(uStone, 1.)).rgb * 255. + .5)) / 255.;
  }
  #endif
  c = pow(c, vec3(2.2));
  gUp = normalize(vNormal * mat3(viewMatrix)); gEye = normalize((vec4(vViewPosition, 0.) * viewMatrix).xyz); gFar = dist;
  float big = vnoise(at * .09), fine = 1. - smoothstep(12., 45., dist), upright = step(abs(gUp.y), .5); gLevel = 1. - smoothstep(.018, .06, length(gUp.xz) / max(gUp.y, .1));
  #ifndef DOUBLE_SIDED
  // Check both the triangle and the surrounding hill. Neither a small flat face
  // nor a smoothed normal at a fold is enough to hold a puddle.
  if (!covered && uRunoff.x > 0.) {
    vec3 face = cross(dFdx(vSpot), dFdy(vSpot));
    float grade = length(face.xz) / max(abs(face.y), 1e-10);
    gLevel *= 1. - uRunoff.x * smoothstep(.018, .055, grade);
  }
  #endif
  vec2 pp = fwidth(vGrid), atX = dFdx(at), atY = dFdy(at), gridX = dFdx(vGrid), gridY = dFdy(vGrid); bool close_ = dist < 170.; Skin s; s.rel = vec3(1.); s.n = vec2(0.); s.r = .85; gX = atX; gY = atY; pp = max(pp * .6, .0008);
  // Follow a line of constant distance from the kerb. Camera space keeps the differences small and precise far from town.
  vec2 along = ((dFdx(vViewPosition) * gridY.y - dFdy(vViewPosition) * gridX.y) * mat3(viewMatrix)).xz;
  gRoad = along * inversesqrt(max(dot(along, along), 1e-20));
  float litter = 0., many = .035 + .3 * heaps(at); Look o = Look(c, vec2(0.), .9, .3); vec2 water = vec2(0.);
  float wet = .55 * .32 * smoothstep(.7, .84, vnoise(at * .21 + 80.)) + vnoise(at * .13 + 40.) * .27 + vnoise(at * .83 + 3.) * .13 + vnoise(at * 4.1) * .05;
  #ifdef SNOW
  float powder = smoothstep(.42, .79, abs(gUp.y) + (big - .5) * .18);
  #endif
  // Only roofs, railings and retaining walls are drawn on both sides. Leave the whole street out of their shader.
  #ifndef DOUBLE_SIDED
  vec3 cv = kind > 8.5 && kind < 9.5 ? photo_(at, vGrid.y, atX, atY) : vec3(-1.);
  #ifdef SNOW
  vec2 piste = vec2(0.);
  if (cv.z > 2.5) {
    cv.z -= 3.;
    if (cv.y > .25) { piste = cv.xy; cv.xy = vec2(0.); }
    else cv.y *= 4.;
  }
  #endif
  ${i2} if (kind > 14.5 && kind < 15.5) { // a rail in the street: worn steel with a groove beside it, sealed with tar. Far away the three are one dark line
    float k = abs(vGrid.y) - .72, near_ = 1. - smoothstep(.012, .05, pp.y * 1.6), e = .004 + pp.y * .8, steel = 1. - smoothstep(.026 - e, .026 + e, abs(k)), groove = smoothstep(-.062 - e, -.062 + e, k) * (1. - step(-.024, k));
    c = mix(vec3(.075), mix(mix(vec3(.05, .05, .049), vec3(.008), groove), vec3(.3, .3, .31) * (.8 + .4 * vnoise(vec2(vGrid.x * .7, 2.))), steel), near_); sMetal = .85 * steel * near_; sRough = mix(.85, mix(.36, .24, gWet), steel * near_);
  } else if (kind > 12.5 && kind < 15.5 && c.r > c.g * 1.5) { // bricks: laid along the street, sunken and mended here and there
    bool arcs = kind > 13.5; vec2 m = arcs ? at : vGrid; if (!arcs) { gX = gridX; gY = gridY; float k = max(dot(atX, atX), 1e-9); gTurn = normalize(vec2(dot(atX, gridX), atX.x * gridX.y - atX.y * gridX.x) / k + vec2(1e-6, 0.)); }
    if (sub > .5) { // as American towns laid them: rose and plum mixed, worn round, pale grit in the joints
      vec4 t = courses_(vGrid, gridX, gridY); Soil q = plain_(); if (close_) q = soil(CONCRETE, at * 1.7); float l = dot(q.rel, vec3(.3, .59, .11)), age = fbm(at * .23 + 6.), wear = vnoise(at * 1.3 + 2.);
      vec3 b = c * mix(mix(vec3(.5, .74, 1.02), vec3(1.16, 1.12, 1.1), smoothstep(.26, .38, t.w)), vec3(1.3, 1.02, .88), smoothstep(.84, .9, t.w)) * (.86 + .28 * fract(t.w * 7.3)); float damp_ = smoothstep(.55, .75, vnoise(at * .33 + 4.));
      c = mix(b * mix(1., l, .75), mix(vec3(.15, .135, .118), vec3(.05, .05, .032), damp_) * mix(1., l, .6), t.x * .8) * (.66 + .46 * age + .2 * wear);
      vec2 n = t.yz * .3 + q.n * .5; slope = vec2(n.x * gTurn.x + n.y * gTurn.y, n.y * gTurn.x - n.x * gTurn.y); sRough = mix(.68, .9, t.x); water = rain(wet, .3 + .4 * t.x); soak(water, .5, c, slope, sRough); litter = many * (.8 + t.x);
    } else {
    Soil q = plain_(); if (close_) q = sunk_(PAVERS, m, .016); float tone = h21(floor(m / vec2(.7, 1.1)) + 3.), low = (1. - smoothstep(.2, .45, q.h)), mended = 0.; { vec2 cell = floor(m / vec2(11., 6.5)); float h = h21(cell + 9.); if (h < .16) { vec2 w = abs(m - (cell + .5 + (vec2(h21(cell), h21(cell + 4.)) - .5) * .4) * vec2(11., 6.5)) - vec2(.7 + 2.4 * h21(cell + 2.), .5 + h21(cell + 6.)); mended = 1. - smoothstep(-.01, .01, max(w.x, w.y)); } }
    vec3 b = c * mix(vec3(1.), mix(vec3(dot(q.rel, vec3(.3, .59, .11))), q.rel, .7), .95) * (.62 + .4 * fbm(at * .3) + .22 * vnoise(at * 1.7)) * (.94 + .12 * tone); b = mix(b, vec3(.09, .085, .078) * (.7 + .6 * q.h), .5 * low); b = mix(b, vec3(.05, .07, .02), .6 * low * smoothstep(.5, .7, vnoise(at * .4 + 4.)));
    o = tarmac(at, 0., 5., 0., pp, close_ && mended > 0.); c = mix(b, o.c, mended * .9); slope = mix(vec2(q.n.x * gTurn.x + q.n.y * gTurn.y, q.n.y * gTurn.x - q.n.x * gTurn.y), o.n, mended); sRough = mix(.62 + .3 * low, o.r, mended); water = rain(wet, .3 + .5 * low); soak(water, .5, c, slope, sRough); litter = many * (1. + low); }
    gX = atX; gY = atY; gTurn = vec2(1., 0.);
  } else if (kind > 12.5 && kind < 15.5) { // setts
    bool arcs = kind > 13.5; vec3 t = setts_(arcs ? at : vGrid, arcs, c, arcs ? atX : gridX, arcs ? atY : gridY); Soil q = plain_(); if (close_) q = soil(CONCRETE, at * 1.6);
    c *= mix(vec3(1.), pow(q.rel, vec3(1.8)), .8) * t.x * (.7 + .34 * big + .26 * vnoise(at * .8)); slope = t.yz * .55 + q.n * .5; sRough = .8 - .16 * smoothstep(.9, 1.15, t.x); float joint = (1. - smoothstep(.5, .75, t.x));
    c = mix(c, vec3(.05, .07, .02), .5 * joint * smoothstep(.5, .7, vnoise(at * .4 + 4.))); water = rain(wet, .3 + .4 * joint); soak(water, .5, c, slope, sRough); litter = many * (1. + joint);
  } else
  #endif
  if (kind > 11.5 && kind < 12.5) { // quay walls: blocks of stone in courses, or poured concrete, dark and wet at the foot
    vec2 b = vec2(vGrid.x, vSpot.y); if (close_) s = skinOf(3, b, 2.4);
    if (uOld > .5 || sub == 1.) {
      float row = floor(b.y / .46), x = b.x + .55 * mod(row, 2.) + .3 * h21(vec2(row, 1.)), one = floor(x / 1.1);
      vec2 e = vec2(.5 - abs(fract(x / 1.1) - .5), .5 - abs(fract(b.y / .46) - .5)) * vec2(1.1, .46);
      float tone = h21(vec2(one, row));
      c *= .8 + .34 * tone;
      if (sub == 1.) {
        c *= mix(vec3(1.), vec3(1.15, .94, .68), smoothstep(.72, .96, tone));
        e += .012 * (vnoise(b * 22.) - .5);
        slope += s.n * .55;
      }
      c *= 1. - .55 * fine * (1. - smoothstep(.006, .022, min(e.x, e.y)));
    }
    else c *= 1. - .3 * fine * (1. - smoothstep(.01, .03, (.5 - abs(fract(b.x / 6.) - .5)) * 6.));
    c *= mix(vec3(1.), s.rel, .8) * (.72 + .4 * vnoise(b * vec2(1.7, .3)) + .1 * vnoise(b * 6.)); sRough = mix(.9, .5, gWet); c *= mix(1., .7, gWet);
  } else if (kind > 9.5 && kind < 12.5) { // kerbstones: granite or poured concrete, one after the other, chipped, dark from tyres and dirt at the foot
    float one = floor(vGrid.x / 1.15), j = (.5 - abs(fract(vGrid.x / 1.15) - .5)) * 1.15; vec2 m = upright > .5 ? vec2(vGrid.x, vSpot.y) : at; Soil q = plain_(); if (close_) q = soil(CONCRETE, m * 1.4);
    c *= .8 * mix(vec3(1.), pow(q.rel, vec3(1.5)), .9) * (.76 + .3 * h21(vec2(one, 4.)) + .12 * vnoise(at * 1.3)) * (1. - .6 * fine * (1. - smoothstep(.004, .012, j)));
    if (upright > .5) c *= .42 + .58 * smoothstep(.0, .13, vGrid.y + .05 * (vnoise(vec2(vGrid.x * 1.7, 3.)) - .5)); c = mix(c, vec3(.06, .08, .025), .45 * fine * smoothstep(.55, .8, vnoise(at * 2.3) * .6 + .4 * vnoise(at * .3 + 6.)) * (upright > .5 ? 1. - smoothstep(.02, .1, vGrid.y) : .4));
    slope = q.n * .7; sRough = .82; water = rain(wet, .34) * vec2(1., 1. - upright); soak(water, .55, c, slope, sRough);
  #ifndef DOUBLE_SIDED
  } else if (channel || rill) {
    c = channel ? vec3(.077, .079, .08) : vec3(.016, .019, .021);
  } else if (kind < .5) {
    // On streets the colour carries other things: green the half width in eighths of a metre.
    bool street = sub > .5; float wide = street ? vTint.g * 255. / 8. : 5.;
    if (sub < 2.5) {
      bool gutter = sub > 1.5;
      o = tarmac(at, vGrid.y, gutter ? 5. : wide, street && !gutter ? smoothstep(1.35, 2.1, wide - abs(vGrid.y)) : 0., pp, close_);
    }
    if (sub > 2.5) { // concrete panels with tar in the joints
      float lanes = max(1., floor(wide * 2. / 3.6 + .4)), one = wide * 2. / lanes; vec2 g = vec2(vGrid.x, vGrid.y + wide); o = concrete(at, g, vec2(4.6, one), .27, pp, fine, close_); vec2 d = (.5 - abs(fract(g / vec2(4.6, one)) - .5)) * vec2(4.6, one);
      float w = max(ink(d.x - .01 * stray(vGrid.y, 3.), .017 + .012 * vnoise(at * 1.1), pp.x + .002), ink(d.y - .01 * stray(vGrid.x, 5.), .017 + .012 * vnoise(at * 1.3), pp.y + .002)), y = (fract(g.y / one) - .5) * one, live = smoothstep(.6, 1.4, wide - abs(vGrid.y)); o.c = mix(o.c, vec3(.022), .85 * w); o.r = mix(o.r, .5, w); o.c *= 1. - live * (.3 * exp(-pow(abs(y / .42), 2.)) * (.4 + vnoise(vec2(vGrid.x * .13, 7.))) + .2 * (vnoise(vec2(vGrid.x * .05, vGrid.y * 2.7)) - .5)); o.hold -= .1;
    } else if (sub > 1.5) { // the gutter: vGrid.y is how far the kerb is away
      float y = vGrid.y + .03 * (vnoise(at * 2.) - .5), in_ = 1. - smoothstep(.0, .9, y);
      if (vTint.r > .5) { Look p = concrete(at, vec2(vGrid.x, y + 10.), vec2(3., 100.), .27, pp, fine, close_); float k = vTint.r > .9 ? 1. : 1. - smoothstep(-.006, .006, vGrid.y - .4); o.c = mix(o.c, p.c, k); o.n = mix(o.n, p.n, k); o.r = mix(o.r, p.r, k); if (k < 1.) o.c = mix(o.c, vec3(.02), .8 * ink(vGrid.y - .405, .009, pp.y)); }
      // Silt and leaves gather, water runs here and stands longest.
      float silt = smoothstep(.42, .75, vnoise(at * .6 + 7.) * .5 + vnoise(at * 3.7) * .2 + .5 * (1. - smoothstep(0., .34, y))); o.c = mix(o.c, vec3(.07, .057, .042) * (.6 + .8 * vnoise(at * 23.)), .75 * silt); o.r = mix(o.r, .95, silt);
      o.c *= 1. - .45 * (1. - smoothstep(0., .07, vGrid.y)); o.hold += max(.4 * in_ * in_, .8 * pool(at) * (1. - smoothstep(.7, 1.3, y + .5 * (vnoise(at * 1.3 + 7.) - .5)))); litter = many * .6 + in_ * in_ * (.2 + 1.2 * smoothstep(.35, .7, vnoise(at * .35 + 3.)));
    }
    c = o.c * (street ? 1. : clamp(c.g / .1, .8, 1.4)); slope = o.n; sRough = o.r; water = rain(wet, o.hold); soak(water, .42, c, slope, sRough); if (litter == 0.) litter = many * .5;
  } else if (kind < 1.5) { // pavement: poured concrete, or slabs
    if (uOld > .5) { if (close_) s = skinOf(2, vGrid, 2.4); c *= s.rel * (.78 + .3 * big + .12 * vnoise(at * .7)); slope = s.n * .8; sRough = clamp(s.r + .1, .5, 1.); water = rain(wet, .34); }
    else { o = concrete(at, vGrid, vec2(1.5), .37 * clamp(c.g / .38, .8, 1.15), pp, fine, close_); c = o.c; slope = o.n; sRough = o.r; water = rain(wet, o.hold); }
    soak(water, .55, c, slope, sRough); litter = many * .7;
  #ifdef SNOW
  } else if (powder == 1. && (kind == 2. || (kind == 3. && sub == 3.) || (kind == 9. && cv.x <= .1))) {
    // Full snow replaces the colour, bumps and roughness of grass and forest litter.
  #endif
  } else if (kind > 8.5 && (cv.z > .5 || cv.x > -.5)) { // open ground, as seen from above or guessed from the map
    bool guess = cv.z > .5;
    float soft = clamp((length(atX) + length(atY)) * .2, .02, .3), pv = smoothstep(.5 - soft, .5 + soft, cv.x + (vnoise(at * 1.7) - .5) * (guess ? .1 : .16) * fine);
    float dry = guess ? 0. : smoothstep(.45, .95, cv.y); Look g = o;
    if (pv < .99) g = lawn(at, guess ? c : photoGreen(dry), dry, 0., close_);
    if (pv > .01) {
      if (guess && cv.y > .5) { vec3 t = setts_(at, true, uStone, atX, atY); Soil q = plain_(); if (close_) q = soil(CONCRETE, at * 1.6); o = Look(uStone * mix(vec3(1.), pow(q.rel, vec3(1.8)), .8) * t.x * (.74 + .34 * big + .2 * vnoise(at * .8)), t.yz * .55 + q.n * .5, .75, .35); }
      else if (cv.z > 1.5) { if (close_) s = skinOf(2, at, 2.4); o = Look(vec3(.31, .298, .272) * s.rel * (.72 + .3 * big + .26 * fbm(at * .33)), s.n * .8, .86, .35); }
      else if (!guess && 1. - smoothstep(.62, .76, cv.y + (vnoise(at * .3) - .5) * .06) > .5) { o = tarmac(at, 0., 5., 0., pp, close_); o.c *= clamp(cv.y * 2., .75, 1.3); }
      else o = concrete(at, at, vec2(guess ? 3.2 : 4.5), guess ? .29 : .3 * clamp(cv.y * 1.25, .8, 1.3), max(fwidth(at) * .6, .0008), fine, close_);
    }
    gLean *= 1. - pv; c = mix(g.c, o.c, pv); slope = mix(g.n, o.n, pv); sRough = mix(g.r, o.r, pv); c *= 1. - .35 * fine * (1. - smoothstep(0., .5, abs(pv - .5))); water = rain(wet, mix(g.hold, o.hold, pv)); soak(water * vec2(1., .4 * smoothstep(.75, .98, pv)), mix(.8, guess ? .55 : .48, pv), c, slope, sRough); sRough = mix(.95, sRough, pv); litter = guess ? many : many * 1.2;
  } else if (kind > 8.5 && vGrid.x + (vnoise(at * .22) - .5) * .2 > .5) { // the same from far away
    c = mix(vec3(.26, .25, .235), vec3(.35, .337, .305), uOld) * (.72 + .5 * fbm(at * .5)); sRough = .92; soak(rain(wet, .3), .6, c, slope, sRough);
  #endif
  } else if (kind < 2.5 || kind > 8.5) { // grass
    o = lawn(at, c, 0., sub, close_); c = o.c; slope = o.n; sRough = o.r; water = rain(wet, o.hold); soak(vec2(water.x, 0.), .8, c, slope, sRough); sRough = .95; litter = many * (sub > .5 && sub < 1.5 ? .2 : 1.3);
  #ifndef DOUBLE_SIDED
  } else if (kind < 3.5 || kind > 7.5) { // earth, gravel, beach and what lies under trees
    if (sub > 3.5) { // sand that the waves reach: dark and smooth where the last one ran up, and in uneven tongues
      Soil q = plain_(); if (close_) q = soil(SHINGLE_, at); float damp = 1. - smoothstep(1.2, 4., vGrid.x + (vnoise(at * .22) - .5) * 2.4 + (vnoise(at * 1.1) - .5) * .5);
      o = Look(c * .8 * mix(vec3(1.), q.rel, .25) * (.8 + .4 * fbm(at * 1.3)) * mix(vec3(1.), vec3(.5, .47, .44), damp), q.n * .25 * (1. - .7 * damp), mix(.95, .42, damp), .5);
    } else if (sub > 2.5) { o = woodland(at, close_); litter = many * 1.5 + .06; }
    else if (sub > 1.5) { Soil q = plain_(); if (close_) q = sunk_(CHIPS, at, .026); o = Look(vec3(.13, .078, .046) * mix(vec3(1.), q.rel, .95) * (.6 + .6 * fbm(at * .8)), q.n, .93, .5); litter = many * 1.4; } // bark mulch
    else if (sub > .5) { // gravel and beach: small stones, sorted by size here and there
      Soil q = plain_(); if (close_) q = sunk_(SHINGLE_, at, .02); float w = vnoise(at * .5 + 6.); o = Look(c * mix(vec3(1.), q.rel, .95) * (.66 + .42 * fbm(at * .35) + .2 * w), q.n * (.6 + .6 * w), .9, .5); litter = kind > 7.5 ? 0. : many;
    } else if (kind > 7.5) { Soil q = plain_(); if (close_) q = soil(SHINGLE_, at); o = Look(c * .8 * mix(vec3(1.), q.rel, .25) * (.8 + .4 * fbm(at * 1.3)), q.n * .25, .95, .5); }
    else { o = earth(at, c, 1. - smoothstep(.2, 1.1, abs(vGrid.y)), close_); litter = many; }
    c = o.c; slope = o.n; sRough = o.r; water = rain(wet, o.hold); soak(water * vec2(1., .5), .55, c, slope, sRough);
    if (sub > 2.5 && sub < 3.5) sRough = max(sRough, .75); // leaves and needles drink the rain, as a lawn does: under a lamp every wet crumb would be a white dot
  } else if (kind < 4.5) { // paint, worn off where the asphalt stands up
    Soil q = plain_(); if (close_) q = soil(TARMAC, at); float worn = smoothstep(.58, .8, vnoise(at * 5.) * .42 + vnoise(at * 1.1) * .4 + vnoise(at * 17.) * .16 + (q.h - .5) * .22), l = dot(q.rel, vec3(.3, .59, .11)); water = rain(wet, .3);
    c = mix(c * .78 * (.72 + .28 * l) * (.86 + .2 * vnoise(at * .9)), vec3(.105) * l, worn * .8); slope = q.n * .55; sRough = mix(.6, .82, worn); soak(water, mix(.72, .45, worn), c, slope, sRough);
  #endif
  } else if (kind < 5.5) { // flat roofs
    if (close_) s = skinFree(3, vGrid, 3.); c *= mix(vec3(1.), s.rel, .6) * (.78 + .36 * fbm(at * .4)); slope = s.n * .6;
  #ifdef DOUBLE_SIDED
  } else if (kind == 6. && sub > 0.) {
    vec2 m = vGrid;
    if (sub == 1.) { // Giwa: the caps run downhill, with a short overlap between tiles.
      float u = m.x / .27, v = m.y / .38, rib = fract(u + .5) - .5, seen = (1. - smoothstep(.035, .11, pp.x)) * (1. - smoothstep(45., 110., dist));
      float roll = 1. - smoothstep(.04, .31, abs(rib)), joint = 1. - smoothstep(.01, .06 + pp.y, abs(fract(v + .24 * step(.3, abs(rib))) - .5));
      c *= (.85 + .29 * big) * (1. + seen * (.78 * roll - .32 - .34 * joint + .25 * h21(floor(vec2(u + .5, v)))));
      slope = normalize(vec2(-gUp.z, gUp.x) + 1e-5) * rib * roll * seen * 4.;
      sRough = mix(.78, .37, gWet);
    } else if (sub == 2.) { // Mortar plugs above a darker row of rafter ends.
      vec2 d = abs(fract(vec2(m.x / .27, m.x / .36) + .5) - .5) * vec2(.27, .36);
      float r = min(length(vec2(d.x, m.y - .07)), length(vec2(d.y, m.y - .202)) * 1.32);
      c = mix(c * (m.y < .14 ? 1. : .52), vec3(.77, .72, .62), fine * (1. - smoothstep(.052, .068 + pp.x, r)));
    } else if (sub == 3.) {
      vec2 d = abs(fract(m / vec2(.105, .135)) - .5) * vec2(.105, .135);
      c = mix(c, vec3(.105, .049, .022), fine * (1. - smoothstep(.005, .012 + pp.x, min(d.x, d.y))));
    } else if (sub == 6.) {
      vec2 d = abs(fract(m / vec2(.85, 1.6)) - .5);
      c *= 1. - .72 * fine * (1. - smoothstep(.012, .036, min(d.x, d.y))); sRough = .14;
    } else {
      vec2 size_ = sub == 4. ? vec2(.32, .3) : vec2(.235, .088), g = m / size_;
      g.x += .5 * mod(floor(g.y), 2.);
      vec2 d = (.5 - abs(fract(g) - .5)) * size_;
      c *= .77 + .43 * h21(floor(g)) + .18 * (vnoise(m * 55.) - .5);
      c = mix(c, vec3(.78, .75, .68), fine * (1. - smoothstep(.003, (sub == 4. ? .022 : .009) + pp.x, min(d.x, d.y))));
    }
  #endif
  } else if (kind < 6.5) { // pitched roofs: clay, slate-grey tiles or shingles
    float red = step(c.g * 1.7, c.r), k = uOld * (1. + red);
    if (close_) s = skinOf(k > 1.5 ? 12 : k > .5 ? 11 : 14, vGrid, k > 1.5 ? 2.6 : 2.2);
    c = mix(c * grey(s.rel), c * s.rel, k > .5 ? .55 : .1) * (.82 + .32 * big); slope = s.n; sRough = mix(.86, .4, gWet); c *= mix(1., .7, gWet);
  } else if (kind == 7. && sub == 2.) { // Strip lights under cover.
    sGlow = c * (1. + 2. * uNight);
  } else if (kind == 7. && sub == 3.) { // Each board runs across the trail. Let the gaps fade into the distance.
    float board = vGrid.x / .21, width = pp.x / .21, cut = abs(fract(board) - .5);
    float joint = smoothstep(.44 - width * .5, .5, cut) * (1. - smoothstep(.07, .32, width));
    float streak = vnoise(vGrid * vec2(82., 2.) + floor(board));
    c *= .89 + .23 * h21(vec2(floor(board), 1.)) + (streak - .5) * .24 * fine - .48 * joint;
    sRough = .76; soak(water, .54, c, slope, sRough);
  } else { // plain: kerbs, concrete, bridges
    if (sub > .5 && upright > .5) { // cast between rough boards, no two of which left the same mark. Rain ran down over it for fifty years
      float b = vGrid.x / .17, one = h21(vec2(floor(b), 3.)), seen = 1. - smoothstep(.2, .6, pp.x / .17);
      c *= 1. + seen * ((one - .5) * .22 - .42 * smoothstep(.43, .5, abs(fract(b) - .5)) + .1 * (vnoise(vec2(b * 6., vGrid.y * .7)) - .5)); c *= 1. - .4 * smoothstep(.45, .8, vnoise(vec2(vGrid.x * 1.3, vGrid.y * .12)));
    }
    Soil q = plain_(); if (close_) q = soil(CONCRETE, upright > .5 ? vec2(vGrid.x, vSpot.y) : at); c *= mix(vec3(1.), pow(q.rel, vec3(1.3)), .85) * (.78 + .24 * vnoise(at * .5) + .12 * vnoise(at * 2.7)); slope = q.n * .7; sRough = .86; soak(rain(wet, .3) * vec2(1., 1. - upright), .6, c, slope, sRough);
  }
  #ifndef DOUBLE_SIDED
  if (!covered && uRunoff.x + uRunoff.y > 0.) runoff_(at, kind, sub, stoneRoad, rill, channel, big, water, c, slope, sRough);
  if ((channel || rill) && gStream <= sift_()) discard;
  if (!covered && kind == 0. && gLevel > 0. && water.y > .3 && uRain > .01) { vec2 d = fract(at * 3.) - .5; float q = h21(floor(at * 3.)), t = fract(uTime * 1.3 + q * 7.), ring = length(d) - t * .45; slope += normalize(d + 1e-3) * sin(ring * 70.) * exp(-ring * ring * 900.) * (1. - t) * .5 * fine * uRain; }
  #endif
  // Where the land is too steep for soil the rock shows: layer upon layer, with dark streaks where the rain runs down. In town people hold it with walls of stone, and plant what is left between them.
  float flat_ = abs(normalize(vNormal * mat3(viewMatrix)).y), soil = float(kind > 8.5 && kind < 9.5 || kind > 1.5 && kind < 3.5), wild = kind > 15.5 ? 1. : soil * (1. - smoothstep(.7, .83, flat_ + (vnoise(at * .06) - .5) * .12)), town_ = kind > 8.5 && kind < 9.5 ? smoothstep(.35, .6, vGrid.x) * (1. - smoothstep(.92, .95, flat_)) : 0.;
  if (wild + town_ > .01) {
    vec3 n = normalize(vNormal * mat3(viewMatrix)); vec2 out_ = normalize(n.xz + 1e-4);
    if (wild > .01) {
      // Fade between projections of the rock itself. Blending the coordinates would stretch it around bends.
      gLean *= 1. - wild; float top = smoothstep(.65, .94, flat_), side = smoothstep(-.45, .45, abs(n.x) - abs(n.z)); vec3 rock = vec3(0.); vec2 tilt = vec2(0.);
      for (int j = 0; j < 3; j++) {
        float weight = j == 0 ? top : (1. - top) * (j == 1 ? side : 1. - side); if (weight < .001) continue;
        vec2 b = j == 0 ? at : vec2(j == 1 ? at.y : at.x, vSpot.y); Skin q; q.rel = vec3(1.); q.n = vec2(0.); if (close_) q = skinOf(3, b, 5.);
        float layer = vnoise(vec2(b.x * .012, b.y * .16 + vnoise(b * .02) * 2.)), thin = vnoise(vec2(b.x * .05, b.y * .9)), wetted = smoothstep(.5, .85, vnoise(vec2(b.x * .4, b.y * .02)) * .65 + vnoise(vec2(b.x * 1.3, b.y * .05 + 7.)) * .35), moss = smoothstep(.55, .75, vnoise(at * .11 + 50.)) * smoothstep(.6, .8, flat_);
        vec3 r = mix(vec3(.2, .175, .15), vec3(.4, .355, .3), layer * .7 + .3 * fbm(b * .13)) * (.8 + .35 * thin) * mix(vec3(1.), q.rel, .7) * (1. - .5 * wetted * (1. - smoothstep(.7, .95, flat_)));
        rock += weight * mix(r, vec3(.1, .13, .045), moss * .8); tilt += weight * (q.n * .8 + (j == 0 ? vec2(0.) : out_ * (thin - .45) * 1.1));
      }
      c = mix(c, rock, wild); slope = mix(slope, tilt, wild); sRough = mix(sRough, .9, wild);
    }
    if (town_ > .01) {
      vec2 b = vec2(abs(n.x) > abs(n.z) ? at.y : at.x, vSpot.y); Skin q; q.rel = vec3(1.); q.n = vec2(0.); if (close_) q = skinOf(3, b, 5.);
      float up = (b.y + vnoise(at * .02) * 5.) / 3.4, i = floor(up), f = fract(up), high = mix(.5, .88, (1. - smoothstep(.6, .92, flat_))), e = fwidth(up), wall_ = smoothstep(0., .02 + e, f) * (1. - smoothstep(high - e, high + .01, f)), seen = 1. - smoothstep(.25, .7, e);
      float row = floor(f * 9.), x = b.x / .8 + .5 * mod(row, 2.) + h21(vec2(row, i)) * .4; vec2 j = vec2(.5 - abs(fract(x) - .5), .5 - abs(fract(f * 9.) - .5)) * vec2(.8, .38);
      vec3 stone = mix(vec3(.23, .215, .19), vec3(.36, .335, .3), h21(vec2(floor(x), row + i * 9.))) * mix(vec3(1.), q.rel, .7) * (1. - .5 * fine * (1. - smoothstep(.008, .03, min(j.x, j.y)))) * (.72 + .28 * smoothstep(0., .5, f)) * (1. - .3 * smoothstep(.55, .8, vnoise(vec2(b.x * .7, b.y * .1))));
      vec3 bush = mix(vec3(.045, .07, .022), vec3(.13, .19, .06), vnoise(at * 1.4) * .6 + vnoise(at * 5.) * .4); float lip = seen * smoothstep(high - .05, high - .03, f) * wall_;
      vec3 t = mix(bush, mix(stone, vec3(.4, .38, .34), lip), mix(high, wall_, seen)); c = mix(c, t, town_); slope = mix(slope, mix(-out_ * .5, out_ * .9, wall_) * seen, town_); sRough = mix(sRough, .92, town_);
    }
  }
  litter *= 1. - smoothstep(.1, .5, wild + town_);
  if (upright < .5 && dist < 90. && litter * uFall > .002) {
    // The leaf shows through the water but only its curled edges break the reflection.
    vec2 n; float dark; vec4 l = strewn(at + .055 * slope * gStream, litter * uFall, n, dark); l.a *= 1. - smoothstep(60., 90., dist);
    c = mix(c * mix(dark, 1., gStream), l.rgb * mix(1., .7, water.x), l.a * (1. - .85 * gStream));
    l.a *= 1. - gStream * (1. - .24 * smoothstep(.18, .5, length(n)));
    slope = mix(slope, n * .8, l.a); sRough = mix(sRough, mix(.72, .34, water.x), l.a); sShade = mix(sShade, 1., l.a);
  }
  slope = slope * (1. - smoothstep(60., 170., dist)) + normalize(uSun.xz + 1e-4) * gLean;
  if (upright < .5) gPool = 1. - smoothstep(.06, .3, sRough);
  #ifndef DOUBLE_SIDED
  // The city in the sky and the one traced on screen must agree about what stands.
  if (!covered && uRunoff.x > 0. && (kind < 1.5 || kind == 13. || kind == 14.)) {
    float mirror = max(gLevel * water.y, (channel ? .52 : .24) * gStream);
    gReflection = mix(1., mirror, uRunoff.x);
    gPool *= gReflection;
  }
  #endif
  diffuseColor.rgb = c;
  if (covered) sShade = 0.;
`,g2=`
#ifdef USE_ENVMAP
  if (gPool > .01) {
    float late_ = uLxAll[${Z.lamps}].w;
    vec3 lamp_ = vec3(0.), r = (vec4(reflect(-geometryViewDir, geometryNormal), 0.) * viewMatrix).xyz; r.y = max(r.y, .01); vec4 far_ = lxAcross(litAt, vec3(0., 1., 0.), r);
    float high = r.y / (length(r.xz) + 1e-3), a = atan(r.x, r.z) * 5., roof = far_.a * .6 * (.8 + .4 * h21(vec2(floor(a), 3.))); vec2 w = abs(fract(vec2(a * 4., high * 11.)) - .5);
    vec3 house = far_.rgb * mix(vec3(1.05, .9, .78), vec3(.8, .92, 1.05), h21(vec2(floor(a), 8.))) * (1. - .45 * (1. - smoothstep(.2, .3, w.x)) * (1. - smoothstep(.26, .36, w.y)));
    // At night some windows are lit. Lamps, signs and headlights come from the map of the night's lights: how much falls on this spot, and from where. Water throws it back only towards whoever looks along that line, as a long streak.
    if (late_ > 0.) {
      vec2 row_ = vec2(a * 6. + (vnoise(vSpot.xz * 1.7) - .5) * .42, high * 8.), pane = floor(row_), in_ = row_ - pane - .5; // the water never lies quite still, so no window has a clear edge
      house += step(.52, h21(pane + 40.)) * exp(-in_.x * in_.x * 34. - in_.y * in_.y * 8.) * late_ * mix(vec3(1., .6, .27), vec3(.7, .85, 1.), step(.8, h21(pane))) * (.12 + .5 * h21(pane + 9.));
      vec4 q = uLxAll[${Z.near}], m = uLxAll[${Z.beams}]; float rows = ${(Q*2+256).toFixed(1)}; vec2 u = (litAt.xz - q.xy) * q.z, v = (litAt.xz - m.xy) * m.z, along_ = r.xz / (length(r.xz) + 1e-4);
      if (q.w > 0. && all(greaterThan(u, vec2(.005))) && all(lessThan(u, vec2(.995)))) {
        vec2 k = vec2(u.x * .5, u.y * ${Q.toFixed(1)} / rows); vec4 way = texture2D(uLxLamps, k + vec2(0., ${Q.toFixed(1)} / rows)); way.xyz /= max(way.w, 1e-4); float far2 = length(way.xz), side = max(dot(along_, way.xz) / max(far2, 1e-4), 0.), up_ = high - way.y / max(far2, .05);
        lamp_ += texture2D(uLxLamps, k).rgb * smoothstep(.05, .5, far2) * (pow(side, 300.) * 6. + pow(side, 60.) * .5) * (.2 + .8 * exp(-up_ * up_ * 5.));
      }
      if (m.w > 0. && all(greaterThan(v, vec2(.01))) && all(lessThan(v, vec2(.99)))) {
        vec2 k = vec2(v.x * ${(256/(Q*2)).toFixed(6)}, (${(Q*2).toFixed(1)} + v.y * ${256 .toFixed(1)}) / rows); vec4 way = texture2D(uLxLamps, k + vec2(${(256/(Q*2)).toFixed(6)}, 0.)); vec2 to = way.xz / max(length(way.xz), 1e-4);
        lamp_ += texture2D(uLxLamps, k).rgb * pow(max(dot(along_, to), 0.), 200.) * 6.;
      }
      lamp_ *= late_ / (1. + .3 * max(lamp_.r, max(lamp_.g, lamp_.b)));
    }
    radiance = mix(radiance, mix(house, getIBLRadiance(geometryViewDir, geometryNormal, .1), smoothstep(roof - .06, roof + .06, high)) + lamp_, gPool);
  }
#endif`,_2=`
  if (kind > 10.5 && kind < 11.5) {
    vec2 g = vGrid, e = fwidth(g) * .7 + 1e-4; float bar_ = abs(fract(g.x / .12) - .5) * .12, rail = min(min(abs(g.y - .95), abs(g.y - .06)), abs(g.y - .78)), ring = abs(length(vec2((fract(g.x / .36) - .5) * .36, g.y - .42)) - .12);
    float far_ = smoothstep(.03, .09, e.x), cover = max(max(1. - smoothstep(.007 - e.x, .007 + e.x, bar_), 1. - smoothstep(.013 - e.y, .013 + e.y, rail)), 1. - smoothstep(.007 - e.x, .007 + e.x, ring));
    diffuseColor = vec4(vec3(.012, .013, .014), mix(cover, .3, far_)); sRough = .5; slope = vec2(0.);
  }
`,e4=`
  // Between the last individual trees, shade the crowns in the wood itself.
  // Looking across a slope one sees the tip farther up the hill than the trunk.
  if (uTreeRange > 0. && kind == 3. && sub == 3. && dist > 40.) {
    float wood = smoothstep(.32, .96, dist / uTreeRange), grain_ = vnoise(at * 1.45) * .64 + vnoise(at * 3.7) * .36;
    vec2 p = at / 7.3 + .12 * vec2(big, grain_), lean = gEye.xz * min(1.95, 1.1 / max(.1, dot(gEye, gUp)));
    vec2 cell = floor(p + lean * .5), side = vec2(0.);
    float top = 0.;
    for (int j = -1; j <= 1; j++) for (int i = -1; i <= 1; i++) {
      vec2 q = cell + vec2(i, j), d = p - q - .5 - (vec2(h21(q), h21(q + 24.)) - .5) * .87;
      float r = h21(q + 51.), y = clamp(-dot(d, lean) / (.04 + dot(lean, lean)), 0., 1.);
      vec2 e = d + lean * y;
      float tip = y / (.43 + .61 * r);
      float edge = length(e) * (1.3 - .3 * r) + .41 * tip + .46 * (grain_ - .5);
      float bough = (1. - smoothstep(.36, .49, edge)) * (.46 + .22 * r + .32 * tip);
      if (bough > top) { top = bough; side = e; }
    }
    #ifdef SNOW
      vec3 tone = mix(vec3(.2,.25,.29), vec3(.77,.86,.93), top);
    #else
      vec3 tone = mix(vec3(.014,.024,.009), vec3(.068,.099,.026), top);
      diffuseColor.rgb = mix(diffuseColor.rgb, vec3(.034,.052,.012) * (.34 + .72 * big + .5 * grain_), smoothstep(40., 90., dist));
      wood = max(wood, .56 * smoothstep(45., 105., dist));
    #endif
    diffuseColor.rgb = mix(diffuseColor.rgb, tone * (.17 + 1.08 * grain_ + .62 * big), wood);
    slope += (side * 2. + vec2(grain_ - .5, .5 - grain_) * 1.3) * wood;
  }
  if (upright < .5) normal = normalize(normal + (viewMatrix * vec4(slope.x, 0., slope.y, 0.)).xyz);`;function t4(e,t=0){let n=t===2,r=new it({side:t,alphaToCoverage:n});return r.defines={...r.defines,MIRROR:`vec2(${c2.MIRROR}) * vec2(step(.001, gReflection), gReflection)`},e&&Object.assign(r,{polygonOffset:!0,polygonOffsetFactor:-e*.4,polygonOffsetUnits:-e*6}),l4(r,n?`surface+iron`:`surface`,[`uniform vec3 uGroundGrid; attribute vec4 tint; attribute vec2 grid; varying vec4 vTint; varying vec2 vGrid; varying vec3 vSpot;`,`vTint = tint; vGrid = grid; vSpot = (modelMatrix * vec4(position, 1.)).xyz; vSpot.xz = vSpot.xz * uGroundGrid.z + uGroundGrid.xy;`],[`varying vec4 vTint; varying vec2 vGrid; varying vec3 vSpot; uniform vec3 uStone; uniform float uTreeRange;
`+l2+(n?``:u2)+d2+f2+p2+m2,h2+(n?_2+a2:``),e4],e=>e.replace(`#include <lights_fragment_begin>`,K.lights_fragment_begin.replace(`directLight.color *= sun_;`,`directLight.color *= sun_ * sShade;`)).replace(`#include <lights_fragment_maps>`,`#include <lights_fragment_maps>
${g2}`),{...oy,uRunoff:n4.runoff,uBaseWet:n4.baseWet})}var n4={time:{value:0},was:{value:0},back:{value:new ae},come:{value:0},clear:{value:0},path:{value:new B},night:{value:0},wet:{value:0},baseWet:{value:0},rain:{value:0},runoff:{value:new H},snow:{value:0},sun:{value:new B(0,1,0)},sunColour:{value:new u},top:{value:new u},low:{value:new u},sky:{value:null},old:{value:0},stone:{value:new u},fall:{value:0}},r4=`if (vViewPosition.z < uClear && sift_() >= smoothstep(uClear - 1.3, uClear, length(vViewPosition))) discard;`,i4=`
  if (vViewPosition.z < uPath.z && uClear > 0.) {
    float t = vViewPosition.z / uPath.z;
    vec2 off = vViewPosition.xy - t * uPath.xy;
    float side = length(off * vec2(1., .52));
    float fade = smoothstep(0., .4, uPath.z - vViewPosition.z) * (1. - smoothstep(.32, .78, side));
    if (sift_() >= 1. - fade) discard;
  }`;function a4(e,t=!1){if(e.userData.plant)return e;let n=e.onBeforeCompile,r=e.customProgramCacheKey();return e.customProgramCacheKey=()=>r+(t?`/stem`:`/leaves`),e.userData.plant=!0,e.onBeforeCompile=function(e,r){n.call(this,e,r),e.uniforms.uClear=n4.clear,e.uniforms.uPath=n4.path;let i=`#include <clipping_planes_fragment>`;e.fragmentShader=`uniform float uClear; uniform vec3 uPath;
`+e.fragmentShader.replace(i,i+`
`+(t?``:r4)+i4)},e}var o4=`
float h21(vec2 p){ vec3 q = fract(vec3(p.xyx) * .1031); q += dot(q, q.yzx + 33.33); return fract((q.x + q.y) * q.z); }
float vnoise(vec2 p){ vec2 i = floor(p), f = fract(p); f = f*f*(3.-2.*f);
  return mix(mix(h21(i), h21(i+vec2(1,0)), f.x), mix(h21(i+vec2(0,1)), h21(i+vec2(1,1)), f.x), f.y); }
float fbm(vec2 p){ float a = .5, s = 0.; for(int i=0;i<4;i++){ s += a*vnoise(p); p = p*2.03+17.; a *= .5; } return s; }
`,s4=`${ph}
uniform sampler2DArray uMatC, uMatN; uniform vec3 uMean[15]; uniform vec3 uSun, uSunColour, uTop, uLow; uniform float uOld, uFall;
/** One material at a point: its colour as it is, its colour compared with its mean, its slope and its roughness. */
struct Skin { vec3 raw; vec3 rel; vec2 n; float r; };
Skin skinOf(int l, vec2 m, float size) {
  vec3 uv = vec3(m.x / size, -m.y / size, float(l)); vec4 b = texture(uMatN, uv); Skin s;
  s.raw = texture(uMatC, uv).rgb; s.rel = s.raw / uMean[l]; s.n = b.xy * 2. - 1.; s.r = b.z; return s;
}
/** The same without visible repeats: two copies, shifted by chance, that fade into each other. */
Skin skinFree(int l, vec2 m, float size) {
  vec2 uv = vec2(m.x, -m.y) / size, dx = dFdx(uv), dy = dFdy(uv); float k = vnoise(uv * .55 + 7.) * 9., i = floor(k), f = smoothstep(.25, .75, fract(k));
  vec3 a = vec3(uv + sin(vec2(3., 7.) * i), float(l)), b = vec3(uv + sin(vec2(3., 7.) * (i + 1.)), float(l));
  vec4 n = mix(textureGrad(uMatN, a, dx, dy), textureGrad(uMatN, b, dx, dy), f); Skin s;
  s.raw = mix(textureGrad(uMatC, a, dx, dy).rgb, textureGrad(uMatC, b, dx, dy).rgb, f); s.rel = s.raw / uMean[l]; s.n = n.xy * 2. - 1.; s.r = n.z; return s;
}
/** The directions in which a picture runs over a surface, for bumps on anything that has picture coordinates. */
mat3 frameOf(vec3 p, vec3 n, vec2 uv) {
  vec3 a = dFdx(p), b = dFdy(p), c = cross(b, n), d = cross(n, a); vec2 s = dFdx(uv), t = dFdy(uv); vec3 T = c * s.x + d * t.x, B = c * s.y + d * t.y;
  float k = inversesqrt(max(max(dot(T, T), dot(B, B)), 1e-12)); return mat3(T * k, B * k, n);
}
float grey(vec3 c) { return dot(c, vec3(.3, .59, .11)); }
/** What curved lacquer mirrors: the same street, but nothing in it has a sharp edge, and below the horizon lies the road. */
vec3 street_(vec3 r) {
  float flat_ = length(r.xz) + 1e-3, high = r.y / flat_; vec2 d = r.xz / flat_;
  float roof = .2 + .5 * vnoise(d * 2.1 + 9.) + .16 * vnoise(d * 6.7 + 3.);
  vec3 sky = lxSkyAt(r, 1.5);
  vec3 front = mix(vec3(.17, .14, .11), vec3(.27, .25, .21), vnoise(d * 3.4 + 21.)) * (uLow + .15) * (.6 + .3 * vnoise(d * 4. + 5.)) * (1. - .6 * uNight), road = vec3(.13, .13, .135) * (uLow + uSunColour * .25 + .1);
  vec3 all = mix(front, sky, smoothstep(roof - .16, roof + .2, high));
  return mix(road, all, smoothstep(-.12, .07, high)) + uSunColour * pow(max(dot(r, uSun), 0.), 900.) * 14.;
}
`,c4=()=>({uTime:n4.time,uNight:n4.night,uWet:n4.wet,uRain:n4.rain,uSun:n4.sun,uSunColour:n4.sunColour,uTop:n4.top,uLow:n4.low,uLxSky:n4.sky,uOld:n4.old,uStone:n4.stone,uFall:n4.fall,...ay,...np});function l4(e,t,n,r,i=e=>e,a={}){let o=r[1].includes(`mirrored(`);return e.onBeforeCompile=e=>{Object.assign(e.uniforms,c4(),o&&t_,a),e.vertexShader=e.vertexShader.replace(`#include <common>`,`#include <common>
${n[0]}`).replace(`#include <begin_vertex>`,`#include <begin_vertex>
${n[1]}`),e.fragmentShader=e.fragmentShader.replace(`#include <common>`,`#include <common>
uniform float uTime, uNight, uWet, uRain;
${o4}
${s4}
${o?__:``}
${r[0]}`).replace(`#include <color_fragment>`,r[1]).replace(`#include <roughnessmap_fragment>`,`float roughnessFactor = sRough;`).replace(`#include <metalnessmap_fragment>`,`float metalnessFactor = sMetal;`).replace(`#include <normal_fragment_maps>`,r[2]).replace(`#include <emissivemap_fragment>`,`totalEmissiveRadiance += sGlow;`),e.fragmentShader=i(e.fragmentShader)},e.customProgramCacheKey=()=>t,e}var u4=`
vec3 awning(float r) { return r < .2 ? vec3(.02,.07,.05) : r < .4 ? vec3(.03,.045,.09) : r < .55 ? vec3(.2,.03,.02) : r < .7 ? vec3(.035,.035,.04) : r < .82 ? vec3(.42,.24,.04) : r < .92 ? vec3(.3,.28,.24) : vec3(.05,.13,.16); }
/** The room behind a window: the line of sight d meets a wall, the floor or the ceiling of a box. */
vec3 room(vec2 q, vec2 size, vec3 d, float deep, float r) {
  vec2 e = vec2(abs(d.x) < 1e-3 ? 1e-3 : d.x, abs(d.y) < 1e-3 ? 1e-3 : d.y), t2 = (step(0., e) * size - q) / e; float tb = deep / max(-d.z, .05), t = min(tb, min(t2.x, t2.y));
  vec3 p = vec3(q, 0.) + d * t; float a = fract(r * 7.3), b = fract(r * 13.1);
  vec3 wall = mix(mix(vec3(.66, .6, .5), vec3(.42, .5, .52), a), vec3(.6, .42, .34), step(.8, b)), c = wall;
  if (t == t2.y) c = e.y > 0. ? vec3(.8, .78, .74) : vec3(.27, .17, .1) * (.8 + .4 * step(.5, fract(p.x * 4.))); else if (t < tb) c *= .75;
  if (t == tb) { // pictures
    vec2 w = p.xy;
    { vec2 m = abs(w - vec2(size.x * (.3 + .4 * a), size.y * .56)); c = mix(c, vec3(b, fract(b * 5.), fract(b * 9.)) * .5, step(m.x, .32) * step(m.y, .24)); c = mix(c, vec3(.12, .08, .06), step(w.y, .75) * step(.35, b)); }
  }
  return c * (.35 + .65 * exp(-t * .28)) * mix(1.15, .8, clamp(-p.z / deep, 0., 1.));
}
// Shops. Everything is measured in metres: x along the shop, y up from its floor. s: how soft edges have to be at this distance.
float slab_(vec2 p, vec2 r, float s) { vec2 a = abs(p) - r; return 1. - smoothstep(-s, s, max(a.x, a.y)); }
float oval_(vec2 p, vec2 r, float s) { return 1. - smoothstep(-s, s, (length(p / r) - 1.) * min(r.x, r.y)); }
vec3 cloth_(float k) { return k < .25 ? vec3(.03,.035,.045) : k < .46 ? vec3(.065,.115,.16) : k < .62 ? vec3(.18,.19,.12) : k < .77 ? vec3(.26,.08,.05) : k < .88 ? vec3(.38,.23,.12) : vec3(.54,.48,.38); }
#define PUT(colour, much) o = mix(o, vec4(colour, 1.), much)
float limb_(vec2 p, vec2 a, vec2 b, float r, float s) { vec2 d = b - a, q = p - a; return 1. - smoothstep(-s, s, length(q - d * clamp(dot(q, d) / dot(d, d), 0., 1.)) - r); }
/** In profile, facing right. The standing figure is behind a counter. */
void guest_(inout vec4 o, vec2 p, float k, float s, bool staff) {
  if (abs(p.x - .1) > .5 + s || p.y > 1.6 + s) return;
  float a = fract(k * 13.), b = fract(k * 9.), pose = fract(k * 31.);
  vec3 top = cloth_(k) * .58, skin = mix(vec3(.4,.23,.14), vec3(.11,.06,.04), b), hair = mix(vec3(.018,.012,.01), vec3(.18,.09,.045), a * a);
  if (p.y < .7 + s && !staff) {
    vec2 knee = vec2(.36,.52), foot = vec2(.22 + .27 * b,.07);
    PUT(vec3(.038,.045,.06), limb_(p, vec2(0.,.54), knee, .078, s));
    PUT(vec3(.03), max(limb_(p, knee, foot, .055, s), limb_(p, foot, foot + vec2(.14,-.03), .04, s)));
  }
  if (p.y < .4 - s) return;
  vec2 shoulder = vec2(.28 * a - .1, 1. + .14 * b), head = shoulder + vec2(.035 + .09 * a,.23 - .055 * a);
  vec2 elbow = vec2(.06 + .17 * pose,.81), hand = pose > .72 ? head + vec2(.1,-.085) : vec2(.4,.805 + .08 * pose);
  PUT(skin, limb_(p, shoulder, head, .058, s));
  PUT(top, limb_(p, vec2(-.025,.61), shoulder, .125 + .03 * b, s));
  vec2 h = p - head; h.x += h.y * (.23 - a * .48);
  PUT(skin, max(oval_(h, vec2(.092,.123), s), oval_(h - vec2(.084,-.014), vec2(.036,.023), s)));
  PUT(hair, max(oval_(h - vec2(-.016,.064), vec2(.109,.083), s), oval_(h + vec2(.077,.024), vec2(.057, b < .4 ? .19 : .082), s)));
  if (a > .74) PUT(hair, oval_(h + vec2(.13,-.08), vec2(.063,.067), s));
  PUT(top * 1.45, max(limb_(p, shoulder, elbow, .062, s), limb_(p, elbow, hand, .041, s)));
  PUT(skin, oval_(p - hand, vec2(.046,.036), s));
}
/** A case with recessed shelves. Spines, jars and cartons have different outlines. */
vec3 goods_(vec2 p, float k, float s, bool books) {
  float pitch = (books ? .31 : .39) + .1 * k, row = floor(p.y / pitch), y = fract(p.y / pitch);
  float u = (p.x + row * .31) / (books ? .066 : .138), one = h21(vec2(floor(u), row + k * 17.));
  float batch = h21(vec2(floor(u / 3.), row + k * 41.));
  float h = books ? .55 + .4 * one : .48 + .4 * batch, x = abs(fract(u) - .5);
  float wide = books ? .45 : .41 - .23 * step(.55, batch) * smoothstep(h - .19, h - .12, y);
  float on = step(.13, batch) * step(.1, one) * step(x, wide) * step(y, h);
  vec3 stock = cloth_(books ? one : batch) * (.65 + .42 * one + .42 * step(abs(y - h * .68), books ? .035 : .12));
  vec3 c = mix(vec3(.042,.029,.021), stock, on) * (.68 + .4 * y - .31 * x);
  c = mix(c, vec3(.25,.15,.085), step(y,.075));
  return mix(c, vec3(.165,.12,.085), smoothstep(.014,.066,s));
}
/** The first row starts on either side of the entrance. The second can have a counter across the back. */
vec4 stands_(float kind, vec2 p, bool rear, float r, float s, float aisle, float span, vec3 wood) {
  vec4 o = vec4(0.); float y = p.y, a = fract(r * 17.), b = fract(r * 31.);
  // 1 dining, 2 retail, 3 clothes, 4 reception, 5 cafe, 6 bar, 7 books, 8 salon, 9 gallery, 10 groceries, 11 bicycles.
  if (kind == 11. && rear) kind = 4.; // Service counter behind the bikes.
  bool counter = rear && kind >= 4. && kind <= 6., dining = kind == 1. || kind == 5. || kind == 6., books = kind == 7.;
  if (y > (dining && !counter ? 4.6 : 2.24) + s) return o;
  float x, w, k, j;
  if (counter) {
    float halfW = min(span * .46, 1.45 + b);
    x = (p.x - span * .5) * (a < .5 ? -1. : 1.) + (span * .5 - halfW) * .61;
    if (abs(x) > halfW + s || y > 2. + s) return o;
    if (y < 1.025) {
      vec3 front = wood * (.74 + .23 * step(.065,fract(x * 8.))) * (.46 + .54 * smoothstep(.78,1.,1. - abs(y - .55) * .53));
      return vec4(y > .96 ? vec3(.55,.42,.28) : front, 1.);
    }
    w = span; k = a; j = b;
  } else {
    // In a narrow shop the aisle ends at a single display against the back.
    float gap = rear ? .58 : .76, run = (p.x < aisle ? aisle : span - aisle) - gap, fromDoor = abs(p.x - aisle) - gap;
    if (rear && span < 3.85) { run = span; fromDoor = p.x; }
    if (fromDoor < 0. || run < .68) return o;
    float pitch = kind == 11. ? 2.2 : (dining ? 1.83 : 1.44) + .91 * fract(r * 13. + (rear ? .49 : 0.));
    w = run / max(1., floor(run / pitch + .24));
    float u = fromDoor / w;
    k = h21(vec2(floor(u) + (p.x < aisle && run < span ? 7. : 0.) + (rear ? 13. : 0.),r * 57.)); j = fract(k * 21.);
    x = (fract(u) - .5) * w + (k - .5) * clamp(w - 1.78,0.,.65);
  }
  float ax = abs(x), rise = kind == 6. ? .23 : 0., seat = .49 + .1 * b;
  bool solo = w < 1.68;
  float dx = solo ? (j < .5 ? x : -x) + .23 : seat - ax;
  // One profile per half table. Only evaluate the figure on this side.
  vec2 person = vec2(0.); float suit = -1.;
  if (counter) {
    person = vec2(.47 - x, y - (kind == 4. ? .08 : .41)); if (b > .17) suit = a;
  } else if (dining) {
    if (w < 1.07) return o;
    if (y > 1.79) {
      if (j < .25 || (rear && a < .6)) return o;
      float dy = y - (2.06 + .42 * b + .13 * j);
      PUT(vec3(.024), slab_(vec2(x,dy - 1.3), vec2(.009,1.3), s));
      float shade = a < .45 ? oval_(vec2(x,dy), vec2(.115,.154), s) : slab_(vec2(x,dy), vec2(.162 - dy * .52,.105), s);
      PUT(dy > -.05 && a > .45 ? wood * .48 : vec3(3.8,2.55,1.35), shade);
      return o;
    }
    y -= rise; person = vec2(dx,y);
    float guest = solo || x < 0. ? k : fract(k * 7.7);
    if (guest > .24 + .26 * a) suit = fract(guest * 13.7);
  } else if (kind == 8. && !rear && k > .27) { person = vec2(x,y - .11); suit = j; }
  if (suit >= 0.) guest_(o, person, suit, s, counter && kind != 4.);
  if (counter) {
    vec2 q = vec2(x + .35, y - 1.025);
    if (kind == 5.) { // Espresso machine, group heads, cups and a grinder.
      PUT(vec3(.12), slab_(q - vec2(0.,.21), vec2(.42,.21), s));
      PUT(vec3(.52,.47,.39), slab_(q - vec2(0.,.35), vec2(.45,.12), s));
      PUT(vec3(.03), slab_(vec2(abs(q.x) - .19,q.y - .22), vec2(.075,.055), s));
      PUT(vec3(.8,.74,.62), slab_(vec2(abs(q.x) - .19,q.y - .064), vec2(.06,.064), s));
      PUT(vec3(.07), slab_(q - vec2(.61,.19), vec2(.09,.19), s));
      PUT(wood, slab_(q - vec2(.61,.5), vec2(.08 + .28 * (q.y - .38),.13), s));
    } else if (kind == 6.) {
      PUT(vec3(.57,.34,.11), max(slab_(vec2(abs(q.x) - .19,q.y - .18), vec2(.034,.18), s), slab_(q - vec2(0.,.34), vec2(.29,.038), s)));
      PUT(vec3(.085), slab_(vec2(abs(q.x) - .11,q.y - .395), vec2(.034,.11), s));
    } else PUT(vec3(.028), max(slab_(q - vec2(0.,.25), vec2(.28,.17), s), slab_(q, vec2(.036,.14), s)));
  } else if (dining) {
    float tableX = solo ? dx - .44 : x;
    if (rise > .0) PUT(wood, slab_(vec2(dx,y - .02), vec2(.19,.024), s));
    PUT(wood, slab_(vec2(dx,y - .445), vec2(.21,.029), s));
    PUT(wood * .67, slab_(vec2(dx + .19,y - .69), vec2(rear && b > .5 ? .067 : .024,.27 + .15 * a), s));
    PUT(wood, slab_(vec2(abs(dx) - .17,y - .19), vec2(.021,.25 + rise), s));
    PUT(vec3(.026), slab_(vec2(tableX,y - .32), vec2(.036,.4 + rise), s));
    PUT(wood * 1.6, slab_(vec2(tableX,y - .74), vec2(solo ? .26 : seat - .16,.029), s));
    PUT(vec3(.76,.69,.55), slab_(vec2(tableX + .2 * j - .1,y - .823), vec2(.042,.055), s));
  } else if (kind == 2. || books || kind == 10.) {
    float halfW = min(w * .45, .51 + .38 * j), h = rear ? 1.41 + .79 * k : .5 + .42 * k;
    if (ax > halfW + s || y > h + .47 + s) return o;
    if (y <= h) {
      vec3 stock = wood;
      if (rear && ax < halfW - .045 && y < h - .05) stock = goods_(vec2(x,y), k, s, books);
      else stock *= .63 + .34 * smoothstep(.0,.14,h - y) + .26 * step(halfW - .056,ax);
      return vec4(y > h - .046 ? wood * 1.8 : stock, 1.);
    }
    if (rear) return o;
    float pitch = kind == 10. ? .17 : .26, u = (x + halfW) / pitch, v = h21(vec2(floor(u),k * 9.)), off = (fract(u) - .5) * pitch;
    if (v > .16 && u >= 0. && (floor(u) + 1.) * pitch <= halfW * 2.) {
      if (books) {
        PUT(cloth_(v), slab_(vec2(off,y - h - .155), vec2(.106,.155), s));
        PUT(vec3(.74,.65,.49), slab_(vec2(off,y - h - .225), vec2(.073,.018), s));
      } else if (kind == 2.) {
        float tall = .14 + .29 * v;
        PUT(cloth_(j) * (.93 - off * 2.), slab_(vec2(off,y - h - tall * .5), vec2(.093,tall * .5), s));
        PUT(vec3(.62,.55,.42), slab_(vec2(off,y - h - tall * .63), vec2(.085,.048), s));
      } else {
        PUT(mix(vec3(.2,.28,.055),vec3(.55,.14,.042),j) * (.65 + v), oval_(vec2(off,y - h - .065), vec2(.085,.072 + .035 * v), s));
      }
    }
  } else if (kind == 11.) {
    // A bike on a low plinth, with the aisle clear between the displays.
    if (w < 1.46) return o;
    vec2 q = vec2(x * (p.x < aisle ? 1. : -1.),y - .61) / min(1.,w * .49);
    if (q.y < 0.) return vec4(wood * (q.y > -.05 ? 1.6 : .7),1.);
    float radius = length(vec2(abs(q.x) - .54,q.y - .35));
    vec3 dark = vec3(.012), paint = j < .5 ? vec3(.74,.12,.024) : vec3(.015,.32,.35);
    PUT(dark, 1. - smoothstep(-s,s,abs(radius - .316) - .036));
    PUT(vec3(.31), 1. - smoothstep(-s,s,abs(radius - .285) - .008));
    vec2 hub = vec2(-.54,.35), crank = vec2(-.1,.31), seat = vec2(-.23,.79), head = vec2(.34,.88);
    PUT(dark, max(limb_(q,seat,vec2(-.27,.96),.02,s),limb_(q,head,vec2(.31,1.09),.021,s)));
    PUT(dark, max(slab_(q - vec2(-.28,.96),vec2(.135,.033),s),slab_(q - vec2(.36,1.09),vec2(.082,.027),s)));
    PUT(paint, max(limb_(q,hub,crank,.018,s),limb_(q,hub,seat,.018,s)));
    PUT(paint, max(limb_(q,seat,head,.025,s),limb_(q,seat,crank,.029,s)));
    PUT(paint, max(limb_(q,crank,head,.045,s),limb_(q,head,vec2(.54,.35),.027,s)));
    PUT(dark, oval_(q - crank,vec2(.093),s));
    PUT(vec3(.25), limb_(q,crank,crank + vec2(.11,-.11),.016,s));
    PUT(dark, slab_(q - crank - vec2(.11,-.11),vec2(.06,.017),s));
  } else if (kind == 3.) {
    // Some windows mix a rail with the figures. The two never occupy the same spot.
    if (rear == (p.x < aisle && a > .58 && span >= 3.85)) {
      vec3 top = cloth_(k), low_ = cloth_(j);
      float lean = (j - .5) * .21;
      PUT(wood, slab_(vec2(x,y - .09), vec2(.36,.09), s));
      x -= lean * clamp(y - .18,0.,.92); ax = abs(x);
      PUT(low_, slab_(vec2(ax - .09 - .07 * (.96 - y),y - .59), vec2(.052 + .025 * y,.41), s));
      if (j > .55) PUT(top * .8, slab_(vec2(x,y - .9), vec2(.19 + .24 * (1.1 - y),.25), s));
      PUT(top * .65, slab_(vec2(ax - .224 - .08 * (1.5 - y),y - 1.28), vec2(.05,.29), s));
      PUT(top * (1. - .23 * step(x,.0)), slab_(vec2(x,y - 1.29), vec2(.165 + .2 * abs(y - 1.2),.28), s));
      PUT(vec3(.62,.57,.5), max(slab_(vec2(x,y - 1.61), vec2(.05,.06), s), oval_(vec2(x,y - 1.76), vec2(.085,.125), s)));
    } else {
      float rail = min(.8,w * .42), hook = x * 11., fold = h21(vec2(floor(hook),r * 40.));
      PUT(vec3(.32), max(slab_(vec2(x,y - 1.74), vec2(rail,.017), s), slab_(vec2(ax - rail,y - .87), vec2(.017,.87), s)));
      if (ax < rail - .045 && fold > .1) {
        PUT(vec3(.16), slab_(vec2((fract(hook) - .5) * .09,y - 1.66), vec2(.009,.08), s));
        PUT(cloth_(fract(floor(hook * .31) * .3 + j)) * (.62 + .47 * fold), slab_(vec2(0.,y - 1.24 + .15 * fold), vec2(1.,.38 + .15 * fold), s));
      }
    }
  } else if (kind == 8.) { // Salon chair with a footrest, facing a lit mirror.
    if (rear) {
      float rim = max(ax - .42, abs(y - 1.52) - .64);
      PUT(rim > -.035 ? vec3(1.65,1.32,.94) : vec3(.24,.3,.32) * (.65 + .4 * step(.3,y - x)), 1. - smoothstep(-s,s,rim));
      PUT(wood, slab_(vec2(x,y - .46), vec2(.47,.46), s));
    } else {
      PUT(vec3(.32), max(slab_(vec2(x,y - .26), vec2(.052,.26), s), slab_(vec2(x - .23,y - .16), vec2(.29,.023), s)));
      PUT(vec3(.032), max(slab_(vec2(x,y - .49), vec2(.27,.09), s), slab_(vec2(x + .22,y - .78), vec2(.07,.29), s)));
    }
  } else if (kind == 9.) { // Glazed pots on plinths.
    float h = .66 + .43 * k, dy = y - h, belly = .12 + .1 * j;
    PUT(vec3(.57,.53,.45), slab_(vec2(x,y - h * .5), vec2(.3,h * .5), s));
    PUT(cloth_(j) * (1.35 - x * 2.), max(oval_(vec2(x,dy - .2), vec2(belly,.22), s), slab_(vec2(x,dy - .37), vec2(.076,.11 + .22 * k), s)));
  } else {
    if (ax > .48 + s || y > 1.61 + s) return o;
    PUT(wood, slab_(vec2(x,y - .24), vec2(.17,.24), s));
    float leaf = vnoise(vec2(x * 13., y * 9.) + k * 40.);
    PUT(vec3(.05,.13,.035) * (.6 + leaf), oval_(vec2(x,y - .95), vec2(.36,.52) * (.65 + .55 * leaf), s));
  }
  return o;
}
#undef PUT
// WARES in shared/locals.ts. Use the street map where it knows the shop.
float wares_(float k, float r) {
  if (k > .5) return k;
  float pick = fract(r * 23.);
  return pick < .22 ? 1. : pick < .38 ? 2. : pick < .53 ? 3. : pick < .65 ? 4. : 5. + floor((pick - .65) * (6. / .35));
}
/** A pool of light on the wall above each panel. */
vec3 panel_(vec2 p, float kind, float r, float s, vec3 wood) {
  float a = fract(r * 11.), u = p.x / (1.67 + 1.12 * a) + r, k = h21(vec2(floor(u),r * 19.));
  float x = fract(u) - .5, ax = abs(x), y = p.y;
  vec3 wall = mix(vec3(.66,.56,.43), a < .5 ? vec3(.14,.21,.18) : vec3(.4,.18,.108), fract(r * 37.));
  if (y < .91) return wood * (.66 + .4 * step(.06,fract(p.x * 7.))) * (.55 + .45 * y);
  if (kind == 6. && ax < .425 && y < 2.42) {
    vec2 f = fract(vec2(p.x * 7.5, (y - .9) * 2.));
    float one = h21(floor(vec2(p.x * 7.5,(y - .9) * 2.)) + r * 8.);
    float h = .52 + .37 * one, w = .31 - .2 * smoothstep(h - .28,h - .2,f.y);
    vec3 glass = mix(vec3(.084,.14,.065),vec3(.5,.18,.045),one) + .42 * step(abs(f.y - .26),.077);
    vec3 shelf = mix(vec3(1.35,.67,.24) * (1. - f.y * .86),glass,step(.14,one) * step(abs(f.x - .5),w) * step(f.y,h));
    return f.y < .082 ? wood : mix(shelf,vec3(.34,.17,.06),smoothstep(.024,.08,s));
  }
  vec2 q = vec2(x * 2., y - 1.68);
  if (kind == 2. || kind == 7. || kind == 10.) {
    if (ax < .44 && y < 2.42) return goods_(p, k, s, kind == 7.);
  } else if (kind == 1. || kind == 5.) {
    // A printed list above the counter, chalk specials beside the tables.
    bool cafe = kind == 5.;
    q.y -= cafe ? .35 : .06;
    float w = cafe ? .84 : .32 + .24 * k, h = cafe ? .42 : .53;
    if (mod(floor(u), 3.) < 1. && abs(q.x) < w && abs(q.y) < h) {
      if (abs(q.x) > w - .04 || abs(q.y) > h - .04) return wood;
      float row = (q.y + h) * (7. + 4. * a), col = q.x / w;
      float line = step(.78,fract(row)) * step(abs(q.y),h - .14) * step(abs(col),.82);
      line *= step(col,.1 + .43 * fract(floor(row) * .38 + k)) + step(.63,col);
      float ink = line + .8 * step(abs(q.y - h + .1),.023) * step(abs(col),.46);
      if (cafe) return mix(vec3(.81,.65,.4), vec3(.21,.05,.025), ink);
      return mix(vec3(.03,.06,.05), vec3(.14,.034,.02), r) + vec3(.69,.58,.43) * ink;
    }
  } else if (kind == 9.) {
    // Only the gallery hangs prints. Neighbouring units alternate portrait and landscape.
    vec2 halfSize = r < .5 ? vec2(.32 + .16*k,.64) : vec2(.75,.32 + .13*k);
    vec2 edge = abs(q) - halfSize;
    float rim = max(edge.x,edge.y);
    if (rim < s) {
      vec2 uv = q / halfSize;
      vec2 at = uv - vec2(1.6*k - .8,1.8*a - .9);
      float sweep = mod(floor(u),2.) < 1. ? length(at) : max(abs(at.x),abs(at.y));
      vec3 art = mix(vec3(.75,.61,.42),cloth_(fract(k*5.)),step(sweep,.42 + .5*r));
      if (uv.y < (a - .5)*uv.x + k - .64) art = mix(art,cloth_(fract(k*3. + r)),.79);
      wall = mix(wall, rim > -.035 ? wood : rim > -.093 ? vec3(.8,.76,.66) : art, 1. - smoothstep(-s,s,rim));
    }
  } else if (kind == 11.) {
    float rim = abs(length(q) - .34);
    if (rim < .04 + s) wall = mix(vec3(.026),wall,smoothstep(.025,.04 + s,rim));
  } else if ((kind == 8. || kind == 3.) && k > .23 && ax < .23 && y < 2.32) {
    wall = ax > .21 || y > 2.27 ? wood : vec3(.26,.34,.36) + .13 * step(.42,fract(x - y*.54));
  } else if (k < .56) {
    wall = mix(wood * .49,wood, smoothstep(.07,.18,fract(p.x * 12.)));
  }
  vec2 spot = vec2(x * 4., (y - 2.14) * .78);
  return wall * (.53 + 1.23 / (1. + 2.7 * dot(spot,spot)));
}
/** Stop as soon as a piece of furniture hides the rest of the room. */
vec3 store_(vec2 q, vec2 size, vec3 d, float kind, float r, float s, float aisle) {
  float a = fract(r * 7.3), b = fract(r * 19.3), deep = 4.85 + 2.25 * a, dz = max(-d.z,.05);
  vec2 e = vec2(abs(d.x) < 1e-3 ? 1e-3 : d.x, abs(d.y) < 1e-3 ? 1e-3 : d.y), t2 = (step(0.,e) * size - q) / e;
  float tb = deep / dz, t = min(tb,min(t2.x,t2.y));
  vec3 wood = mix(vec3(.32,.155,.073),vec3(.055,.042,.038),b);
  vec4 seen = vec4(0.);
  for (int i = 0; i < 2; i++) {
    bool rear = i == 1;
    float to = (rear ? 2.72 + 1.28 * b : .68 + .72 * fract(r * 29.)) / dz;
    if (to >= t) break;
    vec2 at = q + d.xy * to;
    vec4 o = stands_(kind, at, rear, r, s, aisle, size.x, wood);
    o.rgb *= (rear ? .82 : 1.17) * (.59 + .41 * smoothstep(.0,1.2,at.y));
    seen += o * (1. - seen.a);
    if (seen.a > .995) return seen.rgb;
  }
  vec3 p = vec3(q,0.) + d * t, c;
  if (t == t2.y) {
    if (e.y > 0.) {
      vec2 g = abs(fract(p.xz / vec2(1.65 + a,1.6 + b)) - .5);
      c = wood + .085 + vec3(3.2,2.7,2.) * step(length(g),.055);
    } else {
      c = mix(wood,vec3(.42,.36,.29),a) * (.77 + .3 * h21(vec2(floor(p.x * 6.),floor(p.z * .7 + p.x))));
      c *= .55 + .45 * smoothstep(.0,.64,min(min(p.x,size.x - p.x),deep + p.z));
    }
  } else {
    // Continue around the corners instead of mirroring the same display on both sides.
    c = panel_(t == tb ? p.xy : vec2(e.x < 0. ? -deep - p.z : size.x + deep + p.z,p.y), kind, r, s, wood);
    c *= (t == tb ? 1. : .8) * (.57 + .43 * smoothstep(0.,.6,min(size.y - p.y,p.y)));
  }
  return seen.rgb + (1. - seen.a) * c * (.36 + .64 * exp(-t * .21));
}`,d4=`
  float sRough = .88, sMetal = 0.; vec3 sGlow = vec3(0.);
  float code = floor(vTint.a * 255. + .5), style = floor(code / 16.), look = code - style * 16., bay = abs(vInfo.x), fh = vInfo.y, seed = fract(vInfo.z), shop = min(floor(vInfo.z), 1.);
  int rooms = int(abs(vInfo.w)), garages = vInfo.w < 0. ? rooms >> 12 : 0;
  float count_ = float(rooms & 255), floors = shop > .5 ? 1. : count_, doorBay = float((rooms >> 8) - (garages << 4)) - 1.;
  if (doorBay >= 32767.) doorBay -= 65536.;
  vec3 tone = pow(vTint.rgb, vec3(2.2)), wall = tone;
  vec2 cell = floor(vGrid), f = fract(vGrid), pw = fwidth(vGrid), size = vec2(bay, fh);
  // Landmark shops have no encoded door. Their panel spans the whole wall, including the floors above.
  if (shop > .5 && rooms < 256) { floors = count_; count_ = 3.; doorBay = floor(cell.x / 3.) * 3.; }
  float dist = length(vViewPosition), r1 = h21(cell + seed * 91.), r2 = h21(cell * 1.7 + seed * 37. + 5.);
  float seen = 1. - smoothstep(.35, 1.1, max(pw.x, pw.y)), closeUp = 1. - smoothstep(16., 60., dist);
  float height = vGrid.y * fh, ground = step(height, fh) * step(0., height); vec2 at = vec2(vGrid.x * bay, height);
  // The wall's own axes: along it, up, and out of it.
  vec3 N = normalize(vWallN), V = normalize((vec4(vViewPosition, 0.) * viewMatrix).xyz); if (dot(N, V) < 0.) N = -N;
  vec3 T = normalize(vec3(-vWallN.z, 0., vWallN.x)); vec3 see = vec3(dot(V, T), V.y, max(dot(V, N), .06)), sun = vec3(dot(uSun, T), uSun.y, dot(uSun, N));
  vec3 bump = vec3(0., 0., 1.);
  vec2 lo = vec2(0.), hi = vec2(0.); float arch = 1., bars = 0., frame = .0, deep = .14, door = 0.; vec3 trim = mix(vec3(.75), tone, .3), base = vec3(1.);
  bool near_ = dist < 150.; float skinK = 1. - smoothstep(90., 150., dist);
  float brown = step(tone.b * 1.6, tone.r) * step(tone.g * 1.35, tone.r);
  // The details of a front, written down by skinOf in worker/buildings.ts. slats: 1 coloured shutters, 2 pale, 3 dark. bare: no mouldings and plain windows. slim: thin frames of metal.
  float slats = 0., bare = 0., slim = 0., mottled = 0., arches = 0., panels = 0., kind = floor(look / 4. + .01), few = look - kind * 4.;
  int what = 0; // 1 brick, 2 plaster, 3 stone, 4 boards, 5 shingles, 6 metal sheets, 7 panels, 8 tiles
  if (style > 11.5 || style < .5) { slim = mod(few, 2.); panels = step(1.5, few); slats = kind; } else if (style < 1.5) { slats = mod(few, 2.) * 3.; mottled = step(1.5, few); arches = kind; }
  else if (style < 2.5) { bare = step(2.5, few); slats = few * (1. - bare); } else if (style > 9.5 && style < 10.5) mottled = step(1.5, few); else if (style > 10.5) slim = min(few, 1.);
  if (style > 11.5) { what = style < 12.5 ? 5 : style < 13.5 ? 1 : 2; style = 0.; } else if (style < .5) what = 4;
  else if (style > 8.5) what = style < 9.5 ? (brown > .5 ? 1 : 3) : style < 10.5 ? 1 : slim > .5 ? (few > 1.5 || fract(seed * 29.) < .55 ? 8 : 2) : 7; else if (style > 7.5) what = 2;
  else if (style < 1.5) what = 1; else if (style < 2.5) what = kind > 2.5 ? 4 : kind > 1.5 || (kind < .5 && bare < .5 && fract(seed * 17.3) > .62) ? 3 : 2; else if (style > 4.5 && style < 5.5) what = 6; else if (style > 5.5) what = brown > .5 ? 1 : style < 6.5 ? 3 : 2; else what = 2;
  if (shop > .5 && height < 0.) { what = 3; wall = vec3(.36, .33, .29); }
  if (what == 1) {
    // Bricks of one house come out of one kiln: nearly the same colour. Only a few old lofts are patched together from whatever was at hand.
    float p = fract(seed * 29.); Skin s; if (near_) { int l = p < .4 ? 4 : p < .62 ? 5 : 6; s = skinOf(l, at, (l == 4 ? 1.25 : l == 5 ? 1.4 : 1.02) * (arches > 2.5 ? 2.3 : 1.)); float k = mottled > .5 ? .9 : l == 4 ? .34 : .4; s.rel = mix(vec3(1.), s.rel, k); s.raw = mix(uMean[l], s.raw, k); } else { s.raw = uMean[4]; s.rel = vec3(1.); s.n = vec2(0.); s.r = .9; }
    vec3 dyed = tone * s.rel; wall = mix(dyed, style > .5 || brown > .5 ? mix(s.raw, dyed, .74) : tone * grey(s.rel), .7); wall = mix(wall, vec3(grey(wall)), .1) * .84; bump.xy = s.n * 1.15 * skinK; sRough = clamp(s.r + .1, .55, 1.); wall *= .93 + .14 * vnoise(at * vec2(.5, .8) + seed * 70.);
    if (arches > 2.5) { // hollow blocks between posts and floors of concrete, some of it rendered
      float post = max(step(abs(fract(vGrid.x / 2.) - .5) * 2. * bay, .13), step(1. - .24 / fh, f.y)), grey_ = max(post, step(.62, h21(vec2(floor(vGrid.x / 2. + .5), cell.y) + seed * 30.))); vec3 pour = vec3(.36, .35, .33) * (.8 + .35 * vnoise(at * 1.7 + seed * 9.));
      wall = mix(wall, pour, grey_ * mix(.6, 1., seen)); bump.xy *= 1. - grey_;
    }
  } else if (what == 2 || what == 3) {
    Skin s; if (near_) { if (what == 3) { s = skinOf(7, at, 2.6); s.rel = mix(vec3(1.), s.rel, .5); s.n *= .45; } else s = skinFree(8, at, 2.2); } else { s.rel = vec3(1.); s.n = vec2(0.); s.r = .9; }
    wall *= mix(vec3(1.), s.rel, .9) * (what == 3 ? 1. : .9 + .2 * vnoise(at * vec2(1.6, .25) + seed * 60.)); wall = mix(wall, vec3(grey(wall)) * 1.06, (what == 3 ? .1 : .34) * vnoise(at * .23 + seed * 80.)); bump.xy = s.n * skinK; sRough = clamp(s.r, .6, 1.);
  } else if (what == 4 && panels > .5) { // siding of large panels
    vec2 g = at / vec2(3.03, .455), i = floor(g); g.x += .5 * mod(i.y, 2.); float j = min(.5 - abs(fract(g.y) - .5), (.5 - abs(fract(g.x) - .5)) * 6.6) * .455, thin = pw.y * fh; wall *= (.98 + .03 * h21(vec2(floor(g.x), i.y) + seed * 9.)) * (.9 + .16 * vnoise(at * vec2(7., 34.) + seed * 9.)) * (1. - .34 * closeUp * min(1., .006 / (thin + .001)) * (1. - smoothstep(.003, .006 + thin, j))); sRough = .6;
  } else if (what == 4) { // boards, each leaning out a little over the one below
    float b = height / .15, e = fract(b); wall *= .93 + .1 * h21(vec2(floor(b), floor(at.x / 3.7 + h21(vec2(floor(b), 2.)) * 5.) + seed * 9.)); float thin = max(pw.y * fh / .15, .001), plain_ = 1. - smoothstep(.3, .8, thin), off_ = abs(fract(e + .445) - .5); wall *= 1. - .55 * closeUp * clamp((.055 + .5 * thin - off_) / thin, 0., min(1., .11 / thin)) * plain_ - .05 * (1. - plain_ * closeUp); bump.y = -.16 * closeUp * plain_; sRough = .72;
  } else if (what == 5) { Skin s; if (near_) s = skinOf(14, at, 1.5); else { s.rel = vec3(1.); s.n = vec2(0.); } wall *= mix(1., grey(s.rel), .9); bump.xy = s.n * skinK; sRough = .85; }
  else if (what == 8) { // small tiles in rows, with streaks where the rain runs down
    vec2 g = at / vec2(.1, .06), t = pw * size / vec2(.1, .06); float fine = 1. - smoothstep(.25, .7, max(t.x, t.y)); vec2 e = .5 - abs(fract(g) - .5); float joint = 1. - smoothstep(.02, .07 + max(t.x, t.y) * .5, min(e.x * 1.6, e.y));
    wall *= mix(1., (.92 + .14 * h21(floor(g) + seed * 5.)) * (1. - .3 * joint), fine) * (1. - .2 * vnoise(vec2(at.x * 1.1, at.y * .07) + seed * 40.)); sRough = mix(.5, .32, fine);
  }
  // Keep brightly coloured cladding in its own finish, like the metal sheets below.
  else if (what == 7 && max(max(vTint.r, vTint.g), vTint.b) - min(min(vTint.r, vTint.g), vTint.b) < .5) {
    float strip = floor(cell.x / 2. + fract(seed * 3.) * 2.), k = h21(vec2(strip, floor(seed * 90.))), band = step(floors - 1.5, cell.y); vec3 dark = vec3(.045, .05, .055), wood_ = vec3(.3, .16, .075), pale = vec3(.6, .59, .56);
    wall = k < .46 ? tone : k < .68 ? pale : k < .86 ? dark : mix(dark, wood_, step(.5, fract(seed * 47.))); wall = mix(wall, dark, band * step(.55, fract(seed * 29.)));
    vec2 g = abs(fract(vec2(at.x / (bay * .5), height / (fh * .5))) - .5) * vec2(bay, fh) * .5; float j = min(bay * .25 - g.x, fh * .25 - g.y); wall *= (.93 + .1 * h21(floor(vec2(at.x / (bay * .5), height / (fh * .5))) + seed * 7.)) * (1. - .5 * closeUp * (1. - smoothstep(.006, .016, j))); sRough = .62;
  }
  else { float w = at.x / .32 * 6.2832; bump.x = -cos(w) * .5 * closeUp; wall *= 1. - .16 * closeUp * (.5 - .5 * sin(w)); sRough = .5; sMetal = .25; }

  // Where the street falls away the wall goes on below the ground floor: a plain foot without half a window in it.
  if (cell.y < max(0., -1. - doorBay)) { if (shop < .5 && style > 2.5 && style < 3.5) wall = vec3(.3, .29, .27); else if (style > .5) wall *= .86; style = 7.; }
  // The grid counts from the start of the wall, even on a strip halfway up the street.
  if (cell.y == 0. && garages != 0 && ((garages >> clamp(int(cell.x), 0, 12)) & 1) != 0) {}
  else if (style < .5) {
    float w = min(.36, .55 / bay); lo = vec2(.5 - w, .32); hi = vec2(.5 + w, .8); trim = mix(vec3(.72, .71, .67), awning(fract(seed * 53.)) + .06, step(.8, fract(seed * 5.))); frame = .11; deep = .09;
    if (slim > .5) { w = min(.4, .9 / bay); lo = vec2(.5 - w, .34); hi = vec2(.5 + w, .78); trim = fract(seed * 5.) < .5 ? vec3(.07, .06, .05) : vec3(.5, .5, .49); frame = .045; deep = .12; bars = 3.; }
    if (r1 > .74) hi = lo; if (cell.y == 0. && cell.x == doorBay && vInfo.x > 0.) { lo = vec2(.5 - w, 0.); hi = vec2(.5 + w, .72); door = 1.; frame = 0.; deep = .16; }
  } else if (style < 1.5) {
    float w = .2 + .06 * fract(seed * 7.); lo = vec2(.5 - w, .22); hi = vec2(.5 + w, .82); trim = fract(seed * 3.3) < .5 ? vec3(.56, .52, .45) : vec3(.3, .17, .12); frame = .0; deep = .17;
    if (arches > .5) { lo.y = .2; trim = vec3(.55, .52, .45); if (arches > 2.5) { lo = vec2(.5 - w * .8, .34); hi = vec2(.5 + w * .8, .76); deep = .12; bars = 3.; } }
    if (arches > 1.5 && arches < 2.5 && ground > .5) { // a white ground floor, with grooves as if it were of large blocks
      float groove = (1. - smoothstep(.0, .02, abs(fract(height / .42) - .5) * .42)) * step(height, fh * .88), band = step(fh * .95, height); wall = vec3(.7, .68, .61) * (.92 + .1 * vnoise(at * .7 + seed)) * (1. - .3 * groove * closeUp + .1 * band); bump = vec3(0., groove * closeUp * .5, 1.); sRough = .8;
    } else {
    // Lintel and sill stand out from the brick. In Europe the lintel is a flat arch of upright bricks.
    vec2 m = f * size, L = lo * size, H = hi * size; float has = step(height, floors * fh), top = has * step(L.x - .12, m.x) * step(m.x, H.x + .12) * step(H.y, m.y) * step(m.y, H.y + .24), sill = has * step(L.x - .1, m.x) * step(m.x, H.x + .1) * step(L.y - .13, m.y) * step(m.y, L.y);
    if (arches > .5) { if (arches < 2.5) { wall = mix(wall, wall * 1.12 * vec3(1.06, .98, .9) * (1. - .3 * closeUp * smoothstep(.36, .46, abs(fract(m.x / .075 + (m.x - bay * .5) * (m.y - H.y) * 3.) - .5))), top * seen); sill *= step(L.y - .08, m.y); } else sill = 0.; top = 0.; }
    float k = max(top, sill) * seen; Skin s; s.rel = vec3(1.); s.n = vec2(0.); if (near_ && k > .01) s = skinOf(3, at, 1.9);
    wall = mix(wall, trim * s.rel, k); bump = mix(bump, vec3(s.n * .4, 1.), k); if (arches < 2.5) wall *= 1. - .45 * has * closeUp * step(L.x - .1, m.x) * step(m.x, H.x + .1) * step(m.y, L.y - .13) * step(L.y - .2, m.y);
    bump.y += k * closeUp * ((1. - smoothstep(0., .05, abs(m.y - H.y - .24))) - (1. - smoothstep(0., .04, abs(m.y - H.y))) + (1. - smoothstep(0., .04, abs(m.y - L.y)))) * .8;
    }
  } else if (style < 2.5) {
    float w = .17 + .08 * fract(seed * 5.3); lo = vec2(.5 - w, .13 + .1 * step(.5, fract(seed * 3.1))); hi = vec2(.5 + w, .82); trim = tone * .75 + .16; frame = .13; deep = .2;
    if (bare > .5 && kind != 1.) { // Lodge windows, paired doors above the stone base
      bool base_ = kind == 2.; float k = min(.37, (base_ ? 1.03 : 1.35) / bay);
      lo = vec2(.5 - k, base_ ? .24 : .08); hi = vec2(.5 + k, .8); bars = 3.; frame = .09; deep = .23; trim = vec3(.085, .046, .027);
      wall *= .7 + .3 * smoothstep(.0, .22, 1. - f.y);
    }
    else if (bare > .5) { float k = .22 + .14 * fract(seed * 5.3); lo = vec2(.5 - k, .3); hi = vec2(.5 + k, .78); trim = tone * .8; frame = 0.; deep = .13; bars = 3.; }
    else {
    float course = smoothstep(.945, .95, f.y); wall *= 1. + .1 * seen * course; bump.y += closeUp * ((1. - smoothstep(0., .02, abs(f.y - .99))) - (1. - smoothstep(0., .012, abs(f.y - .945)))) * .7; }
  } else if (style < 3.5) { lo = vec2(.025, .0); hi = vec2(.975, 1.); trim = fract(seed * 7.7) < .4 ? vec3(.3, .32, .33) : vec3(.1, .11, .12); wall = trim; frame = 0.; deep = .05; sMetal = .6; sRough = .4; bump = vec3(0., 0., 1.); }
  else if (style < 4.5) { lo = vec2(.0, .3); hi = vec2(1., .82); bars = 1.; frame = 0.; deep = .16; if (fract(vGrid.x * .5) < .03) hi = lo; }
  else if (style < 5.5) { lo = vec2(.3, .62); hi = vec2(.7, .82); deep = .06; if (r1 > .35) hi = lo; }
  else if (style < 6.5) { // tall windows with a round top, in a frame of lighter stone
    float w = min(.24, 1.15 / bay); lo = vec2(.5 - w, .2); hi = vec2(.5 + w, .84); deep = .34; trim = tone * .8 + .14; vec2 m = f * size; float r = w * bay, y = hi.y * fh - r;
    float edge = length(vec2(m.x - .5 * bay, max(m.y - y, 0.))) - r; arch = m.y > y && edge > 0. ? 0. : 1.;
    float ring = step(edge, .22) * step(lo.y * fh - .2, m.y) * step(max(abs(m.x - .5 * bay) - r, 0.), .22) * seen; wall = mix(wall, wall * 1.14 + .015, ring); bump.y += ring * closeUp * (1. - smoothstep(0., .03, abs(edge - .2))) * .6;
    float course = smoothstep(.95, .955, f.y); wall *= 1. + .12 * seen * course; bump.y += closeUp * (1. - smoothstep(0., .015, abs(f.y - .95))) * -.6;
  }
  else if (style < 7.5) {}
  else if (style < 8.5) { // open parking decks: dark slots between bands of concrete, with lamps under the ceilings
    vec2 m = f * size; float slot = smoothstep(1.05, 1.08, m.y) * (1. - smoothstep(fh - .34, fh - .31, m.y)) * step(.28, min(m.x, bay - m.x)) * step(height, (floors - .4) * fh) * step(0., height); vec2 g = m + see.xy / see.z * -2.6;
    float lamp = (1. - smoothstep(.0, .12, abs(fract(g.y / fh) - .86))) * step(.6, fract(g.x / 4.)); vec3 dim_ = vec3(.018, .018, .02) + vec3(.05, .05, .045) * (1. - smoothstep(.2, .9, fract(g.y / fh))) + lamp * vec3(.5, .47, .38) * (.25 + uNight);
    slot *= mix(1., seen, .4); wall = mix(wall * (.9 + .16 * step(m.y, 1.06)), dim_, slot); sGlow = lamp * slot * vec3(.4, .37, .28) * (.12 + .6 * uNight); bump = mix(bump, vec3(0., 0., 1.), slot);
  } else if (style < 9.5) { // the towers of the 1920s: piers from the street to the top, windows and dark panels set back between them
    lo = vec2(.23, .3); hi = vec2(.77, .88); trim = vec3(.07, .075, .07); deep = .24; frame = 0.; float back = step(.17, f.x) * step(f.x, .83), base_ = step(cell.y, min(2., floors * .2)), crown = step(floors - 1.5, cell.y), mid = back * (1. - max(base_, crown));
    vec3 panel = mix(tone * .5, vec3(.09, .085, .07), step(.6, fract(seed * 11.))); wall = mix(wall, panel * (.85 + .3 * step(.5, abs(fract(f.x * 3.) - .5) * 2.)), mid * mix(.4, .92, seen));
    bump.x += closeUp * ((1. - smoothstep(0., .02, abs(f.x - .17))) - (1. - smoothstep(0., .02, abs(f.x - .83)))) * -1.1; wall *= 1. + .12 * max(base_, crown);
  } else if (style < 10.5 && kind == 1.) { // classrooms
    lo = vec2(.15, .26); hi = vec2(.85, .78); trim = vec3(.18, .2, .19); frame = .075; deep = .18; bars = 3.;
  } else if (style < 10.5) { // brick lofts: wide windows with many small panes
    lo = vec2(.1, .2); hi = vec2(.9, .86); trim = vec3(.05, .06, .055); deep = .2; bars = 2.; float slab = step(.93, f.y) * step(.4, fract(seed * 9.)) * seen; wall = mix(wall, vec3(.42, .4, .37), slab);
  } else if (style < 11.5 && slim > .5) { // East Asia: wide windows of aluminium, and balconies with a solid front that are cut into the wall
    float sort = fract(seed * 47.), here = h21(vec2(cell.x, floor(seed * 70.))), open_ = step(here, sort < .3 ? .95 : sort < .75 ? .5 : .0) * step(.5, cell.y); bars = 3.;
    if (open_ > .5) { lo = vec2(.035, .37); hi = vec2(.965, .93); deep = 1.1; trim = tone * .7 + .06; door = 3.; wall = mix(wall, fract(seed * 83.) < .4 ? tone * vec3(.62, .6, .56) : wall * 1.05, step(.06, f.y) * step(f.y, .37) * seen); }
    else { float w = .2 + .2 * h21(vec2(here, 4.)); lo = vec2(.5 - w, .32); hi = vec2(.5 + w, .8); frame = .035; deep = .1; trim = vec3(.4, .4, .39); if (here > .93) hi = lo; }
    float slab = step(.955, f.y) * step(.5, fract(seed * 13.)) * seen; wall = mix(wall, wall * .8, slab);
  } else if (style < 11.5) { // flats of this century
    float k = h21(vec2(floor(cell.x / 2. + fract(seed * 3.) * 2.), floor(seed * 70.))); lo = vec2(k < .5 ? .12 : .3, .12); hi = vec2(k < .5 ? .88 : .8, .84); if (r1 * 3. < .5 && k > .5) hi.x = .62; trim = vec3(.03); frame = .05; deep = .12;
    if (kind == 1. && cell.y > .5) { float w = (hi.x - lo.x) * .5; lo.x = .5 - w; hi.x = .5 + w; }
    else if (cell.y > floors - 1.5 && k > .8) hi = lo;
  }
  // One strip per shop. The door and the clear aisle share its bay.
  float unit = floor(cell.x / 3.), aisle = (doorBay - unit * 3. + .5) * bay, pavement = vPavement;
  bool entry = cell.x == doorBay, lobby = vInfo.x < 0. && entry;
  if (shop * ground > .5 || (lobby && cell.y * fh < max(fh, pavement + 2.35))) {
    f.y = height / fh; ground = 1.; bars = 0.; arch = 1.; frame = 0.; door = 0.;
    float head = max(fh * .7, pavement + 2.12), dx = abs(f.x - .5) * bay;
    if (!lobby) {
      trim = awning(h21(vec2(unit, seed)));
      lo = vec2(.03, max(.15, (pavement + .28) / fh)); hi = vec2(.97, head / fh); deep = .1;
      float board = step(head / fh + .02, f.y) * step(f.y, .95), panel = step(f.y, lo.y); vec2 b = abs(vec2(f.x - .5, (f.y - .075) / .15)); float inner = step(b.x, .42) * step(b.y, .32);
      wall = mix(wall, trim * (1. - .35 * panel * inner * closeUp) + .012, max(max(board, panel), step(.03, abs(.5 - f.x) - .44)) * seen); if (max(board, panel) > .5) { bump = vec3(0., 0., 1.); sRough = .45; }
    }
    float halfW = min(bay * .46, lobby || bay > 3.6 ? 1.04 : .65);
    if (entry && (lobby || dx < halfW + .105)) {
      float high = lobby ? clamp(fh * .79 - pavement, 2.22, 3.) : head - pavement;
      lo = vec2(.5 - halfW / bay, pavement / fh); hi = vec2(.5 + halfW / bay, (pavement + high) / fh);
      door = 2.; deep = lobby ? .48 : .32; frame = .11;
      trim = lobby ? vec3(.16, .15, .13) : trim * .5 + .035;
      if (lobby) {
        vec2 lamp = vec2(dx, height - pavement - high - .045);
        sGlow = vec3(1., .72, .4) * (2.5 + uNight) * slab_(lamp, vec2(halfW * .7, .038), pw.y * fh + .002);
      }
    }
  } else if (ground > .5 && cell.x == doorBay && style > .5 && style < 3. && shop < .5) {
    lo = vec2(.3, .0); hi = vec2(.7, .74); door = 1.; deep = .32; frame = 0.; trim = vec3(.62, .6, .55);
  }
  bool entry_ = door == 2.;
  if (slats > .5 && door < .5 && hi.x > lo.x && shop * ground < .5 && height > 0. && height < floors * fh - .25) { // shutters with slats. The pale ones fold up, so they are narrow.
    vec2 m = f * size, L = lo * size, H = hi * size; float leaf = min((H.x - L.x) * (slats > 1.5 && slats < 2.5 ? .24 : .5), min(L.x, bay - H.x) - .06), side = max(L.x - m.x, m.x - H.x), on = step(.03, side) * step(side, leaf) * step(L.y, m.y) * step(m.y, H.y) * seen, hue = fract(seed * 61.);
    vec3 paint_ = slats > 2.5 ? (hue < .6 ? vec3(.02, .022, .022) : hue < .85 ? vec3(.02, .05, .035) : vec3(.12, .025, .02)) : slats > 1.5 ? mix(vec3(.62, .61, .57), vec3(.36, .38, .37), hue) : hue < .42 ? vec3(.035, .085, .05) : hue < .7 ? vec3(.12, .07, .04) : hue < .86 ? vec3(.16, .2, .19) : vec3(.07, .11, .15);
    float slat = fract(m.y / .055), rim = step(.06, side) * step(side, leaf - .05) * step(L.y + .08, m.y) * step(m.y, H.y - .08); wall = mix(wall, paint_ * mix(1., .55 + .6 * slat, rim * closeUp), on); bump = mix(bump, vec3(0., -.5 * rim * closeUp, 1.), on); frame = 0.;
  }
  bool hole = hi.x > lo.x && (height > 0. || entry_); float glass = 0.; vec3 pane = vec3(0.);
  if (hole && height > floors * vInfo.y - .25) hole = false;
  float grime = .86 + .18 * fbm(at * .35 + seed * 50.), streak = hole ? (1. - smoothstep(lo.y - .35, lo.y, f.y)) * (1. - smoothstep(.1, .36, abs(f.x - .5))) * vnoise(vec2(at.x * 9., 3.)) : 0.;
  wall *= grime * (1. - .22 * streak * closeUp) * (.66 + .34 * smoothstep(-.4, 3., height)) * mix(1., .8, uWet * step(style, 2.5));

  if (hole) {
    vec2 m = f * size, L = lo * size, H = hi * size, e = pw * size * .6 + 1e-4;
    vec2 a = smoothstep(L - e, L + e, m) * (1. - smoothstep(H - e, H + e, m)); float in_ = a.x * a.y * mix(1., arch, seen);
    // Far off a window is smaller than a dot on the screen. Then what counts is how much of the wall is glass.
    bool skin_ = style > 2.5 && style < 3.5 && !entry_; float even = skin_ ? 1. - smoothstep(.35, 1.1, pw.x) : seen; in_ = mix((hi.x - lo.x) * (hi.y - lo.y), in_, even);
    float rim = frame > 0. ? step(L.x - frame, m.x) * step(m.x, H.x + frame) * step(L.y - frame * (door > .5 ? 0. : 1.), m.y) * step(m.y, H.y + frame) : 0.;
    if (rim > .5) { wall = mix(wall, trim * (.85 + .15 * grime), seen); bump = vec3(0., 0., 1.); sRough = .6; bump.y += closeUp * (1. - smoothstep(0., .02, abs(m.y - H.y - frame))) * .8; }
    // Follow the line of sight to the glass, which sits back in the wall. On the way it may meet the side of the opening.
    vec2 go = see.xy / see.z, q = m - go * deep; vec2 over = max(L - q, q - H); float depthK = seen * step(dist, 130.);
    if (depthK < .5) { q = seen < .1 ? mix(L, H, .27) : m; over = vec2(-1.); }
    vec2 s = q + sun.xy / max(sun.z, .02) * deep; float shade = sun.z < 0. ? 0. : smoothstep(-.03, .03, min(min(s.x - L.x, H.x - s.x), min(s.y - L.y, H.y - s.y)));
    if (max(over.x, over.y) > 0.) { // the side of the opening
      vec3 rev = (style < 1.5 && style > .5 && door < .5 ? wall : trim * .8) * .62; if (in_ < .5) rev = wall; else if (over.x > over.y) bump = vec3(-sign(q.x - m.x), 0., .05); else bump = vec3(0., -sign(q.y - m.y), .05);
      if (entry_ && over.y > over.x && q.y < L.y && in_ > .5) { // ribbed mat on the step in front of the glass
        float run = (m.y - L.y) / max(go.y, .001), across = abs(m.x - go.x * run - bay * .5);
        rev = mix(vec3(.23, .21, .17), vec3(.025) * (1. + .3 * closeUp * sin(run * 180.)), step(.035, run) * step(across, (H.x - L.x) * .46));
      }
      wall = mix(wall, rev, in_);
    } else {
      vec2 w = H - L, u = (q - L) / w; float stile = .045; vec2 b = min(q - L, H - q); float wood = 0.;
      if (door > .5 && door < 1.5) { // a panelled door with a pane on top
        float above = smoothstep(w.y - .5, w.y - .48, q.y - L.y); vec2 pn = abs(fract(vec2(u.x * 2., (q.y - L.y) / (w.y - .5) * 2.5)) - .5); float inset = step(pn.x, .34) * step(pn.y, .36);
        wood = 1. - above * step(.05, min(b.x, b.y)); vec3 paint_ = panels > .5 ? mix(vec3(.05, .035, .025), vec3(.17, .16, .15), fract(seed * 53.)) : awning(fract(seed * 53. + r1)) * 1.2 + .015; pane = paint_ * (1. - .3 * inset * closeUp); float knob = 1. - smoothstep(.035, .045, length(q - vec2(H.x - .12, L.y + 1.02))); pane = mix(pane, vec3(.6, .45, .16), knob);
        wall = mix(wall, pane, in_ * wood); if (wood > .5 && in_ > .5) { bump = vec3(0., 0., 1.); sRough = .32; }
      } else if (entry_) {
        // A pair of leaves in a wide opening. The pulls stand proud of the stiles.
        vec2 leaf = q - L; bool pair = w.x > 1.75;
        float side = pair ? abs(leaf.x - .5 * w.x) : w.x - leaf.x, aa = min(.08, max(e.x, e.y));
        float rail = min(min(b.x, side), w.y - leaf.y), plate = abs(leaf.y - .152);
        if (w.y > 2.56) rail = min(rail, abs(leaf.y - 2.32) + .03); // transom
        wood = 1. - smoothstep(-aa, aa, min(rail - .078, leaf.y - .27));
        vec3 metal = mix(vec3(.32, .29, .23), vec3(.62, .61, .57), step(.5, fract(seed * 47.)));
        vec3 finish = mix(vec3(.024, .027, .029), metal, .65 * step(plate, .093) * step(.09, rail) + .3 * step(leaf.y, .035));
        finish += metal * .4 * slab_(vec2(rail - .065, 0.), vec2(.009, 1.), aa);
        if (closeUp > 0.) {
          vec2 pull = vec2(side - .143, leaf.y - 1.06);
          float handle = slab_(pull, vec2(.027, .35), aa), foot = slab_(vec2(pull.x, abs(pull.y) - .285), vec2(.054, .046), aa);
          float bar = max(handle, foot);
          finish = mix(finish, metal * (.45 + 1.5 * (1. - smoothstep(.0, .026, abs(pull.x + .009)))) * (1. + shade), bar);
          wood = max(wood, bar);
          if ((!lobby || style == 7.) && (!pair || leaf.x < .5 * w.x)) {
            vec2 card = vec2(side - .48, leaf.y - 1.53);
            float label = slab_(card, vec2(.116, .145), aa) * closeUp;
            float print_ = step(.02, abs(card.x)) * step(.38, fract(card.y * 29.)) * step(abs(card.y + .02), .081);
            finish = mix(finish, card.y > .081 ? vec3(.32, .04, .018) : vec3(.82, .78, .64) * (1. - .82 * print_), label);
            wood = max(wood, label);
          }
        }
        wall = mix(wall, finish * (.75 + .25 * shade), in_ * wood); bump = vec3(0., 0., 1.); sRough = .34;
      } else {
        float cross_ = 1.; if (bars > 2.5) { float n = max(2., floor(w.x / .85 + .5)); cross_ = step(.022, (.5 - abs(fract(u.x * n) - .5)) * w.x / n); if (door > 2.5) stile = .03; } else if (bars > 1.5) cross_ = step(.016, (.5 - abs(fract((q.x - L.x) / .46) - .5)) * .46) * step(.016, (.5 - abs(fract((q.y - L.y) / .52) - .5)) * .52); else if (bars > .5) cross_ = step(.05, abs(fract(q.x / bay * 2.) - .5) * bay * .5); else if (style > 2.5 && style < 3.5) stile = .0; else if (bars > 1.5) { } else if (shop * ground > .5) stile = .035;
        else { float mid = abs(u.y - .5) * w.y; cross_ = step(.028, mid); if (style < 1.5 || fract(seed * 41.) > .5) cross_ *= step(.013, abs(fract(u.x * (style < .5 ? 2. : 2.)) - .5) * w.x * .5); if (style > 1.5 && style < 8.5) cross_ *= step(.03, abs(u.x - .5) * w.x); if (fract(seed * 19.) > .6 && style < 2.5) cross_ *= step(.011, abs(fract(u.y * 4.) - .5) * w.y * .25); }
        wood = (1. - step(stile, min(b.x, b.y)) * mix(1., cross_, closeUp)) * step(.1, seen); if (skin_ && shop * ground < .5) wood = 0.; vec3 lac = bars > 2.5 && slim + bare > .5 ? (fract(seed * 71.) < .5 ? vec3(.42, .43, .43) : vec3(.05, .048, .045)) : style < 2.5 ? mix(vec3(.62, .61, .57), vec3(.03, .035, .035), step(style > .5 && style < 1.5 ? .72 : .55, fract(seed * 71.))) : vec3(.06);
        wall = mix(wall, lac * mix(.5, 1., shade), in_ * wood); if (wood > .5 && in_ > .5) { bump = vec3(0., 0., 1.); sRough = .5; }
      }
      glass = in_ * (1. - wood);
      if (glass > .01) {
        // Behind the glass: a curtain or a blind close by, then the room. In front: whatever the pane mirrors.
        vec3 d = normalize(vec3(-see.xy, -see.z)); float lit = step(1. - (style > 2.5 ? .42 : .34) - shop * ground * .7, r1 * .98 + .01), sh = shop * ground;
        // Each short lodge wing starts at bay zero. Vary occupancy between wings.
        if (bare > .5 && kind != 1. && sh < .5) lit = step(.56, h21(cell + seed * 91. + floor(vWallN.xz * 13. + bay * 6.)));
        // Houses are lit room by room. Offices are lit by floor: on some all lamps burn, where somebody cleans or works late, on others a few groups of rooms next to each other, and many are dark. In a tower of homes a flat has two or three windows in a row.
        float desks = step(2.5, style) * step(floors > 12. ? .15 : .4, fract(seed * 61.)) * (1. - sh), by = h21(vec2(cell.y, floor(seed * 570.))), row_ = 1.;
        if (desks > .5) { float many = 2. + floor(fract(by * 17.) * 5.); lit = step(1. - (by < .14 ? 1. : by < .5 ? .05 : by < .8 ? .3 : .62), h21(vec2(floor(cell.x / many + by * 7.), cell.y + floor(seed * 310.)))) * step(.04, r1); row_ = .55 + .6 * fract(by * 29.); }
        else if (style > 2.5 && sh < .5) { float flat_ = h21(vec2(floor(cell.x / (2. + step(.5, fract(by * 13.))) + by * 5.), cell.y + floor(seed * 170.))); lit = step(.72, flat_) * step(.12, r1); r2 = fract(flat_ * 37.); }
        // The room starts at the same depth even through the recessed door.
        vec2 span_ = sh > .5 ? vec2(bay * count_, max(fh, hi.y * fh - pavement + .12)) : size; vec2 o = sh > .5 ? vec2(mod(cell.x, 3.) * bay, 0.) : vec2(0.);
        // Even and odd neighbours cannot get the same room if the hash rounds to the same value.
        float who = sh > .5 ? .5 * (mod(unit, 2.) + h21(vec2(unit, seed) + vWallN.xz * 3.7)) : r2;
        vec3 inside = seen > .2 && dist < 110. ? (sh > .5 ? store_(m - go * .1 + o - vec2(0., pavement), span_, d, wares_(floor(vInfo.z) - 1., who), who, clamp(max(pw.x * bay, pw.y * fh) * .7, .002, .2), aisle) : room(entry_ ? q - L : q, entry_ ? w : span_, d, 3.6, who)) : vec3(.4, .36, .3); float drape_ = 0.; vec3 cloth = mix(vec3(.72, .68, .6), vec3(.4, .3, .26), step(.75, fract(r2 * 9.)));
        if (entry_ && lobby) { lit = 1.; sh = 1.; row_ = 1.; }
        if ((style < 2.5 || style > 8.5) && sh < .5) { vec2 k = q - go * .1; float open_ = .16 + .3 * fract(r2 * 5.); vec2 ku = (k - L) / w; if (r2 > .35) drape_ = step(open_, .5 - abs(ku.x - .5)) < .5 ? 1. : 0.; if (r1 > .62) drape_ = max(drape_, step(1. - .75 * fract(r1 * 11.), ku.y)); cloth *= .72 + .28 * sin(k.x * 70. + sin(k.y * 3.)); if (r1 > .62 && ku.y > 1. - .75 * fract(r1 * 11.)) cloth = vec3(.7, .67, .58) * (.8 + .2 * step(.25, fract(k.y / .05))); }
        float day = (1. - uNight) * mix(.03, .15, sh); vec3 warm = shop * ground > .5 ? mix(vec3(1., .57, .26), vec3(1., .8, .55), fract(who * 41.)) : desks > .5 ? mix(vec3(1., .8, .56), vec3(.9, .96, 1.), step(.45, fract(seed * 23. + step(.88, fract(by * 41.)) * .5))) * row_ : mix(vec3(1., .62, .3), vec3(1., .8, .58), step(.7, r2));
        // When whole rooms fit in one pixel the averaged glass and the haze
        // together swallow even the brightest windows across the water.
        lit *= 1. + 7. * smoothstep(1600., 3800., dist) * (1. - seen);
        vec3 seenIn = mix(inside, cloth, drape_) * (day * mix(vec3(1.), uLow + .3, .5) * (drape_ > .5 ? 5. * (.35 + .65 * shade) : 1.) + lit * uNight * warm * (sh > .5 ? 1.5 : .95) + sh * .15 * (1. - uNight) * vec3(1., .85, .66));
        // One tilt per pane. Even a slight change within it bends the lines of the opposite wall.
        vec2 tilt = (vec2(h21(cell + 3.), h21(cell + 9.)) - .5) * vec2(.006, .004);
        vec3 out_ = reflect(-V, normalize(N + T * tilt.x + vec3(0., tilt.y, 0.))), back = mirrored(out_, UP, sh > .5 || skin_ ? 1. : 1.75);
        float fres = mix(sh > .5 ? .1 : skin_ ? mix(.24, .46, smoothstep(.04, .3, grey(tone))) : door > 2.5 ? .08 : .17, 1., pow(1. - clamp(see.z, 0., 1.), 4.5));
        vec3 dyedGlass = skin_ ? (tone * 2. + .22) * (.72 + .4 * fract(seed * 91.)) : vec3(1.);
        sGlow = (seenIn * (1. - fres) * mix(vec3(1.), tone * 1.5 + .1, style > 2.5 && style < 3.5 ? .7 : 0.) + back * fres * dyedGlass) * glass; pane = vec3(.012);
        // Between two floors the glass has a solid back. From afar only these lines are left of a tower's floors.
        if (skin_ && sh < .5) { float kind_ = fract(seed * 13.7), part = kind_ < .45 ? .22 : .32, e_ = pw.y * .6 + .002, y_ = fract(f.y + .1), strip = mix(part, smoothstep(0., e_, y_) * (1. - smoothstep(part - e_, part, y_)), 1. - smoothstep(.4, 1.2, pw.y)); vec3 solid = kind_ < .7 ? tone * .55 + .02 : tone * .5 + .13;
          sGlow *= 1. - strip * (kind_ < .7 ? .42 : .7); pane = mix(pane, solid, strip); }
        wall = mix(wall, pane, glass); sRough = mix(sRough, .3, glass); sMetal *= 1. - glass; if (glass > .5) bump = vec3(0., 0., 1.);
      }
    }
  }
  bump = normalize(bump); vec3 sNormal = normalize((viewMatrix * vec4(T * bump.x + vec3(0., bump.y, 0.) + N * bump.z, 0.)).xyz);
  diffuseColor.rgb = wall;
`;function f4(e){return l4(new it({side:2}),`front`,[`attribute vec4 tint; attribute vec2 grid; attribute vec4 info; varying vec4 vTint; varying vec2 vGrid; flat varying vec4 vInfo; flat varying vec3 vWallN; varying float vUp; flat varying float vPavement;`,`vTint = tint; vGrid = grid; vInfo = info; vWallN = mat3(modelMatrix) * normal; vUp = position.y; vPavement = 0.; if (info.x < 0.) { float rise_ = floor(-info.x / 16.); vInfo.x += rise_ * 16.; vPavement = rise_ / 64. - 4.; }`],[`varying vec4 vTint; varying vec2 vGrid; flat varying vec4 vInfo; flat varying vec3 vWallN; varying float vUp; flat varying float vPavement; uniform vec4 uFlood;
#define UP (uFlood.w > 0. ? max(vUp, height) : height)
${u4}`,`${d4}
  if (uFlood.w > 0.) sGlow += wall * uFlood.rgb * (.22 + .78 * exp(-max(vUp, 0.) / uFlood.w));`,`normal = sNormal;`],void 0,{uFlood:e??{value:new U(0,0,0,0)}})}function p4(){return l4(new it({envMapIntensity:.25,polygonOffset:!0,polygonOffsetFactor:-.95,polygonOffsetUnits:-14}),`treetops`,[`attribute vec4 tint; varying vec4 vTint; varying vec2 vSpot;`,`vTint = tint; vSpot = (modelMatrix * vec4(position, 1.)).xz;`],[`varying vec4 vTint; varying vec2 vSpot;`,`
    if (abs((vNormal * mat3(viewMatrix)).y) < .68 * length(vNormal)) discard; // nothing grows on a cliff
    float sRough = 1., sMetal = 0.; vec3 sGlow = vec3(0.); float close_ = 1. - smoothstep(18., 90., length(vViewPosition)); vec2 p = vSpot / (vTint.a * 16. > 5. ? 3.7 : 7.6), i = floor(p), way = vec2(0.), e = fwidth(p); float near_ = 9., who = 0.;
    // Lying flat between real trees it is only bushes: smaller, and with less light and shadow. Where no single crown can be made out nobody looks for one.
    float fine = (1. - smoothstep(.35, 1.3, max(e.x, e.y))) * (vTint.a * 16. > 5. ? .3 : 1.);
    if (fine > 0. && close_ < 1.) for (int b = -1; b <= 1; b++) for (int a = -1; a <= 1; a++) { vec2 q = i + vec2(a, b), c = q + .5 + (vec2(h21(q), h21(q + 31.)) - .5) * .8 - p; float d = dot(c, c) * (.8 + .5 * h21(q + 7.)); if (d < near_) { near_ = d; way = -c; who = h21(q + 13.); } }
    near_ = sqrt(near_);
    diffuseColor.rgb = pow(vTint.rgb, vec3(2.2)) * mix(.8, (1.08 - .85 * smoothstep(.25, .8, near_)) * (.75 + .5 * who), fine);
    if (close_ > 0.) { float a = vnoise(vSpot * 1.3), b = vnoise(vSpot * 7.); diffuseColor.rgb = mix(diffuseColor.rgb, mix(vec3(.052, .064, .022), vec3(.085, .062, .034), smoothstep(.35, .75, a)) * (.55 + .9 * b), close_); }`,`normal = normalize(normal + (viewMatrix * vec4(way.x, 0., way.y, 0.)).xyz * 1.1 * fine * (1. - close_));`])}function m4(e=13,t=1.1){return l4(new it({vertexColors:!0,envMapIntensity:.3}),`bark${e}`,[`attribute vec2 skin; varying vec2 vSkin;`,`vSkin = skin;`],[`varying vec2 vSkin;`,`float sRough = .95, sMetal = 0.; vec3 sGlow = vec3(0.); Skin k = skinOf(${e}, vSkin, ${t.toFixed(2)}); diffuseColor.rgb = vColor.rgb * mix(vec3(1.), k.rel, .9);`,`normal = normalize(frameOf(-vViewPosition, normal, vSkin) * vec3(k.n * 1.2 * (1. - smoothstep(20., 60., length(vViewPosition))), 1.));`])}function h4(){return l4(new it({vertexColors:!0,envMapIntensity:1}),`gear`,[`attribute float part; varying float vPart; varying vec3 vAt, vOut;`,`vPart = part; vAt = position; vOut = normal;`],[`varying float vPart; varying vec3 vAt, vOut;`,`
    float sRough = .5, sMetal = 0., part = floor(vPart + .5); vec3 sGlow = vec3(0.), c = vColor.rgb, w = abs(vOut); vec2 flat_ = w.y > max(w.x, w.z) ? vAt.xz : w.x > w.z ? vAt.zy : vAt.xy; vec2 lump = vec2(0.);
    if (part == 6.) { vec2 p = flat_ * 900.; float a = vnoise(p), b = vnoise(p * .31); lump = vec2(vnoise(p + vec2(.4, 0.)) - a, vnoise(p + vec2(0., .4)) - a) * 1.1; c *= .72 + .4 * a * b + .28 * vnoise(p * .03); sRough = .52 + .25 * b; }
    else if (part == 7.) { vec2 p = flat_ * 1900.; vec2 t = sin(p) * .5 + .5; float near_ = 1. - smoothstep(.5, .95, length(vViewPosition)); lump = cos(p) * .22 * near_; c *= .86 + .14 * t.x * t.y * near_ + .1 * vnoise(flat_ * 40.); sRough = .78; }
    else if (part == 3.) { sRough = .24 + .12 * vnoise(vAt.xz * 60.); sMetal = .92; } else if (part == 1.) { sRough = .28; sMetal = .1; } else { sRough = .72; c *= .85 + .3 * vnoise(flat_ * 1500.); }
    diffuseColor.rgb = c;`,`{ vec3 e = normalize(cross(normal, vec3(.31, .9, .3))); normal = normalize(normal + (e * lump.x + cross(normal, e) * lump.y)); }`])}export{ip as $,rh as A,rm as B,gh as C,pd as Ct,hh as D,ph as E,um as F,dp as G,_p as H,om as I,lp as J,em as K,Z as L,fm as M,sm as N,oh as O,dm as P,np as Q,Q as R,_h as S,un as St,eg as T,mp as U,tm as V,pp as W,fp as X,gp as Y,cp as Z,gv as _,_d as _t,a4 as a,cf as at,mv as b,_r as bt,n4 as c,pf as ct,o2 as d,sf as dt,ap as et,s2 as f,rf as ft,n2 as g,af as gt,oy as h,md as ht,h4 as i,mf as it,ah as j,ih as k,f2 as l,of as lt,dy as m,nf as mt,m4 as n,hf as nt,l4 as o,df as ot,r2 as p,tf as pt,hp as q,f4 as r,gf as rt,p4 as s,uf as st,o4 as t,_f as tt,t4 as u,gd as ut,fv as v,ef as vt,tg as w,i_ as x,K as xt,dv as y,hd as yt,mm as z};