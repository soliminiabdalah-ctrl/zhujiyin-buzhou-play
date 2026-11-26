import{n as e,r as t}from"./three.module-oKr82c2z.js";import{A as n,Ar as r,Ba as i,Bt as a,Dr as o,Fa as s,Fi as c,Fr as l,G as u,Hn as d,Li as f,Lt as p,Ma as m,Ni as h,Nr as g,Pt as _,Qa as v,Qi as y,Rn as b,Tn as x,U as S,Wi as C,Wr as w,Xt as T,Yt as ee,_a as E,ar as D,bt as O,do as te,ea as ne,ft as k,ga as A,in as j,io as re,ir as M,j as N,ja as ie,jr as ae,kr as oe,mr as se,no as P,or as ce,pa as le,qa as ue,qt as de,ra as fe,ro as F,sn as pe,sr as me,ta as I,tr as L,wr as he,z as ge,zi as _e}from"./three.core-DtjtRha-.js";import{n as R}from"./noise-D9IUCAHK.js";import{t as ve}from"./BufferGeometryUtils-WOx_-h3q.js";import{t as ye}from"./GLTFLoader-ClMm1rNm.js";import{c as be,i as xe,l as Se,o as Ce}from"./headland-layout-BZQr7jAU.js";import{a as z,i as we,n as B,r as V,t as H}from"./bed-profile-CHPiwxEp.js";import{t as Te}from"./FlightGeometry-BHt552C4.js";import{C as Ee,D as De,E as U,O as Oe,S as ke,T as Ae,_ as je,b as Me,c as Ne,d as Pe,f as W,g as Fe,h as Ie,i as Le,l as Re,m as ze,o as G,p as Be,s as K,t as Ve,u as q,v as J,w as He,x as Ue,y as We}from"./coordinates-xw2VhYSx.js";var Ge={name:`CopyShader`,uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

		varying vec2 vUv;

		void main() {

			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform float opacity;

		uniform sampler2D tDiffuse;

		varying vec2 vUv;

		void main() {

			vec4 texel = texture2D( tDiffuse, vUv );
			gl_FragColor = opacity * texel;


		}`},Ke=class{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error(`THREE.Pass: .render() must be implemented in derived pass.`)}dispose(){}},qe=new o(-1,1,1,-1,0,1),Je=new class extends N{constructor(){super(),this.setAttribute(`position`,new p([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute(`uv`,new p([0,2,0,0,2,0],2))}},Ye=class{constructor(e){this._mesh=new D(Je,e)}dispose(){this._mesh.geometry.dispose()}render(e){e.render(this._mesh,qe)}get material(){return this._mesh.material}set material(e){this._mesh.material=e}},Xe=class extends Ke{constructor(e,t=`tDiffuse`){super(),this.textureID=t,this.uniforms=null,this.material=null,e instanceof I?(this.uniforms=e.uniforms,this.material=e):e&&(this.uniforms=ue.clone(e.uniforms),this.material=new I({name:e.name===void 0?`unspecified`:e.name,defines:Object.assign({},e.defines),uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader})),this._fsQuad=new Ye(this.material)}render(e,t,n){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=n.texture),this._fsQuad.material=this.material,this.renderToScreen?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this._fsQuad.render(e))}dispose(){this.material.dispose(),this._fsQuad.dispose()}},Ze=class extends Ke{constructor(e,t){super(),this.scene=e,this.camera=t,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(e,t,n){let r=e.getContext(),i=e.state;i.buffers.color.setMask(!1),i.buffers.depth.setMask(!1),i.buffers.color.setLocked(!0),i.buffers.depth.setLocked(!0);let a,o;this.inverse?(a=0,o=1):(a=1,o=0),i.buffers.stencil.setTest(!0),i.buffers.stencil.setOp(r.REPLACE,r.REPLACE,r.REPLACE),i.buffers.stencil.setFunc(r.ALWAYS,a,4294967295),i.buffers.stencil.setClear(o),i.buffers.stencil.setLocked(!0),e.setRenderTarget(n),this.clear&&e.clear(),e.render(this.scene,this.camera),e.setRenderTarget(t),this.clear&&e.clear(),e.render(this.scene,this.camera),i.buffers.color.setLocked(!1),i.buffers.depth.setLocked(!1),i.buffers.color.setMask(!0),i.buffers.depth.setMask(!0),i.buffers.stencil.setLocked(!1),i.buffers.stencil.setFunc(r.EQUAL,1,4294967295),i.buffers.stencil.setOp(r.KEEP,r.KEEP,r.KEEP),i.buffers.stencil.setLocked(!0)}},Qe=class extends Ke{constructor(){super(),this.needsSwap=!1}render(e){e.state.buffers.stencil.setLocked(!1),e.state.buffers.stencil.setTest(!1)}},$e=class{constructor(e,t){if(this.renderer=e,this._pixelRatio=e.getPixelRatio(),t===void 0){let n=e.getSize(new P);this._width=n.width,this._height=n.height,t=new te(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:ee}),t.texture.name=`EffectComposer.rt1`}else this._width=t.width,this._height=t.height;this.renderTarget1=t,this.renderTarget2=t.clone(),this.renderTarget2.texture.name=`EffectComposer.rt2`,this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new Xe(Ge),this.copyPass.material.blending=0,this.timer=new s}swapBuffers(){let e=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=e}addPass(e){this.passes.push(e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(e,t){this.passes.splice(t,0,e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(e){let t=this.passes.indexOf(e);t!==-1&&this.passes.splice(t,1)}isLastEnabledPass(e){for(let t=e+1;t<this.passes.length;t++)if(this.passes[t].enabled)return!1;return!0}render(e){this.timer.update(),e===void 0&&(e=this.timer.getDelta());let t=this.renderer.getRenderTarget(),n=!1;for(let t=0,r=this.passes.length;t<r;t++){let r=this.passes[t];if(r.enabled!==!1){if(r.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(t),r.render(this.renderer,this.writeBuffer,this.readBuffer,e,n),r.needsSwap){if(n){let t=this.renderer.getContext(),n=this.renderer.state.buffers.stencil;n.setFunc(t.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,e),n.setFunc(t.EQUAL,1,4294967295)}this.swapBuffers()}Ze!==void 0&&(r instanceof Ze?n=!0:r instanceof Qe&&(n=!1))}}this.renderer.setRenderTarget(t)}reset(e){if(e===void 0){let t=this.renderer.getSize(new P);this._pixelRatio=this.renderer.getPixelRatio(),this._width=t.width,this._height=t.height,e=this.renderTarget1.clone(),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=e,this.renderTarget2=e.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(e,t){this._width=e,this._height=t;let n=this._width*this._pixelRatio,r=this._height*this._pixelRatio;this.renderTarget1.setSize(n,r),this.renderTarget2.setSize(n,r);for(let e=0;e<this.passes.length;e++)this.passes[e].setSize(n,r)}setPixelRatio(e){this._pixelRatio=e,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}},et=class extends Ke{constructor(e,t,n=null,r=null,i=null){super(),this.scene=e,this.camera=t,this.overrideMaterial=n,this.clearColor=r,this.clearAlpha=i,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this.isRenderPass=!0,this._oldClearColor=new S}render(e,t,n){let r=e.autoClear;e.autoClear=!1;let i,a;this.overrideMaterial!==null&&(a=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(e.getClearColor(this._oldClearColor),e.setClearColor(this.clearColor,e.getClearAlpha())),this.clearAlpha!==null&&(i=e.getClearAlpha(),e.setClearAlpha(this.clearAlpha)),this.clearDepth==1&&e.clearDepth(),e.setRenderTarget(this.renderToScreen?null:n),this.clear===!0&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),e.render(this.scene,this.camera),this.clearColor!==null&&e.setClearColor(this._oldClearColor),this.clearAlpha!==null&&e.setClearAlpha(i),this.overrideMaterial!==null&&(this.scene.overrideMaterial=a),e.autoClear=r}},tt={name:`OutputShader`,uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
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

		#include <tonemapping_pars_fragment>
		#include <colorspace_pars_fragment>

		varying vec2 vUv;

		void main() {

			gl_FragColor = texture2D( tDiffuse, vUv );

			// tone mapping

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

			// color space

			#ifdef SRGB_TRANSFER

				gl_FragColor = sRGBTransferOETF( gl_FragColor );

			#endif

		}`},nt=class extends Ke{constructor(){super(),this.isOutputPass=!0,this.uniforms=ue.clone(tt.uniforms),this.material=new c({name:tt.name,uniforms:this.uniforms,vertexShader:tt.vertexShader,fragmentShader:tt.fragmentShader}),this._fsQuad=new Ye(this.material),this._outputColorSpace=null,this._toneMapping=null}render(e,t,n){this.uniforms.tDiffuse.value=n.texture,this.uniforms.toneMappingExposure.value=e.toneMappingExposure,(this._outputColorSpace!==e.outputColorSpace||this._toneMapping!==e.toneMapping)&&(this._outputColorSpace=e.outputColorSpace,this._toneMapping=e.toneMapping,this.material.defines={},u.getTransfer(this._outputColorSpace)===`srgb`&&(this.material.defines.SRGB_TRANSFER=``),this._toneMapping===1?this.material.defines.LINEAR_TONE_MAPPING=``:this._toneMapping===2?this.material.defines.REINHARD_TONE_MAPPING=``:this._toneMapping===3?this.material.defines.CINEON_TONE_MAPPING=``:this._toneMapping===4?this.material.defines.ACES_FILMIC_TONE_MAPPING=``:this._toneMapping===6?this.material.defines.AGX_TONE_MAPPING=``:this._toneMapping===7?this.material.defines.NEUTRAL_TONE_MAPPING=``:this._toneMapping===5&&(this.material.defines.CUSTOM_TONE_MAPPING=``),this.material.needsUpdate=!0),this.renderToScreen===!0?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this._fsQuad.render(e))}dispose(){this.material.dispose(),this._fsQuad.dispose()}},rt=new URL(`./cavern-v6/assets/`,document.baseURI),it=e=>new URL(e,rt).href;function at(e){let t=new m,n=(e,n,r=!1)=>{let i=t.load(it(e+`/`+n+(e===`rocky_terrain_02`?`_2k.jpg`:`_1k.jpg`)));return i.wrapS=i.wrapT=C,i.colorSpace=r?y:``,i.anisotropy=8,i},r=[`rock_boulder_dry`,`dry_ground_rocks`].map((t,r)=>r===0&&e?{map:e[0].clone(),normalMap:e[1].clone(),orm:e[2].clone()}:{map:n(t,`diffuse`,!0),normalMap:n(t,`nor_gl`),orm:n(t,`arm`)});return[12763580,7698295,7962232,16772308,10063483,7502937,11576461,11840929].map((e,t)=>{let n=r[+(t>=6)];return new se({color:e,map:n.map,normalMap:n.normalMap,normalScale:new P(.85,.85),roughnessMap:n.orm,aoMap:n.orm,aoMapIntensity:.77,roughness:[.94,.87,.45,.73,.63,.94,.88,.83][t],side:2})})}function ot(e,t){let n=e.clone();return n.name+=` · damp limestone`,n.color.setHex(t),n.normalScale.multiplyScalar(.58),n.roughness=.98,n.metalness=0,n.metalnessMap=null,n.customProgramCacheKey=()=>`damp-bank-scan`,n.onBeforeCompile=e=>{e.vertexShader=`varying vec3 bankWorld;
`+e.vertexShader.replace(`#include <worldpos_vertex>`,`#include <worldpos_vertex>
      vec4 bankPosition = vec4(transformed, 1.);
      #ifdef USE_INSTANCING
        bankPosition = instanceMatrix * bankPosition;
      #endif
      bankWorld = (modelMatrix * bankPosition).xyz;`),e.uniforms.bankWaterline={value:J},e.uniforms.bankSubstrate={value:je()},e.uniforms.bankUV={value:Fe},e.fragmentShader=`varying vec3 bankWorld;uniform float bankWaterline;uniform vec4 bankUV;uniform sampler2D bankSubstrate;
`+e.fragmentShader.replace(`#include <map_fragment>`,`
        #include <map_fragment>
        vec3 bankBase = diffuseColor.rgb;
        float baseValue = dot(bankBase, vec3(.2126, .7152, .0722));
        float reach = .48 + .16 * sin(bankWorld.z * 1.21 + bankWorld.x * .9)
                         + .07 * sin(bankWorld.x * 5.2 - bankWorld.z * 3.3);
        float wetFoot=texture2D(bankSubstrate,bankWorld.xz*bankUV.xy+bankUV.zw).r;
        float saturation = wetFoot*(1. - smoothstep(-.06, reach, bankWorld.y - bankWaterline));
        vec3 iron = mix(bankBase, baseValue * vec3(1.01, 1.025, .985), .32 + .25 * saturation);
        diffuseColor.rgb = iron * mix(vec3(1.), vec3(.59, .655, .65), saturation);
      `).replace(`#include <roughnessmap_fragment>`,`
        #include <roughnessmap_fragment>
        roughnessFactor = mix(max(.75, roughnessFactor), max(.59, roughnessFactor * .79), saturation);
      `)},n}var st=[[`rock_face_01`,`1k`],[`rock_09`,`1k`],[`rock_moss_set_01`,`1k`],[`boulder_01`,`2k`],[`coast_rocks_05`,`2k`]];function ct(e){let t=e.clone(),n=new Map;return t.traverse(e=>{if(!(e instanceof D))return;let t=e.material.clone();for(let e of[`map`,`normalMap`,`roughnessMap`,`metalnessMap`,`aoMap`]){let r=t[e];r&&(n.has(r)||n.set(r,r.clone()),t[e]=n.get(r))}e.material=t}),t}async function lt(e,t,r){let i=q(719),a=new ye,o=e=>r&&(e===`rock_face_01`||e===`rock_09`),s=(await Promise.all(st.map(([e,t])=>o(e)?r(e).then(ct):a.loadAsync(it(`${e}/${e}_${t}.gltf`)).then(e=>e.scene)))).map(e=>{let t=[];return e.updateMatrixWorld(),e.traverse(e=>{e instanceof D&&t.push(e)}),t}),c=new he,l=new Map;await Promise.all(s.flatMap((e,t)=>e.map(async(e,r)=>{let[i,a]=st[t],o=e.geometry.clone().applyMatrix4(e.matrixWorld);o.computeBoundingBox();let s=o.boundingBox,c=s.getCenter(new F),u=s.getSize(new F);o.translate(-c.x,-s.min.y,-c.z),o.scale(1/u.x,1/u.y,1/u.z);let d=await Promise.all([`near`,`far`].map(async e=>{if(e===`near`&&a===`2k`)return o;let t=o.clone(),s=await fetch(it(i+`/`+r+`-`+e+`.idx`));if(!s.ok)throw Error(s.url);let c=await s.arrayBuffer(),l=o.index.array instanceof Uint32Array&&a===`2k`?Uint32Array:Uint16Array;return t.setIndex(new n(new l(c),1)),t}));l.set(e,d)})));let u=s[3][0],d=s[4][0],f=ot(u.material,11975605),p=ot(d.material,10399402),m=ot(s[1][0].material,11845308),h=[];function g(t,n,r,i){if(!n.length)return;let a=l.get(t),o=a[0],s=new pe(o,r??t.material,n.length);s.name=i??``,n.forEach(([e,t,n,r,i,a,o,l],u)=>{c.position.set(e,t,-n),c.rotation.set(0,o,l),c.scale.set(r,i,a),c.updateMatrix(),s.setMatrixAt(u,c.matrix)}),s.castShadow=s.receiveShadow=!0,e.add(s),h.push({mesh:s,depth:n.reduce((e,t)=>e+t[2],0)/n.length,levels:a})}for(let e=0;e<7;e++){let t=[],n=[],r=[],a=[],o=s[2].map(()=>[]);for(let n=0;n<10;n++){let r=e*14-5+i()*14,a=n%2?1:-1,o=H(r)+a*(ze(r)-.45),s=[o,-1.5,r,6+i()*6,3+i()*7,2.2+i()*2,a*1.57+.18*(i()-.5),a*(i()-.45)*.16];a===1&&De(o,r,s[3]*.51)&&(s[1]=3.62),t.push(s)}for(let t=0;t<8;t++){let t=e*14-5+i()*14,o=H(t)+(i()-.5)*ze(t)*1.65;if(Math.abs(o-z(t))<3)continue;let s=.65+i()*2.8,c=B(o,t),l=[o,c-.55,t,s*1.7,s,s*1.4,i()*6,.09];if(De(o,t,s)||o>4&&o<4.6&&t>54.5&&t<55)continue;let u=c<.5&&Math.abs(o-we(t))<s+8;u&&(e===0||e===3||e===4)&&!a.length?a.push(l):(u?r:n).push(l)}for(let t=0;t<23;t++){let n=e*14-5+i()*14,r=H(n)+(i()-.5)*ze(n)*1.8,a=.1+.5*i()**2;o[t%6].push([r,B(r,n)-.1*a,n,a*1.4,a*.73,a,i()*6,.12])}g(s[0][0],t),g(s[1][0],n),g(s[1][0],r,m),g(u,a,f),o.forEach((e,t)=>g(s[2][t],e))}let _=t[0].clone();_.name=`Weathered threshold limestone`,_.color.setHex(11381404),_.roughness=.94,_.normalScale.multiplyScalar(.72),Ie(_),g(s[1][0],[[H(83)-2,-.8,84,3,7,5,-.23,.12],[H(83)+5,-.6,85,4,8,5,.5,-.18],[H(83)+1,5.4,85,9,2.1,3,.03,.06]],_);let v=4.39,y=54.78;g(d,[[v,B(v,y)-.54,y,4.65,2.32,3.7,-.2,0]],p,`Eroded east bank limestone`),g(u,[[z(54)-.45,-.73,54,2.28,1.63,2.46,-.52,0]],f,`Lake limestone outcrop`),e.userData.scanResources=[...l.values()].flat(),s.forEach((e,t)=>{if(!o(st[t][0]))for(let t of e)t.geometry.dispose()}),e.userData.updateLOD=(e,t=23)=>{for(let n of h)n.mesh.geometry=n.levels[+(e!==void 0&&Math.abs(n.depth-e)>t)]}}function ut(e,t,n,r){let i=[],a=[],o=[],s=[],c=[],l=new S,u=new S,d=new S;for(let n of t){let{form:t,x:r,y:f,s:p,rise:m,radius:h,azimuth:g,variation:_}=n,v=t===`drapery`,y=t===`column`,b=t===`straw`,x=t===`mound`,S=q(_),C=S()*Math.PI*2,w=(S()-.5)*(y?.55:.22)*Math.abs(m),T=(S()-.5)*.2*Math.abs(m),ee=v?.23:.61+.46*S(),E=5+Math.floor(S()*6),D=b?11:Math.ceil(L.clamp(Math.abs(m)*4+13,16,44)),O=b?9:v?20:Math.ceil(L.clamp(h*9+13,15,30)),te=i.length/3,ne=Math.cos(g),k=Math.sin(g),A=.76+S()*.8,j=.62+.32*S();if(l.setRGB(j,j*(.92+S()*.07),j*(.79+S()*.12)),u.setRGB(j*.56,j*.45,j*.33),(t===`pendant`||b)&&_%1<.38){let t=w+(Math.sin(3.1+C)-Math.sin(C))*T,n=r+ne*t-k*T,i=-p+k*t+ne*T,a=f+m;a>2.2&&a<13&&B(n,-i)<-.18&&e.userData.calciteDrips.push([n,a,i])}for(let e=0;e<=D;e++){let t=e/D,n=1-t,g=Math.exp(-(((t-.22)/.2)**2)),_=Math.sqrt(Math.max(.001,1-L.smoothstep(t,.71,1))),S=y?.25+.63*(Math.exp(-t*9)+Math.exp(-n*7)):b?(.61+.1*Math.sin(t*9+C))*(.14+.86*_):x?(.21+.56*n**.64+.16*g)*_:v?.07+.93*n**.65:(.024+.82*n**A+.16*g)*(.17+.83*_),j=t*t*w+(Math.sin(t*3.1+C)-Math.sin(C))*T,re=t*T+h*.25*Math.sin(t*Math.PI);for(let c=0;c<=O;c++){let g=c%O/O*Math.PI*2,_=.5+.5*Math.sin(t*(36+A*31)+1.15*Math.sin(g*2+t*6+C)),x=Math.sin(g*E+C+.9*Math.sin(t*4.2)),w=.94+(Math.cos(g*3+C+.7*Math.sin(t*5+g))*.12+Math.sin(g*2-C-t*3)*.09)+x*.053+.04*Math.sin(g*(E+3)-t*26),T=.018*Math.sin(t*17+g*3)+(b?.018:.043)*_,D=h*Math.max(.003,S*(w+T)),M=Math.cos(g)*D+j,N=Math.sin(g)*D*ee+re*(v?.28:1),ie=v?Math.cos(g)*h*.65*Math.sin(t*Math.PI*.9):0;i.push(r+ne*M-k*N,f+m*t+ie,-p+k*M+ne*N),o.push(c/O*(h*Math.PI*.9+.08),Math.abs(m)*t*.47);let ae=.28*Math.exp(-t*7)+(y?.3*Math.exp(-n*8):0),oe=L.clamp(ae+.28*_**6+.15*((x+1)/2)**3,0,.72);if(d.copy(l).lerp(u,oe),a.push(d.r,d.g,d.b),e&&c){let t=te+e*(O+1)+c,n=t-O-2,r=t-1,i=t,a=t-O-1;m>0?s.push(n,r,i,n,i,a):s.push(n,i,r,n,a,i)}}let M=te+e*(O+1);c.push([M,M+O])}}if(!i.length)return;let f=Re(i,s,o,a),p=f.attributes.normal,m=new F,h=new F;for(let[e,t]of c)m.fromBufferAttribute(p,e).add(h.fromBufferAttribute(p,t)).normalize(),p.setXYZ(e,m.x,m.y,m.z),p.setXYZ(t,m.x,m.y,m.z);let g=new D(f,n);g.name=r,g.castShadow=g.receiveShadow=!0,e.add(g)}function dt(e,t){e.userData.calciteDrips=[];let n=t.clone();n.name=`Calcite with iron-rich growth bands`,n.side=0,n.vertexColors=!0,n.roughness=.8;let r=q(7531),i=[],a=(e,t,n,a,o)=>{if(We(e,t))return;let[s,c]=Be(e,t),l=L.clamp(o*1.75,.22,2.7);if(Math.abs(s-z(t))<3.35&&c-a<4.8)return;let u=r()*6.283,d=r()*1e9;We(e,t,.09+Math.min(.25,o*.14))||i.push({form:n,x:s,y:c+l,s:t,rise:-a-l,radius:o,azimuth:u,variation:d})},o=(e,t,n,a)=>{t>50.2&&t<55.8&&e>-11.2&&e<-4.4||i.push({form:`mound`,x:e,y:B(e,t)-Math.max(.35,a*.56),s:t,rise:n,radius:a,azimuth:r()*6.283,variation:r()*1e9})};for(let t=0;t<10;t++){for(let e=0;e<13;e++){let n=-4+(t+r())*9.2,i=.09+r()*.83,[s,c]=Be(i,n),l=n>34&&n<66?1.5:1,u=(.65+3.6*r()**1.85)*l,d=u*(.12+.11*r()),f=e%6==0?`drapery`:`pendant`;a(i,n,f,u,d*(f===`drapery`?1.35:1));for(let t=0;t<2+e%2;t++){let e=(t-1+(r()-.5)*.7)*(.8+.8*r());a(i+e*.011,n+e*.8,`pendant`,u*(.28+.6*r()),d*(.45+r()*.34))}if(e%3==0)for(let e=0;e<7;e++){let t=n+(e-3)*.25;a(i+.015*Math.sin(e*1.6),t,`straw`,.2+r()*.97*l,.027+r()*.06)}e%2==0&&Math.abs(s-z(n))>3.75&&c>2&&(o(s,n,Math.min(c-.55,u*(1+r()*.28)),d*1.55),d>.31&&Math.abs(s-z(n))>5&&o(s+Math.cos(i*Math.PI)*d*1.1,n-d,u*.48,d*.78))}ut(e,i,n,`Calcite sector `+(t+1)),i=[]}for(let[e,t,n]of[[.76,44,2.05],[.23,59,1.75],[.8,25,1.22]]){let[r,a]=Be(e,t),s=B(r,t)-.56;i.push({form:`column`,x:r,y:s,s:t,radius:n,rise:a-s+n,azimuth:e*11,variation:t*119}),o(r+.7,t-.7,n*.89,n*.52)}ut(e,i,n,`Joined calcite columns`)}var Y=L.smoothstep,ft=-53.25,pt=9.4,mt=-2.2,ht=9.94,gt=[[-2.2,-6.71],[-.05,-6.83],[.8,-6.96],[2.6,-7.35],[3.3,-7.1],[3.72,-7.06],[3.9,-7.47],[4.12,-8.3],[4.51,-8.96],[5,-9.38],[6.3,-9.62],[7.6,-10.18],[8.4,-10.31],[9.22,-9.91],[9.64,-9.72],[10,-10.1],[10.38,-11.21],[13.6,-12.92]];function _t(e){let t=gt.findIndex(([t])=>e<t);t<1&&(t=e<gt[0][0]?1:gt.length-1);let[n,r]=gt[t-1],[i,a]=gt[t],o=L.clamp((e-n)/(i-n),0,1);return L.lerp(r,a,o*(.62+o*(1.14-.76*o)))}function vt(e){let t=e-ft;return 10.23+(1-V(t,2.2))*(1.18*Math.sin(t*.9+.5)+.72*Math.cos(t*2.1))-3.96*Y(Math.abs(t),5.65,pt)+.36*Math.sin(t*1.21)}function yt(e){return ft+.49*(1-Y(e,3.35,5.45))-.13*Math.sin(e*.62)}function X(e,t){function n(e,t){let n=Math.imul(e,1759714724)^Math.imul(t,3039394381);return n=Math.imul(n^n>>>15,458671337),((n^n>>>13)>>>0)/2147483648-1}let r=Math.floor(e),i=Math.floor(t),a=Y(e-r,0,1),o=Y(t-i,0,1);return L.lerp(L.lerp(n(r,i),n(r+1,i),a),L.lerp(n(r,i+1),n(r+1,i+1),a),o)}var bt=[{height:.18,thickness:.17,relief:.29,start:-4.6,end:2.8},{height:1.02,thickness:.25,relief:.3,start:-1.7,end:5.4},{height:2.08,thickness:.32,relief:.58,start:-5,end:1.1},{height:3.13,thickness:.12,relief:.19,start:-3.1,end:5.8},{height:5.42,thickness:.33,relief:.52,start:-5.4,end:2.9},{height:6.86,thickness:.19,relief:.26,start:.45,end:6.1},{height:8.15,thickness:.37,relief:.47,start:-5.9,end:5.3},{height:9.46,thickness:.15,relief:.18,start:-4,end:2.35}];function xt(e,t){let n=t-ft,r=t-yt(e),i=Y(Math.abs(r),.62,2.25),a=n-2.27+.18*e+.32*X(e*.71,17),o=n+3.42-.14*e+.31*X(e*1.22,24),s=.48*Y(a,-.17,.31)-.46*Y(o,-.23,.17),c=e-.22*n-s+.29*X(n*.49+15,e*.45),l=X(n*1.9+3,e*1.47+8),u=0,d=0;for(let e of bt){let t=.26*X(n*.52,e.height*1.21),r=(c-e.height+t)/e.thickness,i=Y(n,e.start-.16,e.start+.76)*(1-Y(n,e.end-.7,e.end+.12))*(.64+.36*Y(l,-.63,.35)),a=V(r+.28,1.07),o=V(r-1.2,.68);u+=e.relief*i*(a-.32*o),d+=i*.28*V(r-.87,.55)}let f=.33*V(a,.21)+.23*V(o,.19),p=.49*X(n*.65+19,e*.57-7),m=.13*l+.048*X(n*6.1,e*6.9),h=V(e-3.96,.26)*(.058+.037*X(r*3.75+13,7)),g=.087*X(r*3.2-11,e*1.82)+h,_=_t(e)+.2*n-.1*n**2+i*(u+p+m-f)+(1-i)*g,v=-t,y=H(v)-ze(v)-1.8;return{x:L.lerp(_,y,Y(Math.abs(n),5.4,9.3)),mineralSeam:d}}function St(e,t){let n=L.lerp(ht,J-.025,t),r=.92+.18*V(n-8,1.8)+.29*V(n-4.05,.9)+.28*(1-Y(n,.1,4)),i=yt(n)+e*r*(.7+.3*Y(t,0,.065))*(1+.061*Math.sin(n*2.23+e*2.9)),a=Y(n,4.16,4.74)*(1-Y(n,9.23,9.76)),o=1-Y(n,2.42,3.56),s=.096+.021*V(n-4.12,.46)-.01*V(n-ht,.22),c=xt(n,i).x+s,l=-9.66+.35*Math.max(0,9.62-n)**.61,u=-6.99+.265*Math.max(0,3.48-n)**.73,d=.125*e**2;return[c+(a*Math.max(0,l-c-d)+o*Math.max(0,u-c-d)),n,i]}var Ct=St(0,1);function wt(e,t){let n=[],r=new S(5071454),i=new S(8948098),a=new S(9139036),o=new S(10658970),s=new S;function c(e,t,c){let l=t-yt(e),u=1.57+.22*X(e*.51,t*.38),d=V(l,u)*(1-.24*Y(e,6,10.5)),f=X(l*2.17+6,e*.57-3),p=V(Math.abs(l)-1.42,.64)*Y(f,-.45,.51),m=.28*Y(X(t*.77,e*.63),-.18,.69),h=.94+.105*X(t*5.2,e*6.3);s.copy(i).lerp(a,Math.min(.72,c+m)).lerp(o,.54*p).lerp(r,.68*d).multiplyScalar(h),n.push(s.r,s.g,s.b)}let l=W((e,t)=>{let n=ft+(2*e-1)*pt,r=L.lerp(mt,vt(n),t),{x:i,mineralSeam:a}=xt(r,n);return c(r,n,a),[i,r,n,n*.49,r*.47]},172,181);l.setAttribute(`color`,new p(n,3));let u=t[0].clone();u.name=`Lake buttress flowstone and dark limestone`,u.roughness=.91,u.vertexColors=!0,u.normalScale.multiplyScalar(.77),Ie(u,.69);let d=new D(l,u);d.name=`Continuous cascade buttress`,e.add(d),n.length=0;let f=W((e,t)=>{let n=ft+(2*e-1)*pt,r=vt(n),{x:i,mineralSeam:a}=xt(r,n),o=L.lerp(i,H(-n)-ze(-n)-1.9,t),s=r+.22*t*Math.sin(n*1.7+t*17)+t*(2.4+.38*Math.sin(n*1.31));return c(s,n,a*(1-t)),[o,s,n,o*.42,n*.42]},172,34);f.setAttribute(`color`,new p(n,3));let m=new D(f,u);m.name=`Cascade headwater rock`,e.add(m)}function Tt(){let e=q(3804),t=[];for(let n=0;n<48;n++){let r=-5+e()*18,a=.1+e()*.8,[o,s,c]=Be(a,r),l=.5+e()**2*3,u=Array.from({length:7},(e,t)=>new F(o+t*.035+.13*Math.sin(t+n),s+.25-l*t/6,c+.16*Math.cos(t*.8+n)));t.push(new i(new ge(u),10,.009+.017*e(),5,!1))}let n=ve(t);return t.forEach(e=>e.dispose()),new D(n,new se({color:4666918}))}var Et=[[-.42,2.28,-.18,2.64,.041],[-.18,2.64,.17,2.61,.034],[.17,2.61,.39,2.37,.034],[-.12,2.6,-.03,2.22,.033],[-.03,2.22,.17,2.17,.036],[.17,2.17,.31,2.24,.031],[-.45,1.65,-.14,1.79,.041],[-.14,1.79,.22,1.8,.039],[.22,1.8,.41,1.64,.033],[-.14,1.79,-.19,1.51,.034],[-.19,1.51,.22,1.37,.036],[.22,1.37,.39,1.48,.035],[-.34,.96,-.05,1.14,.033],[-.05,1.14,.3,.93,.034],[-.12,1.06,-.18,.7,.027],[-.18,.7,.07,.63,.029]];function Dt(e,t){let n=.86+.14*Math.sin(e*27+t*8)+.11*Math.cos(t*33+e*17),r=0;for(let[i,a,o,s,c]of Et){let l=o-i,u=s-a,d=L.clamp(((e-i)*l+(t-a)*u)/(l*l+u*u),0,1),f=Math.hypot(e-i-d*l,t-a-d*u);r=Math.max(r,1-L.smoothstep(f,.003,c*n))}return r}function Ot(e){let t=[],n=[],r=new S(12960951),i=new S(5592910),a=new S(12692103),o=new S,s=e=>3.07-.72*Math.max(0,Math.abs(e-.53)-.25)**.73+.1*Math.sin(e*11)+.055*Math.sin(e*29);function c(e,t,n,c){let l=-.36+(s(e)+.36)*t,u=(2*e-1)*(.72+.035*Math.sin(l*3.64)+.038*Math.cos(l*9.2))+.046*Math.sin(l*4.6),d=!n&&e>.12&&e<.89?Dt(u,l):0,f=Math.sin(7.7*l+3.5*u)*Math.sin(14*u-2.5*l),p=1-L.smoothstep(Math.min(e,1-e,t,1-t),0,.12),m=(.5+.5*Math.sin(3.9*l+4.1*u+Math.sin(9*u)))**3;return o.copy(r).lerp(a,.14*m+.19*p).lerp(i,d*.67),c.push(o.r,o.g,o.b),[u,l,(n?-.1:.44)+.023*f+.029*Math.sin(l*2.7+u*6.9)-(n?-1:1)*(.091*p**2+.062*d),u*.72,l*.55]}let l=W((e,n)=>c(e,n,!1,t),96,148),u=W((e,t)=>c(1-e,t,!0,n),22,30);l.setAttribute(`color`,new p(t,3)),u.setAttribute(`color`,new p(n,3));let d=[l,u,...[e=>[0,1-e],e=>[1,e],e=>[e,0],e=>[1-e,1]].map((e,t)=>{let n=[],i=[],s=W((s,l)=>{let[u,d]=e(s),f=c(u,d,!1,i),p=c(u,d,!0,i);return o.copy(r).lerp(a,.23+.15*Math.sin(4.9*s+l*6)),n.push(o.r,o.g,o.b),[f[0],f[1],L.lerp(f[2],p[2],l),l*.36,s*(t<2?1.65:.94)]},t<2?148:96,8);return s.setAttribute(`color`,new p(n,3)),s})],f=e.clone();f.name=`Incised basalt with calcite patina`,f.color.setHex(11774876),f.roughness=.97,f.emissive.setHex(3159340),f.emissiveIntensity=.09,f.vertexColors=!0,f.normalScale.multiplyScalar(.65);let m=new D(ve(d),f);return d.forEach(e=>e.dispose()),m.name=`Ancient incised stone`,m}function kt(e,t){let n=Tt();n.name=`Weathered entrance roots`,e.add(n);let r=H(81)-1,i=Ot(t[1]);i.position.set(r,B(r,81),-81),i.rotation.set(.11,-.36,-.13),e.add(i)}function At(e,t){let n=Ue(e)+U(e)*Math.cos(t),r=Math.max(0,Math.sin(t)),i=.14*Math.sin(e*1.35+t*4.5)+.1*Math.sin(t*8.2-e*2.55)+.055*Math.sin(t*14.1+e*4.2),a=L.smoothstep(e,12.5,14.7);return[e,B(e,n)-.35+(Ae(e)+.35)*r**.54+i*a,-n+.17*i*a]}function jt(e){let t=e.clone();return t.name=`Deep fissure layered calcite`,t.vertexColors=!0,t.side=2,t.normalScale.multiplyScalar(.68),Ie(t),t}function Mt(e){let t=[],n=new S(11177841),r=new S(8359302),i=new S(13813158),a=new S,o=e.attributes.position;for(let e=0;e<o.count;e++){let s=o.getX(e),c=o.getY(e),l=-o.getZ(e),u=Math.sin(c*2.52+s*.48+l*.24+.46*Math.sin(l+s*.72)),d=Math.sin(l*2.5-.67*s+.32*Math.sin(c*1.74+l));a.copy(r).lerp(n,L.smoothstep(u,-.75,.82)*.7),a.lerp(i,L.smoothstep(d,.36,.99)*(.13+.32*L.smoothstep(s,16.5,22))),t.push(a.r,a.g,a.b)}return e.setAttribute(`color`,new p(t,3)),e}function Nt(e,t){let n=jt(t[0]),r=Oe.map(e=>Be(Me(e),e)),i=new D(Mt(W((e,t)=>{let n=e*Math.PI,i=r[Math.round(e*48)],a=L.lerp(i[0],ke,t),o=At(a,n),s=L.smoothstep(a-i[0],0,2.5);return[a,L.lerp(i[1],o[1],s),L.lerp(i[2],o[2],s),e*3.25,(a-9)*.46]},48,76)),n);i.name=`East fissure vault`,e.add(i);let a=new D(Mt(W((e,t)=>{let[n,r,i]=At(ke,e*Math.PI),a=B(n,-i)-.6,o=L.lerp(r,a,t),s=.34*Math.tanh(2.1*Math.sin(4.3*o+e*6.2))+.17*Math.sin(e*17+t*5)+.2*Math.cos(e*11-t*9),c=Math.sin(t*Math.PI)*Math.sin(e*Math.PI);return[n+s*c-.47*c,o,i,-i*.43,o*.43]},48,31)),n);a.name=`East fissure terminal rock`,e.add(a);let o=q(582714),s=[],c=[],l=[];for(let e=0;e<24;e++){let t=22.85+o()*1.1,n=83.48+(e%2?-1:1)*(.72+o()*.43),r=B(t,n)-.075,i=.08+o()*.23,a=.08+o()*.37,u=s.length/3;for(let o=0;o<=8;o++)for(let d=0;d<=10;d++){let f=o/8,p=d*Math.PI/5,m=i*Math.sqrt(1-f*f)*(.91+.08*Math.sin(p*3+e));if(s.push(t+Math.cos(p)*m+.09*f,r+a*f,-n+Math.sin(p)*m*.81),c.push(d/10*.45,f*.32),d&&o){let e=u+o*11+d;l.push(e-12,e-1,e,e-12,e,e-11)}}}let u=new D(Re(s,l,c),t[4]);u.name=`Seepage recess rimstone`,e.add(u)}function Pt(e){let t=new g(10862010,8,5.5,2);t.position.set(15.05,1.9,-He-1.55);let n=new g(14798505,19,7.5,2);return n.position.set(20.4,2.63,-83.13),e.add(t,n),t.name=`Fissure mouth bounce`,n.name=`Fissure recess bounce`,e=>{let r=e.x>5.7&&e.z<-73.5;t.visible=n.visible=r}}function Ft(e,t,n){n.shadowMap.enabled=!0,n.shadowMap.type=1,n.shadowMap.autoUpdate=!1,n.shadowMap.needsUpdate=!0;let[r,i,a]=Be(.29,48),o=new E(16773070,19,64,.46,.65,0);return o.name=`Main fissure daylight`,o.position.set(r+4.6,i+10.9,a+1.45),o.target.position.set(-6,.4,-55),o.castShadow=!0,o.shadow.mapSize.set(1536,1536),o.shadow.camera.near=2,o.shadow.camera.updateProjectionMatrix(),o.shadow.radius=8,o.shadow.bias=-34e-5,o.shadow.normalBias=.055,e.add(o,o.target),t.traverse(e=>{e instanceof D&&(e.castShadow=e.receiveShadow=!0)}),o}var It=`
  varying vec2 screenUV;
  void main() {
    screenUV = uv;
    gl_Position = vec4(position.xy, 0., 1.);
  }`,Lt=`
  vec3 eyeRayPoint(mat4 viewToWorld, vec2 uv, float depth) {
    vec4 point = viewToWorld * vec4(2. * uv - 1., 2. * depth - 1., 1.);
    return point.xyz / point.w;
  }

  float viewDepth(float d, vec2 cameraRange) {
    return cameraRange.x * cameraRange.y / mix(cameraRange.y, cameraRange.x, d);
  }`,Rt=class extends Ke{camera;sun;volume=new te(1,1,{format:h,type:ee,depthBuffer:!1});lightPass=new I({name:`Cave daylight in-scattering`,depthTest:!1,depthWrite:!1,blending:0,uniforms:{sceneDepth:{value:null},lightDepth:{value:null},screenToWorld:{value:new M},lightProjection:{value:new M},eye:{value:new F},source:{value:new F},beam:{value:new F},cameraRange:{value:new P}},vertexShader:It,fragmentShader:`
      varying vec2 screenUV;
      uniform sampler2D sceneDepth;
      uniform highp sampler2DShadow lightDepth;
      uniform mat4 screenToWorld;
      uniform mat4 lightProjection;
      uniform vec3 eye;
      uniform vec3 source;
      uniform vec3 beam;
      uniform vec2 cameraRange;
      uniform vec4 daylightLens;
      uniform bool daylightDepthReady;
      ${Lt}

      void main() {
        float z = texture2D(sceneDepth, screenUV).r;
        vec3 segment = eyeRayPoint(screenToWorld, screenUV, z) - eye;
        vec3 direction = normalize(segment);

        // Limit the march to the main chamber and stop at the first opaque surface.
        vec3 safeDirection = mix(vec3(1e-5), direction, step(vec3(1e-5), abs(direction)));
        vec3 start = (vec3(-13., -.3, -68.) - eye) / safeDirection;
        vec3 end = (vec3(16., 28., -36.) - eye) / safeDirection;
        vec3 lo = min(start, end), hi = max(start, end);
        float enter = max(0., max(lo.x, max(lo.y, lo.z)));
        float leave = min(length(segment), min(hi.x, min(hi.y, hi.z)));
        float accumulation = 0.;
        if (leave > enter) {
          const int steps = 16;
          float stride = (leave - enter) / float(steps);
          float jitter = fract(52.9829189 * fract(dot(gl_FragCoord.xy, vec2(.06711056, .00583715))));
          vec2 sampleAxis = vec2(cos(jitter * 6.2831853), sin(jitter * 6.2831853));
          vec4 lightAtEye = lightProjection * vec4(eye, 1.);
          vec4 lightDirection = lightProjection * vec4(direction, 0.);
          for (int i = 0; i < steps; ++i) {
            float range = enter + (float(i) + .19 + jitter * .62) * stride;
            vec3 samplePosition = eye + direction * range;
            vec3 incoming = samplePosition - source;
            float distanceToSource = max(1., length(incoming));
            float axisCos = dot(incoming / distanceToSource, beam);
            float cone = smoothstep(.898, .972, axisCos);
            if (cone > .001) {
              vec4 clip = lightAtEye + lightDirection * range;
              vec3 shadow = clip.xyz / clip.w;
              if (all(greaterThan(shadow, vec3(0.))) && all(lessThan(shadow, vec3(1.)))) {
                shadow.z -= .00029;
                if (daylightDepthReady) {
                  // Vary the light sample across the march, using the
                  // fissure throat as the approximate blocker in the volume.
                  float radius = clamp(daylightLens.y * (shadow.z - daylightLens.z), 0., daylightLens.w);
                  float stratum = fract(jitter + float(i) * .618034);
                  shadow.xy += sampleAxis * (radius * (2. * stratum - 1.) * .66);
                }
                float visible = texture(lightDepth, shadow);
                float phase = .75 + .36 * dot(-incoming / distanceToSource, direction);
                float belowThroat = 1. - smoothstep(source.y - 9., source.y - 2., samplePosition.y);
                float chamberHaze = exp(-range * .011) * smoothstep(.05, 1.8, range);
                float inverseSquare = min(1.7, 360. / (distanceToSource * distanceToSource));
                accumulation += visible * cone * phase * chamberHaze * belowThroat * inverseSquare * stride;
              }
            }
          }
        }
        gl_FragColor = vec4(accumulation, viewDepth(z, cameraRange), 0., 1.);
      }`});composite=new I({name:`Depth-aware cave daylight composite`,depthTest:!1,depthWrite:!1,blending:0,uniforms:{sceneColor:{value:null},sceneDepth:{value:null},volume:{value:this.volume.texture},volumeSize:{value:new P},cameraRange:{value:new P}},vertexShader:It,fragmentShader:`
      varying vec2 screenUV;
      uniform sampler2D sceneColor;
      uniform sampler2D sceneDepth;
      uniform sampler2D volume;
      uniform vec2 volumeSize;
      uniform vec2 cameraRange;
      ${Lt}

      void main() {
        vec3 scene = texture2D(sceneColor, screenUV).rgb;
        float z = viewDepth(texture2D(sceneDepth, screenUV).r, cameraRange);
        vec2 interpolated = texture2D(volume, screenUV).rg;
        float shaft = interpolated.r;
        // Most pixels lie on one depth layer. At a discontinuity check the
        // four contributing samples individually to keep foreground rims dark.
        if (abs(interpolated.g - z) > .14 + .018 * z) {
          vec2 footprint = screenUV * volumeSize - .5;
          vec2 corner = floor(footprint);
          vec2 at = fract(footprint);
          float energy = 0., weights = 0.;
          for (int y = 0; y < 2; ++y) {
            for (int x = 0; x < 2; ++x) {
              vec2 offset = vec2(float(x), float(y));
              vec2 cell = (corner + offset + .5) / volumeSize;
              vec2 lighting = texture2D(volume, cell).rg;
              vec2 linearWeight = mix(1. - at, at, offset);
              float difference = abs(z - lighting.g);
              float keep = 1. - smoothstep(.30 + .025 * z, 1.15 + .065 * z, difference);
              float weight = linearWeight.x * linearWeight.y * keep;
              energy += lighting.r * weight;
              weights += weight;
            }
          }
          shaft = energy / max(weights, .09);
        }
        gl_FragColor = vec4(scene + vec3(.99, .87, .66) * shaft * .013, 1.);
      }`});quad=new Ye(this.lightPass);constructor(e,t,n){super(),this.camera=e,this.sun=t,this.lightPass.uniforms.daylightLens=n.uniforms.daylightLens,this.lightPass.uniforms.daylightDepthReady=n.uniforms.daylightDepthReady,this.volume.texture.name=`Low-resolution cave daylight`}setSize(e,t){let n=Math.max(1,Math.ceil(e/3)),r=Math.max(1,Math.ceil(t/3));this.volume.setSize(n,r),this.composite.uniforms.volumeSize.value.set(n,r)}render(e,t,n){let r=this.lightPass.uniforms,i=this.composite.uniforms;r.screenToWorld.value.multiplyMatrices(this.camera.matrixWorld,this.camera.projectionMatrixInverse),r.eye.value.setFromMatrixPosition(this.camera.matrixWorld),r.beam.value.subVectors(this.sun.target.position,this.sun.position).normalize(),r.source.value.copy(this.sun.position),r.lightProjection.value.copy(this.sun.shadow.matrix),r.lightDepth.value=this.sun.shadow.map.depthTexture,r.sceneDepth.value=i.sceneDepth.value=n.depthTexture,r.cameraRange.value.set(this.camera.near,this.camera.far),i.cameraRange.value.copy(r.cameraRange.value),i.sceneColor.value=n.texture,e.setRenderTarget(this.volume),this.quad.material=this.lightPass,this.quad.render(e),e.setRenderTarget(t),this.quad.material=this.composite,this.quad.render(e)}dispose(){this.lightPass.dispose(),this.composite.dispose(),this.volume.dispose(),this.quad.dispose()}},zt=`
  uniform sampler2D daylightBlockerDepth;
  uniform vec4 daylightLens;
  uniform bool daylightDepthReady;
  const vec2 daylightBlockerOffsets[9] = vec2[9](
    vec2(.529,.153), vec2(.482,.876), vec2(-.153,.529), vec2(-.876,.482),
    vec2(-.529,-.153), vec2(-.482,-.876), vec2(.153,-.529), vec2(.876,-.482), vec2(0.)
  );
  bool inDaylightMap(vec3 p) {
    return all(greaterThan(p, vec3(0.))) && all(lessThan(p, vec3(1.)));
  }

  float daylightPenumbra(vec3 p) {
    float texel = daylightLens.x;
    float spread = daylightLens.y;
    float search = clamp((p.z - daylightLens.z) * spread, 3. * texel, daylightLens.w);
    float gapSum = 0., weight = 0.;
    for (int i = 0; i < 9; ++i) {
      float gap = p.z - texture2D(daylightBlockerDepth, p.xy + daylightBlockerOffsets[i] * search).r;
      float blocker = smoothstep(.00065, .00165, gap);
      gapSum += gap * blocker;
      weight += blocker;
    }
    return clamp(gapSum * spread / max(weight, 1e-3), 1.35 * texel, daylightLens.w);
  }

  float daylightSurfaceVisibility(highp sampler2DShadow depthMap, vec3 p) {
    if (!inDaylightMap(p)) return 1.;
    if (!daylightDepthReady) return texture(depthMap, p);
    float radius = daylightPenumbra(p);
    float center = texture(depthMap, p);
    if (radius <= 2. * daylightLens.x) {
      vec2 stepUV = vec2(radius * .71);
      return .28 * center + .18 * (
        texture(depthMap, vec3(p.xy + stepUV, p.z))
        + texture(depthMap, vec3(p.xy - stepUV, p.z))
        + texture(depthMap, vec3(p.xy + stepUV * vec2(1., -1.), p.z))
        + texture(depthMap, vec3(p.xy - stepUV * vec2(1., -1.), p.z)));
    }
    // A symmetric set of broad taps detects the interior of the umbra or the
    // fully lit region. The extra taps resolve the blend only at its boundary.
    vec2 diagonal = vec2(.77, .43) * radius;
    vec2 right = vec2(diagonal.y, -diagonal.x);
    float primary = center
      + texture(depthMap, vec3(p.xy + diagonal, p.z))
      + texture(depthMap, vec3(p.xy - diagonal, p.z))
      + texture(depthMap, vec3(p.xy + right, p.z))
      + texture(depthMap, vec3(p.xy - right, p.z));
    if (primary == 0. || primary == 5.) return primary * .2;
    float edge = texture(depthMap, vec3(p.xy + radius * vec2(.12, .98), p.z))
      + texture(depthMap, vec3(p.xy + radius * vec2(-.96, .25), p.z))
      + texture(depthMap, vec3(p.xy + radius * vec2(-.12, -.98), p.z))
      + texture(depthMap, vec3(p.xy + radius * vec2(.96, -.25), p.z));
    float interior = texture(depthMap, vec3(p.xy + radius * vec2(.45, .14), p.z))
      + texture(depthMap, vec3(p.xy + radius * vec2(-.18, .47), p.z))
      + texture(depthMap, vec3(p.xy + radius * vec2(-.45, -.14), p.z))
      + texture(depthMap, vec3(p.xy + radius * vec2(.18, -.47), p.z));
    return (primary + edge + interior) / 13.;
  }
`;function Bt(t,n,r){let i=t.shadow.mapSize.x,a=new O(i,i,v);a.name=`Daylight blocker depth`;let o=new te(i,i,{format:_e,depthTexture:a}),s=t.shadow.camera.near,c=t.distance,l=.36*(c-s)/(s*c)/(2*Math.tan(t.angle)),u={daylightBlockerDepth:{value:a},daylightLens:{value:new re(1/i,l,(e=>c*(1-s/e)/(c-s))(5.6),.023)},daylightDepthReady:{value:!1}},d=new Set;n.traverse(e=>{if(e instanceof D)for(let t of Array.isArray(e.material)?e.material:[e.material])t instanceof se&&d.add(t)});for(let t of d){let n=t.onBeforeCompile,r=t.customProgramCacheKey();t.customProgramCacheKey=()=>r+`:daylight-aperture`,t.onBeforeCompile=(r,i)=>{n.call(t,r,i),Object.assign(r.uniforms,u),r.fragmentShader=r.fragmentShader.replace(`#include <shadowmap_pars_fragment>`,`
        #include <shadowmap_pars_fragment>
        #if defined(USE_SHADOWMAP) && defined(SHADOWMAP_TYPE_PCF) && NUM_SPOT_LIGHT_SHADOWS > 0
          ${zt}
          float getDaylightShadow(sampler2DShadow depthMap, vec2 size, float intensity, float bias, float radius, vec4 lightPoint) {
            if (!daylightDepthReady) return getShadow(depthMap, size, intensity, bias, radius, lightPoint);
            vec3 p = lightPoint.xyz / lightPoint.w;
            p.z += bias;
            return mix(1., daylightSurfaceVisibility(depthMap, p), intensity);
          }
        #endif`).replace(`#include <lights_fragment_begin>`,e.lights_fragment_begin.replace(`getShadow( spotShadowMap[ i ],`,`getDaylightShadow( spotShadowMap[ i ],`))}}return{uniforms:u,dispose(){o.dispose(),a.dispose()},captureBlockers(){let e=t.shadow.map?.depthTexture;e&&!u.daylightDepthReady.value&&(r.initRenderTarget(o),r.copyTextureToTexture(e,a),u.daylightDepthReady.value=!0)}}}var Vt=class extends D{constructor(e,n={}){super(e),this.isWater=!0;let i=this,a=n.textureWidth===void 0?512:n.textureWidth,o=n.textureHeight===void 0?512:n.textureHeight,s=n.clipBias===void 0?0:n.clipBias,c=n.alpha===void 0?1:n.alpha,l=n.time===void 0?0:n.time,u=n.waterNormals===void 0?null:n.waterNormals,d=n.sunDirection===void 0?new F(.70707,.70707,0):n.sunDirection,f=new S(n.sunColor===void 0?16777215:n.sunColor),p=new S(n.waterColor===void 0?8355711:n.waterColor),m=n.eye===void 0?new F(0,0,0):n.eye,h=n.distortionScale===void 0?20:n.distortionScale,g=n.side===void 0?0:n.side,_=n.fog!==void 0&&n.fog,v=new r,y=new F,b=new F,x=new F,C=new M,w=new F(0,0,-1),T=new re,E=new F,D=new F,O=new re,ne=new M,k=new oe,A=new te(a,o,{type:ee}),j={name:`MirrorShader`,uniforms:ue.merge([t.fog,t.lights,{normalSampler:{value:null},mirrorSampler:{value:null},alpha:{value:1},time:{value:0},size:{value:1},distortionScale:{value:20},textureMatrix:{value:new M},sunColor:{value:new S(8355711)},sunDirection:{value:new F(.70707,.70707,0)},eye:{value:new F},waterColor:{value:new S(5592405)}}]),vertexShader:`
				uniform mat4 textureMatrix;
				uniform float time;

				varying vec4 mirrorCoord;
				varying vec4 worldPosition;

				#include <common>
				#include <fog_pars_vertex>
				#include <shadowmap_pars_vertex>
				#include <logdepthbuf_pars_vertex>

				void main() {
					mirrorCoord = modelMatrix * vec4( position, 1.0 );
					worldPosition = mirrorCoord.xyzw;
					mirrorCoord = textureMatrix * mirrorCoord;
					vec4 mvPosition =  modelViewMatrix * vec4( position, 1.0 );
					gl_Position = projectionMatrix * mvPosition;

				#include <beginnormal_vertex>
				#include <defaultnormal_vertex>
				#include <logdepthbuf_vertex>
				#include <fog_vertex>
				#include <shadowmap_vertex>
			}`,fragmentShader:`
				uniform sampler2D mirrorSampler;
				uniform float alpha;
				uniform float time;
				uniform float size;
				uniform float distortionScale;
				uniform sampler2D normalSampler;
				uniform vec3 sunColor;
				uniform vec3 sunDirection;
				uniform vec3 eye;
				uniform vec3 waterColor;

				varying vec4 mirrorCoord;
				varying vec4 worldPosition;

				vec4 getNoise( vec2 uv ) {
					vec2 uv0 = ( uv / 103.0 ) + vec2(time / 17.0, time / 29.0);
					vec2 uv1 = uv / 107.0-vec2( time / -19.0, time / 31.0 );
					vec2 uv2 = uv / vec2( 8907.0, 9803.0 ) + vec2( time / 101.0, time / 97.0 );
					vec2 uv3 = uv / vec2( 1091.0, 1027.0 ) - vec2( time / 109.0, time / -113.0 );
					vec4 noise = texture2D( normalSampler, uv0 ) +
						texture2D( normalSampler, uv1 ) +
						texture2D( normalSampler, uv2 ) +
						texture2D( normalSampler, uv3 );
					return noise * 0.5 - 1.0;
				}

				void sunLight( const vec3 surfaceNormal, const vec3 eyeDirection, float shiny, float spec, float diffuse, inout vec3 diffuseColor, inout vec3 specularColor ) {
					vec3 reflection = normalize( reflect( -sunDirection, surfaceNormal ) );
					float direction = max( 0.0, dot( eyeDirection, reflection ) );
					specularColor += pow( direction, shiny ) * sunColor * spec;
					diffuseColor += max( dot( sunDirection, surfaceNormal ), 0.0 ) * sunColor * diffuse;
				}

				#include <common>
				#include <packing>
				#include <bsdfs>
				#include <fog_pars_fragment>
				#include <logdepthbuf_pars_fragment>
				#include <lights_pars_begin>
				#include <shadowmap_pars_fragment>
				#include <shadowmask_pars_fragment>

				void main() {

					#include <logdepthbuf_fragment>
					vec4 noise = getNoise( worldPosition.xz * size );
					vec3 surfaceNormal = normalize( noise.xzy * vec3( 1.5, 1.0, 1.5 ) );

					vec3 diffuseLight = vec3(0.0);
					vec3 specularLight = vec3(0.0);

					vec3 worldToEye = eye-worldPosition.xyz;
					vec3 eyeDirection = normalize( worldToEye );
					sunLight( surfaceNormal, eyeDirection, 100.0, 2.0, 0.5, diffuseLight, specularLight );

					float distance = length(worldToEye);

					vec2 distortion = surfaceNormal.xz * ( 0.001 + 1.0 / distance ) * distortionScale;
					vec3 reflectionSample = vec3( texture2D( mirrorSampler, mirrorCoord.xy / mirrorCoord.w + distortion ) );

					float theta = max( dot( eyeDirection, surfaceNormal ), 0.0 );
					float rf0 = 0.02;
					float reflectance = rf0 + ( 1.0 - rf0 ) * pow( ( 1.0 - theta ), 5.0 );
					vec3 scatter = max( 0.0, dot( surfaceNormal, eyeDirection ) ) * waterColor;
					vec3 albedo = mix( ( sunColor * diffuseLight * 0.3 + scatter ) * getShadowMask(), reflectionSample + specularLight, reflectance );
					vec3 outgoingLight = albedo;
					gl_FragColor = vec4( outgoingLight, alpha );

					#include <tonemapping_fragment>
					#include <colorspace_fragment>
					#include <fog_fragment>	
				}`},N=new I({name:j.name,uniforms:ue.clone(j.uniforms),vertexShader:j.vertexShader,fragmentShader:j.fragmentShader,lights:!0,side:g,fog:_});N.uniforms.mirrorSampler.value=A.texture,N.uniforms.textureMatrix.value=ne,N.uniforms.alpha.value=c,N.uniforms.time.value=l,N.uniforms.normalSampler.value=u,N.uniforms.sunColor.value=f,N.uniforms.waterColor.value=p,N.uniforms.sunDirection.value=d,N.uniforms.distortionScale.value=h,N.uniforms.eye.value=m,i.material=N,i.onBeforeRender=function(e,t,n){if(b.setFromMatrixPosition(i.matrixWorld),x.setFromMatrixPosition(n.matrixWorld),C.extractRotation(i.matrixWorld),y.set(0,0,1),y.applyMatrix4(C),E.subVectors(b,x),E.dot(y)>0)return;E.reflect(y).negate(),E.add(b),C.extractRotation(n.matrixWorld),w.set(0,0,-1),w.applyMatrix4(C),w.add(x),D.subVectors(b,w),D.reflect(y).negate(),D.add(b),k.position.copy(E),k.up.set(0,1,0),k.up.applyMatrix4(C),k.up.reflect(y),k.lookAt(D),k.far=n.far,k.updateMatrixWorld(),k.projectionMatrix.copy(n.projectionMatrix),ne.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),ne.multiply(k.projectionMatrix),ne.multiply(k.matrixWorldInverse),v.setFromNormalAndCoplanarPoint(y,b),v.applyMatrix4(k.matrixWorldInverse),T.set(v.normal.x,v.normal.y,v.normal.z,v.constant);let r=k.projectionMatrix;O.x=(Math.sign(T.x)+r.elements[8])/r.elements[0],O.y=(Math.sign(T.y)+r.elements[9])/r.elements[5],O.z=-1,O.w=(1+r.elements[10])/r.elements[14],T.multiplyScalar(2/T.dot(O)),r.elements[2]=T.x,r.elements[6]=T.y,r.elements[10]=T.z+1-s,r.elements[14]=T.w,m.setFromMatrixPosition(n.matrixWorld);let a=e.getRenderTarget(),o=e.xr.enabled,c=e.shadowMap.autoUpdate;i.visible=!1,e.xr.enabled=!1,e.shadowMap.autoUpdate=!1,e.setRenderTarget(A),e.state.buffers.depth.setMask(!0),e.autoClear===!1&&e.clear(),e.render(t,k),i.visible=!0,e.xr.enabled=o,e.shadowMap.autoUpdate=c,e.setRenderTarget(a);let l=n.viewport;l!==void 0&&e.state.viewport(l)}}},Ht=new P(Ct[0],Ct[2]),Ut=(St(.74,1)[2]-St(-.74,1)[2])*.5,Wt=`
  float waterHash(vec2 p) {
    vec3 q = fract(vec3(p.xyx) * vec3(.1031,.1030,.0973));
    q += dot(q,q.yzx+33.33);
    return fract((q.x+q.y)*q.z);
  }
  float waterNoise(vec2 p) {
    vec2 i=floor(p), f=fract(p);
    f=f*f*(3.-2.*f);
    return mix(mix(waterHash(i),waterHash(i+vec2(1,0)),f.x),
               mix(waterHash(i+vec2(0,1)),waterHash(i+vec2(1)),f.x),f.y);
  }`;function Gt(e){let t=e.attributes.position,n=e.index,r=[],i=[],a=[],o=[],s=new Map,c=new Map,l=Array.from({length:t.count},(e,n)=>J-t.getY(n));function u(e){return{x:t.getX(e),z:t.getZ(e),depth:l[e]}}function d(e){let t=i.length,n=-e.z;return r.push(e.x,n,0),i.push(e.depth),a.push(e.x-we(n),n),t}function f(e){let t=s.get(e);return t===void 0&&(t=d(u(e)),s.set(e,t)),t}function m(e,n){let r=Math.min(e,n)*t.count+Math.max(e,n),i=c.get(r);if(i===void 0){let t=u(e),a=u(n),o=t.depth/(t.depth-a.depth);i=d({x:L.lerp(t.x,a.x,o),z:L.lerp(t.z,a.z,o),depth:0}),c.set(r,i)}return i}let h=[];for(let e=0;e<n.count;e+=3){h.length=0;let t=n.getX(e+1);for(let r=0;r<3;r++){let i=n.getX(e+(3-r)%3),a=l[i]>=0;a!==l[t]>=0&&h.push(m(t,i)),a&&h.push(f(i)),t=i}for(let e=1;e<h.length-1;e++)o.push(h[0],h[e],h[e+1])}let g=new N;return g.setAttribute(`position`,new p(r,3)),g.setAttribute(`basinDepth`,new p(i,1)),g.setAttribute(`riverCoordinates`,new p(a,2)),g.setIndex(o),g.computeVertexNormals(),g}function Kt(){let e=q(815032),t=new Uint8Array(131072),n=Math.PI*2,r=Array.from({length:32},(t,r)=>{let i=(r+e()*.88)/32*n,a=3+20*e()**1.52,o=Math.round(Math.cos(i)*a),s=Math.round(Math.sin(i)*a),c=(.017+.026*e())/Math.hypot(o,s);return{x:o,y:s,phase:e()*n,sx:c*o,sy:c*s}});for(let e=0;e<256;e++)for(let i=0;i<256;i++){let a=0,o=0;for(let t of r){let r=Math.cos(n*(t.x*i+t.y*e)/256+t.phase);a+=t.sx*r,o+=t.sy*r}let s=(e*256+i)*2;t[s]=Math.round(255*L.clamp(.5+a*.5,0,1)),t[s+1]=Math.round(255*L.clamp(.5+o*.5,0,1))}let i=new k(t,256,256,h);return i.name=`Tileable multi-directional wave slopes`,i.wrapS=i.wrapT=C,i.minFilter=d,i.magFilter=b,i.generateMipmaps=!0,i.needsUpdate=!0,i}function qt(e){let t=e.getObjectByName(`Continuous cave floor`),n=new Vt(Gt(t.geometry),{textureWidth:512,textureHeight:288,waterNormals:Kt(),waterColor:2702904,sunColor:15327167,sunDirection:new F(.39,.86,.32).normalize(),distortionScale:.31,alpha:1,fog:!0}),r=n.material;r.transparent=!0,r.depthWrite=!1,r.uniforms.riverbedMap={value:t.material.map},r.uniforms.plunge={value:Ht},r.uniforms.plungeHalfWidth={value:Ut},r.vertexShader=`
    #include <fog_pars_vertex>
    #include <logdepthbuf_pars_vertex>
    uniform mat4 textureMatrix;
    attribute float basinDepth;
    attribute vec2 riverCoordinates;
    varying vec4 worldPosition;
    varying vec4 mirrorCoord;
    varying float depthBelow;
    varying vec2 currentUV;
    void main() {
      depthBelow = basinDepth;
      currentUV = riverCoordinates;
      worldPosition = modelMatrix * vec4(position, 1.);
      mirrorCoord = textureMatrix * worldPosition;
      vec4 mvPosition = modelViewMatrix * vec4(position, 1.);
      gl_Position = projectionMatrix * mvPosition;
      #include <logdepthbuf_vertex>
      #include <fog_vertex>
    }`,r.lights=!1,r.fragmentShader=`
    #include <fog_pars_fragment>
    #include <logdepthbuf_pars_fragment>
    uniform sampler2D normalSampler;
    uniform sampler2D mirrorSampler;
    uniform sampler2D riverbedMap;
    uniform vec3 eye;
    uniform vec3 waterColor;
    uniform vec3 sunDirection;
    uniform vec3 sunColor;
    uniform vec2 plunge;
    uniform float plungeHalfWidth;
    uniform float time;
    uniform float distortionScale;
    varying vec4 worldPosition;
    varying vec4 mirrorCoord;
    varying float depthBelow;
    varying vec2 currentUV;
    ${Wt}

    vec2 movingSlopes(vec2 p, float frequency, mat2 rotation, vec2 travel) {
      vec2 slope = texture2D(normalSampler, rotation * p * frequency + travel).rg * 2. - 1.;
      return slope * rotation;
    }

    void main() {
      #include <logdepthbuf_fragment>
      vec2 p = worldPosition.xz;
      float depth = max(depthBelow, 0.);
      float lakeOffset = (currentUV.y - 52.) / 15.;
      float inLake = exp(-lakeOffset * lakeOffset);
      float riverSpeed = mix(.42, .075, inLake);
      vec2 local = currentUV - vec2(0., time * riverSpeed);
      vec2 coarse = movingSlopes(local * vec2(1., -1.), .108, mat2(.86,.51,-.51,.86), vec2(-.011,.015) * time);
      vec2 middle = movingSlopes(p, .254, mat2(.61,-.793,.793,.61), vec2(.021,.025) * time + .18 * coarse);
      vec2 small = movingSlopes(p, .646, mat2(.945,.328,-.328,.945), vec2(-.048,.036) * time + .27 * middle);
      float swell = smoothstep(0., .57, depth);
      vec2 slope = (.61 * coarse + .38 * middle + .24 * small) * mix(.27, 1., swell);
      // Transform the actual bathymetric gradient from screen to metres. Low
      // wavelets turn parallel to the shore and attenuate at its intersection.
      vec2 pdx=dFdx(p), pdy=dFdy(p);
      float determinant=pdx.x*pdy.y-pdx.y*pdy.x;
      vec2 bankDir=vec2(pdy.y*dFdx(depth)-pdx.y*dFdy(depth),pdx.x*dFdy(depth)-pdy.x*dFdx(depth))
        *sign(determinant)/max(abs(determinant),.000001);
      float bankGrade=length(bankDir);
      float bankRange=depth/max(.095,bankGrade);
      float shoal=smoothstep(.025,.16,bankRange)*(1.-smoothstep(.28,1.72,bankRange))*smoothstep(.085,.5,bankGrade);
      float packet=.5+.5*sin(.91*currentUV.y+.75*time+2.1*coarse.x);
      slope+=bankDir/max(.01,bankGrade)*(.046*shoal*packet*cos(bankRange*13.+time*2.65+currentUV.y*.29));
      vec2 wash = p - plunge;
      float radius = length(wash * vec2(.85,.71));
      if (radius < 5.) {
        float pulse = radius * 13. - time * 7.1 + dot(middle, vec2(6., 4.));
        float decay = exp(-.45 * radius) * smoothstep(.08,.7,radius) * (1. - smoothstep(3.,5.,radius));
        slope += .134 * cos(pulse) * decay * normalize(wash + vec2(.000001));
      }
      vec3 normal = normalize(vec3(slope.x, 1., slope.y));
      vec3 toEye = eye - worldPosition.xyz;
      float distanceToEye = length(toEye);
      vec3 view = toEye / max(.001, distanceToEye);
      vec2 mirrorUV = mirrorCoord.xy / mirrorCoord.w;
      vec2 displacedUV = mirrorUV + slope * distortionScale / max(1., distanceToEye);
      float border = min(min(displacedUV.x, displacedUV.y), 1. - max(displacedUV.x, displacedUV.y));
      vec3 reflected = texture2D(mirrorSampler, mix(mirrorUV, displacedUV, smoothstep(0., .047, border))).rgb;
      float cosine = max(dot(view, normal), 0.);
      float fresnel = .0204 + .9796 * pow(1. - cosine, 5.);
      vec3 direction = refract(-view, normal, 1. / 1.333);
      float path = depth / max(.44, -direction.y);
      vec3 sediment = texture2D(riverbedMap, (p + direction.xz * path) * vec2(.35,-.35)).rgb;
      vec3 bedLight = sediment * vec3(.32,.355,.34);
      float dim = mix(.58, 1.17, inLake);
      vec3 transmission = exp(-path * vec3(2.8, 1.65, 1.46));
      vec3 body = mix(waterColor * dim, bedLight * dim, transmission);
      float sunAlignment = max(dot(view, reflect(-sunDirection, normal)), 0.);
      float glint = pow(sunAlignment, 112.) * (.15 + .62 * inLake);
      vec3 radiance = mix(body, reflected, fresnel) + sunColor * glint * fresnel;
      if (radius < 4.2) {
        float plume = exp(-radius * radius * .69);
        vec2 drift = wash * (1. - .06 * sin(time * .84)) + .31 * coarse;
        float torn = waterNoise(drift * vec2(6.2,4.7) - vec2(.96,.23) * time);
        float bubbles = waterNoise(drift * 17. + vec2(.23,-.36) * time);
        float spread = plungeHalfWidth + .41 * max(0., wash.x);
        vec2 foot = vec2((wash.x - .14) * 2.65, wash.y / spread);
        float aeratedFoot = exp(-dot(foot, foot) * 1.2);
        float foam = smoothstep(.52,.86,torn * .62 + bubbles * .43 + .20 * plume + .24 * aeratedFoot);
        float cover = .56 * foam * max(plume, aeratedFoot) + .21 * aeratedFoot;
        radiance = mix(radiance, vec3(.49,.55,.515), cover);
      }
      // Blend the thin water at the edge over the lit bed. Solid surfaces
      // above the pool keep occluding the water through the opaque depth pass.
      float coverage = smoothstep(0., mix(.17, .085, fresnel), depth);
      gl_FragColor = vec4(radiance, coverage);
      #include <tonemapping_fragment>
      #include <colorspace_fragment>
      #include <fog_fragment>
    }`,n.name=`Underground lake`,n.renderOrder=-1,n.position.y=J,n.rotation.x=-Math.PI/2,e.add(n);let i=-1/0,a=new F(999,999,999),o=new w,s=n.onBeforeRender.bind(n);n.onBeforeRender=(...t)=>{let n=t[2],r=performance.now();if(r-i>86||a.distanceToSquared(n.position)>.45||o.angleTo(n.quaternion)>.1){let c=-n.position.z;e.userData.updateLOD(c,8);try{s(...t)}finally{e.userData.updateLOD(c)}a.copy(n.position),o.copy(n.quaternion),i=r}},n.userData.reflections=0;let c=n.onBeforeRender;return n.onBeforeRender=(...e)=>{let t=i;c(...e),t!==i&&n.userData.reflections++},n}var Jt=.018;function Yt(e,r,i,a){let o=W((e,t)=>{let n=e*Math.PI*2,r=St(Math.sin(n),t),i=.031+.017*Math.sin(t*Math.PI);return[r[0]+i*Math.cos(n),r[1],r[2],e,t]},56,172),s=new Float32Array(9861),c=0,l=St(0,0);for(let e=1;e<=172;e++){let t=St(0,e/172);c+=Math.hypot(t[0]-l[0],t[1]-l[1],t[2]-l[2]),s.fill(c,e*57,(e+1)*57),l=t}o.setAttribute(`flowDistance`,new n(s,1));let u=new I({uniforms:{...ue.clone(t.fog),time:r,...a.uniforms,flowLength:{value:c},lightDepth:{value:null},lightProjection:{value:i.shadow.matrix},lightSource:{value:i.position}},transparent:!0,depthWrite:!1,side:1,fog:!0,vertexShader:`
      #include <fog_pars_vertex>
      attribute float flowDistance;
      varying vec3 sheet;
      varying vec3 surfacePoint;
      varying vec4 lightPoint;
      uniform float time;
      uniform mat4 lightProjection;
      void main() {
        sheet = vec3(uv, flowDistance);
        vec3 p = position;
        float freeFall = sin(3.14159 * uv.y);
        float displacement = .61 * sin(16. * uv.y - time * 7. + p.z * 7.)
                           + .39 * sin(53. * uv.y - time * 13. - p.z * 5.);
        p.x += ${Jt} * freeFall * displacement;
        vec4 worldPoint = modelMatrix * vec4(p, 1.);
        surfacePoint = worldPoint.xyz;
        lightPoint = lightProjection * worldPoint;
        vec4 mvPosition = modelViewMatrix * vec4(p, 1.);
        gl_Position = projectionMatrix * mvPosition;
        #include <fog_vertex>
      }`,fragmentShader:`
      #include <fog_pars_fragment>
      varying vec3 sheet;
      varying vec3 surfacePoint;
      varying vec4 lightPoint;
      uniform float time;
      uniform float flowLength;
      uniform highp sampler2DShadow lightDepth;
      uniform vec3 lightSource;
      ${Wt}
      ${zt}

      void main() {
        float width = sin(sheet.x * 6.2831853);
        float downhill = sheet.y;
        float impact = smoothstep(.485, .556, downhill) * (1. - smoothstep(.568, .682, downhill));
        float base = smoothstep(.91, .994, downhill);
        // Flow advects on the measured curve. Breaking waves span wider at
        // the ledge, while the detached flow elongates as it accelerates.
        float travel = flowLength * sqrt(.065 + sheet.z / flowLength)
                     + 2.1 * smoothstep(.46, .66, downhill) - time * 2.9;
        vec2 flow = vec2(width * 1.13, travel);
        float eddy = waterNoise(flow * vec2(2.05, 1.73) + vec2(.3, 3.1));
        float meander = waterNoise(flow * vec2(3.31, 2.60) + vec2(2.2 * eddy, 2.9));
        vec2 warped = flow + vec2((eddy - .5) * .48, (meander - .5) * .31 + .25 * impact * width);
        float folded = waterNoise(warped * vec2(5.75, 4.30));
        float strands = waterNoise(warped * vec2(19., 10.2) + vec2(folded * 2.3, 7.));
        float small = waterNoise(warped * vec2(62., 63.) + vec2(meander, folded));
        float aeration = .37 * meander + .42 * folded + .24 * strands + .18 * small;
        float entrained = smoothstep(.50, .84, aeration + .13 * impact + .21 * base);
        float flecks = smoothstep(.79, .98, small) * smoothstep(.45, .81, aeration + .15 * impact + .25 * base);
        // Coherent folds narrow the main flow, leaving thin, breaking
        // filaments on each shoulder. Both go transparent before the mesh rim.
        float shoulder = abs(width);
        float crest = .81 + .13 * smoothstep(.25, .77, .68 * eddy + .32 * meander) + .022 * impact;
        float body = 1. - smoothstep(crest - .27, crest, shoulder);
        float fringe = smoothstep(crest - .33, crest - .12, shoulder) * (1. - smoothstep(crest - .07, .993, shoulder));
        float filaments = smoothstep(.46, .86, .72 * strands + .28 * small);
        float coverage = clamp(body + .36 * fringe * filaments, 0., 1.);

        vec3 surfaceNormal = normalize(cross(dFdx(surfacePoint), dFdy(surfacePoint)));
        vec3 towardsEye = normalize(cameraPosition - surfacePoint);
        vec3 incoming = normalize(lightSource - surfacePoint);
        float rim = pow(1. - abs(dot(surfaceNormal, towardsEye)), 3.);
        vec3 shadow = lightPoint.xyz / lightPoint.w;
        shadow.z -= .00046;
        float sunlight = inDaylightMap(shadow) ? daylightSurfaceVisibility(lightDepth, shadow) : 0.;
        float diffuse = sunlight * mix(.64, 1., abs(dot(surfaceNormal, incoming)));
        vec3 fresh = vec3(.095, .147, .141);
        vec3 bubbles = mix(vec3(.27, .36, .355), vec3(.51, .57, .535), diffuse);
        vec3 radiance = mix(fresh, bubbles, max(entrained, flecks));
        radiance += vec3(.09, .116, .112) * rim * (.24 + .76 * sunlight) * (.42 + .58 * strands);

        float emergence = smoothstep(-.004, .049, downhill);
        // Trade the sheet for surface froth before its submerged geometry
        // ends. Advect the contact edge with the same folds as the water.
        float aboveWater = surfacePoint.y - ${J};
        float submergence = smoothstep(.012, .14 + .14 * folded, aboveWater);
        float depth = .105 + .10 * strands + .58 * entrained + .23 * flecks + .13 * impact + .14 * base;
        float opacity = min(.76, 1. - exp(-depth * (1.28 + .42 * rim)));
        gl_FragColor = vec4(radiance, emergence * coverage * submergence * opacity);
        #include <fog_fragment>
      }`}),d=new D(o,u);d.name=`Continuous two-step cascade`,d.onBeforeRender=()=>{u.uniforms.lightDepth.value=i.shadow.map?.depthTexture??null},e.add(d)}function Xt(e,n){let r=q(44716),i=[],a=[],o=[];for(let[e,t]of[[94,!1],[156,!0]])for(let n=0;n<e;n++){let e=(r()-.5)*(t?1.52:1.26),[n,s,c]=St(e,t?1:.572+.026*r()),l=(r()-.5)*Math.PI*.64+e*.46,u=(t?1.15:.82)+r()*2.07,d=.92+r()*(t?2.55:1.96),f=.008+.026*r()**1.75,p=2*d/9.81;i.push(n+.075+.19*r(),t?J+.019:s+.066,c),a.push(u*Math.cos(l),d,u*Math.sin(l),f),o.push(p,1.15+1.24*r(),r()*8)}let s=new N;s.setAttribute(`position`,new p(i,3)),s.setAttribute(`launch`,new p(a,4)),s.setAttribute(`cycle`,new p(o,3));let c=new I({uniforms:{time:n,pixels:{value:1080},...ue.clone(t.fog)},transparent:!0,depthWrite:!1,fog:!0,vertexShader:`
      #include <fog_pars_vertex>
      uniform float time;
      uniform float pixels;
      attribute vec4 launch;
      attribute vec3 cycle;
      varying float opacity;
      void main() {
        float age = mod(time * .96 + cycle.z, cycle.y);
        opacity = .62 * smoothstep(0., .037, age) * (1. - smoothstep(cycle.x * .66, cycle.x, age));
        float flight = min(age, cycle.x);
        vec3 p = position + flight * launch.xyz;
        p.y -= 4.905 * flight * flight;
        vec4 mvPosition = modelViewMatrix * vec4(p, 1.);
        gl_PointSize = clamp(pixels * projectionMatrix[1][1] * launch.w * .5 / max(.45, -mvPosition.z), 1.1, 8.);
        gl_Position = projectionMatrix * mvPosition;
        #include <fog_vertex>
      }`,fragmentShader:`
      #include <fog_pars_fragment>
      varying float opacity;
      void main() {
        vec2 p = 2. * (gl_PointCoord - .5);
        float radius = dot(p, p);
        float coverage = opacity * (1. - smoothstep(.18, 1., radius));
        if (coverage < .005) discard;
        float highlight = exp(-9. * dot(p + vec2(.2, .27), p + vec2(.2, .27)));
        gl_FragColor = vec4(vec3(.39,.48,.465) + .22 * highlight, coverage);
        #include <fog_fragment>
      }`}),u=new l(s,c);u.name=`Waterfall ballistic spray`,u.frustumCulled=!1,u.renderOrder=2;let d=new re;u.onBeforeRender=e=>{c.uniforms.pixels.value=e.getCurrentViewport(d).w},e.add(u)}function Zt(e,t,n,r){let i=new N;i.setAttribute(`position`,new p(t,3));let a={dust:`p.x+=.22*sin(t*.29+id*68.);p.y+=.21*cos(t*.41+id*42.);opacity=.31;`,spray:`float upper=step(2.,p.y);p.y+=mix(1.5,.39,upper)*sin(phase*2.4);p.x+=(.6+.8*id)*phase;p.z+=sin(id*38.)*.7*phase;opacity=(1.-phase)*mix(.11,.055,upper);`,drip:`float flight=clamp((phase-.22)/.72,0.,1.);p.y=mix(p.y,${J},flight*flight);opacity=.54*step(.22,phase)*(1.-step(.94,phase));`},o=new I({uniforms:{t:r},transparent:!0,depthWrite:!1,vertexShader:`
      uniform float t; varying float opacity;
      void main() {
        vec3 p=position;
        float id=fract(sin(p.x*19.+p.z)*3851.);
        float phase=fract(t*(.34+.27*id)+id*6.);
        ${a[n]}
        vec4 mv=modelViewMatrix*vec4(p,1.);
        gl_PointSize=clamp(${{dust:`4.`,spray:`124.`,drip:`7.`}[n]}/max(.4,-mv.z),1.,64.);
        gl_Position=projectionMatrix*mv;
      }`,fragmentShader:`
      varying float opacity;
      void main() {
        float radius=length(gl_PointCoord-.5)*2.;
        gl_FragColor=vec4(.55,.64,.60,opacity*(1.-smoothstep(.02,1.,radius)));
      }`}),s=new l(i,o);s.name=n,s.frustumCulled=!1,e.add(s)}function Qt(e,t,n){let r=new ae(1.9,1.9),i=t.map(([e,,t])=>L.euclideanModulo(Math.sin(e*19+t)*3851,1));r.setAttribute(`dripPhase`,new j(Float32Array.from(i),1));let a=new I({uniforms:{time:n},transparent:!0,depthWrite:!1,vertexShader:`
      attribute float dripPhase; varying vec2 uvRing; varying float phase; uniform float time;
      void main(){
        uvRing=uv-.5;
        phase=fract(time*(.34+.27*dripPhase)+dripPhase*6.+.06);
        gl_Position=projectionMatrix*modelViewMatrix*instanceMatrix*vec4(position,1.);
      }`,fragmentShader:`
      varying vec2 uvRing; varying float phase;
      void main(){
        float r=length(uvRing), wave=.018+.39*phase;
        float crest=1.-smoothstep(.003,.025,abs(r-wave));
        float glint=.3+.7*smoothstep(-.2,.3,uvRing.x+uvRing.y*.5);
        float age=smoothstep(0.,.043,phase)*(1.-smoothstep(.22,.91,phase));
        gl_FragColor=vec4(.48,.60,.55,.26*crest*age*glint);
      }`}),o=new pe(r,a,t.length);o.name=`Water contact ripples`,o.userData.runtimeOnly=!0;let s=new he;s.rotation.x=-Math.PI/2,t.forEach(([e,,t],n)=>{s.position.set(e,J+.009+n*1e-5,t),s.updateMatrix(),o.setMatrixAt(n,s.matrix)}),e.add(o)}function $t(e,t,n){let r=q(37543),i={value:0},a=e.children.filter(e=>e instanceof D),o=qt(e);Yt(e,i,t,n),Xt(e,i);let s=[],c=[];for(let e=0;e<240;e++){let e=r()*87;s.push(H(e)+(r()-.5)*10,r()*7+.5,-e)}for(let e=0;e<220;e++)c.push(Ht.x-.55+(r()-.4)*1.7,J+r()*.52,Ht.y+(r()-.5)*3);let l=St(0,.582);for(let e=0;e<78;e++)c.push(l[0]+.28+r()*.61,l[1]+.15+r()*.31,l[2]+(r()-.5)*1.62);let u=[],d=new f(new F,new F(0,-1,0));for(let[t,n,r]of e.userData.calciteDrips)d.ray.origin.set(t,n-.065,r),d.far=n-.18,d.intersectObjects(a,!1).length||u.push([t,n-.145,r]);return e.userData.activeDripCount=u.length,Zt(e,s,`dust`,i),Zt(e,c,`spray`,i),Zt(e,u.flat(),`drip`,i),u.length&&Qt(e,u,i),e=>{i.value=e,o.material.uniforms.time.value=e*.72}}var Z=.25,en=-26,tn=-5,nn=208,rn=372,an=.28,on=1.86,sn=.24+Math.SQRT2*Z/2;function cn(e,t,n,r,i){let a=0,o=e[t-1];for(let s=0;s<t;s++){let t=e[s],c=i?o.y>=r:o.y<=r,l=i?t.y>=r:t.y<=r;if(c!==l){let e=(r-o.y)/(t.y-o.y),i=n[a++];i.x=o.x+e*(t.x-o.x),i.y=r,i.z=o.z+e*(t.z-o.z)}if(l){let e=n[a++];e.x=t.x,e.y=t.y,e.z=t.z}o=t}return a}function ln(e,t,n,r){let i=!1,a=!1,o=0,s=e[t-1];for(let c=0;c<t;c++){let t=e[c],l=t.x-s.x,u=t.z-s.z,d=n-s.x,f=r-s.z,p=l*f-u*d;i||=p>0,a||=p<0,o+=(s.x-n)*(t.z-r)-(s.z-r)*(t.x-n);let m=l*l+u*u,h=m?L.clamp((d*l+f*u)/m,0,1):0;if((d-h*l)**2+(f-h*u)**2<=sn*sn)return!0;s=t}return Math.abs(o)>1e-8&&!(i&&a)}function un(e){let t=new Uint8Array(nn*rn),n=new Float32Array(t.length);for(let e=0;e<rn;e++)for(let t=0;t<nn;t++)n[e*nn+t]=B(en+t*Z,tn+e*Z);let r=new M,i=new M,a=new F,o=new F,s=new F,c=[a,o,s],l=()=>Array.from({length:6},()=>({x:0,y:0,z:0})),u=l(),d=l();function f(e,r){let i=e.attributes.position,l=e.index,f=l?l.count:i.count,p=(e,t)=>e.fromBufferAttribute(i,l?l.getX(t):t).applyMatrix4(r);for(let e=0;e<f;e+=3){p(a,e),p(o,e+1),p(s,e+2);let r=Math.min(a.y,o.y,s.y),i=Math.max(a.y,o.y,s.y);if(r>3.6||i<-.4)continue;let l=Math.max(0,Math.ceil((Math.min(a.x,o.x,s.x)-sn-en)/Z)),f=Math.min(207,Math.floor((Math.max(a.x,o.x,s.x)+sn-en)/Z)),m=Math.max(0,Math.ceil((-Math.max(a.z,o.z,s.z)-sn-tn)/Z)),h=Math.min(371,Math.floor((-Math.min(a.z,o.z,s.z)+sn-tn)/Z));for(let e=m;e<=h;e++)for(let a=l;a<=f;a++){let o=e*nn+a;if(t[o])continue;let s=n[o];if(r>s+on||i<s+an)continue;let l=cn(c,3,u,s+an,!0);if(!l)continue;let f=cn(u,l,d,s+on,!1);f&&ln(d,f,en+a*Z,5-e*Z)&&(t[o]=1)}}}return e.updateMatrixWorld(!0),e.traverse(e=>{if(e instanceof D&&!e.userData.walkingSurface){if(e instanceof pe)for(let t=0;t<e.count;t++)e.getMatrixAt(t,r),f(e.geometry,i.multiplyMatrices(e.matrixWorld,r));else f(e.geometry,e.matrixWorld)}}),(e,n)=>{if(n<-4||n>86||B(e,n)<-.53||Math.abs(e-H(n))>ze(n)-.8&&!Ee(e,n))return!1;let r=Math.round((e-en)/Z),i=Math.round((n-tn)/Z);return r>=0&&r<nn&&i>=0&&i<rn&&t[i*nn+r]===0}}var dn=[0,5,10,15,22,27,35],Q=(e,t,n)=>new F(e,t,-n);function fn(e){let t=dn.length-1,n=dn.findIndex(t=>t>e);if(n<0)return 1;let r=Math.max(0,n-1),i=dn[r+1]-dn[r],a=L.clamp((e-dn[r])/i,0,1),o=e=>e===0?.47/(dn[1]-dn[0]):e===t?0:2/(dn[e+1]-dn[e-1]),s=a*(1-a)**2,c=a*a*(a-1);return(r+(a*a*(3-2*a)+i*(o(r)*s+o(r+1)*c)))/t}function pn(e){let t=new ge([Q(z(-10),2.8,-10),Q(z(8),2.6,8),Q(z(21),3.1,21),Q(z(32),3.5,32),Q(z(44),3.1,44),Q(z(59)+2.7,2,59),Q(4.95,2.25,76.9)],!1,`catmullrom`,.5),n=new ge([Q(H(6),3.4,6),Q(H(18)+1.25,4.1,18),Q(H(32)+.65,5.3,32),Q(-8.35,12.5,49),Q(-6.75,4.35,53.2),Q(H(67)-1.1,1.75,68.5),Q(3.75,2.32,82.25)],!1,`catmullrom`,.5),r=new A([new P(0,62),new P(.23,65),new P(.49,70),new P(.71,68),new P(.87,61),new P(1,58)]),i=new F,a=new he,o=new P;return{opening:t.getPoint(0),pose(s,c=!1,l=1/60){let u=fn(s);t.getPoint(u,e.position),n.getPoint(u,i),a.position.copy(e.position),a.lookAt(i),a.rotateY(Math.PI),e.quaternion.slerp(a.quaternion,c?1:1-Math.exp(-22*l)),r.getPoint(u,o),e.fov=o.y,e.updateProjectionMatrix()}}}var mn=new F(8.02,.5,-74.7),hn=-1.32,gn=R(90422).simplex2,$=L.smoothstep,_n=(e,t,n)=>new F(e,t,n).applyAxisAngle(he.DEFAULT_UP,hn).add(mn);function vn(e){let{data:t,width:n,height:r}=be({largerHead:!0}),i=new S(10790042),a=new S(5725523),o=new S(9056546),s=new S(11838616),c=new S,l=[],u=(e,t)=>t*(2.57-.13*e+.11*Math.sin(e*3.2+t)+.05*Math.sin(e*10.8+t*2));function d(e,l,d){let f=-.55+.08*Math.sin(e*8),p=4.16-.61*Math.abs(e-.57)-.22*Math.sin(e*9+1.6)+.18*Math.sin(e*19),m=L.lerp(f,p,l),h=L.lerp(u(m,-1),u(m,1),e)+.09*Math.sin(m*1.4),g=(h+.39)/.86,_=(m-.32)/.94,v=Math.round(L.clamp(g/5.4+.5,0,1)*(n-1)),y=Math.round(L.clamp((_-.18)/4.3,0,1)*(r-1)),b=gn(h*5.3,m*5.3),x=gn(h*.74,m*.82),S=.62+.38*$(b,-.55,.26),C=t[y*n+v]/255*S,w=1-$(Math.min(e,1-e,l,1-l),.004,.14),T=h+.38*m+.12*Math.sin(m*7.3)+.16*x-1.98,ee=(1-$(Math.abs(T),.012,.084))*$(m,2,3.42),E=gn(h*11.2,m*13.1),D=.1*x+.017*b+.01*E-.3*w**2-.11*ee-.074*C;if(d){let e=$(.7*x+.3*b,-.67,.35),t=$(C,.13,.62)*(.92+.08*E);c.copy(i).lerp(a,e*.61+w*.14).lerp(s,$(C,.04,.24)*(1-$(C,.28,.48))*.58).lerp(o,t).multiplyScalar(1-.3*ee+.075*E);let n=1-$(Math.hypot(g-.24,_-3.483),.022,.062);c.multiplyScalar(1-.64*n),d.push(c.r,c.g,c.b)}return[h,m,D,h*.68,m*.61]}let f=W((e,t)=>d(1-e,t,l),154,126);f.setAttribute(`color`,new p(l,3));let m=[f,...[e=>[0,e],e=>[1,1-e],e=>[1-e,0],e=>[e,1]].map(e=>{let t=[],n=W((n,r)=>{let[o,s]=e(n),[l,u,f]=d(o,s),p=r*(1.1+3.4*$(u,0,3.9)),m=Math.sin(Math.PI*r)*gn(l*1.9+.7,u*2.1+r*4.2);return c.copy(i).lerp(a,.54+.33*r).multiplyScalar(.96+.15*m),t.push(c.r,c.g,c.b),[l+r*l*.15+m*.22,u+.38*r+m*.28,f-p,f*.6-p*.49,u*.61]},84,12);return n.setAttribute(`color`,new p(t,3)),n})],h=e.clone();h.name=`Weathered limestone with cinnabar inlay`,h.color.setHex(13947335),h.roughness=.96,h.normalScale.multiplyScalar(.58),h.vertexColors=!0;let g=new D(ve(m),h);return g.name=`赤蟒封印石刻`,m.forEach(e=>e.dispose()),g}function yn(e,t,n,r,i){let a=new fe;[[-.45,-.5],[.33,-.48],[.49,-.33],[.46,.32],[.38,.5],[-.42,.47],[-.5,.24],[-.49,-.34]].forEach(([e,r],i)=>i?a.lineTo(e*t,r*n):a.moveTo(e*t,r*n)),a.closePath();let o=new _(a,{depth:r,bevelThickness:.045,bevelSize:.075,bevelSegments:2});o.rotateX(-Math.PI/2);let s=new D(o,e);return s.position.set(-.17,i,.24),s.name=`封印石台`,s}function bn(e,t,n){let r=new de;r.name=`赤蟒石室`,r.position.copy(mn),r.rotation.y=hn,e.add(r);let i=vn(n),a=n.clone();a.color.setHex(7959912),r.add(i,yn(a,4.7,2.02,.31,-.32),yn(a,4.4,1.8,.22,.02));let o=new se({color:8483672,roughness:.78,metalness:.41,vertexColors:!0}),s=new x([new P(0,0),new P(.21,0),new P(.24,.052),new P(.16,.09),new P(.095,.26),new P(.175,.36),new P(.235,.41),new P(.225,.445),new P(.173,.43),new P(.142,.365),new P(0,.355)],28),c=[],l=new S(12491376),u=new S(5727322),d=new S,f=s.attributes.position;for(let e=0;e<f.count;e++){let t=f.getX(e),n=f.getY(e),r=f.getZ(e),i=.31+.36*(.5+.5*gn(t*14+r*9,n*28))+.17*Math.sin(n*69);d.copy(l).lerp(u,i),c.push(d.r,d.g,d.b)}s.setAttribute(`color`,new p(c,3));let m=new le(1,12,9),h=new ce({color:16759408}),_=[-1.85,1.52].map((e,n)=>{let i=n===0?.85:.72,a=new D(s,o);a.position.set(e,.24,i);let c=new D(m,h);c.position.set(e,.73,i),c.scale.set(.031,.083,.031),r.add(a,c);let l=new g(16756075,8.7-n*2.8,5.2,2);return l.position.copy(_n(e,1.04,i+.17)),t.add(l),{flame:c,light:l,brightness:l.intensity}}),v=new g(10140090,16,9,2);v.position.set(5.95,3.49,-72.7),t.add(v);let y=new ge([new F(4.06,2.18,-70.95),new F(4.05,2.2,-72.36),new F(4.15,2.27,-73.11)]),b=_n(-.14,2.12,.04);return{target:b,film(e,t){y.getPoint($(t,0,1),e.position),e.lookAt(b),e.fov=L.lerp(51,49,$(t,0,1))},update(e){_.forEach(({flame:t,light:n,brightness:r},i)=>{let a=.73*Math.sin(e*(7.3+i*.8)+i*1.8)+.27*Math.sin(e*17.1-i*3);n.intensity=r*(1+.075*a),t.scale.y=.083*(1+.16*a),t.rotation.z=.1*a})}}}async function xn(e,t=`balanced`,n){let i=new ne,o=new de,s=new de;i.add(o,s,new T(12177370,6709331,.68)),s.applyMatrix4(G);let c=new g(16771005,125,18,2);c.position.set(2.15,3.8,4.3),i.add(c);let u=new S(8751226);i.background=u,i.fog=new a(3952723,.017);for(let[e,t,n,r,a,o]of[[1,5,0,16771263,110,27],[-2,5,18,13164247,80,26],[.5,10.5,49,13033176,290,37],[-4,4,66,11126988,135,35],[2,7,81,15058337,85,24]]){let s=new g(r,a,o,2);s.position.set(e,t,-n),i.add(s)}let d=at(n&&await Promise.all([`diffuse`,`nor_gl`,`arm`].map(e=>Se(`rock_boulder_dry`,e))));Pe(o,d[0],d[7]),await lt(o,d,n),dt(o,d[3]),wt(o,d),kt(o,d),Nt(o,d);let f=bn(o,i,d[0]),p=Pt(i),m=un(o),h=e.shadowMap.needsUpdate,_=Ft(i,o,e);e.shadowMap.needsUpdate=h,_.shadow.needsUpdate=!0;let y=Bt(_,o,e),b=$t(o,_,y),x=o.getObjectByName(`Underground lake`);o.applyMatrix4(Ve);let C=new Te([o]);o.position.set(0,0,0),o.quaternion.identity(),o.scale.setScalar(1),o.updateMatrixWorld(!0);let E=new ne;E.name=`Cave mouth opaque depth`;let k=[`Continuous cave vault`,`Continuous cave floor`].map(e=>{let t=o.getObjectByName(e),n=new me({colorWrite:!1,side:t.material.side}),r=new D(t.geometry,n);return r.matrixAutoUpdate=!1,E.add(r),{stone:t,proxy:r}}),A=new oe(61,1,.07,280),j=new oe,N=new F,ae=new P,se=[new r(new F(0,0,-1),K-xe)],ce=Array.from({length:6},()=>new r),le=[...se,...ce],ue=new F;function fe(e,t,n){let r=Ce(e);return{center:new F(r,73,e).applyMatrix4(G),rim:[[-1,-4],[1,-4],[1,4],[.64,n],[-.67,n],[-1,4.5]].map(([n,i])=>new F(r+n*t,70+i,e).applyMatrix4(G))}}let L=fe(K,4.1,7.5),he=fe(xe,6.9,11.1);function ge(e){let t=e.z<K-.35?L:e.z<42.45-.3?he:null;if(!t){for(let e of ce)e.normal.set(0,0,0),e.constant=1;return}ue.copy(e).applyMatrix4(G);for(let e=0;e<ce.length;e++){let n=ce[e].setFromCoplanarPoints(ue,t.rim[e],t.rim[(e+1)%ce.length]);n.distanceToPoint(t.center)<0&&n.negate()}}let _e=new re,R=A.clone(),ve=pn(R),ye=new te(1,1,{type:ee,depthTexture:new O(1,1,v)}),be=new te(640,360,{type:ee}),we=new F(1/0,0,0),V=new w,H=-1/0,Ee=0,De=0,U=new $e(e,ye);U.setPixelRatio(1);let Oe=new et(i,A),ke=new Rt(A,_,y),Ae=new nt,je=new te(1,1,{type:ee,depthBuffer:!1}),Me=new Xe(new I({name:`Cavern shot transition`,depthTest:!1,depthWrite:!1,blending:0,uniforms:{tDiffuse:{value:null},sealColor:{value:je.texture},reveal:{value:1},exposure:{value:1}},vertexShader:`varying vec2 sampleUv; void main(){sampleUv=uv;gl_Position=vec4(position.xy,0.,1.);}`,fragmentShader:`varying vec2 sampleUv;
      uniform sampler2D tDiffuse,sealColor;uniform float reveal,exposure;
      void main(){
        vec3 incoming=texture2D(tDiffuse,sampleUv).rgb*exposure;
        vec3 color=incoming;
        if(reveal<1.)color=mix(texture2D(sealColor,sampleUv).rgb,incoming,reveal);
        gl_FragColor=vec4(color,1.);
      }`}));Me.enabled=!1,U.addPass(Oe),U.addPass(ke),U.addPass(Me),U.addPass(Ae);let W=new P,Fe=new P,Ie=!1;function Re(n){e.getDrawingBufferSize(W),t===`low`&&!n&&W.multiplyScalar(.88).floor()}let ze=new F,Be=new F(z(0),B(z(0),0),0).applyMatrix4(Ve),q=new F,J=new F,He=new M,Ue=new w,We=f.target.clone().applyMatrix4(Ve);function Ge(e){return e.position.copy(R.position).applyMatrix4(Ve),J.set(0,0,-1).applyQuaternion(R.quaternion).add(R.position).applyMatrix4(Ve),e.lookAt(J),e.fov=R.fov,e.updateProjectionMatrix(),J}function Ke(e,t,n){let r=C.floor(e,t,n);return!r||r.normal<.61||r.y>n||r.y<Ne-.28?null:r}return{scene:i,actors:s,geometry:C,caveToRealm:Ve,realmToCave:G,waterY:Ne,portalZ:K,nearEntrance(e){return e.z<51.8&&e.y<85&&Math.abs(e.x-Le)<14},queueOpeningPrograms(){let n=e.getRenderTarget(),r=e.clippingPlanes;try{p(A.position),e.setRenderTarget(ye),e.clippingPlanes=le,e.compile(o,A,i),t===`high`&&e.compile(E,j),e.clippingPlanes=r,e.compile(o,A,i)}finally{e.clippingPlanes=r,e.setRenderTarget(n)}},drawBeyondMouth(t,n,r=`color`){let a=t.position,c=r!==`color`,l=r===`film-depth`?3:.35;if(a.z>51.8||a.z<-37||a.x<-37||a.x>45||a.y>106||a.y<54)return;if(c){if(!_.shadow.map||a.z<K-l||a.z>48.45||a.y<65||a.y>82||Math.abs(a.x-Ce(a.z))>6||t.matrixWorld.elements[10]>-.5||!o.visible||i.overrideMaterial)return!1;for(let{stone:e,proxy:n}of k){let r=e.material;if(!e.visible||e.parent!==o||!e.layers.test(t.layers)||!r.visible||!r.isMeshStandardMaterial||r.transparent||r.alphaTest||r.displacementMap||r.polygonOffset||r.clippingPlanes?.length||!r.depthWrite||!r.colorWrite)return!1;n.material.side=r.side,n.matrix.copy(e.matrixWorld),n.matrixWorldNeedsUpdate=!0}}t.updateMatrixWorld(),e.getDrawingBufferSize(ae);let u=-1,d=1,f=-1,m=1;if(a.z<41.2){u=f=1/0,d=m=-1/0;let e=0;for(let n of[-13,1.8])for(let r of[66.5,83])for(let i of[xe-.7,xe+.7]){if(N.set(n,r,i).applyMatrix4(t.matrixWorldInverse),N.z>-.05){e++;continue}N.applyMatrix4(t.projectionMatrix),u=Math.min(u,N.x),d=Math.max(d,N.x),f=Math.min(f,N.y),m=Math.max(m,N.y)}e>0&&e<8&&(u=f=-1,d=m=1)}let h=Math.abs(a.x-Ce(a.z))<8&&a.y<84&&a.y>64,g=(a.z<K||h)&&d>-1&&u<1&&m>-1&&f<1;if(!g&&!s.children.length)return;if(c){if(!g)return!1;e.clearDepth()}j.copy(t,!1),j.position.applyMatrix4(G),q.set(0,0,-1).applyQuaternion(t.quaternion).transformDirection(G).add(j.position),j.lookAt(q),j.updateMatrixWorld();let v=i.background,y=e.autoClear,x=e.clippingPlanes,S=e.getScissorTest(),C=e.shadowMap.needsUpdate;e.getScissor(_e),i.background=null,e.autoClear=!1;let w=s.visible;try{if(g){let t=Math.max(0,Math.floor((u+1)*ae.x*.5)-1),r=Math.max(0,Math.floor((f+1)*ae.y*.5)-1),l=Math.min(ae.x,Math.ceil((d+1)*ae.x*.5)+1)-t,h=Math.min(ae.y,Math.ceil((m+1)*ae.y*.5)+1)-r,g=e.getPixelRatio();if(e.setScissor(t/g,r/g,l/g,h/g),e.setScissorTest(!0),ge(a),e.clippingPlanes=le,c)return e.render(E,j),!0;s.visible=!1,o.userData.updateLOD(-j.position.z),p(j.position),b(n),(!_.shadow.map||_.shadow.needsUpdate)&&(_.shadow.needsUpdate=!0,e.shadowMap.needsUpdate=!0),e.render(i,j)}w&&s.children.length&&(s.visible=!0,o.visible=!1,e.clippingPlanes=x,e.setScissorTest(!1),e.render(i,j))}finally{s.visible=w,o.visible=!0,i.background=v,e.autoClear=y,e.clippingPlanes=x,e.setScissor(_e),e.setScissorTest(S),e.shadowMap.needsUpdate=C}},describe(){return{source:`正式洞府原生源码`,parts:C.count,reflections:x.userData.reflections??0,entry:Be.toArray(),seal:We.toArray(),drips:o.userData.activeDripCount,path:35,shaft:y.uniforms.daylightDepthReady.value}},filmPose(e,t,n=0){return ve.pose(e,!0),n>0&&(He.lookAt(R.position,f.target,R.up),Ue.setFromRotationMatrix(He),R.quaternion.slerp(Ue,n)),Ge(t)},sealPose(e,t){return f.film(R,e),Ge(t)},hasSealFrame(e){return Re(e),Ie&&je.width===W.x&&je.height===W.y},invalidateSealFrame(){Ie=!1,H=-1/0,_.shadow.needsUpdate=!0,y.uniforms.daylightDepthReady.value=!1},releaseViewBuffers(){Ie=!1,je.setSize(1,1),(Fe.x>1||Fe.y>1)&&(U.setSize(1,1),Fe.set(1,1),be.dispose(),H=-1/0)},draw(t,n,r=!1,a,s){A.position.copy(t.position).applyMatrix4(G),q.set(0,0,-1).applyQuaternion(t.quaternion).transformDirection(G).add(A.position),A.lookAt(q),A.aspect=t.aspect,A.fov=t.fov,A.zoom=t.zoom,A.filmOffset=t.filmOffset,A.updateProjectionMatrix(),A.updateMatrixWorld(!0),p(A.position),o.userData.updateLOD(-A.position.z),b(n),f.update(n),Re(r),W.equals(Fe)||(U.setSize(W.x,W.y),Fe.copy(W));let c=a&&A.position.z>-32&&q.z-A.position.z>-.05;i.background=c?be.texture:u;let l=we.distanceToSquared(t.position)>.01||V.angleTo(t.quaternion)>.009;if(c&&(r||l||Ee!==t.fov||De!==t.aspect||Math.abs(n-H)>.22)){let r=Math.max(1,Math.round(be.width/t.aspect));be.height!==r&&be.setSize(be.width,r);let i=e.getRenderTarget();try{e.setRenderTarget(be),e.render(a,t)}finally{e.setRenderTarget(i)}Ee=t.fov,De=t.aspect,we.copy(t.position),V.copy(t.quaternion),H=n}let d=e.shadowMap.needsUpdate,m=e.toneMappingExposure;(!_.shadow.map||_.shadow.needsUpdate)&&(e.shadowMap.needsUpdate=!0);let h=s?.saveSeal===!0;Ae.enabled=U.renderToScreen=!h,Me.enabled=!h&&(s?.reveal??1)<1,Me.enabled?(Me.uniforms.reveal.value=s.reveal??1,Me.uniforms.exposure.value=s.exposure??1):s?.exposure!==void 0&&(e.toneMappingExposure*=s.exposure);try{U.render(),h&&(je.setSize(W.x,W.y),e.initRenderTarget(je),e.copyTextureToTexture(U.readBuffer.texture,je.texture),Ie=!0),y.captureBlockers()}finally{Ae.enabled=U.renderToScreen=!0,Me.enabled=!1,e.toneMappingExposure=m,e.shadowMap.needsUpdate=d}},move(e,t){let n=t.y-1.72;for(let[r,i]of[[e.x,e.z],[e.x,t.z],[t.x,e.z],[t.x,t.z]]){if(i<K-.48||i>K+86.2)continue;ze.set(r,n,i).applyMatrix4(G);let t=i<K+2,a=Ke(r,i,n+.42);if((t?Math.abs(r-Le)<1.95:m(ze.x,-ze.z))&&a&&Math.abs(a.y-n)<.48&&!C.blocked(r,a.y+1,i,.29)){let t=Math.hypot(r-We.x,i-We.z)<4.55?`赤蟒石室`:i<K+29?`钟乳长廊`:i<K+66?`地下主洞厅`:`远古深室`;return e.x=r,e.z=i,{y:a.y,name:t}}}return e.copy(t),{y:n,name:`洞府`}},floor:Ke,dispose(){for(let{proxy:e}of k)e.material.dispose();let e=new Set(d),t=new Set(o.userData.scanResources),n=new Set;o.traverse(n=>{if(n instanceof D||n instanceof l){t.add(n.geometry);for(let t of[n.material].flat())e.add(t)}n instanceof pe&&n.dispose()});for(let t of e){for(let e of Object.values(t))e instanceof ie&&n.add(e);if(t instanceof I)for(let e of Object.values(t.uniforms))e.value instanceof ie&&n.add(e.value);t.dispose()}for(let e of n)e.dispose();for(let e of t)e.dispose();y.dispose(),_.shadow.dispose(),ke.dispose(),Ae.dispose(),Me.dispose(),je.dispose(),U.dispose(),be.dispose(),i.clear()}}}export{xn as loadCaveScene};