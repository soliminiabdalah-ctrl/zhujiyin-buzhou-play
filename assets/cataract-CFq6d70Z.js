import{n as e}from"./three.module-oKr82c2z.js";import{Ar as t,B as n,Fr as r,Hn as i,Lt as a,U as o,Wr as s,Yt as c,ar as l,do as u,io as d,ir as f,j as p,jr as m,no as h,qa as g,ro as _,ta as v,tr as y}from"./three.core-DtjtRha-.js";import{a as b,i as x,n as S,r as C}from"./realm-weather-CG1MjPjr.js";import{S as w,_ as T,v as E,x as D,y as O}from"./landscape-DOUgOAya.js";var k=182,A=new h(3.8,-1.65),j=`getPointLightInfo( pointLight, geometryPosition, directLight );`,M=`RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );`,N=e.lights_fragment_begin.replace(j,`{
    vec3 toLamp=pointLight.position-geometryPosition;
    if(pointLight.distance<=0.0 || dot(toLamp,toLamp)<pointLight.distance*pointLight.distance){
      ${j}`).replace(M,M+`
 } }`),P=`
uniform sampler2D valleyCloudMap;
uniform vec3 valleySunDirection;
uniform vec3 valleySkyTint;
uniform vec4 seasonMix;
uniform vec2 valleyCloudOffset;
uniform float valleyHumidity;
uniform float valleyRain;
uniform vec2 valleySurface;
uniform vec4 wingWake;
const float valleyCloudY = ${k.toFixed(1)};

float valleyCloudCover(vec2 worldXZ) {
  vec2 uv = (worldXZ - valleyCloudOffset) * vec2(.00235,.00205) + vec2(.434,.308);
  vec3 n = texture2D(valleyCloudMap, uv).rgb;
  float density = dot(n, vec3(.75,.19,.06));
  return smoothstep(.44,.68,density + (valleyHumidity-.5)*.20);
}

float valleySunAt(vec3 worldPosition) {
  float travel = max(0.,valleyCloudY-worldPosition.y) / valleySunDirection.y;
  vec2 projectedXZ = worldPosition.xz + valleySunDirection.xz * travel;
  float belowCloud = 1. - smoothstep(valleyCloudY-14.,valleyCloudY+12.,worldPosition.y);
  return 1. - valleyCloudCover(projectedXZ) * belowCloud * .67;
}
`,F=`getDirectionalLightInfo( directionalLight, directLight );`,I=N.replace(F,F+`
	directLight.color *= valleySunAt(vValleyWorldPosition);`),L=`
  vec4 valleyPosition = vec4(transformed, 1.);
  #ifdef USE_BATCHING
    valleyPosition = batchingMatrix * valleyPosition;
  #endif
  #ifdef USE_INSTANCING
    valleyPosition = instanceMatrix * valleyPosition;
  #endif
  vValleyWorldPosition = (modelMatrix * valleyPosition).xyz;
`,R=`varying vec3 vValleyWorldPosition;`;function z(e,t,n=new _(1,1,1),r){let i={valleyCloudMap:{value:e},valleySunDirection:{value:t},valleySkyTint:{value:n},seasonMix:w,valleyCloudOffset:{value:new h},valleyHumidity:{value:.45},valleyRain:{value:0},valleySurface:{value:new h},wingWake:b},a=new WeakSet,o=D(r?.season),s=[0,0,0,0,0,0],c=r?.weather??`山间流云`,l=0,u=1/1.4,d=C[c].slice(),f={uniforms:i,values:d,season:o,select(e,t=1/1.4){Object.hasOwn(C,e)&&(c=e,u=Math.max(.12,t))},update(e,t=!1){let n=y.clamp(e-l,0,.12);l=e;let r=t?1:1-Math.exp(-n/u);o.update(n);let{x:a,y:f,z:p,w:m}=o.weights,h=C[c];s[3]=m*.045,s[4]=a*.18+f*.095,s[5]=-.08*a+.08*f+.27*p+.19*m;for(let e=0;e<d.length;e++){let i=h[e]+s[e],a=e===3&&!t&&u>1?1-Math.exp(-n/(i>d[e]?16:32)):r;d[e]+=(Math.min(e===5?1/0:1,i)-d[e])*a}i.valleySurface.value.set(d[4],d[3]),x.value=d[5],i.valleyRain.value=d[1],i.valleyCloudOffset.value.copy(A).multiplyScalar(e),i.valleyHumidity.value=.48+Math.sin(e*.27-.63)*.25+Math.sin(e*.077+.38)*.08+d[0]+.12*a+.07*f-.08*p+.09*m},describe(){return{name:c,rain:d[1],airborneSnow:d[2],wetness:d[4],snow:d[3],wind:d[5],height:k,velocity:A.toArray(),offset:i.valleyCloudOffset.value.toArray(),humidity:i.valleyHumidity.value}},bind(e){e.traverse(e=>{if(!e.material||e.isLight)return;let t=Array.isArray(e.material)?e.material:[e.material];for(let e of t){if(!e.isMeshStandardMaterial||a.has(e))continue;a.add(e);let t=e.onBeforeCompile,n=e.customProgramCacheKey(),r=e.userData.roofGlaze===!0,o=e.userData.flagstone===!0,s=e.userData.weatherSheltered===!0,c=e.name===`临崖青灰片岩`&&e.vertexColors;e.onBeforeCompile=function(e,n){t.call(this,e,n),Object.assign(e.uniforms,i),e.vertexShader=e.vertexShader.replace(`#include <common>`,`#include <common>
`+R).replace(`#include <project_vertex>`,`#include <project_vertex>
`+L),e.fragmentShader=e.fragmentShader.replace(`#include <common>`,`#include <common>
`+R+P).replace(`#include <metalnessmap_fragment>`,`#include <metalnessmap_fragment>
                {
                float facingUp=normalize(cross(dFdx(vValleyWorldPosition),dFdy(vValleyWorldPosition))).y;
                float upward=smoothstep(.15,.86,facingUp);
                vec3 wp=vValleyWorldPosition;
                float depth=max(0.,wp.z-35.55);
                float centerX=-3.1-2.8*sin(depth*.095)-2.*sin(depth*.155)-.6*sin(depth*.21);
                float shelter=smoothstep(33.,37.,wp.z)*(1.-smoothstep(118.,125.,wp.z))
                    *smoothstep(63.,68.,wp.y)*(1.-smoothstep(77.,84.,wp.y))
                    *(1.-smoothstep(2.8,5.8,abs(wp.x-centerX)));
                float visibleWeather=${s?`0.`:`1.-shelter`};
                ${c?`visibleWeather*=smoothstep(.09,.67,vColor.r);`:``}
                float wet=valleySurface.x*visibleWeather;
                roughnessFactor=mix(roughnessFactor,.24,wet*(.16+.68*upward));
                diffuseColor.rgb*=1.-wet*(.08+.15*upward);
                float dust=valleySurface.y*upward*visibleWeather;
                ${o?`
                  // The approach to the cave is more worn and swept than the margins.
                  float pathX=-8.3+clamp((wp.z+3.)/37.,0.,1.)*5.3+.72*sin(wp.z*.19);
                  float worn=1.-smoothstep(.55,2.5,abs(wp.x-pathX));
                  float drift=texture2D(valleyCloudMap,wp.xz*vec2(.029,.062)).r;
                  dust*=mix(.46,1.25,drift)*(1.-.72*worn);
                  float dryStone=.72+.10*drift-.055*worn;
                  roughnessFactor=mix(max(roughnessFactor,dryStone),.93,clamp(dust,0.,1.));
                `:``}
                ${r?`
                  // At distance, cover a band of tiles instead of lighting alternating ridges.
                  float roofCover=.46+.30*smoothstep(-.12,.75,facingUp);
                  dust=valleySurface.y*roofCover*visibleWeather*.72;
                  roughnessFactor=mix(roughnessFactor,.89,valleySurface.y*.76);
                `:``}
                if(dust>.001){
                  vec3 p=vValleyWorldPosition;
                  float pockets=texture2D(valleyCloudMap,p.xz*.21+vec2(p.y*.074,p.y*.051)).b;
                  dust*=mix(.31,1.,smoothstep(.35,.73,pockets+.12*seasonMix.w));
                }
                diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.67,.73,.75),dust*.75);
                }
              `).replace(`#include <lights_fragment_begin>`,I)},e.customProgramCacheKey=()=>n+`:valley-cloud-cover-v4`+(r?`:snow-on-glaze`:``)+(o?`:courtyard`:``)+(c?`:rock-shelter`:``)+(s?`:indoors`:``),e.needsUpdate=!0}})}};return r&&f.update(0,!0),f}var B=class e extends l{constructor(n,r={}){super(n),this.isReflector=!0,this.type=`Reflector`,this.forceUpdate=!1,this._reflectionCameras=new WeakMap;let i=this,a=r.color===void 0?new o(8355711):new o(r.color),s=r.textureWidth||512,l=r.textureHeight||512,p=r.clipBias||0,m=r.shader||e.ReflectorShader,h=r.multisample===void 0?4:r.multisample,y=new t,b=new _,x=new _,S=new _,C=new f,w=new _(0,0,-1),T=new d,E=new _,D=new _,O=new d,k=new f,A=new u(s,l,{samples:h,type:c}),j=new v({name:m.name===void 0?`unspecified`:m.name,uniforms:g.clone(m.uniforms),fragmentShader:m.fragmentShader,vertexShader:m.vertexShader});j.uniforms.tDiffuse.value=A.texture,j.uniforms.color.value=a,j.uniforms.textureMatrix.value=k,this.material=j,this.onBeforeRender=function(e,t,n){let r=this.getReflectionCamera(n);if(x.setFromMatrixPosition(i.matrixWorld),S.setFromMatrixPosition(n.matrixWorld),C.extractRotation(i.matrixWorld),b.set(0,0,1),b.applyMatrix4(C),E.subVectors(x,S),E.dot(b)>0&&this.forceUpdate===!1)return;E.reflect(b).negate(),E.add(x),C.extractRotation(n.matrixWorld),w.set(0,0,-1),w.applyMatrix4(C),w.add(S),D.subVectors(x,w),D.reflect(b).negate(),D.add(x),r.position.copy(E),r.up.set(0,1,0),r.up.applyMatrix4(C),r.up.reflect(b),r.lookAt(D),r.far=n.far,r.updateMatrixWorld(),r.projectionMatrix.copy(n.projectionMatrix),k.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),k.multiply(r.projectionMatrix),k.multiply(r.matrixWorldInverse),k.multiply(i.matrixWorld),y.setFromNormalAndCoplanarPoint(b,x),y.applyMatrix4(r.matrixWorldInverse),T.set(y.normal.x,y.normal.y,y.normal.z,y.constant);let a=r.projectionMatrix;r.isOrthographicCamera?(O.x=(Math.sign(T.x)+a.elements[8])/a.elements[0],O.y=(Math.sign(T.y)+a.elements[9])/a.elements[5],O.z=-n.far,O.w=1):(O.x=(Math.sign(T.x)+a.elements[8])/a.elements[0],O.y=(Math.sign(T.y)+a.elements[9])/a.elements[5],O.z=-1,O.w=(1+a.elements[10])/a.elements[14]),T.multiplyScalar(2/T.dot(O)),a.elements[2]=T.x,a.elements[6]=T.y,r.isOrthographicCamera?(a.elements[10]=T.z-p,a.elements[14]=T.w-1):(a.elements[10]=T.z+1-p,a.elements[14]=T.w),i.visible=!1;let o=e.getRenderTarget(),s=e.xr.enabled,c=e.shadowMap.autoUpdate;e.xr.enabled=!1,e.shadowMap.autoUpdate=!1,e.setRenderTarget(A),e.state.buffers.depth.setMask(!0),e.autoClear===!1&&e.clear(),e.render(t,r),e.xr.enabled=s,e.shadowMap.autoUpdate=c,e.setRenderTarget(o);let l=n.viewport;l!==void 0&&e.state.viewport(l),i.visible=!0,this.forceUpdate=!1},this.getRenderTarget=function(){return A},this.dispose=function(){A.dispose(),i.material.dispose()},this.getReflectionCamera=function(e){let t=this._reflectionCameras.get(e);return t===void 0&&(t=e.clone(),this._reflectionCameras.set(e,t)),t}}};B.ReflectorShader={name:`ReflectorShader`,uniforms:{color:{value:null},tDiffuse:{value:null},textureMatrix:{value:null}},vertexShader:`
		uniform mat4 textureMatrix;
		varying vec4 vUv;

		#include <common>
		#include <logdepthbuf_pars_vertex>

		void main() {

			vUv = textureMatrix * vec4( position, 1.0 );

			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

			#include <logdepthbuf_vertex>

		}`,fragmentShader:`
		uniform vec3 color;
		uniform sampler2D tDiffuse;
		varying vec4 vUv;

		#include <logdepthbuf_pars_fragment>

		float blendOverlay( float base, float blend ) {

			return( base < 0.5 ? ( 2.0 * base * blend ) : ( 1.0 - 2.0 * ( 1.0 - base ) * ( 1.0 - blend ) ) );

		}

		vec3 blendOverlay( vec3 base, vec3 blend ) {

			return vec3( blendOverlay( base.r, blend.r ), blendOverlay( base.g, blend.g ), blendOverlay( base.b, blend.b ) );

		}

		void main() {

			#include <logdepthbuf_fragment>

			vec4 base = texture2DProj( tDiffuse, vUv );
			gl_FragColor = vec4( blendOverlay( base.rgb, color ), 1.0 );

			#include <tonemapping_fragment>
			#include <colorspace_fragment>

		}`};var V=9.81,H=y.lerp,U=y.smoothstep,W=`
varying vec3 location;
varying vec2 coord;
uniform float time, phase, travelTime, released, flowWind;
void main() {
  vec3 moving = position;
  float age = uv.y;
  float pulse = (time-age*travelTime)*2.4 + phase*8.0;
  float stream = released*sin(3.14159265*age)*smoothstep(.06,.45,age);
  moving.x += stream*flowWind*(.13*sin(pulse+uv.x*3.3)+.07*sin(pulse*1.83));
  moving.z += stream*(.11*sin(pulse*.85+uv.x*7.1)+.12*cos(pulse*1.34+phase));
  vec4 p = modelMatrix * vec4(moving,1.);
  location = p.xyz;
  coord = uv;
  gl_Position = projectionMatrix * viewMatrix * p;
}`,G=`
varying vec3 location;
varying vec2 coord;
uniform sampler2D grain;
uniform float time, phase, travelTime, released, opacity;
${P}
void main() {
  float age = coord.y;
  float x = coord.x;
  float v = age*travelTime-time;
  vec3 billow = texture2D(grain,vec2(x*.66 + phase + .058*sin(v*2.7),v*.36)).rgb;
  float strands = texture2D(grain,vec2(x*1.74+(billow.g-.5)*.39+phase,v*.47)).g;
  float turbulence = texture2D(grain,vec2(x*.94+phase,v*.83)).b;
  float dispersion = released*smoothstep(.18,.90,age);
  float aeration = released*mix(.04,.73,smoothstep(.23,.88,age));
  float broken = smoothstep(.36,.70,billow.r*.65+turbulence*.35);
  float foam = billow.r*.46+strands*.31+turbulence*.23 + aeration*.12;
  float clearPatches = smoothstep(.34,.67,billow.g*.71 + billow.b*.29);
  float froth = smoothstep(.39,.75,foam - released*(1.-clearPatches)*.095);
  float edge = 1.-smoothstep(.24,.50,abs(x-.5)+(billow.b-.48)*(.30+.39*aeration));
  vec3 litNormal = normalize(cross(dFdx(location),dFdy(location)));
  vec3 eye = normalize(cameraPosition-location);
  float glint = pow(abs(dot(litNormal,normalize(valleySunDirection+eye))),26.);
  float direct = valleySunAt(location);
  vec3 clear = vec3(.086,.155,.171) + vec3(.091,.119,.123)*broken;
  vec3 whiteWater = vec3(.42,.54,.565) + vec3(.21,.19,.154)*direct;
  vec3 water = mix(clear,whiteWater,clamp(froth*.90 + aeration*.16,0.,1.));
  water += glint*direct*vec3(.28,.23,.157)*(1.-froth*.65);
  float source = mix(smoothstep(0.,.13,age),1.,released);
  float contact = 1.-released*smoothstep(.975,1.,age)*.44;
  float torn = 1.-dispersion*smoothstep(.42,.74,abs(x-.5)*1.38-billow.g*.45+.25);
  float alpha = opacity * edge * contact * source * torn * (.21 + .59*froth + .20*broken);
  gl_FragColor = vec4(water*valleySkyTint,alpha);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
}`;function K(e,t,n){let r=new m(1,1,12,n),i=r.getAttribute(`position`),a=r.getAttribute(`uv`);for(let t=0;t<i.count;t++){let n=i.getX(t),r=.5-i.getY(t);i.setXYZ(t,...e(r,n)),a.setY(t,r)}let o=new v({name:`Falling water`,vertexShader:W,fragmentShader:G,uniforms:{...t,flowWind:x},side:2,transparent:!0,depthWrite:!1});return new l(r,o)}function q({channel:e,impact:t,branches:n},r,i){let[a,o,s]=e[0],[c,l,u,d]=e.at(-1),[f,p,m]=t,h=Math.sqrt(2*(u-p)/V);return[K((t,n)=>{let r=H(o,l,t),[i,a,s]=E(e,r);return[i+n*s,a+.03*Math.cos(n*3.14),r]},{...r,phase:{value:i},released:{value:0},opacity:{value:1},travelTime:{value:Math.hypot(c-a,u-s,l-o)/6.5}},52),...n.map(({offset:e,width:t,opacity:n},a)=>K((n,r)=>{let i=.98-.29*U(n,0,.4)+.83*U(n,.42,1),o=.058*Math.sin(11*n+2.3*a)+.036*Math.sin(26*n+r*3),s=e*(.88+.36*U(n,.48,.9))+r*t*i,h=H(c,f,n)+(s+o*n)*d,g=H(u,p,n*n)+.1*Math.sin(n*20)*Math.cos(r*5)*Math.sin(Math.PI*n),_=Math.sin(Math.PI*n)*(Math.cos(r*3.14)*.46+a*.31);return[h,g,H(l,m,n)+_]},{...r,phase:{value:i+a*.16},released:{value:1},opacity:{value:n},travelTime:{value:h}},82))]}var J=`
uniform mat4 textureMatrix;
varying vec4 mirrorUV;
varying vec3 location;
varying vec2 coord;
void main() {
  vec4 point=vec4(position,1.);
  mirrorUV=textureMatrix*point;
  vec4 world=modelMatrix*point;
  location=world.xyz;
  coord=uv;
  gl_Position=projectionMatrix*viewMatrix*world;
}`,Y=`
varying vec3 location;
varying vec2 coord;
varying vec4 mirrorUV;
uniform sampler2D grain;
uniform sampler2D tDiffuse;
uniform float mirrorActive;
uniform float impactScale;
uniform float time;
uniform vec2 mainImpact, sideImpact;
${P}

vec2 ripples(vec2 delta, float phase) {
  vec2 p = delta * vec2(.72,1.);
  float distance = length(p);
  float jitter = texture2D(grain,delta*.083+time*.024).g;
  float front = sin(distance*3.3 - time*5.7 + phase + jitter*2.1);
  float amount = (1.-smoothstep(1.,14.,distance))*smoothstep(.45,1.9,distance);
  return vec2(front*amount,pow(max(0.,front),4.)*amount);
}

float upwelling(vec2 delta,float speed) {
  vec2 p = delta * vec2(.64,.96);
  vec3 noise = texture2D(grain,p*vec2(.09,.14) + vec2(time*.07,-time*speed)).rgb;
  float poolFoam = (1.-smoothstep(1.15,7.6,length(p)+(noise.g-.5)*3.1));
  return poolFoam*smoothstep(.39,.78,noise.r*.65+noise.b*.35);
}

float impactRipple(vec2 point, vec2 offset) {
  vec2 grid=point+offset;
  vec2 cell=floor(grid);
  vec3 scatter=texture2D(grain,cell*.018+offset*.21).rgb;
  vec2 center=.5+(scatter.xy-.5)*.37;
  float age=fract(time*(1.04+scatter.b*.68)+scatter.r*7.28);
  float radius=length(fract(grid)-center);
  float front=radius-age*.30;
  float edge=1.-smoothstep(.27,.45,radius);
  float footprint=max(length(dFdx(point)),length(dFdy(point)));
  float bandLimited=1.-smoothstep(.017,.070,footprint);
  return sin(front*43.) * exp(-front*front*640.) * edge * bandLimited
    * smoothstep(.0,.14,age) * (1.-age)*(1.-age);
}

void main() {
  vec2 xz = location.xz;
  vec2 a = (xz-mainImpact)/impactScale, b = (xz-sideImpact)/impactScale;
  vec2 rings = ripples(a,1.5)*.71 + ripples(b,4.)*.56;
  float breaks = upwelling(a,.12)*.90 + upwelling(b,.082)*.67;
  vec3 flow = texture2D(grain, xz*vec2(.038,.067)+time*vec2(-.019,-.016)).rgb;
  rings+=ripples(xz-wingWake.xz,2.7)*wingWake.w*(1.-smoothstep(1.8,9.,abs(wingWake.y-location.y)));
  float height = flow.r*.17+flow.g*.05+rings.x*.19;
  if (valleyRain>.004) {
    float visibility=1.-smoothstep(12.,44.,distance(cameraPosition,location));
    float droplets=impactRipple(xz*2.7,vec2(.15,.36)) + impactRipple(xz*2.7,vec2(.64,.88));
    height += droplets * visibility * valleyRain * .0035;
  }
  vec3 normal = normalize(cross(dFdx(location+vec3(0.,height,0.)),dFdy(location+vec3(0.,height,0.))));
  if (normal.y<0.) normal = -normal;
  vec3 view = normalize(cameraPosition-location);
  float fresnel = .125+.875*pow(1.-max(0.,dot(normal,view)),4.);
  vec3 reflection = reflect(-view,normal);
  float sunlight = valleySunAt(location);
  vec3 sky = mix(vec3(.16,.23,.252),vec3(.48,.57,.63),smoothstep(.16,1.,reflection.y))*valleySkyTint;
  vec2 waveSlope=(mat3(viewMatrix)*(normal-vec3(0.,1.,0.))).xy;
  vec2 reflectedPoint=mirrorUV.xy/max(mirrorUV.w,0.00001) + waveSlope*.030;
  vec2 border=min(reflectedPoint,1.-reflectedPoint);
  float available=mirrorActive*smoothstep(.001,.045,min(border.x,border.y));
  vec3 mirror=sky;
  if (available>.001) {
    vec3 rock=texture2D(tDiffuse,clamp(reflectedPoint,.002,.998),.72+breaks*.93).rgb;
    mirror=mix(sky,rock*vec3(.88,.97,1.)+sky*.065,available);
  }
  float shallow = smoothstep(.32,.48,length(coord-.5));
  vec3 tint = mix(vec3(.016,.052,.051),vec3(.065,.115,.092),shallow);
  vec3 water = mix((tint+flow.b*.017)*valleySkyTint,mirror,clamp(fresnel+available*.23,0.,1.));
  float glint = pow(max(0.,dot(normal,normalize(view+valleySunDirection))),68.)*sunlight*(1.-valleyRain*.70);
  float wash = clamp(breaks*.77+rings.y*.17,0.,1.);
  water=mix(water,vec3(.61,.73,.72)*valleySkyTint,wash)+glint*vec3(.54,.45,.31)*valleySkyTint;
  if (seasonMix.w*valleySurface.y>.01) {
    float bankGrain=texture2D(grain,xz*.037).g;
    float ice=seasonMix.w*valleySurface.y*smoothstep(.35,.49,length(coord-.5)+(bankGrain-.5)*.09)
      *(1.-smoothstep(.07,.51,breaks+.32*rings.y));
    vec3 shelf=mix(vec3(.19,.29,.30),vec3(.46,.55,.55),bankGrain)*valleySkyTint;
    water=mix(water,shelf,ice*.79);
  }
  gl_FragColor=vec4(water,1.);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
}`,X=new WeakSet;function Z(e,{reflections:t=!0,mirrorWidth:r=640,reflectionView:a,bounds:o=T,geometry:c=new n(1,84),impacts:l=O.map(e=>e.impact),impactScale:u=1}){let[d,f]=l.map(([e,,t])=>new h(e,t)),p=Math.round(r*9/16),m=new B(c,{textureWidth:r,textureHeight:p,multisample:0,clipBias:.001,shader:{name:`Rock pool`,uniforms:{tDiffuse:{value:null},textureMatrix:{value:null},color:{value:null}},vertexShader:J,fragmentShader:Y}}),g={value:0};Object.assign(m.material.uniforms,e,{mainImpact:{value:d},sideImpact:{value:f},impactScale:{value:u},mirrorActive:g}),m.rotation.x=-Math.PI/2,m.scale.set(o.rx,o.rz,1),m.position.set(o.x,o.y,o.z);let v=m.getRenderTarget().texture;v.generateMipmaps=!0,v.minFilter=i;let y=m.onBeforeRender,b=new _,x=new _,C=new _,w=new s,E=-1/0,D=0;return m.onBeforeRender=function(e,n,r){if(t&&!X.has(n)&&r.position.y>o.y&&(!a||a(r))){let t=1/0,i=1/0,a=-1/0,s=-1/0;for(let e=0;e<12;e++){let n=e*Math.PI/6;b.set(o.x+o.rx*Math.cos(n),o.y,o.z+o.rz*Math.sin(n)).project(r),!(b.z<-1||b.z>1)&&(t=Math.min(t,b.x),a=Math.max(a,b.x),i=Math.min(i,b.y),s=Math.max(s,b.y))}if(t<1&&a>-1&&i<1&&s>-1){let t=performance.now(),i=C.distanceToSquared(r.position)>.16||w.angleTo(r.quaternion)>.075;if(S.value&&D>0&&t-E<(i?39:122)){g.value=1;return}X.add(n);try{y.call(this,e,n,r)}finally{X.delete(n)}C.copy(r.position),w.copy(r.quaternion),E=t,x.copy(this.getReflectionCamera(r).position),g.value=1,D++}}},{mesh:m,mirrorActive:g,describe:()=>({enabled:t,active:!!g.value,passes:D,resolution:[r,p],camera:g.value?x.toArray():void 0})}}function Q(e,t,n=O,i={value:new _(1,1,1)}){let o=[],s=[],c=[];for(let[e,{impact:[t,r,i],density:a}]of n.entries()){let n=a??(e===0?280:145);for(let e=0;e<n;e++){let n=e*2.39996,a=Math.sqrt(e*.1083%1),l=2.1+e%19*.21;o.push(t+Math.sin(n)*a*1.44,r+.18,i+Math.cos(n)*a*.77),s.push(Math.cos(n)*l,2.8+e%13*.35,Math.sin(n)*l*.61+.92),c.push(e*.0713%1)}}let l=new p;l.setAttribute(`position`,new a(o,3)),l.setAttribute(`velocity`,new a(s,3)),l.setAttribute(`seed`,new a(c,1));let u=new v({uniforms:{time:e,displayHeight:t,skyTint:i},transparent:!0,depthWrite:!1,vertexShader:`
      uniform float time,displayHeight;
      attribute vec3 velocity;
      attribute float seed;
      varying float fade;
      void main() {
        float life=fract(seed+time*(.57+seed*.47));
        float t=life*velocity.y*.195;
        vec3 p=position+velocity*t+vec3(.36*t,-4.905*t*t,.39*t*t);
        vec4 view=modelViewMatrix*vec4(p,1.);
        gl_PointSize=clamp((.072+.15*life)*displayHeight/max(1.,-view.z),1.,9.);
        gl_Position=projectionMatrix*view;
        fade=smoothstep(0.,.11,life)*(1.-smoothstep(.50,1.,life))*(.29+.44*seed);
      }`,fragmentShader:`
      varying float fade;
      uniform vec3 skyTint;
      void main() {
        vec2 p=gl_PointCoord-.5;
        gl_FragColor=vec4(vec3(.72,.80,.80)*skyTint,(1.-smoothstep(.01,.25,dot(p,p)))*fade);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }`}),d=new r(l,u);return d.renderOrder=1,d.frustumCulled=!1,d}function $(e,t,n,r={}){let i={value:0},a={value:720},o={grain:{value:t},time:i,...n.uniforms},s=O.flatMap((e,t)=>q(e,o,.19+t*.41)),c=Z(o,r);return e.add(c.mesh,...s,Q(i,a,O,o.valleySkyTint)),{time:i,displayHeight:a,materialSamples:[s[0],c.mesh],beginFrame(){c.mirrorActive.value=0},describe:()=>({basin:T,channels:O.map(({channel:e,impact:t})=>({sections:e,impact:t})),reflection:c.describe()})}}export{B as a,K as i,Z as n,z as o,Q as r,P as s,$ as t};