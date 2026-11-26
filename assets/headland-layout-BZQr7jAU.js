import{Ma as e,Qi as t,Rn as n,Wi as r,ft as i,ga as a,no as o,tr as s,zi as c}from"./three.core-DtjtRha-.js";import{n as l}from"./noise-D9IUCAHK.js";import{a as u}from"./bed-profile-CHPiwxEp.js";var d=new e,f=new Map;function p(e,n,i=`1k`){let a=new URL(`./assets/ph/textures/${e}/${n}_${i}.jpg`,document.baseURI).href;if(!f.has(a)){let e=d.loadAsync(a).then(e=>(e.colorSpace=n===`diffuse`?t:``,e.wrapS=e.wrapT=r,e.anisotropy=8,e)).catch(e=>{throw f.delete(a),e});f.set(a,e)}return f.get(a)}var m=[[-.61,.89],[-1.34,1.08],[-1.47,1.51],[-.92,1.8],[.26,1.45],[1.15,1.47],[1.57,1.98],[1.31,2.36],[.68,2.39],[-.51,2.1],[-1.25,2.38],[-1.36,2.8],[-.77,3.11],[.2,2.83],[1.15,3],[1.13,3.42],[.72,3.58],[.41,3.49]];function h({largerHead:e=!1}={}){let t=new Uint8Array(187200),n=5.4,r=4.3;function i(e,i,a,o){let s=(e/n+.5)*480,c=(i-.18)/r*390,l=a*480/n,u=a*390/r;for(let e=Math.max(0,Math.floor(c-u));e<Math.min(390,c+u+1);e++)for(let n=Math.max(0,Math.floor(s-l));n<Math.min(480,s+l+1);n++){let r=Math.hypot((n-s)/l,(e-c)/u),i=Math.sqrt(Math.max(0,1-r*r))*o;t[e*480+n]=Math.max(t[e*480+n],Math.floor(i*255))}}function c(e,t,n=1,r=!1){let c=new a(e.map(e=>new o(...e))),l=Math.ceil(c.getLength()*87);for(let e=0;e<=l;e++){let a=e/l,o=c.getPoint(a),u=r?.17+.83*s.smoothstep(a,0,.62):1,d=.89+.1*Math.sin(e*.241)+.022*Math.cos(e*.937);i(o.x,o.y,t*u*d,n)}}c(m,.119,.93,!0),c([[.57,3.48],[.41,3.59],[.24,3.59],[.1,3.5],[-.035,3.46],[.13,3.37],[.3,3.36],[.43,3.43],[.54,3.47]],e?.058:.045),c([[.28,3.57],[.35,3.74],[.49,3.84]],.03,.84),c([[.4,3.58],[.5,3.73],[.61,3.75]],.024,.72),i(.24,3.483,e?.059:.027,.95),c([[.06,3.47],[-.074,3.39],[-.16,3.37]],.021,.77);for(let e=-1;e<=1;e+=2)for(let t of[1.27,2.01,2.78,3.36]){let n=e*(1.98-.11*Math.sin(t*2));c([[n-e*.135,t-.05],[n,t+.12],[n+e*.13,t-.015]],.026,.7),c([[n+e*.09,t+.19],[n,t+.3],[n-e*.07,t+.21]],.019,.56)}for(let[e,t]of[[1.83,.021],[1.93,.028]])for(let n=0;n<6;n++){let r=n*Math.PI/3+.12+Math.sin(n*2.8)*.033;c(Array.from({length:17},(t,n)=>{let i=r+n/16*.79;return[e*Math.cos(i),2.26+e*Math.sin(i)]}),t,.52)}return{data:t,width:480,height:390}}function g(e){let{data:t,width:r,height:a}=h(),o=new i(t,r,a,c);o.magFilter=n,o.minFilter=n,o.needsUpdate=!0;let s={value:o};e.customProgramCacheKey=()=>`weathered-incised-seal`,e.onBeforeCompile=e=>{e.uniforms.sealCuts=s,e.vertexShader=e.vertexShader.replace(`#include <common>`,`
        #include <common>
        varying vec3 vSealStone;
        varying vec3 vSealTangent;
        varying vec3 vSealUp;
      `).replace(`#include <begin_vertex>`,`
        #include <begin_vertex>
        vSealStone=position;
        vSealTangent=normalMatrix*vec3(1.,0.,0.);
        vSealUp=normalMatrix*vec3(0.,1.,0.);
      `),e.fragmentShader=e.fragmentShader.replace(`#include <common>`,`
        #include <common>
        uniform sampler2D sealCuts;
        varying vec3 vSealStone;
        varying vec3 vSealTangent;
        varying vec3 vSealUp;
      `).replace(`#include <map_fragment>`,`
        #include <map_fragment>
        vec2 sealUV=vec2(vSealStone.x/5.4+.5,(vSealStone.y+1.87)/4.3);
        float marked=(1.-smoothstep(-.105,.014,vSealStone.z-.021));
        float engraving=texture2D(sealCuts,sealUV).r*marked;
        float mineral=dot(diffuseColor.rgb,vec3(.26,.61,.13));
        float fading=clamp(.40+mineral*1.26,0.,1.);
        float chip=fract(sin(dot(floor(sealUV*440.),vec2(37.04,91.11)))*43758.34);
        float deposit=smoothstep(.12,.83,engraving)*mix(.81,1.,chip);
        vec3 cinnabar=mix(vec3(.47,.305,.258),vec3(1.13,.43,.30),fading);
        diffuseColor.rgb *= mix(vec3(1.),cinnabar, deposit*.93);
        diffuseColor.rgb *= 1.-.34*engraving*(.57+.43*chip);
      `).replace(`#include <normal_fragment_maps>`,`
        #include <normal_fragment_maps>
        float cutX=texture2D(sealCuts,sealUV+vec2(1./480.,0.)).r-texture2D(sealCuts,sealUV-vec2(1./480.,0.)).r;
        float cutY=texture2D(sealCuts,sealUV+vec2(0.,1./390.)).r-texture2D(sealCuts,sealUV-vec2(0.,1./390.)).r;
        normal=normalize(normal+(vSealTangent*cutX+vSealUp*cutY)*marked*1.76);
      `)}}var _=l(32017).simplex2,v=42.45;function y(e){return 16.2-.44*e+1.18*Math.sin(e*.31+.6)+.42*_(e*.44,2)}function b(e){return 12.9+2.05*Math.sin((e-15)*.121)+.62*Math.sin(e*.61)+.35*_(e*.52,1.2)}function x(e,t){let n=_(e*.53,t*.51),r=(1-Math.abs(_(e*.33-t*.11,t*.42)))**7;return 69.965+Math.min(1,Math.max(0,(t-y(e))/4))*Math.min(1,Math.max(0,(40-t)/5))*(.22*_(e*.13,t*.11)+.17*Math.tanh((e-.65*t+12+n)*1.35))+.095*n+.042*_(e*1.58,t*1.74)-.075*r}function S(e,t,n=0){return e>-24+n&&e<b(t)-n&&t>y(e)+n&&t<39.2}function C(e){let t=Math.max(0,e-35.55);return-3.1+u(0)-u(t)}export{S as a,h as c,v as i,p as l,y as n,C as o,x as r,g as s,b as t};