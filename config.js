// nom|narx|hp|tezlik|kuch|rang|eni|bo‘yi|bosh|maxsus
const ROBOTS=`CYBER KNIGHT|0|100|10|10|3a6ea5|1|1|3|smash
SHADOW|1500|80|14|9|222233|.75|.95|2|dash
VIPER|2000|85|13.5|10|2e9e4f|.7|1.05|2|dash
BLAZE|3000|95|11|12|d9471f|1|1|1|burst
FROST|3000|100|10.5|11|7fd4f5|1.05|1|1|ice
PHANTOM|3500|85|13|11|6b3fa0|.8|1.15|3|dash
IRON GUARD|4000|140|8|10|7d858c|1.4|.95|0|smash
NEXUS|4500|105|11|12|00b3a4|.95|1.1|3|beam
STORM BREAKER|5000|110|11|13|2040c0|1.1|1.05|2|bolt
TITAN X|6000|150|7.5|15|8c1c1c|1.45|1.15|0|smash
WAR MACHINE|7000|135|9|14|4b5320|1.3|1.05|0|burst
DESTROYER|8000|120|9.5|16|111111|1.25|1.15|2|beam
COLOSSUS|10000|180|7|15|a0622d|1.6|1.35|0|smash
OMEGA|14000|150|11|16|e8e8f0|1.15|1.2|2|beam
LEGEND X|25000|165|12.5|17|ffc531|1.2|1.2|1|bolt`.split('\n').map(l=>{const [name,price,hp,speed,power,color,w,h,head,sp]=l.split('|');return{name,price:+price,hp:+hp,speed:+speed,power:+power,color:'#'+color,w:+w,h:+h,head:+head,sp}});
// nom, narx, zarar, masofa, energiya, kutish s, rang, turi (m=yaqin r=otiladi s=qalqon)
const WEAPONS=[['Energy Sword',0,14,5.5,15,.9,0x39f0ff,'m'],['Laser Cannon',1500,16,30,28,1.4,0xff2244,'r'],['Plasma Gun',2000,18,26,30,1.4,0xaa44ff,'r'],['Rocket Launcher',3000,26,34,45,2.4,0xff8800,'r'],['Heavy Hammer',2200,24,5.5,30,1.6,0x999999,'m'],['Electric Claw',1800,17,4.8,18,.9,0x66ccff,'m'],['Shield Generator',2000,0,0,35,6,0x44ff99,'s'],['Machine Blaster',2500,8,24,10,.3,0xffee44,'r'],['Fire Cannon',3200,22,20,34,1.5,0xff4400,'r'],['Ice Gun',3000,15,24,28,1.3,0xaaeeff,'r'],['Sniper Laser',4500,32,50,50,2.8,0x00ff66,'r'],['Double Blade',2800,19,5.2,20,.8,0xff3d7f,'m'],['Missile Pod',6000,34,40,55,3,0xffaa33,'r'],['Energy Shield',4000,0,0,30,4,0x39f0ff,'s'],['Omega Cannon',12000,45,45,70,4,0xffffff,'r']].map(([name,price,dmg,range,cost,cd,color,type])=>({name,price,dmg,range,cost,cd,color,type}));
// qism: [nom, narx, hp, tezlik, kuch, himoya, energiya]
const PARTS={head:[['Standart',0,0,0,0,0,0],['Sensor',800,0,0,1,0,15],['Zirhli',1200,15,-.3,0,3,0],['Vizor',1000,0,.5,1,0,0]],armor:[['Yengil',0,0,0,0,0,0],['Po‘lat',900,20,-.5,0,6,0],['Titan',2500,40,-1,0,12,0],['Karbon',3000,20,.5,0,8,0]],backpack:[['Yo‘q',0,0,0,0,0,0],['Reaktiv',1500,0,1.5,0,0,0],['Batareya',1200,0,0,0,0,30],['Kuchaytirgich',2000,0,-.3,3,0,0]],core:[['Oddiy',0,0,0,0,0,0],['Plazma',1800,0,0,2,0,10],['Kvant',4000,10,.5,2,2,25],['Termo',2500,30,0,1,0,0]],arms:[['Standart',0,0,0,0,0,0],['Og‘ir',1600,10,-.4,3,0,0],['Tez',1600,0,1,1,0,0]],legs:[['Standart',0,0,0,0,0,0],['Sprinter',1600,-5,1.8,0,0,0],['Tayanch',1600,25,-.5,0,3,0]]};
const PN={head:'Bosh',armor:'Zirh',backpack:'Orqa modul',core:'Yadro',arms:'Qo‘llar',legs:'Oyoqlar'};
const UPG=['Health','Armor','Speed','Damage','Energy','Stamina','Special','Weapon'];
const COLORS=['#d92b2b','#1d6fe0','#181818','#f2f2f2','#d4a63a','#b8c0c8','#39ff14','#8a3fd1'];
// nom, pol, devor, osmon, neon
const ARENAS=[['Neon City',0x191d33,0x2a2f55,0x0b0820,0xff3d7f],['Desert Warzone',0xb08a54,0x8a6a40,0xe0a96a,0xffd34d],['Volcano',0x2a1512,0x4a1d14,0x2b0b08,0xff4400],['Frozen Stadium',0xbfe3f2,0x6f9fbf,0x9cc7e0,0x39f0ff],['Space Station',0x55606e,0x303844,0x02030a,0x66ff99],['Underground',0x2d2b28,0x3e3a33,0x0d0c0a,0xffaa22]];
