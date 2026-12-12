const $=q=>document.querySelector(q),KEY='robot-arena-v1',clean=v=>String(v).replace(/[<>&"]/g,''),n2=n=>Math.round(n).toLocaleString('en-US');
const fresh=()=>({v:1,user:'Pilot',rname:'Mech-01',flag:'🇺🇿',avatar:'🤖',coins:1500,xp:0,rating:1000,robot:0,own:[0],weapon:0,wown:[0],parts:{},powned:[],upg:{},colors:{},skins:[],items:{kit:0,cell:0},career:0,tour:null,champ:0,done:[],st:{fights:0,wins:0,losses:0,hits:0,combo:0,arenas:[],expert:0,tfights:0},qb:{robot:0,arena:0,foe:1,level:1},lang:0,vol:.6,mus:.3,sens:1,csens:1,q:1,fps:0,mobile:1,vib:1,shadow:1,fx:1});
let S=fresh(),has=false;const read=()=>{const d=JSON.parse(localStorage.getItem(KEY));if(d&&d.v==1){S={...fresh(),...d};return true}return false};try{has=read()}catch(e){}
const save=()=>{try{localStorage.setItem(KEY,JSON.stringify(S))}catch(e){note('Saqlab bo‘lmadi')}};
let toastT;function note(m){$('#toast').textContent=m;clearTimeout(toastT);toastT=setTimeout(()=>$('#toast').textContent='',3000)}
const lvl=()=>1+(S.xp/500|0),up=k=>S.upg[k]||0;
function stats(i,mine){const r=ROBOTS[i],s={hp:r.hp*2,speed:r.speed,power:r.power,armor:r.w*5,energy:100,stamina:100,special:1,weapon:1};
if(mine){for(const k in PARTS){const p=PARTS[k][S.parts[k]||0];s.hp+=p[2];s.speed+=p[3];s.power+=p[4];s.armor+=p[5];s.energy+=p[6]}s.hp+=up('Health')*20;s.armor+=up('Armor')*3;s.speed+=up('Speed')*.6;s.power+=up('Damage');s.energy+=up('Energy')*10;s.stamina+=up('Stamina')*15;s.special+=up('Special')*.12;s.weapon+=up('Weapon')*.1}return s}
const color=i=>S.colors[i]||ROBOTS[i].color;
let mode='menu',view='menu',F=[],shots=[],cfg=null,preview=[],timer=99,cam=0,yaw=0,pitch=0,shake=0,t=0,last=performance.now(),frames=0,fpsT=0,fps=0;
const keys=new Set,joy={x:0,y:0};
function clear(){F.forEach(f=>W.scene.remove(f.m));preview.forEach(m=>W.scene.remove(m));shots.forEach(s=>W.scene.remove(s.m));F=[];preview=[];shots=[]}
function stage(id=S.robot){clear();W.build(cfg?cfg.arena:0);[[id,-3.5,1.1],[(id+9)%15,3.5,-1.1]].forEach(([i,x,a],k)=>{const m=W.robot(ROBOTS[i],k?ROBOTS[i].color:color(i),k?{}:S.parts,k?i:S.weapon);m.position.set(x,0,0);m.rotation.y=a;W.scene.add(m);preview.push(m)})}
const MIS=[['wins','G‘alaba qozonish',[1,3,10,30]],['fights','Jangda qatnashish',[1,5,20,50]],['hits','Zarba tekkizish',[10,100,500,1500]],['combo','Kombo zarbalar',[2,3,5,8]],['robots','Robot egaligi',[2,4,8,15]],['weapons','Qurol egaligi',[2,4,8,15]],['xp','XP to‘plash',[1000,3000,8000,20000]],['coins','Coin yig‘ish',[3000,10000,30000,80000]],['arenas','Turli arenada jang',[2,3,5,6]],['tfights','Turnir janglari',[1,3,6,12]]].flatMap(([k,n,v])=>v.map((goal,i)=>({k,goal,title:`${n}: ${goal}`,pay:[300,800,2000,5000][i]})));
const stat=k=>({robots:S.own.length,weapons:S.wown.length,xp:S.xp,coins:S.coins,arenas:S.st.arenas.length}[k]??S.st[k]);
function check(){MIS.forEach((m,i)=>{if(!S.done.includes(i)&&stat(m.k)>=m.goal){S.done.push(i);S.coins+=m.pay;note('Topshiriq bajarildi: '+m.title)}})}
const LANG=[['O‘ynash','Играть','Play'],['Davom etish','Продолжить','Continue'],['Yangi o‘yin','Новая игра','New game'],['Tezkor jang','Быстрый бой','Quick battle'],['Karyera','Карьера','Career'],['Turnir','Турнир','Tournament'],['Robot garaji','Гараж','Garage'],['Qurol do‘koni','Оружие','Weapon shop'],['Robotlar kolleksiyasi','Коллекция','Collection'],['Topshiriqlar','Задания','Missions'],['Reyting','Рейтинг','Leaderboard'],['Sozlamalar','Настройки','Settings'],['Loyiha haqida','О проекте','About']];
const L=i=>LANG[i][S.lang];
const B=(a,txt,v='')=>`<button data-a="${a}" data-v="${v}">${txt}</button>`,go=(p,txt)=>B('go',txt,p);
const sel=(k,list,val=S[k])=>`<select data-s="${k}">${list.map(([v,n])=>`<option value="${v}" ${v==val?'selected':''}>${n}</option>`).join('')}</select>`;
const money=()=>`<p>${n2(S.coins)} coins</p>`;
const robotCards=()=>ROBOTS.map((r,i)=>`<div class="card"><b>${r.name}</b><br>HP ${r.hp*2}, tezlik ${r.speed}, kuch ${r.power}<br>Maxsus: ${r.sp}<br>${r.price?n2(r.price)+' coins':'Bepul'}<br>${B('see','3D ko‘rish',i)}${S.own.includes(i)?(S.robot==i?' Tanlangan':B('pick','Tanlash',i)):B('buyR','LOCKED: sotib olish',i)}</div>`).join('');
const P={
menu:()=>`<h1>ROBOT ARENA<small>ULTIMATE MECH WARS</small></h1><p>${S.avatar} ${clean(S.user)} ${S.flag}, daraja ${lvl()}, ${n2(S.coins)} coins</p><div class="menu">${go('quick',L(0))}${has?B('cont',L(1)):''}${go('new',L(2))}${go('quick',L(3))}${go('career',L(4))}${go('tour',L(5))}${go('garage',L(6))}${go('weapons',L(7))}${go('collect',L(8))}${go('missions',L(9))}${go('board',L(10))}${go('settings',L(11))}${go('about',L(12))}</div>`,
new:()=>`<h2>${L(2)}</h2><p>Tasdiqlasangiz, eski progress o‘chadi.</p><label>Username <input id="nu" maxlength="16" value="Pilot"></label><label>Robot nomi <input id="nr" maxlength="16" value="Mech-01"></label><label>Avatar <select id="na"><option>🤖</option><option>🦾</option><option>⚡</option><option>🔥</option></select></label><label>Bayroq <select id="nf"><option>🇺🇿</option><option>🇹🇷</option><option>🇺🇸</option><option>🇯🇵</option></select></label>${B('create','Tasdiqlash')}`,
quick:()=>`<h2>${L(3)}</h2><label>Robotingiz ${sel('robot',S.own.map(i=>[i,ROBOTS[i].name]),S.robot)}</label><label>Raqib ${sel('qb.foe',ROBOTS.map((r,i)=>[i,r.name]),S.qb.foe)}</label><label>Arena ${sel('qb.arena',ARENAS.map((a,i)=>[i,a[0]]),S.qb.arena)}</label><label>Qiyinchilik ${sel('qb.level',['Easy','Normal','Hard','Expert','Legend'].map((n,i)=>[i,n]),S.qb.level)}</label>${B('quick','Jangni boshlash')}`,
career:()=>`<h2>${L(4)}: ${S.career}/30</h2><div class="grid">${Array.from({length:30},(_,i)=>`<div class="card">Bosqich ${i+1}: ${ROBOTS[i%15].name}<br>${ARENAS[i%6][0]}, ${n2(300+i*100)} coins<br>${i<S.career?'Bajarildi ✔':i==S.career?B('career','Jang',i):'Yopiq'}</div>`).join('')}</div>`,
tour:()=>`<h2>${L(5)}</h2><p>8 robot, 3 bosqich. Chempionlik soni: ${S.champ}. Sovrin: 6000 coins va oltin skin.</p>${S.tour?`<p>${['Chorak final','Yarim final','Final'][S.tour.r]}: raqib ${ROBOTS[S.tour.opp[S.tour.r]].name}</p><p>Qatnashchilar: ${clean(S.rname)}, ${S.tour.all.map(i=>ROBOTS[i].name).join(', ')}</p>${B('tfight','Jangga chiqish')}`:B('tnew','Turnirni boshlash')}`,
garage:()=>{const s=stats(S.robot,1);return`<h2>${L(6)}: ${ROBOTS[S.robot].name}</h2>${money()}<p>HP ${s.hp}, himoya ${s.armor|0}, tezlik ${s.speed.toFixed(1)}, kuch ${s.power}, energiya ${s.energy}, stamina ${s.stamina}. Og‘irlik ${(ROBOTS[S.robot].w*20+(S.parts.armor||0)*3)|0} t.</p><label>Robot nomi <input data-s="rname" maxlength="16" value="${clean(S.rname)}"></label><p>Rang: ${COLORS.concat(S.skins).map(c=>`<button data-a="paint" data-v="${c}" style="background:${c}" aria-label="${c}">&nbsp;&nbsp;</button>`).join(' ')} <input type="color" data-s="custom" value="${color(S.robot)}"></p><label>Qurol ${sel('weapon',S.wown.map(i=>[i,WEAPONS[i].name]))}</label><h2>Qismlar</h2><div class="grid">${Object.entries(PARTS).map(([k,list])=>`<div class="card"><b>${PN[k]}</b><br>${list.map((p,i)=>B('part',`${p[0]}${(S.parts[k]||0)==i?' ✔':i&&!S.powned.includes(k+i)?' '+p[1]:''}`,k+':'+i)).join('')}</div>`).join('')}</div><h2>Upgrade</h2><div class="grid">${UPG.map(k=>`<div class="card">${k} ${up(k)}/5<br>${up(k)<5?B('upg',n2(500*(up(k)+1))+' coins',k):'To‘liq'}</div>`).join('')}</div>${go('collect',L(8))}`},
weapons:()=>`<h2>${L(7)}</h2>${money()}<div class="grid">${WEAPONS.map((w,i)=>`<div class="card"><b style="color:#${w.color.toString(16).padStart(6,'0')}">${w.name}</b><br>Zarar ${w.dmg}, masofa ${w.range}, energiya ${w.cost}, kutish ${w.cd}s<br>${n2(w.price)} coins<br>${B('seeW','3D ko‘rish',i)}${S.wown.includes(i)?(S.weapon==i?' O‘rnatilgan':B('equip','O‘rnatish',i)):B('buyW','Sotib olish',i)}</div>`).join('')}</div><h2>Maxsus buyumlar (keyingi jangda ishlatiladi)</h2>${B('item',`Zirh to‘plami +20% HP, 400 (bor: ${S.items.kit})`,'kit')} ${B('item',`Energiya katagi, 300 (bor: ${S.items.cell})`,'cell')}<h2>Skinlar</h2>${['#ff3d7f','#00e5c0'].map(c=>S.skins.includes(c)?'Skin bor ✔ ':B('skin','1000 coins: '+c,c)).join(' ')}`,
collect:()=>`<h2>${L(8)}</h2>${money()}<div class="grid">${robotCards()}</div>`,
missions:()=>`<h2>${L(9)} ${S.done.length}/40</h2><div class="grid">${MIS.map((m,i)=>`<div class="card"><b>${m.title}</b><br>${n2(m.pay)} coins<br>${S.done.includes(i)?'Bajarildi ✔':Math.min(stat(m.k),m.goal)+' / '+m.goal}</div>`).join('')}</div>`,
board:()=>{const rows=[['NovaX',1600,80,110,22],['IronFox',1400,51,90,17],['Zarina_77',1250,33,60,12],['BoltKid',1080,12,30,5],[clean(S.user)+' (siz)',S.rating,S.st.wins,S.st.fights,lvl()]].sort((a,b)=>b[1]-a[1]);return`<h2>${L(10)}</h2><table><tr><th>O‘yinchi</th><th>Reyting</th><th>G‘alaba</th><th>Jang</th><th>Daraja</th></tr>${rows.map(r=>`<tr><td>${r.join('</td><td>')}</td></tr>`).join('')}</table><p>Mag‘lubiyatlar: ${S.st.losses}. Boshqa o‘yinchilar namunaviy botlar; global reyting server talab qiladi.</p>`},
settings:()=>`<h2>${L(11)}</h2><label>Til ${sel('lang',[[0,'O‘zbekcha'],[1,'Русский'],[2,'English']])}</label>${[['vol','Ovoz',[0,.3,.6,1]],['mus','Musiqa',[0,.3,.6,1]],['sens','Sichqoncha sezgirligi',[.5,1,2]],['csens','Kamera sezgirligi',[.5,1,2]],['q','Grafika (Low..Ultra)',[.6,1,1.5,2]]].map(([k,n,v])=>`<label>${n} ${sel(k,v.map(x=>[x,x]))}</label>`).join('')}${[['fps','FPS'],['mobile','Mobil joystik'],['vib','Vibratsiya'],['shadow','Soyalar'],['fx','Zarrachalar']].map(([k,n])=>`<label>${n} ${sel(k,[[1,'ON'],[0,'OFF']])}</label>`).join('')}${B('full','To‘liq ekran')} ${B('save','Saqlash')}`,
about:()=>`<h2>${L(12)}</h2><p>Three.js da yaratilgan 3D robot jangi.</p><p>Onlayn multiplayer WebSocket server talab qiladi va bu versiyada yo‘q.</p>`,
pause:()=>`<h2>Pauza</h2><div class="menu">${B('resume',L(1))}${B('replay','Qayta boshlash')}${B('menu','Bosh menyu (mag‘lubiyatsiz)')}</div><p>WASD yurish, Shift yugurish, Space sakrash, J K L U zarba, I blok, O qochish, Q maxsus, E qurol, C kamera.</p>`,
result:r=>`<h2>${r.title}</h2><p>${r.text}</p>${B('replay','REPLAY')} ${r.next?go(r.next,'Davom etish'):''} ${B('menu','MAIN MENU')}`};
function show(p,a){view=p;$('#ui').hidden=false;$('#ui').innerHTML=`<div class="panel">${P[p](a)}${mode=='menu'&&!['menu','result'].includes(p)?'<p>'+go('menu','← Orqaga')+'</p>':''}</div>`}
function fighter(i,mine,x,level){const r=ROBOTS[i],s=stats(i,mine),weapon=mine?S.weapon:i,m=W.robot(r,mine?color(i):r.color,mine?S.parts:{},weapon);W.scene.add(m);
return{m,r,s,mine,level,weapon,x,z:0,y:0,vy:0,face:x<0?Math.PI/2:-Math.PI/2,hp:s.hp,max:s.hp,en:40,sta:s.stamina,act:null,at:0,cd:0,wcd:0,block:0,shield:0,inv:0,slow:0,combo:0,ct:0,think:1,mx:0,mz:0,walk:0}}
function fight(c){cfg=c;clear();W.build(c.arena);F=[fighter(S.robot,true,-7,0),fighter(c.foe,false,7,c.level)];const [me,foe]=F;
if(c.type=='career'){foe.max=foe.hp=foe.hp*(1+S.career*.015)}if(S.items.kit){S.items.kit--;me.max=me.hp=me.hp*1.2}if(S.items.cell){S.items.cell--;me.en=me.s.energy}
timer=99;cam=0;yaw=pitch=0;mode='fight';keys.clear();$('#ui').hidden=true;$('#hud').hidden=false;$('#combo').textContent='';note(`${ARENAS[c.arena][0]}: ${ROBOTS[c.foe].name} bilan jang!`);save()}
// davomiyligi, zarba vaqti, masofa, zarar koeffitsiyenti, energiya, stamina
const MOVES={light:[.35,.15,4.2,.6,0,4],heavy:[.75,.45,4.6,1.4,10,12],combo:[.9,.5,4.8,1.8,25,15],kick:[.55,.3,5,1,5,8]};
function attack(f,n){if(f.act||f.hp<=0)return;const m=MOVES[n];if(f.en<m[4]||f.sta<m[5])return f.mine&&note('Energiya yoki stamina yetarli emas');f.en-=m[4];f.sta-=m[5];f.act=n;f.at=0;f.did=false;Sound.tone(220,.1,'sawtooth',.08,90)}
const other=f=>F[f==F[0]?1:0];
function facing(a,b){const d=Math.atan2(b.x-a.x,b.z-a.z)-a.face;return Math.abs(Math.atan2(Math.sin(d),Math.cos(d)))}
function damage(a,b,amt,push=1){if(b.inv>0||b.hp<=0)return;const blocked=b.block>0&&facing(b,a)<1.2;if(b.shield>0)amt*=.2;if(blocked)amt*=.25;amt*=100/(100+b.s.armor*3);b.hp=Math.max(0,b.hp-amt);
const d=Math.hypot(b.x-a.x,b.z-a.z)||1;b.x+=(b.x-a.x)/d*push*(blocked?.3:1);b.z+=(b.z-a.z)/d*push*(blocked?.3:1);if(!blocked&&amt>6){b.act='hurt';b.at=0}
if(S.fx)W.burst(b.x,3+b.y,b.z,blocked?0x39f0ff:0xffc040);Sound.hit();shake=Math.min(1,amt/20);a.en=Math.min(a.s.energy,a.en+6);
if(a.mine){S.st.hits++;a.combo=a.ct>0?a.combo+1:1;a.ct=1.6;S.st.combo=Math.max(S.st.combo,a.combo);if([2,3,5].includes(a.combo)||a.combo>6)$('#combo').textContent=a.combo+' HIT COMBO!'}else if(S.vib)navigator.vibrate?.(60)}
function shoot(f,color,dmg,range,size=.6,slow=0){const m=new W.T.Mesh(W.ball,W.M(color,1));m.scale.setScalar(size);m.position.set(f.x+Math.sin(f.face)*2,3.2+f.y,f.z+Math.cos(f.face)*2);W.scene.add(m);shots.push({m,f,vx:Math.sin(f.face)*38,vz:Math.cos(f.face)*38,dmg,left:range,slow});Sound.laser()}
function useWeapon(f){const w=WEAPONS[f.weapon];if(f.act||f.wcd>0)return;if(f.en<w.cost)return f.mine&&note('Qurol uchun energiya yetarli emas');f.en-=w.cost;f.wcd=w.cd;
if(w.type=='s'){f.shield=3;Sound.tone(300,.5,'sine',.2,900);return}f.act=w.type=='m'?'swing':'shoot';f.at=0;f.did=false;if(w.type=='r')shoot(f,w.color,w.dmg*f.s.weapon,w.range,.6,/Ice/.test(w.name)?2:0)}
function special(f){if(f.act)return;if(f.en<100)return f.mine&&note('Maxsus qobiliyat uchun 100 energiya kerak');f.en-=100;f.act='special';f.at=0;const e=other(f),k=f.r.sp,dmg=(20+f.s.power)*f.s.special,d=Math.hypot(e.x-f.x,e.z-f.z);Sound.boom();if(f.mine)$('#combo').textContent=k.toUpperCase()+'!';
if(k=='beam'){for(let i=0;i<6;i++)shoot(f,0xffffff,dmg/4,50,1.4)}else if(k=='ice')shoot(f,0x9fe8ff,dmg,40,2,4);else if(k=='bolt'){if(d<18){W.burst(e.x,8,e.z,0x88ccff,40,12);damage(f,e,dmg,2)}}
else if(k=='dash'){f.inv=1;f.x=e.x-Math.sin(f.face)*3;f.z=e.z-Math.cos(f.face)*3;damage(f,e,dmg,2)}else{W.burst(f.x,1,f.z,k=='burst'?0xff5500:0xffd34d,60,14);if(d<9)damage(f,e,dmg,4)}}
function command(f,k){if(mode!='fight'||f.hp<=0)return;const n={KeyJ:'light',KeyK:'heavy',KeyL:'combo',KeyU:'kick'}[k];if(n)attack(f,n);
if(k=='Space'&&f.y==0)f.vy=13;if(k=='KeyO'&&!f.act&&f.sta>=25){f.sta-=25;f.inv=.45;f.act='dodge';f.at=0;const s=Math.random()<.5?1:-1;f.dx=Math.cos(f.face)*s;f.dz=-Math.sin(f.face)*s;Sound.tone(500,.15,'sine',.15,150)}
if(k=='KeyQ')special(f);if(k=='KeyE')useWeapon(f)}
function ai(f,dt){const e=F[0],l=f.level,d=Math.hypot(e.x-f.x,e.z-f.z),w=WEAPONS[f.weapon];f.think-=dt;f.block=Math.max(0,f.block);
if(f.think<=0){f.think=[1,.75,.5,.36,.26][l]*(.7+Math.random()*.6);f.mz=d>4?1:Math.random()<.2?-1:0;f.mx=Math.random()<.3?(Math.random()<.5?1:-1):0;const r=Math.random();
if(e.act&&e.act!='hurt'&&d<7&&r<[.05,.15,.3,.45,.55][l]){if(r<.15&&l>1)command(f,'KeyO');else f.block=.6}
else if(f.en>=100&&l>0&&d<14)special(f);else if(d<4.8&&r<[.25,.45,.6,.75,.85][l])command(f,['KeyJ','KeyU','KeyK',l>2?'KeyL':'KeyJ'][Math.random()*4|0]);else if(d<w.range&&r<.1+l*.08)useWeapon(f)}
if(l>2&&!f.act&&e.act=='hurt'&&d<4.5&&Math.random()<dt*l)attack(f,'light')}
function update(f,dt){const e=other(f),p=f.mine;f.at+=dt;f.ct-=dt;for(const k of['wcd','block','shield','inv','slow'])f[k]=Math.max(0,f[k]-dt);f.en=Math.min(f.s.energy,f.en+dt*6);f.sta=Math.min(f.s.stamina,f.sta+dt*14);
if(f.hp>0&&f.act!='dodge')f.face=Math.atan2(e.x-f.x,e.z-f.z);
let fz=f.mz,fx=f.mx,run=1;if(p){const h=k=>keys.has(k)?1:0;fz=h('KeyW')-h('KeyS')-joy.y;fx=h('KeyA')-h('KeyD')-joy.x;if(h('KeyI'))f.block=.1;if((h('ShiftLeft')||h('ShiftRight')||Math.hypot(joy.x,joy.y)>.95)&&f.sta>2&&(fz||fx)){run=1.7;f.sta-=dt*30}}
const free=!f.act&&f.hp>0&&!f.block,sp=f.s.speed*run*(f.slow?.45:1)*dt,s=Math.sin(f.face),c=Math.cos(f.face);
if(free){f.x+=(s*fz+c*fx)*sp;f.z+=(c*fz-s*fx)*sp}if(f.act=='dodge'){f.x+=f.dx*20*dt;f.z+=f.dz*20*dt}
f.walk=free&&(fz||fx)?f.walk+dt*run*9:0;if(f.walk&&Math.floor(f.walk/3.14)!=Math.floor((f.walk-dt*run*9)/3.14))Sound.step();
f.vy-=32*dt;f.y+=f.vy*dt;if(f.y<=0){if(f.vy<-9&&S.fx)W.burst(f.x,.2,f.z,0x999999,8,5);f.y=0;f.vy=0}
for(const [x,z] of W.pillars){const d=Math.hypot(f.x-x,f.z-z),min=1+f.r.w;if(d<min&&d>0){f.x=x+(f.x-x)/d*min;f.z=z+(f.z-z)/d*min}}
f.x=Math.max(-22,Math.min(22,f.x));f.z=Math.max(-22,Math.min(22,f.z));
const move=MOVES[f.act],swing=f.act=='swing',hitAt=swing?.25:move?.[1];
if((move||swing)&&!f.did&&f.at>=hitAt){f.did=true;const range=swing?WEAPONS[f.weapon].range:move[2],amt=swing?WEAPONS[f.weapon].dmg*f.s.weapon:f.s.power*move[3];if(Math.hypot(e.x-f.x,e.z-f.z)<range&&facing(f,e)<1&&Math.abs(e.y-f.y)<2.5)damage(f,e,amt,move?.[3]||1.2)}
const dur=move?move[0]:{hurt:.3,dodge:.35,swing:.55,shoot:.35,special:.8}[f.act];if(f.act&&f.at>=dur)f.act=null}
function pose(f,dt){const m=f.m,a=f.act,k=Math.min(1,dt*18),set=(o,x,z=0)=>{o.rotation.x+=(x-o.rotation.x)*k;o.rotation.z+=(z-o.rotation.z)*k};
const sw=Math.sin(f.walk)*.7,idle=Math.sin(t*3)*.05;let l=-sw*.6+idle,r=sw*.6+idle,ll=sw,lr=-sw,tx=0,ty=0;
if(f.y>0){ll=-.7;lr=-.3;l=r=-.6}if(a=='light'){l=-1.7;ty=-.4}if(a=='heavy'){r=f.at<.4?.9:-1.8;ty=f.at<.4?-.6:.6}if(a=='combo'){l=r=f.at<.45?-2.8:-.9;tx=f.at<.45?-.2:.45}if(a=='kick'){lr=-1.6;tx=-.3}if(a=='swing'){r=f.at<.2?-2.8:-.4;ty=.4}if(a=='shoot')r=-1.57;if(a=='special'){l=r=-2.9;m.body.position.y=Math.sin(f.at*4)}else m.body.position.y=f.walk?Math.abs(Math.sin(f.walk))*.15:0;
if(a=='hurt'){tx=-.4;l=r=.5}if(a=='dodge')tx=.5;if(f.block){l=r=-2.1;tx=.15}if(mode=='end'&&f.hp>0){l=r=-2.8+Math.sin(t*8)*.3}
set(m.armL,l,f.block?-.4:0);set(m.armR,r,f.block?.4:0);set(m.legL,ll);set(m.legR,lr);set(m.torso,tx);m.torso.rotation.y+=(ty-m.torso.rotation.y)*k;
set(m,f.hp<=0?-1.5:0);m.rotation.order='YXZ';m.rotation.y=f.face;m.position.set(f.x,f.y+(f.hp<=0?.6:0),f.z);m.visible=!(f.inv&&f.r.sp=='dash'&&(t*20|0)%2)}
function finish(){mode='end';const [me,foe]=F,win=me.hp/me.max>foe.hp/foe.max,c=cfg,st=S.st;st.fights++;if(!st.arenas.includes(c.arena))st.arenas.push(c.arena);
let coins=win?400+c.level*200:80,xp=win?200+c.level*60:60,extra='',next='';S.rating=Math.max(0,S.rating+(win?20+c.level*5:-12));
if(win){st.wins++;Sound.win();if(c.level>=3)st.expert++}else{st.losses++;Sound.lose()}
if(c.type=='career'){next='career';if(win){coins+=300+S.career*100;S.career=Math.min(30,S.career+1)}}
if(c.type=='tour'){st.tfights++;next='tour';if(!win){S.tour=null;extra=' Turnirdan chiqdingiz.'}else if(++S.tour.r==3){S.tour=null;S.champ++;coins+=6000;if(!S.skins.includes('#ffd700'))S.skins.push('#ffd700');extra=' SIZ CHEMPIONSIZ! Oltin skin ochildi.'}}
S.coins+=coins;S.xp+=xp;check();save();has=true;const done=F;setTimeout(()=>{if(F!==done||mode!='end')return;$('#hud').hidden=true;show('result',{title:win?'G‘ALABA':'MAG‘LUBIYAT',text:`+${coins} coins, +${xp} XP.${extra}`,next})},1400)}
function menu(){mode='menu';cfg=null;$('#hud').hidden=true;stage();show('menu')}
function pay(cost,fn){if(S.coins<cost)return note('Coins yetarli emas');S.coins-=cost;fn();Sound.tone(700,.15,'triangle',.2,1400);check();save();show(view)}
const A={go:p=>{if(p=='menu'||mode!='menu')menu();if(p!='menu')show(p)},menu,
create:()=>{const d=fresh();d.user=$('#nu').value||d.user;d.rname=$('#nr').value||d.rname;d.avatar=$('#na').value;d.flag=$('#nf').value;d.lang=S.lang;S=d;has=true;save();menu()},
cont:()=>{try{if(!read())return note('Saqlangan o‘yin yo‘q')}catch(e){return note('Yuklab bo‘lmadi')}menu();show(S.tour?'tour':'career')},
see:i=>{stage(+i);note(ROBOTS[i].name)},seeW:i=>{const o=S.weapon;S.weapon=+i;stage();S.weapon=o},
pick:i=>{S.robot=+i;stage();save();show(view)},buyR:i=>pay(ROBOTS[i].price,()=>{S.own.push(+i);S.robot=+i;stage()}),
buyW:i=>pay(WEAPONS[i].price,()=>{S.wown.push(+i);S.weapon=+i;stage()}),equip:i=>{S.weapon=+i;stage();save();show(view)},
item:k=>pay(k=='kit'?400:300,()=>S.items[k]++),skin:c=>pay(1000,()=>S.skins.push(c)),
paint:c=>{S.colors[S.robot]=c;stage();save();show('garage')},
part:v=>{const [k,i]=v.split(':'),id=k+i,set=()=>{S.parts[k]=+i;stage()};if(+i==0||S.powned.includes(id)){set();save();show('garage')}else pay(PARTS[k][i][1],()=>{S.powned.push(id);set()})},
upg:k=>pay(500*(up(k)+1),()=>S.upg[k]=up(k)+1),
quick:()=>fight({type:'quick',...S.qb}),career:i=>fight({type:'career',foe:i%15,arena:i%6,level:Math.min(4,i/6|0)}),
tnew:()=>{const all=[...ROBOTS.keys()].filter(i=>i!=S.robot).sort(()=>Math.random()-.5).slice(0,7);S.tour={r:0,all,opp:all.slice(0,3)};save();show('tour')},
tfight:()=>fight({type:'tour',foe:S.tour.opp[S.tour.r],arena:S.tour.r*2+1,level:S.tour.r+1}),
replay:()=>{if(cfg.type=='tour')return S.tour?A.tfight():(menu(),show('tour'));fight(cfg)},
resume:()=>{mode='fight';$('#ui').hidden=true},save:()=>{save();note('Saqlandi')},
full:()=>{if(document.fullscreenElement)document.exitFullscreen();else document.documentElement.requestFullscreen?document.documentElement.requestFullscreen():note('Brauzer to‘liq ekranni qo‘llamaydi')}};
function apply(){Sound.vol=S.vol;Sound.mus=S.mus;W.R.setPixelRatio(S.q);W.R.shadowMap.enabled=!!S.shadow&&S.q>.6;W.sun.castShadow=W.R.shadowMap.enabled;$('#joy').classList.toggle('off',!S.mobile)}
$('#ui').onclick=e=>{const b=e.target.closest('[data-a]');if(!b)return;Sound.init();Sound.tone(500,.05,'square',.1);A[b.dataset.a](b.dataset.v)};
$('#ui').onchange=e=>{const k=e.target.dataset.s;if(!k)return;const v=e.target.value;if(k=='rname')S.rname=v;else if(k=='custom'){S.colors[S.robot]=v;stage()}else if(k.startsWith('qb.'))S.qb[k.slice(3)]=+v;else{S[k]=+v;if(k=='robot'||k=='weapon')stage()}apply();save();if(['lang','robot','weapon','custom'].includes(k))show(view)};
function press(k){Sound.init();if(mode=='pause'){if(k=='Escape')A.resume();return}if(mode!='fight')return;if(k=='Escape'){mode='pause';return show('pause')}if(k=='KeyC'){cam=(cam+1)%5;yaw=pitch=0;return note(['Orqadan','Kino','Yondan','Yaqin jang','Erkin'][cam])}command(F[0],k)}
addEventListener('keydown',e=>{if(mode=='menu')return;if(e.code=='Space')e.preventDefault();keys.add(e.code);if(!e.repeat)press(e.code)});
addEventListener('keyup',e=>keys.delete(e.code));addEventListener('blur',()=>keys.clear());
document.querySelectorAll('[data-k]').forEach(b=>{const k=b.dataset.k;b.onpointerdown=e=>{e.preventDefault();if(k=='KeyI')keys.add(k);else press(k)};b.onpointerup=b.onpointerleave=b.onpointercancel=()=>keys.delete('KeyI')});
const J=$('#joy');J.onpointerdown=J.onpointermove=e=>{if(!e.buttons)return;J.setPointerCapture(e.pointerId);const r=J.getBoundingClientRect(),c=v=>Math.max(-1,Math.min(1,v));joy.x=c((e.clientX-r.x-60)/50);joy.y=c((e.clientY-r.y-60)/50);J.firstChild.style.transform=`translate(${joy.x*38}px,${joy.y*38}px)`};
J.onpointerup=J.onpointercancel=()=>{joy.x=joy.y=0;J.firstChild.style.transform=''};
$('#gl').onpointermove=e=>{if(e.buttons){yaw-=e.movementX*.005*S.sens;pitch=Math.max(-.3,Math.min(1,pitch+e.movementY*.003*S.sens))}};let zoom=1;$('#gl').onwheel=e=>zoom=Math.max(.6,Math.min(2,zoom+e.deltaY*.001));
function hud(){F.forEach((f,i)=>{$('#h'+i).innerHTML=`<b>${i?'RAQIB':clean(S.user)}</b> ${i?f.r.name:clean(S.rname)}`+[[f.hp/f.max,'#ff3d5a'],[f.en/f.s.energy,'#39f0ff'],[f.sta/f.s.stamina,'#ffd34d']].map(([v,c])=>`<i><b style="width:${v*100}%;background:${c}"></b></i>`).join('')});$('#mid').textContent=Math.ceil(timer)+(S.fps?' | '+fps+' FPS':'');if(F[0].ct<=0&&F[0].act!='special')$('#combo').textContent=''}
function loop(now){requestAnimationFrame(loop);const dt=Math.min(.05,(now-last)/1000);last=now;frames++;if(now-fpsT>1000){fps=frames;frames=0;fpsT=now}if(mode=='pause')return;t+=dt;Sound.music(t);const C=W.cam;
if(mode=='fight'){timer-=dt;ai(F[1],dt);F.forEach(f=>update(f,dt));const [a,b]=F,dx=b.x-a.x,dz=b.z-a.z,d=Math.hypot(dx,dz)||1,min=(a.r.w+b.r.w)*1.2;if(d<min&&Math.abs(a.y-b.y)<3){const push=(min-d)/2/d;a.x-=dx*push;a.z-=dz*push;b.x+=dx*push;b.z+=dz*push}hud();if(a.hp<=0||b.hp<=0||timer<=0){hud();finish()}}
shots=shots.filter(s=>{s.m.position.x+=s.vx*dt;s.m.position.z+=s.vz*dt;s.left-=38*dt;const e=other(s.f),p=s.m.position;let hit=Math.hypot(p.x-e.x,p.z-e.z)<1+e.r.w&&e.y<2.5&&e.inv<=0;if(hit){damage(s.f,e,s.dmg,.8);e.slow=Math.max(e.slow,s.slow)}const out=hit||s.left<0||Math.abs(p.x)>24||Math.abs(p.z)>24||W.pillars.some(([x,z])=>Math.hypot(p.x-x,p.z-z)<1.2);if(out)W.scene.remove(s.m);return!out});
F.forEach(f=>{pose(f,dt);if(f.shield&&S.fx&&Math.random()<.4)W.burst(f.x+Math.random()*3-1.5,Math.random()*5,f.z+Math.random()*3-1.5,0x44ff99,1,1)});
preview.forEach((m,i)=>{m.armL.rotation.x=Math.sin(t*2+i)*.2;m.armR.rotation.x=-.5+Math.sin(t*1.5+i)*.15;m.body.position.y=Math.sin(t*2+i)*.08});if(S.fx&&preview.length&&Math.random()<dt*3)W.burst(0,.3,0,0x39f0ff,6,6);W.tick(dt,t);
const look=new W.T.Vector3();if(F.length){const [a,b]=F,mx=(a.x+b.x)/2,mz=(a.z+b.z)/2,d=Math.hypot(b.x-a.x,b.z-a.z),th=Math.atan2(b.x-a.x,b.z-a.z),y=yaw*S.csens;
let ang=th+Math.PI+.35+y,r=10+d*.7,h=7+d*.2;if(cam==1){ang=t*.25+y;r=12+d;h=9}if(cam==2){ang=th+Math.PI/2+y;r=10+d*1.1;h=5}if(cam==3){r=6+d*.75;h=5}if(cam==4){ang=y;r=28;h=16}
const goal=new W.T.Vector3(mx+Math.sin(ang)*r*zoom,h+pitch*14,mz+Math.cos(ang)*r*zoom);C.position.lerp(goal,Math.min(1,dt*6));look.set(mx,3,mz)}
else{const a=Math.sin(t*.2)*.35+yaw;C.position.set(Math.sin(a)*16*zoom-2,6+pitch*8,Math.cos(a)*16*zoom);look.set(innerWidth>800?-4:0,3.2,0)}
if(shake>0){C.position.x+=(Math.random()-.5)*shake;C.position.y+=(Math.random()-.5)*shake;shake=Math.max(0,shake-dt*3)}C.lookAt(look);W.R.render(W.scene,C)}
let pct=0,entered=false;function enter(){if(entered)return;entered=true;clearInterval(iv);$('#load').hidden=true;show('menu')}
const iv=setInterval(()=>{pct+=2;$('#prog').style.width=$('#pct').textContent=pct+'%';if(pct>=100)enter()},50);
$('#skip').onclick=()=>{Sound.init();enter()};addEventListener('pointerdown',()=>Sound.init(),{once:true});
apply();stage();requestAnimationFrame(loop);
