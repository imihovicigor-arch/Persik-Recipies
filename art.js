window.art=r=>{
const rnd=i=>((Math.sin(i*91.7+r.id.length)*43758.5)%1+1)%1;
const E=(x,y,a,b,f,t=0,more='')=>`<ellipse cx="${x}" cy="${y}" rx="${a}" ry="${b}" fill="${f}" transform="rotate(${t} ${x} ${y})" ${more}/>`;
const P=(d,f,x,y,t,more='')=>`<path d="${d}" fill="${f}" transform="translate(${x} ${y}) rotate(${t})" ${more}/>`;
const many=(n,fn,rx=62,ry=46,cx=150,cy=100)=>Array.from({length:n},(_,i)=>{const a=i*2.4,q=Math.sqrt((i+.5)/n);return fn(cx+Math.cos(a)*q*rx,cy+Math.sin(a)*q*ry,rnd(i)*360,i)}).join('');
const herbs=n=>many(n,(x,y,t)=>E(x+rnd(t)*14-7,y+rnd(t+1)*14-7,4,1.8,'#4f7a3a',t),70,55);
const wedge=(x,y,t,i)=>P('M-24 0Q-4-24 24-3Q4 14-24 0Z',['#f6c453','#eeae3c','#f9cf6a'][i%3],x,y,t,'stroke="#a8631f" stroke-width="2.5"');
const stick=(x,y,t,i)=>`<rect x="-24" y="-4.5" width="48" height="9" rx="3" fill="${i%3?'#f7c95c':'#eaa93a'}" stroke="#bd7a25" transform="translate(${x} ${y}) rotate(${t})"/>`;
const disc=(x,y)=>E(x,y+5,33,26,'#0002')+E(x,y,33,26,'#dc9534',0,'stroke="#a5611f" stroke-width="3"')+E(x-4,y-4,20,14,'#f2bd5e')+E(x+9,y+5,7,4,'#b8702a66');
const bowl=(x,y,f)=>E(x,y,27,27,'#fff',0,'stroke="#d8c6b4" stroke-width="3"')+E(x,y,19,19,f);
const plate=(c='#fffaf3')=>E(154,110,108,88,'#0002')+E(150,100,108,88,c)+E(150,100,90,72,'none',0,'stroke="#0001" stroke-width="3"');
const pan='<rect x="232" y="90" width="70" height="20" rx="9" fill="#5a3b28"/>'+E(150,100,100,90,'#2f2b29')+E(150,100,88,79,'#47403c');
const bits=(c,n)=>many(n,(x,y,t,i)=>E(x,y,15,10,c[i%c.length],t,'stroke="#0003"'),60,46);
const toast=(c,dot)=>plate()+[[92,66],[158,62],[98,118],[166,116]].map(([x,y],i)=>`<rect x="${x-8}" y="${y-18}" width="56" height="44" rx="11" fill="${c}" stroke="#8d4f18" stroke-width="4" transform="rotate(${i*11-15} ${x+20} ${y+4})"/>`+many(5,(a,b)=>E(a,b,4,3,dot),15,12,x+20,y+4)).join('');
const mound=(c,list)=>plate()+E(150,100,74,60,c)+bits(list,16)+herbs(8);
const soup=(c,l)=>E(150,100,95,90,'#fff')+E(150,100,76,72,c)+bits(l,14)+herbs(8),dish=(l,n,base=plate())=>base+bits(l,n)+herbs(7);
const all={
borsch:['#d9c3a5',soup('#9e1838',['#c92c4c','#e8792f','#d85a6a'])+E(172,86,17,13,'#fff8ee')],
noodle:['#9fc3cf',soup('#f1c755',['#fff0b8','#e8792f','#f7dfa0'])],
plov:['#8e3a40',dish(['#f5cf6a','#e8792f','#7a3f24','#fbe29a'],52)],
navy:['#a9c4dc',dish(['#f5d27a','#8e4a22','#f9dc8c'],46)],
buckwheat:['#c7d3a8',dish(['#7a4a28','#9a6434','#d9b48a'],48)],
mushpotato:['#e5c9a6',dish(['#f6c453','#a9805c','#eeae3c'],32,pan)],
casserole:['#bcd3ae',toast('#e9b04a','#8e4a22')],
cabbage:['#eebdb6',dish(['#e3d58a','#c9d68a','#e8792f','#f3e2b0'],42,pan)],
blini:['#c65545',plate()+[0,1,2,3].map(i=>E(150,118-i*9,70,48,'#efb24a',0,'stroke="#a5611f" stroke-width="3"')).join('')+bits(['#b02a4a','#47356b'],7)],
oatmeal:['#b9a48a',soup('#ecd2a0',['#ffe27a','#fff0b0'])],
zapekanka:['#9fc3cf',toast('#f0c45a','#b9712e')],
vinegret:['#e5c9a6',dish(['#9b2550','#e8792f','#7fb24a','#b02d5e'],50)],
olivier:['#8e3a40',plate()+bits(['#e8792f','#7fb24a','#f7e5a8','#e79a9a','#fff3d0'],48)+herbs(6)],
shuba:['#bcd3ae',plate()+E(150,103,80,62,'#8c1f49')+E(150,96,68,50,'#b02d5e')+herbs(12)],
mimosa:['#9fc3cf',mound('#fff2c4',['#ffd23f','#ffe27a'])],
crab:['#a9c4dc',plate()+bits(['#f0685a','#fff4e0','#f7c93e','#8fbf5a'],42)],
french:['#b9a48a',toast('#f1c45c','#b86a1f')],
eggs:['#c65545',plate()+[[112,80],[168,76],[196,110],[110,124],[160,130],[150,100]].map(([x,y])=>E(x,y,23,18,'#fffdf4',0,'stroke="#ddd0b8"')+E(x,y,10,8,'#f5bd30')).join('')+herbs(12)],
duck:['#2f5d47',plate()+[[92,70],[210,76],[100,140],[206,134]].map(([x,y])=>E(x,y,18,18,'#b5c93f')).join('')+E(150,102,60,42,'#9a4a1b')+E(142,92,36,20,'#c0682a')+herbs(9)],
caviar:['#2c3e5c',toast('#f3d9a4','#f0591e')],
cookies:['#8e3a40',plate()+[[112,80],[176,80],[108,128],[172,130],[145,104]].map(([x,y])=>E(x,y,27,25,'#b9712e')+E(x,y,19,17,'none',0,'stroke="#fff6e8" stroke-width="3" stroke-dasharray="5 4"')).join('')],
'toast-sweet':['#eebdb6',toast('#eaa93a','#fff3d6')],
'toast-cheese':['#a9c4dc',toast('#dd9636','#ffe06a')],
'toast-garlic':['#d9c3a5',toast('#7a4a2a','#f7ecc9')],
croutons:['#c7d3a8',plate()+many(40,(x,y,t)=>`<rect x="${x-9}" y="${y-9}" width="18" height="18" rx="4" fill="#e3a447" stroke="#9c5c1c" stroke-width="2" transform="rotate(${t} ${x} ${y})"/>`,66,50)+herbs(8)],
chicken:['#d9b38c',plate()+bits(['#f6c453','#e8792f','#c9402f'],18)+E(130,90,34,23,'#b0621f',-20)+E(176,112,34,23,'#c57529',25)+herbs(10)],
stew:['#b9a48a',pan+bits(['#7a3f24','#f2bd4e','#e8792f'],30)+herbs(8)],
cutlets:['#a9c4dc',plate()+[[118,84],[180,90],[122,128],[176,130]].map(([x,y])=>E(x,y,33,23,'#8e4a22',-12,'stroke="#5c2c10" stroke-width="3"')).join('')+herbs(14)],
salad:['#e5c9a6',plate()+bits(['#d8402f','#7fb24a','#f2c53d','#3f7a35'],36)],
soup:['#9fc3cf',E(150,100,95,90,'#fff')+E(150,100,76,72,'#ee9428')+'<path d="M112 100q20-32 58-12t-6 34q-28 8-26-14" fill="none" stroke="#ffe2b0" stroke-width="6" stroke-linecap="round"/>'+herbs(7)],
fritters:['#d9c3a5',plate()+disc(118,86)+disc(178,88)+disc(118,128)+disc(176,128)+herbs(22)],
charlotte:['#c7d3a8',plate()+E(150,100,78,64,'#d99a3e')+bits(['#f7d37a','#f1c05a'],12)],
fruit:['#eebdb6',plate()+bits(['#ffd84d','#ff9a2e','#c8324c','#f5efc9','#47356b'],36)],
'potato-home':['#bcd3ae',plate()+many(19,wedge)+herbs(20)],
'potato-street':['#c65545',plate('#e9d3ac')+many(17,wedge,50,42,132)+bowl(224,124,'#a82a22')+many(36,(x,y)=>E(x,y,1.7,1.7,'#b23a1e'),50,40,132)],
'mash-home':['#9fc3cf',plate()+E(150,105,66,48,'#f5e09b')+E(148,97,53,37,'#fdf0bd')+'<path d="M115 98q20-28 55-12t-8 24q-22 6-22-10" fill="none" stroke="#e9d384" stroke-width="5" stroke-linecap="round"/><rect x="142" y="80" width="23" height="18" rx="4" fill="#f5c542"/>'+herbs(14)],
'mash-chef':['#d9c3a5',plate('#3b3a40')+[64,49,34,20,8].map((q,i)=>E(150+i*3,102-i*4,q,q*.75,i%2?'#f1dd97':'#fff1c2')).join('')+E(183,118,9,5,'#f2b52f')+herbs(6)],
fried:['#e5c9a6',pan+many(34,stick,62,54)+many(9,(x,y,t)=>P('M-13 0Q0-18 13 0','none',x,y,t,'stroke="#fbf0d8" stroke-width="5"'),56,46)+herbs(10)],
draniki:['#c7d3a8',plate()+disc(118,82)+disc(172,78)+disc(112,126)+disc(168,128)+disc(143,102)+bowl(232,138,'#fdf6e4')+herbs(8)],
'fries-oven':['#8fb0a0',plate('#efe0c4')+many(44,stick,52,38,135)+bowl(230,132,'#c8372d')],
gratin:['#8e3a40','<rect x="40" y="30" width="220" height="142" rx="36" fill="#f4eee6"/><rect x="54" y="44" width="192" height="114" rx="26" fill="#f1cc6a"/>'+[0,1,2].map(j=>[0,1,2,3,4,5,6].map(i=>E(78+i*24,69+j*32,19,17,'#f8dc84',0,'stroke="#c98a2e" stroke-width="2"')).join('')).join('')+many(16,(x,y,t)=>E(x,y,11,7,'#c4761f88',t),80,44)+herbs(10)],
syrniki:['#eebdb6',plate()+disc(118,90)+disc(178,94)+disc(144,128)+bowl(230,140,'#fdf6e4')+many(11,(x,y,t,i)=>E(x,y,7,7,i%2?'#b02a4a':'#47356b'),52,18,150,58)],
omelet:['#a9c4dc',pan+E(150,100,74,64,'#ffd452')+P('M-70 5Q0-52 70 5Q0 42-70 5Z','#ffe57f',150,102,-8,'stroke="#e9ad2c" stroke-width="2"')+many(7,(x,y,t)=>E(x,y,10,6,'#eaa53477',t),52,40)+herbs(16)]};
const fallback=()=>{const t=r.ing.map(i=>i[2]).join(' '),h=[...r.id].reduce((a,c)=>a+c.charCodeAt(0),0);
const c=/свёкл|свекл|клюкв|ягод/.test(t)?'#b0234a':/какао/.test(t)?'#6b3a22':/томат|помидор|тыкв/.test(t)?'#d8602c':/горох|чечев|лимон|имбир/.test(t)?'#e5b83a':/огур|капуст|кефир|кабач/.test(t)?'#9dbb62':'#dfae5f';
const bg=['#bcd3ae','#9fc3cf','#e5c9a6','#eebdb6','#d9c3a5','#a9c4dc','#c7d3a8','#b9a48a'][h%8];
const glass='<path d="M105 36h90l-12 132q-1 8-10 8h-46q-9 0-10-8z" fill="#fff9" stroke="#fff" stroke-width="4"/><path d="M111 68h78l-9 98h-60z" fill="'+c+'"/>'+E(112,44,22,22,'#f7d84a',0,'stroke="#fff" stroke-width="5"');
const pie=plate()+E(150,100,76,62,'#b9712e')+E(150,97,62,49,c)+'<path d="M105 75l80 60M130 58l65 48M195 75l-80 60M170 58l-65 48" stroke="#f0c46a" stroke-width="8" stroke-linecap="round"/>';
const fish=plate()+E(140,95,62,27,'#e8a36a',-8,'stroke="#a8622c" stroke-width="3"')+'<path d="M196 87l30-18v40z" fill="#e8a36a"/>'+E(112,90,4,4,'#3a2418')+E(120,135,17,17,'#f7d84a')+E(172,133,17,17,'#f7d84a')+herbs(10);
const food={'Супы':soup(c,['#f7e2a0','#e8792f','#fff0c8']),'Напитки':glass,'Выпечка':pie,'Десерты':pie,'Рыба':fish,
'Салаты':dish(['#d8402f','#7fb24a',c,'#f2c53d'],40),'Гарниры':dish(['#f6c453','#eeae3c','#f9d47a'],30),
'Завтраки':plate()+disc(122,88)+disc(178,96)+disc(142,128)+herbs(6),
'Закуски':plate()+[[110,80],[160,72],[200,104],[112,126],[158,132],[154,100]].map(([x,y])=>E(x,y,21,19,c,0,'stroke="#0003" stroke-width="3"')+E(x-5,y-5,7,5,'#fff6')).join('')+herbs(9)}[r.cat==='Новогодние'?(/Салат/.test(r.title)?'Салаты':/Торт|Трюфел|желе|Пирожное|мусс|пирог|шашлычки/.test(r.title)?'Десерты':/глинтвейн|крюшон|мохито|коктейль/.test(r.title)?'Напитки':/Рулет|Тарталет|Канапе|Бутерброд|фаршир|Жюльен|Помидоры|Брускетт|палочки|Сосиски|роллы/.test(r.title)?'Закуски':''):r.cat]||dish([c,'#8e4a22','#f2bd5e',h%2?'#7fb24a':'#e8792f'],20);
return[bg,food]};
const [bg,food]=all[r.id]||fallback();
return `<svg viewBox="15 10 270 180" preserveAspectRatio="xMidYMid slice" aria-hidden="true"><rect width="300" height="200" fill="${bg}"/><path d="M0 34H300M0 166H300M40 0V200M260 0V200" stroke="#fff4" stroke-width="12"/><g style="filter:drop-shadow(0 8px 6px #0005)">${food}</g></svg>`};
