import {Color,DataTexture,LinearFilter,LinearMipmapLinearFilter,RepeatWrapping} from 'three';

// One small mipmapped texture for the whole room. The channels describe
// combed strands, stubble and curls along the UVs of the Blender guides.
let fibers;
function pattern(){
  if(fibers)return fibers;
  const n=256,pixels=new Uint8Array(n*n*4);
  let seed=68;
  function noise(){
    seed=(Math.imul(seed,1664525)+1013904223)>>>0;
    return seed/4294967296-.5;
  }
  const lines=Array.from({length:n},noise);
  for(let y=0;y<n;y++){
    const v=y*Math.PI*2/n;
    for(let x=0;x<n;x++){
      const u=x*Math.PI*2/n;
      const i=(y*n+x)*4;
      const bend=x+1.6*Math.sin(v+Math.sin(4*u))+.83*Math.sin(2*v+9*u);
      const ix=Math.floor(bend),m=bend-ix;
      const streak=lines[ix&255]*(1-m)+lines[(ix+1)&255]*m;
      const ring=Math.sin(22*u+3*Math.sin(21*v))+Math.sin(22*v+3*Math.sin(13*u));
      const fine=noise();
      pixels[i]=132+129*streak+33*Math.sin(bend*.71)+29*fine;
      pixels[i+1]=130+166*fine+41*streak;
      pixels[i+2]=130+34*ring+98*fine;
      pixels[i+3]=255;
    }
  }
  fibers=new DataTexture(pixels,n,n);
  fibers.wrapS=fibers.wrapT=RepeatWrapping;
  fibers.generateMipmaps=true;
  fibers.minFilter=LinearMipmapLinearFilter;
  fibers.magFilter=LinearFilter;
  fibers.anisotropy=4;
  fibers.needsUpdate=true;
  return fibers;
}

export function prepareHair(m){
  m.map=pattern();
  m.roughness=m.name==='HairFade'?.6:m.name==='Coils'?.7:.54;
  m.scalp=new Color(0xbb7653);
}

export function shadeHair(shader,m){
  const cut=m.userData.fibers;
  const channel={short:'g',curl:'b',long:'r'}[cut];
  shader.uniforms.scalp={value:m.scalp};
  shader.fragmentShader='uniform vec3 scalp;\n'+shader.fragmentShader
    .replace('#include <map_fragment>',`
      vec3 detail = texture2D(map,vMapUv).rgb;
      float strand = detail.${channel};
      ${cut==='short'?`
        float cutLength = 1.-smoothstep(.41,.78,vMapUv.y);
        strand = mix(strand,detail.r,cutLength);
      `:''}
      diffuseColor.rgb *= .32+strand*1.35;
      ${cut==='short'?`
        float fade = smoothstep(.67,1.,vMapUv.y);
        float stubble = fade*fade*(.085+.28*strand);
        diffuseColor.rgb = mix(diffuseColor.rgb,scalp,stubble);
      `:''}
    `)
    .replace('#include <roughnessmap_fragment>',`
      #include <roughnessmap_fragment>
      roughnessFactor += (.5-strand)*.32;
    `);
}
