const W=(()=>{const T=THREE,R=new T.WebGLRenderer({canvas:document.getElementById('gl'),antialias:true});
const scene=new T.Scene(),cam=new T.PerspectiveCamera(55,1,.3,600);const hemi=new T.HemisphereLight(0xffffff,0x222244,.7),sun=new T.DirectionalLight(0xffffff,.8);sun.position.set(20,40,15);sun.castShadow=true;Object.assign(sun.shadow.camera,{left:-35,right:35,top:35,bottom:-35});scene.add(hemi,sun);
const resize=()=>{R.setSize(innerWidth,innerHeight);cam.aspect=innerWidth/innerHeight;cam.updateProjectionMatrix()};addEventListener('resize',resize);resize();
const box=new T.BoxGeometry(1,1,1),ball=new T.SphereGeometry(.5,14,10),cyl=new T.CylinderGeometry(.5,.5,1,14);
const M=(c,glow)=>glow?new T.MeshBasicMaterial({color:c}):new T.MeshStandardMaterial({color:c,metalness:.55,roughness:.4});
const add=(p,g,m,sx,sy,sz,x,y,z)=>{const o=new T.Mesh(g,m);o.scale.set(sx,sy,sz);o.position.set(x,y,z);o.castShadow=true;p.add(o);return o};
const pivot=(p,x,y,z)=>{const g=new T.Group();g.position.set(x,y,z);p.add(g);return g};
function robot(r,color,parts={},weapon=0){const g=new T.Group(),body=pivot(g,0,0,0),m=M(color),d=M(0x2a2d36),neon=M(WEAPONS[weapon].color,1);g.mats=m;
const w=r.w,armor=parts.armor||0,arms=parts.arms==1?1.4:1;
const torso=pivot(body,0,2.4,0);add(torso,box,m,1.7*w,1.7,1*w,0,.85,0);add(torso,ball,neon,.45,.45,.45,0,1,.52*w);
if(armor)add(torso,box,d,1.9*w,.5+armor*.2,1.2*w,0,1.45,0);
const hd=pivot(torso,0,2.15,0),hs=parts.head?parts.head:r.head;add(hd,hs==1?ball:box,m,.85,.8,.85,0,0,0);add(hd,box,neon,.65,.14,.1,0,.05,.43);
if(hs==2)for(const x of[-.35,.35])add(hd,box,d,.12,.7,.12,x,.6,0).rotation.z=-x;if(hs==0)add(hd,box,d,1.05,.25,1,0,.45,0);if(hs==3)add(hd,cyl,d,.08,.8,.08,.35,.65,0);
if(parts.backpack){add(torso,box,d,1.1*w,1.2,.5,0,1,-.75*w);for(const x of[-.3,.3])add(torso,cyl,neon,.25,.3,.25,x,.3,-.75*w)}
const limb=(x)=>{const a=pivot(torso,x*(1.15*w),1.45,0);add(a,ball,d,.75*w,.75,.75,0,0,0);add(a,box,m,.42*arms,1,.45*arms,0,-.65,0);add(a,box,d,.5*arms,.95,.5*arms,0,-1.55,0);add(a,box,m,.6*arms,.45,.6*arms,0,-2.15,0);return a};
g.armL=limb(1);g.armR=limb(-1);
const wp=WEAPONS[weapon];if(wp.type=='m'){add(g.armR,box,d,.25,.25,.6,0,-2.15,.4);add(g.armR,box,neon,.14,.4,2.2,0,-2.15,1.7);if(/Hammer/.test(wp.name))add(g.armR,box,neon,.9,.9,.6,0,-2.15,2.8)}else if(wp.type=='r')add(g.armR,cyl,neon,.45,1.2,.45,-.35,-1.6,0);else add(g.armL,cyl,neon,1.8,.1,1.8,.35,-1.5,0).rotation.z=Math.PI/2;
const leg=x=>{const l=pivot(body,x*.55*w,2.4,0);add(l,box,d,.5*w,1.2,.55,0,-.6,0);add(l,box,m,.6*w,1.2,.65,0,-1.6,0);add(l,box,d,.75*w,.3,1.05,0,-2.25,.15);return l};
g.legL=leg(1);g.legR=leg(-1);g.body=body;g.torso=torso;g.scale.set(1,r.h,1);return g}
const arena=new T.Group();scene.add(arena);let mover,crowd;const pillars=[[-9,-9],[9,9],[-9,9],[9,-9]];
function build(i){arena.clear();const [,floor,wall,sky,neon]=ARENAS[i];scene.background=new T.Color(sky);scene.fog=new T.Fog(sky,50,170);
add(arena,box,M(floor),48,1,48,0,-.5,0).receiveShadow=true;const gm=M(neon,1);for(const r of[6,14]){const t=new T.Mesh(new T.RingGeometry(r,r+.15,48),gm);t.rotation.x=-Math.PI/2;t.position.y=.02;arena.add(t)}
for(const [x,z,a,b] of[[0,-24,48,1],[0,24,48,1],[-24,0,1,48],[24,0,1,48]]){add(arena,box,M(wall),a,2,b,x,1,z);add(arena,box,gm,a,.2,b,x,2.1,z)}
for(const [x,z] of pillars){add(arena,cyl,M(wall),2,i==1?3:7,2,x,i==1?1.5:3.5,z);add(arena,i==2||i==3?ball:cyl,gm,2.2,.5,2.2,x,i==1?3.2:7.2,z)}
mover=add(arena,box,gm,2,.6,2,0,9,-18);for(const x of[-18,18])add(arena,cyl,M(0xb3261e),1.5,2,1.5,x,1,-19);add(arena,box,M(0x666a70),10,.8,4,0,.4,-21);
add(arena,box,gm,18,7,.5,0,13,-34);add(arena,box,M(0x0a0c1a),17,6,.6,0,13,-33.8);for(let k=0;k<5;k++)add(arena,box,gm,2,1+k%3,.2,(k-2)*3,12,-33.4);
crowd=new T.Group();arena.add(crowd);for(let k=0;k<220;k++){const a=k*.4,r=31+(k%4)*3;add(crowd,box,M(Math.random()*0xffffff,1),.7,1.2,.7,Math.cos(a)*r,2+(k%4)*2,Math.sin(a)*r).castShadow=false}}
const bits=Array.from({length:180},()=>{const o=add(scene,box,M(0xffffff,1),.2,.2,.2,0,-9,0);o.castShadow=false;o.v=new T.Vector3();o.life=0;return o});let bi=0;
function burst(x,y,z,color,n=14,force=9){for(let k=0;k<n;k++){const o=bits[bi++%bits.length];o.position.set(x,y,z);o.material.color.set(color);o.v.set(Math.random()-.5,Math.random(),Math.random()-.5).multiplyScalar(force*1.6);o.life=.7}}
function tick(dt,t){if(mover){mover.position.x=Math.sin(t*.7)*18;mover.rotation.y=t}if(crowd)crowd.position.y=Math.abs(Math.sin(t*4))*.25;for(const o of bits){if(o.life<=0){o.visible=false;continue}o.visible=true;o.life-=dt;o.v.y-=22*dt;o.position.addScaledVector(o.v,dt)}}
return{T,R,scene,cam,sun,robot,build,burst,tick,pillars,ball,M}})();
