import{A as e,E as t,Fr as n,_r as r,ft as i,io as a,j as o,ro as s,ta as c,zi as l}from"./three.core-DtjtRha-.js";import{r as u}from"./noise-D9IUCAHK.js";function d(e){let n=[],o=new t,c=new t,u=new s;e.traverse(e=>{if(e.name!==`连续瓦面与屋架`||!e.material?.userData.roofGlaze)return;let t=e.geometry;t.boundingBox||t.computeBoundingBox(),o.union(c.copy(t.boundingBox).applyMatrix4(e.matrixWorld)),n.push(e)});let d=n.length?384:1,f=new Uint8Array(d*d),p=new a(0,0,1,1);if(n.length){o.expandByScalar(1),p.set(o.min.x,o.min.z,1/(o.max.x-o.min.x),1/(o.max.z-o.min.z));for(let e of n){let t=e.geometry,n=t.getAttribute(`position`),r=t.index?.array,i=new Float32Array(n.count),a=new Float32Array(n.count),o=new Float32Array(n.count);for(let t=0;t<n.count;t++)u.fromBufferAttribute(n,t).applyMatrix4(e.matrixWorld),i[t]=(u.x-p.x)*p.z*d,a[t]=(u.z-p.y)*p.w*d,o[t]=u.y;let s=r?.length??n.count;for(let e=0;e<s;e+=3){let t=r?r[e]:e,n=r?r[e+1]:e+1,s=r?r[e+2]:e+2,c=i[t],l=a[t],u=i[n]-c,p=a[n]-l,m=i[s]-c,h=a[s]-l,g=u*h-p*m;if(Math.abs(g)<.005)continue;let _=Math.max(0,Math.ceil(Math.min(c,i[n],i[s])-.5)),v=Math.min(d-1,Math.floor(Math.max(c,i[n],i[s])-.5)),y=Math.max(0,Math.ceil(Math.min(l,a[n],a[s])-.5)),b=Math.min(d-1,Math.floor(Math.max(l,a[n],a[s])-.5));for(let e=y;e<=b;e++)for(let r=_;r<=v;r++){let i=r+.5-c,a=e+.5-l,_=(i*h-a*m)/g,v=(a*u-i*p)/g;if(_<0||v<0||_+v>1)continue;let y=o[t]+_*(o[n]-o[t])+v*(o[s]-o[t]),b=e*d+r;f[b]=Math.max(f[b],Math.min(255,Math.max(1,Math.round(y+32))))}}}}let m=new i(f,d,d,l);return m.generateMipmaps=!1,m.magFilter=m.minFilter=r,m.needsUpdate=!0,{map:m,uv:p,roofMeshes:n.length,coveredTexels:f.reduce((e,t)=>e+(t>0),0)}}var f={山间流云:[0,0,0,0,0,1],晴天:[-.28,0,0,0,0,.65],阴天:[.37,0,0,0,.12,1.12],晨雾:[.48,0,0,0,.23,.65],云海:[.62,0,0,0,.09,.92],雨天:[.51,1,0,0,.88,1.7],雨后初晴:[-.12,0,0,0,.78,.72],飘雪:[.25,0,.88,.49,.12,1.22],初雪:[.07,0,.53,.24,.1,.65],积雪:[.15,0,.66,.86,.09,.78],雪后晴天:[-.3,0,0,.56,.26,.61]},p={value:new a(0,-900,0,0)},m={value:1},h={value:!1};function g(t,r){let i=r?680:1500,a=u(26643),l=new Float32Array(i*3),f=new Float32Array(i*3);for(let e=0;e<i;e++){for(let t=0;t<3;t++)l[e*3+t]=a();f[e*3]=a(),f[e*3+1]=a(),f[e*3+2]=+(e%3==0)}let p=new o;p.setAttribute(`position`,new e(l,3)),p.setAttribute(`flake`,new e(f,3));let h=d(t),g={clock:{value:0},snow:{value:0},wind:m,anchor:{value:new s},shelterMap:{value:h.map},shelterUV:{value:h.uv},lightTint:{value:new s(1,1,1)},sun:{value:new s},projectionScale:{value:800}},_=new c({uniforms:g,transparent:!0,depthWrite:!1,vertexShader:`attribute vec3 flake;
      uniform float clock,snow,wind,projectionScale;uniform vec3 anchor,sun;
      uniform sampler2D shelterMap;uniform vec4 shelterUV;
      varying float cover,tilt,sideLight,spread;
      void main(){
        float span=mix(23.,53.,flake.z);
        float phase=position.y*6.28318;
        float age=clock*(.64+.79*flake.y);
        float gust=sin(clock*.38+phase+1.63*position.z);
        // Wind changes the sway amplitude. Advection uses a stable time integral,
        // so a changing wind does not teleport flakes after a long session.
        vec3 drift=vec3(clock*(.48+.35*flake.x)+sin(age+phase)*wind*.54+gust*wind,
          -age,clock*.19+cos(.76*age+phase)*wind*.40);
        vec3 world=mod(position*span+drift-anchor+.5*span,span)+anchor-.5*span;
        vec4 eye=viewMatrix*vec4(world,1.);
        gl_Position=projectionMatrix*eye;
        vec3 delta=world-anchor;
        float radius=length(delta);
        float border=max(max(abs(delta.x),abs(delta.y)),abs(delta.z))/span;
        float fade=(1.-smoothstep(.41,.50,border))*smoothstep(.55,1.95,radius);
        vec2 roofUV=(world.xz-shelterUV.xy)*shelterUV.zw;
        if(all(greaterThanEqual(roofUV,vec2(0.))) && all(lessThanEqual(roofUV,vec2(1.)))){
          float roof=texture2D(shelterMap,roofUV).r*255.;
          if(roof>.5)fade*=smoothstep(-.6,.15,world.y-(roof-32.));
        }
        float diameter=mix(.021,.068,flake.x*flake.x)*mix(1.,1.24,flake.z);
        float size=diameter*projectionScale/max(.16,-eye.z);
        gl_PointSize=clamp(size,1.15,14.);
        cover=fade*clamp(size/1.15,.20,1.)*mix(.52,.93,flake.y)*sqrt(snow);
        tilt=.6+.4*cos(age*1.16+phase);
        spread=flake.x;
        sideLight=pow(max(0.,dot(delta/max(radius,.001),sun)),3.);
      }`,fragmentShader:`uniform vec3 lightTint;
      varying float cover,tilt,sideLight,spread;
      void main(){
        vec2 p=gl_PointCoord*2.-1.;
        p.x=(p.x-.22*p.y)*mix(1.,1.65,tilt);
        float edge=length(p);
        float alpha=cover*(1.-smoothstep(.12+.17*spread,1.,edge));
        if(alpha<.015)discard;
        vec3 tint=mix(vec3(.71,.80,.92),vec3(.97,.97,1.),spread);
        vec3 lit=tint*(vec3(.105,.13,.18)+lightTint*(.59+.42*sideLight));
        gl_FragColor=vec4(lit,alpha);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }`}),v=new n(p,_);return v.name=`风中降雪 · 近远两层`,v.frustumCulled=!1,v.visible=!1,t.add(v),{update(e,t,n,r,i,a){g.clock.value=e,g.snow.value=n[2],g.anchor.value.copy(t.position),g.lightTint.value.copy(i.grade),g.sun.value.copy(i.sun),g.projectionScale.value=a*t.projectionMatrix.elements[5]*.5,v.visible=!r&&n[2]>.01},describe(){return{visible:v.visible,count:i,volumesMetres:[23,53],intensity:g.snow.value,roofMeshes:h.roofMeshes,coveredRoofTexels:h.coveredTexels,light:g.lightTint.value.toArray(),time:g.clock.value}},dispose(){v.removeFromParent(),p.dispose(),_.dispose(),h.map.dispose()}}}export{p as a,m as i,h as n,f as r,g as t};