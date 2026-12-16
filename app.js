{
const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];
const tl=n=>"₺"+n.toLocaleString("tr-TR",{minimumFractionDigits:2,maximumFractionDigits:2});
const esc=s=>String(s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const I=(n,c="ic")=>`<svg class="${c}"><use href="#i-${n}"/></svg>`;
const store={get(k,d){try{const v=localStorage.getItem(k);return v?JSON.parse(v):d}catch(e){return d}},set(k,v){try{localStorage.setItem(k,JSON.stringify(v))}catch(e){}}};
$("#defs").insertAdjacentHTML("beforeend",carDefs());

/* ---------- data ---------- */
const ENG={Opel:["1.2 Benzin","1.4 Benzin","1.4 Turbo","1.6 Benzin","1.3 CDTI","1.6 CDTI"],Chevrolet:["1.2 Benzin","1.4 Benzin","1.6 Benzin","2.0 VCDi"],Volkswagen:["1.0 TSI","1.2 TSI","1.4 TSI","1.6 TDI","2.0 TDI"],Audi:["1.0 TFSI","1.4 TFSI","2.0 TFSI","1.6 TDI","2.0 TDI"],Skoda:["1.0 TSI","1.2 TSI","1.4 TSI","1.6 TDI","2.0 TDI"],Seat:["1.0 TSI","1.2 TSI","1.4 TSI","1.6 TDI"],Peugeot:["1.2 PureTech","1.4 Benzin","1.6 Benzin","1.6 HDi","1.5 BlueHDi"],"Citroën":["1.2 PureTech","1.4 Benzin","1.6 Benzin","1.6 HDi","1.5 BlueHDi"]};
const CARS={
 Opel:[["Astra G","1998–2004","sedan","silver"],["Astra H","2004–2010","hatch","blue"],["Astra J","2009–2015","hatch","white"],["Astra K","2015–2021","hatch","red"],["Corsa D","2006–2014","hatch","red"],["Corsa E","2014–2019","hatch","white"],["Corsa F","2019 →","hatch","yellow"],["Insignia","2008–2017","sedan","black"],["Vectra C","2002–2008","sedan","grey"],["Meriva","2010–2017","mpv","silver"],["Zafira","2005–2014","mpv","blue"],["Mokka","2012–2019","suv","beige"],["Combo","2011–2018","van","white"]],
 Chevrolet:[["Aveo","2006–2011","hatch","grey"],["Yeni Aveo","2011–2015","sedan","black"],["Cruze","2009–2016","sedan","wine"],["Kalos","2002–2008","hatch","red"],["Lacetti","2004–2009","sedan","silver"],["Rezzo","2004–2008","mpv","black"],["Spark","2010–2015","hatch","silver"],["Epica","2006–2011","sedan","silver"],["Captiva","2006–2018","suv","silver"],["Trax","2013–2019","suv","wine"],["Evanda","2002–2006","sedan","beige"],["Orlando","2011–2015","mpv","wine"]],
 Volkswagen:[["Polo","2009–2017","hatch","red"],["Golf 6","2008–2013","hatch","silver"],["Golf 7","2012–2020","hatch","white"],["Golf 8","2020 →","hatch","grey"],["Jetta","2011–2018","sedan","silver"],["Passat B6","2005–2010","sedan","black"],["Passat B7","2010–2014","sedan","grey"],["Passat B8","2014–2023","sedan","blue"],["Tiguan","2016 →","suv","white"],["T-Roc","2017 →","suv","yellow"],["Caddy","2010–2020","van","white"],["Transporter T6","2015 →","van","silver"]],
 Audi:[["A1","2010–2018","hatch","red"],["A3 Sportback","2012–2020","hatch","grey"],["A3 Sedan","2013–2020","sedan","white"],["A4 B8","2008–2015","sedan","black"],["A4 B9","2015 →","sedan","blue"],["A6 C7","2011–2018","sedan","grey"],["Q2","2016 →","suv","white"],["Q3","2011–2018","suv","silver"],["Q5","2008–2017","suv","black"]],
 Skoda:[["Fabia","2014–2021","hatch","red"],["Rapid","2012–2019","sedan","silver"],["Octavia III","2013–2020","sedan","white"],["Octavia IV","2020 →","sedan","grey"],["Superb","2015 →","sedan","black"],["Scala","2019 →","hatch","blue"],["Kamiq","2019 →","suv","silver"],["Karoq","2017 →","suv","green"],["Kodiaq","2016 →","suv","white"]],
 Seat:[["Ibiza","2008–2017","hatch","red"],["Yeni Ibiza","2017 →","hatch","white"],["Leon III","2012–2020","hatch","grey"],["Leon IV","2020 →","hatch","blue"],["Toledo","2012–2019","sedan","silver"],["Arona","2017 →","suv","red"],["Ateca","2016 →","suv","silver"]],
 Peugeot:[["206","1998–2012","hatch","silver"],["207","2006–2014","hatch","blue"],["208","2012–2019","hatch","red"],["301","2012–2021","sedan","silver"],["307","2001–2008","hatch","grey"],["308","2013–2021","hatch","blue"],["508","2011–2018","sedan","black"],["2008","2013–2019","suv","white"],["3008","2016 →","suv","grey"],["Partner","2008–2018","van","white"],["Rifter","2018 →","van","grey"]],
 "Citroën":[["C3","2009–2016","hatch","red"],["Yeni C3","2016 →","hatch","white"],["C4","2010–2018","hatch","grey"],["C-Elysée","2012–2021","sedan","silver"],["C4 Cactus","2014–2020","suv","beige"],["C5 Aircross","2018 →","suv","blue"],["Berlingo","2008–2018","van","white"],["Nemo","2008–2017","van","silver"]]};
const BR=Object.keys(CARS);
const brandOf=m=>BR.find(b=>CARS[b].some(x=>x[0]==m));
const yearsOf=(b,m)=>{const x=CARS[b]&&CARS[b].find(x=>x[0]==m);return x?x[1]:""};
const CATS=["Fren sistemi","Filtreler","Süspansiyon","Motor grubu","Triger ve kayış","Debriyaj","Elektrik","Aydınlatma","Kaporta","Yağ ve bakım"];
const SUB={"Fren sistemi":["Fren balatası","Fren diski","Kaliper","Fren hortumu"],"Filtreler":["Yağ filtresi","Hava filtresi","Polen filtresi","Yakıt filtresi"],"Süspansiyon":["Amortisör","Salıncak","Rotil","Z rot"],"Motor grubu":["Silindir kapak contası","Buji","Turbo","Motor takozu"],"Triger ve kayış":["Triger seti","Devirdaim","V kayışı"],"Debriyaj":["Debriyaj seti","Volan","Rulman"],"Elektrik":["Akü","Marş motoru","Şarj dinamosu"],"Aydınlatma":["Ön far","Stop lambası","Sis farı"],"Kaporta":["Tampon","Ayna","Çamurluk"],"Yağ ve bakım":["Motor yağı","Antifriz","Fren hidroliği"]};
const VAG7=["Golf 7","Passat B8","A3 Sportback","A3 Sedan","Octavia III","Leon III"];
const P=[
 {id:"p1",n:"Hava filtresi",c:"Filtreler",mk:"Mann-Filter",t:"Muadil",oem:"5Q0129620",eq:["C 27 009","LX 3500/1","F 026 400 432"],p:349.9,s:42,img:"p-filtre2",fit:VAG7,b:["Çok satan",""],sp:[["Uzunluk","272 mm"],["Genişlik","185 mm"],["Yükseklik","38 mm"],["Filtre tipi","Panel"]]},
 {id:"p2",n:"Yağ filtresi",c:"Filtreler",mk:"Bosch",t:"Muadil",oem:"03C115561H",eq:["F 026 407 006","W 712/93","OC 593/4"],p:199.9,o:249.9,s:120,img:"p-yagfiltre",fit:["Golf 6","Golf 7","Polo","Jetta","A1","A3 Sportback","Fabia","Rapid","Octavia III","Ibiza","Leon III","Toledo"],b:["İndirimli","d"],sp:[["Diş ölçüsü","3/4-16 UNF"],["Yükseklik","80 mm"],["Çap","76 mm"],["Filtre tipi","Vidalı"]]},
 {id:"p3",n:"Fren diski (ön, çift)",c:"Fren sistemi",mk:"Brembo",t:"Muadil",oem:"1K0615301AA",eq:["09.9145.11","DF4264","BG3890"],p:2299.9,s:18,img:"p-disk",fit:["Golf 6","Golf 7","Jetta","A3 Sportback","A3 Sedan","Octavia III","Leon III","Caddy"],b:["Popüler","p2"],sp:[["Çap","288 mm"],["Kalınlık","25 mm"],["Tip","Havalı"],["Bijon deliği","5"]]},
 {id:"p4",n:"Ön fren balatası",c:"Fren sistemi",mk:"TRW",t:"Muadil",oem:"1608520480",eq:["GDB1690","0 986 494 271"],p:899.9,s:34,img:"c-fren",fit:["308","3008","C4","Astra J","2008"],sp:[["Genişlik","155 mm"],["Kalınlık","19 mm"],["Aşınma sensörü","Yok"]]},
 {id:"p5",n:"Ön amortisör",c:"Süspansiyon",mk:"Sachs",t:"Orijinal",oem:"13414302",eq:["315 958","334 846"],p:1799.9,s:4,img:"p-amort",fit:["Astra J","Cruze","Orlando"],b:["Orijinal ayarında","o"],sp:[["Montaj tarafı","Ön, sağ / sol"],["Tip","Gazlı"],["Satış birimi","Adet"]]},
 {id:"p6",n:"Akü 12V 72Ah",c:"Elektrik",mk:"Varta",t:"Orijinal",oem:"572409068",eq:["E43","0 092 S40 070"],p:4390,s:25,img:"p-aku",all:true,b:["Yeni","n"],sp:[["Kapasite","72 Ah"],["Soğuk marş","680 A"],["Kutup","Sağ (+)"],["Ölçü","278×175×175 mm"]]},
 {id:"p7",n:"Motor yağı 5W-30, 4 L",c:"Yağ ve bakım",mk:"Castrol",t:"Orijinal",oem:"VW 504 00",eq:["MB 229.51","GM dexos2"],p:1449.9,o:1789.9,s:60,img:"p-yag",all:true,b:["İndirimli","d"],sp:[["Viskozite","5W-30"],["Hacim","4 litre"],["Onaylar","VW 504.00/507.00, GM dexos2"]]},
 {id:"p8",n:"Ön far, sağ",c:"Aydınlatma",mk:"Valeo",t:"Orijinal",oem:"9810379180",eq:["045 361"],p:5490,o:6290,s:2,img:"p-far",fit:["208"],b:["İndirimli","d"],sp:[["Taraf","Sağ"],["Ampul","H7 / H1"],["Motorlu ayar","Var"]]},
 {id:"p9",n:"Şarj dinamosu 90A",c:"Elektrik",mk:"Bosch",t:"Muadil",oem:"03L903023",eq:["0 124 325 171","TG9S081"],p:4790,o:5490,s:7,img:"p-sarj",fit:["Passat B7","Golf 6","Caddy"],b:["İndirimli","d"],sp:[["Akım","90 A"],["Gerilim","14 V"],["Kasnak","6 kanal"]]},
 {id:"p10",n:"Triger seti ve devirdaim",c:"Triger ve kayış",mk:"Contitech",t:"Muadil",oem:"04E198119A",eq:["CT1168WP3","KP15669XS"],p:4590,s:9,img:"c-motor",fit:["Golf 7","Octavia III","Leon III","A3 Sportback","Polo"],sp:[["İçerik","Kayış, gergi, avare, devirdaim"],["Diş sayısı","163"]]},
 {id:"p11",n:"Debriyaj seti (3 parça)",c:"Debriyaj",mk:"LuK",t:"Orijinal",oem:"55565389",eq:["624 3544 33"],p:5890,s:5,img:"c-sanziman",fit:["Astra J","Cruze","Mokka","Orlando"],sp:[["İçerik","Baskı, disk, rulman"],["Disk çapı","228 mm"]]},
 {id:"p12",n:"Salıncak (ön alt)",c:"Süspansiyon",mk:"Lemförder",t:"Muadil",oem:"3520.S3",eq:["36721 01","TC1477"],p:1799.9,s:14,img:"c-susp",fit:["207","208","C3","Yeni C3","2008"],b:["Yeni","n"],sp:[["Taraf","Sağ / sol"],["Rotil dahil","Evet"]]},
 {id:"p13",n:"Polen filtresi (karbonlu)",c:"Filtreler",mk:"Mahle",t:"Muadil",oem:"1K1819653B",eq:["LAK 181","CUK 2939"],p:289.9,s:70,img:"c-filtre",fit:["Golf 6","Golf 7","Passat B7","Passat B8","A3 Sportback","Octavia III","Leon III","Tiguan","Caddy"],sp:[["Tip","Aktif karbonlu"],["Ölçü","280×206×35 mm"]]},
 {id:"p14",n:"Yakıt filtresi",c:"Filtreler",mk:"Mann-Filter",t:"Muadil",oem:"9672320980",eq:["WK 939/14","KL 788"],p:549.9,s:28,img:"c-filtre",fit:["301","308","3008","C-Elysée","C4","Berlingo","Partner"],sp:[["Yakıt","Dizel"],["Bağlantı","Hızlı bağlantı"]]},
 {id:"p15",n:"Buji takımı (4 adet)",c:"Motor grubu",mk:"NGK",t:"Muadil",oem:"55565219",eq:["ZFR6FIX-11","FR7DPP33"],p:799.9,s:40,img:"c-motor",fit:["Astra J","Corsa D","Corsa E","Meriva","Mokka"],sp:[["Elektrot","İridyum"],["Adet","4"]]},
 {id:"p16",n:"Arka stop lambası, sol",c:"Aydınlatma",mk:"Hella",t:"Muadil",oem:"6R0945095",eq:["2SK 010 410-011"],p:2390,s:6,img:"c-far",fit:["Polo"],sp:[["Taraf","Sol"],["Kasa","Hatchback"]]},
 {id:"p17",n:"Ön tampon (astarlı)",c:"Kaporta",mk:"Febi Bilstein",t:"Muadil",oem:"13368658",eq:[],p:3290,s:3,img:"c-kaporta",fit:["Astra J"],sp:[["Yüzey","Astarlı, boyaya hazır"],["Sis farı yuvası","Var"]]},
 {id:"p18",n:"Antifriz G13, 5 L",c:"Yağ ve bakım",mk:"Febi Bilstein",t:"Muadil",oem:"G 013 A8J M1",eq:["TL 774 J"],p:649.9,o:749.9,s:55,img:"c-bakim",all:true,b:["İndirimli","d"],sp:[["Renk","Mor"],["Hacim","5 litre"],["Karışım","Konsantre"]]},
 {id:"p19",n:"Silindir kapak contası",c:"Motor grubu",mk:"Elring",t:"Muadil",oem:"9655400380",eq:["268.270","61-35455-00"],p:1890,s:11,img:"c-motor",fit:["206","207","301","C3","C-Elysée","Partner","Berlingo"],sp:[["Kalınlık","1.25 mm"],["Malzeme","Çok katmanlı çelik"]]},
 {id:"p20",n:"Ön fren balatası",c:"Fren sistemi",mk:"Bosch",t:"Muadil",oem:"1K0698151",eq:["0 986 494 524","GDB1550"],p:1150,s:46,img:"c-fren",fit:["Golf 6","Golf 7","Jetta","A3 Sportback","Octavia III","Leon III","Caddy"],sp:[["Genişlik","156 mm"],["Kalınlık","19.5 mm"],["Aşınma sensörü","Yok"]]},
 {id:"p21",n:"Rotil",c:"Süspansiyon",mk:"Lemförder",t:"Muadil",oem:"13319499",eq:["37208 01","JBJ1072"],p:690,s:22,img:"c-susp",fit:["Cruze","Aveo","Yeni Aveo","Trax","Orlando"],sp:[["Taraf","Sağ / sol"],["Konik ölçü","18 mm"]]},
 {id:"p22",n:"Marş motoru",c:"Elektrik",mk:"Valeo",t:"Muadil",oem:"02Z911023F",eq:["438170","0 001 123 012"],p:3990,s:0,img:"c-elek",fit:["Golf 6","Polo","Fabia","Ibiza"],sp:[["Güç","1.1 kW"],["Diş sayısı","10"]]},
 {id:"p23",n:"V kayışı 6PK1070",c:"Triger ve kayış",mk:"Gates",t:"Muadil",oem:"6PK1070",eq:["6PK1070","6 PK 1070"],p:389.9,s:80,img:"c-motor",fit:["Corsa D","Astra H","Combo","Meriva"],sp:[["Kanal","6"],["Uzunluk","1070 mm"]]},
 {id:"p24",n:"Arka amortisör",c:"Süspansiyon",mk:"Sachs",t:"Orijinal",oem:"5Q0513025",eq:["317 571","557 909"],p:1590,s:16,img:"p-amort",fit:["Golf 7","A3 Sportback","Octavia III","Leon III"],sp:[["Montaj tarafı","Arka, sağ / sol"],["Tip","Gazlı"]]}];
/* ÖRNEK VERİ: parçanın uyduğu motorlar. Listede olmayan ürünler o modelin bütün motorlarına uyar sayılır. Gerçek liste firmadan gelecek. */
const ENGINES={p1:["1.6 TDI","2.0 TDI"],p2:["1.2 TSI","1.4 TSI","1.4 TFSI"],p9:["1.6 TDI","2.0 TDI"],p10:["1.0 TSI","1.2 TSI","1.4 TSI","1.0 TFSI","1.4 TFSI"],p11:["1.4 Turbo","1.6 Benzin"],p14:["1.6 HDi","1.5 BlueHDi"],p15:["1.2 Benzin","1.4 Benzin","1.4 Turbo","1.6 Benzin"],p19:["1.6 HDi"],p22:["1.2 TSI","1.4 TSI"],p23:["1.2 Benzin","1.4 Benzin"]};
/* her ürünün menüdeki alt kategorisi */
const SUBOF={"p1":["Hava filtresi"],"p2":["Yağ filtresi"],"p3":["Fren diski"],"p4":["Fren balatası"],"p5":["Amortisör"],"p6":["Akü"],"p7":["Motor yağı"],"p8":["Ön far"],"p9":["Şarj dinamosu"],"p10":["Triger seti","Devirdaim"],"p11":["Debriyaj seti"],"p12":["Salıncak"],"p13":["Polen filtresi"],"p14":["Yakıt filtresi"],"p15":["Buji"],"p16":["Stop lambası"],"p17":["Tampon"],"p18":["Antifriz"],"p19":["Silindir kapak contası"],"p20":["Fren balatası"],"p21":["Rotil"],"p22":["Marş motoru"],"p23":["V kayışı"],"p24":["Amortisör"]};
P.forEach(p=>{p.en=ENGINES[p.id];p.sub=SUBOF[p.id]||[]});
const byId=id=>P.find(p=>p.id==id);
const HOME={c:["p1","p2","p3","p5","p6"],k:["p2","p7","p8","p9","p18"]};

/* ---------- state ---------- */
let car=store.get("bma-car",null);if(car&&!CARS[car.brand])car=null;
const maxQ=id=>Math.min(byId(id).s,99);
let cart=store.get("bma-cart",[]).filter(x=>byId(x.id)&&maxQ(x.id)>0).map(x=>({id:x.id,q:Math.max(1,Math.min(x.q,maxQ(x.id)))}));
const fav=new Set(store.get("bma-fav",[]).filter(byId));
const F={cats:new Set(),mks:new Set(),types:new Set(),min:"",max:"",stock:false,deal:false,sub:"",fit:true,q:"",sort:"rec"};
const resetF=()=>{F.cats.clear();F.mks.clear();F.types.clear();F.min=F.max=F.q=F.sub="";F.stock=F.deal=false;F.fit=!!car;F.sort="rec";$("#q").value=""};
const saveCart=()=>{store.set("bma-cart",cart);hdr()};
const saveFav=()=>{store.set("bma-fav",[...fav]);hdr()};
const fits=p=>!car?null:(p.all||((p.fit||[]).includes(car.model)&&(!p.en||p.en.includes(car.eng))));
const hdr=()=>{const n=cart.reduce((a,x)=>a+x.q,0);$("#cN").hidden=!n;$("#cN").textContent=n;$("#cT").textContent=n+" ürün";$("#fN").hidden=!fav.size;$("#fN").textContent=fav.size};

const t=$("#toast");let tm;
const toast=m=>{t.textContent=m;t.classList.add("on");clearTimeout(tm);tm=setTimeout(()=>t.classList.remove("on"),2800)};
/* stoktan fazlasını eklemez; hiç eklenemediyse false döner */
const addCart=(id,q=1)=>{const x=cart.find(x=>x.id==id),p=byId(id),had=x?x.q:0,n=Math.min(q,maxQ(id)-had);
 if(n<=0){toast(`Stokta ${p.s} adet var, hepsi sepetinde.`);return false}
 x?x.q+=n:cart.push({id,q:n});saveCart();toast(n<q?`Stokta ${p.s} adet var, sepete ${n} adet eklendi.`:`${p.n} sepete eklendi`);return true};

/* ---------- shared bits ---------- */
const stockTxt=s=>s==0?['o',"Stokta yok"]:s<5?['l',`Son ${s} adet`]:['',"Stokta"];
const fitLine=p=>{const f=fits(p);return f===null?`<span class="fit">${esc(p.all?"Çoğu binek araca uyar":fitText(p))}</span>`:f?`<span class="fit y">${I("check")}${esc(car.brand+" "+car.model)} aracına uyar</span>`:`<span class="fit n">${I("x")}${esc(car.model+" "+car.eng)} aracına uymaz</span>`};
const fitText=p=>{const by={};(p.fit||[]).forEach(m=>{const b=brandOf(m);(by[b]=by[b]||[]).push(m)});return Object.entries(by).map(([b,ms])=>`${b} ${ms.slice(0,3).join(", ")}${ms.length>3?"…":""}`).join("; ")};
const card=p=>{const st=stockTxt(p.s);return `<article class="p"><div class="pi">${p.b?`<span class="bdg ${p.b[1]}">${p.b[0]}</span>`:""}<button class="fav${fav.has(p.id)?" on":""}" data-f="${p.id}" aria-label="Favorilere ekle" aria-pressed="${fav.has(p.id)}">${I("heart")}</button><a class="lk" href="#urun-${p.id}" tabindex="-1" style="display:contents"><img src="img/${p.img}.webp" alt="${esc(p.n)}" width="210" height="114" loading="lazy"></a></div>
 <div class="pb"><span class="mk2">${esc(p.mk)}</span><a class="lk" href="#urun-${p.id}"><h3>${esc(p.n)}</h3></a><span class="oem">OEM ${esc(p.oem)}</span>${fitLine(p)}<span class="st2 ${st[0]}">${st[1]}</span>
 <div class="pr"><strong>${tl(p.p)}</strong>${p.o?`<s>${tl(p.o)}</s><em>−%${Math.round((1-p.p/p.o)*100)}</em>`:""}</div>
 <button class="btn add" data-a="${p.id}" ${p.s==0?"disabled":""}>${p.s==0?"Stokta yok":I("cart")+"Sepete ekle"}</button></div></article>`};
const crumb=a=>`<nav class="crumb" aria-label="Konum"><a href="#ana-sayfa">Ana sayfa</a>${a.map(x=>`<span class="sep">/</span>${x[1]?`<a href="${x[1]}">${esc(x[0])}</a>`:`<span>${esc(x[0])}</span>`}`).join("")}</nav>`;
const carSmall=()=>{if(!car)return"";const m=CARS[car.brand].find(x=>x[0]==car.model);return m?carSVG(m[2],m[3]):""};

/* ---------- home ---------- */
/* kategori kutuları; triger için elde fotoğraf olmadığından çizim kullanılır */
const CATIMG={"Fren sistemi":"c-fren","Filtreler":"c-filtre","Süspansiyon":"c-susp","Motor grubu":"c-motor","Debriyaj":"c-sanziman","Elektrik":"c-elek","Aydınlatma":"c-far","Kaporta":"c-kaporta","Yağ ve bakım":"c-bakim"};
const BELT=`<svg class="belt" viewBox="0 0 150 100" aria-hidden="true"><defs><radialGradient id="bp" cx=".35" cy=".3"><stop offset="0" stop-color="#f2f4f5"/><stop offset=".55" stop-color="#a8b0b6"/><stop offset="1" stop-color="#5d666d"/></radialGradient></defs><path id="bt" d="M41 17A31 31 0 1 0 48 78L112 91A20 20 0 0 0 118 51Z" fill="none" stroke="#1a2026" stroke-width="9" stroke-linejoin="round"/><path d="M41 17A31 31 0 1 0 48 78L112 91A20 20 0 0 0 118 51Z" fill="none" stroke="#4b555d" stroke-width="3" stroke-dasharray="2.4 2.6"/><circle cx="41" cy="48" r="26" fill="url(#bp)" stroke="#59636a"/><circle cx="41" cy="48" r="17" fill="none" stroke="#6a747b" stroke-width="5" stroke-dasharray="11 6.8"/><circle cx="41" cy="48" r="6" fill="#3a444c"/><circle cx="115" cy="71" r="15" fill="url(#bp)" stroke="#59636a"/><circle cx="115" cy="71" r="5" fill="#3a444c"/></svg>`;
$("#cats").innerHTML=CATS.map(c=>`<a class="cat" href="#parcalar" data-cat="${c}"><span class="cp">${CATIMG[c]?`<img src="img/${CATIMG[c]}.webp" alt="" width="136" height="84">`:BELT}</span><b>${c}</b><small>${SUB[c].slice(0,3).join(", ")}</small></a>`).join("");

$("#brandNav").innerHTML=BR.map(b=>`<button class="bl" data-nb="${b}">${b}</button>`).join("");
let wallB=car?car.brand:BR[0];
const drawWall=()=>{const list=CARS[wallB];
 $("#btabs").innerHTML=BR.map(b=>`<button aria-pressed="${b==wallB}" class="${b==wallB?"on":""}" data-wb="${b}">${b}</button>`).join("");
 $("#wName").textContent=wallB;$("#wCount").textContent=list.length+" model";
 $("#models").innerHTML=list.map((m,i)=>`<button class="mdl${car&&car.brand==wallB&&car.model==m[0]?" on":""}" style="--i:${i}" data-mb="${wallB}" data-mm="${esc(m[0])}">${carSVG(m[2],m[3])}<b>${esc(m[0])}</b><small>${m[1]}</small></button>`).join("");drawStage()};
const drawStage=(mm)=>{const st=$("#stage");if(!st)return;const list=CARS[wallB];const pick=mm||(sB.value==wallB&&sM.value)||(car&&car.brand==wallB&&car.model)||list[0][0];const m=list.find(x=>x[0]==pick)||list[0];
 st.innerHTML=`<div class="sr-car" key="${esc(m[0])}">${carSVG(m[2],m[3])}</div><div class="sr-name"><b>${esc(wallB)} ${esc(m[0])}</b><span>${m[1]}</span></div>`};
const sB=$("#sB"),sM=$("#sM"),sE=$("#sE"),go=$("#goBtn");
const opts=(el,a,ph)=>{el.innerHTML=`<option value="">${ph}</option>`+a.map(v=>`<option value="${esc(v[0])}">${esc(v[1])}</option>`).join("");el.disabled=!a.length};
const step=()=>{const n=!sB.value?0:!sM.value?1:!sE.value?2:3;$$(".st").forEach((s,i)=>{s.classList.toggle("now",i==n);s.classList.toggle("done",i<n)});go.disabled=n<3;$("#goT").textContent=["Önce marka seçin","Şimdi modeli seçin","Son olarak motoru seçin","Uyumlu parçaları göster"][n]};
const setBrand=b=>{sB.value=b;opts(sM,b?CARS[b].map(m=>[m[0],`${m[0]} (${m[1]})`]):[],"Model seçin");opts(sE,[],"Motor seçin");step()};
const setModel=m=>{sM.value=m;opts(sE,m?ENG[sB.value].map(e=>[e,e]):[],"Motor seçin");step()};
opts(sB,BR.map(b=>[b,b]),"Marka seçin");setBrand("");sB.disabled=false;
sB.onchange=()=>{setBrand(sB.value);if(sB.value){wallB=sB.value;drawWall();sM.focus()}};
sM.onchange=()=>{setModel(sM.value);drawStage();if(sM.value)sE.focus()};sE.onchange=step;
const setCar=c=>{car=c;store.set("bma-car",c);F.fit=!!c;
 $("#mycarT").textContent=c?`${c.brand} ${c.model} (${yearsOf(c.brand,c.model)}) · ${c.eng}`:"";$("#mycar").classList.toggle("on",!!c);drawWall();drawHome()};
const clearCar=()=>{setCar(null);setBrand("");store.set("bma-car",null)};
go.onclick=()=>{if(go.disabled)return;setCar({brand:sB.value,model:sM.value,eng:sE.value});resetF();location.hash="parcalar"};
$("#vinBtn").onclick=()=>{const v=$("#vinIn").value.trim();if(v.length!=17){toast("Şasi numarası 17 haneli olmalı. Ruhsatın E satırına bakın.");$("#vinIn").focus();return}setCar({brand:"Volkswagen",model:"Golf 7",eng:"1.6 TDI"});setBrand("Volkswagen");setModel("Golf 7");sE.value="1.6 TDI";step();resetF();toast("Örnek sorgu: Volkswagen Golf 7 1.6 TDI bulundu.");location.hash="parcalar"};
$("#clr").onclick=()=>{clearCar();sB.focus()};
$$(".tabs button").forEach(b=>b.onclick=()=>{$$(".tabs button").forEach(x=>{x.classList.toggle("on",x==b);x.setAttribute("aria-selected",x==b);x.tabIndex=x==b?0:-1});["arac","oem","vin"].forEach(k=>$("#p-"+k).hidden=k!=b.dataset.p)});
$("#p-oem .go").classList.remove("demo");
$("#p-oem .go").onclick=()=>{const v=$("#oemIn").value.trim();if(!v){toast("Bir OEM ya da parça numarası yazın.");$("#oemIn").focus();return}resetF();F.q=v;location.hash="parcalar";route()};
$("#btabs").addEventListener("click",e=>{const b=e.target.closest("[data-wb]");if(!b)return;wallB=b.dataset.wb;drawWall();$(`[data-wb="${wallB}"]`).focus({preventScroll:true})});
$("#models").addEventListener("mouseover",e=>{const b=e.target.closest("[data-mm]");if(b)drawStage(b.dataset.mm)});
$("#models").addEventListener("mouseleave",()=>drawStage());
$("#models").addEventListener("click",e=>{const b=e.target.closest("[data-mm]");if(!b)return;$$(".mdl").forEach(x=>x.classList.toggle("on",x==b));drawStage(b.dataset.mm);$$(".tabs button")[0].click();setBrand(b.dataset.mb);setModel(b.dataset.mm);$("#finder").scrollIntoView({behavior:"smooth",block:"center"});setTimeout(()=>sE.focus({preventScroll:true}),450);toast(`${b.dataset.mb} ${b.dataset.mm} seçildi. Şimdi motoru seçin.`)});
let grp="c";
const drawHome=()=>{$("#prods").innerHTML=HOME[grp].map(id=>card(byId(id))).join("")};
$("#ptabs").onclick=e=>{const b=e.target.closest("button");if(!b)return;grp=b.dataset.g;$$("#ptabs button").forEach(x=>{x.classList.toggle("on",x==b);x.setAttribute("aria-pressed",x==b)});drawHome()};

/* ---------- listing ---------- */
const filtered=()=>{let L=P.filter(p=>{
 if(F.q){const q=F.q.toLocaleLowerCase("tr").replace(/\s/g,"");const hay=[p.n,p.oem,p.mk,p.c,...(p.eq||[])].join("|").toLocaleLowerCase("tr").replace(/\s/g,"");if(!hay.includes(q))return false}
 if(F.sub&&!p.sub.includes(F.sub))return false;if(F.deal&&!p.o)return false;if(F.cats.size&&!F.cats.has(p.c))return false;if(F.mks.size&&!F.mks.has(p.mk))return false;if(F.types.size&&!F.types.has(p.t))return false;
 if(F.min!==""&&p.p<+F.min)return false;if(F.max!==""&&p.p>+F.max)return false;if(F.stock&&p.s==0)return false;if(car&&F.fit&&!fits(p))return false;return true});
 const s={rec:(a,b)=>(b.b?1:0)-(a.b?1:0),asc:(a,b)=>a.p-b.p,desc:(a,b)=>b.p-a.p,disc:(a,b)=>((b.o?1-b.p/b.o:0)-(a.o?1-a.p/a.o:0))}[F.sort];return L.sort(s)};
const countBy=(key,val)=>P.filter(p=>p[key]==val&&(!car||!F.fit||fits(p))).length;
const viewList=()=>{
 const mks=[...new Set(P.map(p=>p.mk))].sort((a,b)=>a.localeCompare(b,"tr"));
 const chk=(grp,v,key)=>`<label class="chk"><input type="checkbox" data-fg="${grp}" value="${esc(v)}" ${F[grp].has(v)?"checked":""}>${esc(v)}<em>${countBy(key,v)}</em></label>`;
 const title=F.q?`“${esc(F.q)}” için sonuçlar`:F.sub?esc(F.sub):F.deal?"İndirimdeki parçalar":F.cats.size==1?esc([...F.cats][0]):car?`${esc(car.brand+" "+car.model)} yedek parçaları`:"Tüm yedek parçalar";
 return `<div class="wrap pg">${crumb([["Yedek parçalar"]])}
 <div class="ptitle"><div><h1>${title}</h1><p>Orijinal ve muadil parçalar, OEM numarasıyla eşleştirilmiş.</p></div></div>
 ${car?`<div class="carbar"><div class="cv">${carSmall()}</div><div><b>${esc(car.brand+" "+car.model)}</b><span>${yearsOf(car.brand,car.model)} · ${esc(car.eng)}</span></div><div class="sp"><a class="btn" href="#ana-sayfa" data-goto="finder">Aracı değiştir</a></div></div>`
 :`<div class="carbar none"><div><b>Aracını seçmedin</b><span>Seçersen sadece aracına uyan parçalar listelenir.</span></div><div class="sp"><a class="btn" href="#ana-sayfa" data-goto="finder">${I("car")}Araç seç</a></div></div>`}
 <div class="lay">
  <aside class="flt" id="flt" aria-label="Filtreler">
   <div class="fh"><h2>Filtreler</h2><button class="rm" id="fClose" aria-label="Kapat">${I("x")}</button></div>
   ${car?`<div class="fg2"><label class="tgl">Sadece aracıma uyanlar<input type="checkbox" id="fFit" ${F.fit?"checked":""}></label></div>`:""}
   <div class="fg2"><label class="tgl">Sadece stoktakiler<input type="checkbox" id="fStock" ${F.stock?"checked":""}></label><label class="tgl">Sadece indirimdekiler<input type="checkbox" id="fDeal" ${F.deal?"checked":""}></label></div>
   <div class="fg2"><h2>Kategori</h2>${CATS.map(c=>chk("cats",c,"c")).join("")}</div>
   <div class="fg2"><h2>Parça tipi</h2>${["Orijinal","Muadil"].map(c=>chk("types",c,"t")).join("")}</div>
   <div class="fg2"><h2>Fiyat aralığı (₺)</h2><div class="prg"><input inputmode="numeric" id="fMin" placeholder="En az" value="${esc(F.min)}" aria-label="En az fiyat"><span>–</span><input inputmode="numeric" id="fMax" placeholder="En çok" value="${esc(F.max)}" aria-label="En çok fiyat"></div></div>
   <div class="fg2"><h2>Üretici</h2>${mks.map(c=>chk("mks",c,"mk")).join("")}</div>
   <div class="fapply"><button class="btn" id="fApply" style="width:100%;height:48px">Sonuçları göster</button></div>
  </aside>
  <section><div class="tool"><button class="ghost fbtn" id="fOpen">${I("filter")}Filtrele</button><span class="cnt2" id="rc"></span>
   <select class="sel" id="fSort" aria-label="Sıralama"><option value="rec">Önerilen sıralama</option><option value="asc">Fiyat: düşükten yükseğe</option><option value="desc">Fiyat: yüksekten düşüğe</option><option value="disc">En çok indirim</option></select></div>
   <div class="chips" id="chips"></div><div class="grid" id="res"></div></section>
 </div></div>`};
const drawRes=()=>{const L=filtered();$("#rc").innerHTML=`<b>${L.length}</b> ürün bulundu`;
 const ch=[];if(F.q)ch.push(["q","",`Arama: ${F.q}`]);["cats","types","mks"].forEach(g=>F[g].forEach(v=>ch.push([g,v,v])));if(F.min!=="")ch.push(["min","",`En az ₺${F.min}`]);if(F.max!=="")ch.push(["max","",`En çok ₺${F.max}`]);if(F.stock)ch.push(["stock","","Stoktakiler"]);if(F.deal)ch.push(["deal","","İndirimdekiler"]);if(F.sub)ch.push(["sub","",F.sub]);
 $("#chips").innerHTML=ch.map(c=>`<button data-rc="${c[0]}" data-rv="${esc(c[1])}">${esc(c[2])}${I("x")}</button>`).join("")+(ch.length>1?`<button class="lnk" data-rc="all" style="border:0;background:none">Tümünü temizle</button>`:"");
 const noSub=F.sub&&!P.some(p=>p.sub.includes(F.sub));
 $("#res").innerHTML=L.length?L.map(card).join(""):noSub?`<div class="empty" style="grid-column:1/-1">${I("search","big")}<h2>Bu bölümde henüz ürün yok</h2><p>Sunum sürümünde ${esc(F.sub)} için örnek ürün eklenmedi.</p><button class="btn" data-rc="sub">Bütün kategoriyi göster</button></div>`:`<div class="empty" style="grid-column:1/-1">${I("search","big")}<h2>Bu filtrelerle parça bulunamadı</h2><p>${car&&F.fit?`${esc(car.brand+" "+car.model)} için bu kriterlere uyan parça yok. Filtreleri gevşetin ya da "Sadece aracıma uyanlar" seçeneğini kapatın.`:"Filtreleri azaltmayı ya da farklı bir arama yapmayı deneyin."}</p><button class="btn" data-rc="all">Filtreleri temizle</button></div>`};
const bindList=()=>{$("#fSort").value=F.sort;drawRes();
 const fl=$("#flt"),ov=$("#ov");const open=v=>{fl.classList.toggle("open",v);ov.classList.toggle("on",v)};
 const shut=()=>{open(false);$("#fOpen").focus()};$("#fOpen").onclick=()=>{open(true);$("#fClose").focus()};$("#fClose").onclick=shut;$("#fApply").onclick=shut;ov.onclick=()=>open(false);
 fl.addEventListener("change",e=>{const x=e.target;if(x.dataset.fg){x.checked?F[x.dataset.fg].add(x.value):F[x.dataset.fg].delete(x.value);if(x.dataset.fg=="cats"&&F.sub){F.sub="";render();return}}else if(x.id=="fFit")F.fit=x.checked;else if(x.id=="fStock")F.stock=x.checked;else if(x.id=="fDeal")F.deal=x.checked;drawRes()});
 const num=v=>v.replace(/[^\d]/g,"");["fMin","fMax"].forEach(id=>$("#"+id).addEventListener("input",e=>{e.target.value=num(e.target.value);F[id=="fMin"?"min":"max"]=e.target.value;drawRes()}));
 $("#fSort").onchange=e=>{F.sort=e.target.value;drawRes()};
 $(".lay").addEventListener("click",e=>{const r=e.target.closest("[data-rc]");if(!r)return;const k=r.dataset.rc,v=r.dataset.rv;
  if(k=="all"){resetF();render();return}
  if(k=="q"){F.q="";$("#q").value=""}else if(k=="sub")F.sub="";else if(k=="deal")F.deal=false;else if(k=="min")F.min="";else if(k=="max")F.max="";else if(k=="stock")F.stock=false;else{F[k].delete(v);if(k=="cats")F.sub=""}
  if(k=="q"||k=="sub"||k=="deal"||k=="cats"){render();return}$$(`#flt input[data-fg="${k}"]`).forEach(i=>{if(i.value==v)i.checked=false});if(k=="min")$("#fMin").value="";if(k=="max")$("#fMax").value="";if(k=="stock")$("#fStock").checked=false;drawRes()})};

/* ---------- product ---------- */
let qty=1,ptab="fit";
/* seçili araca uyan diğer parçalar: stoktakiler ve farklı kategoriler önde */
const carParts=p=>{const seen=new Set([p.c]),a=[],b=[];P.filter(x=>x.id!=p.id&&fits(x)).sort((x,y)=>(y.s>0)-(x.s>0)).forEach(x=>{if(seen.has(x.c))b.push(x);else{seen.add(x.c);a.push(x)}});return [...a,...b].slice(0,5)};
const viewProduct=p=>{const st=stockTxt(p.s),f=fits(p);qty=1;ptab="fit";
 const sim=car?carParts(p):P.filter(x=>x.c==p.c&&x.id!=p.id).slice(0,4);
 const fitBox=f===null?`<div class="fitbox q">${I("car")}<span><b>Aracınıza uyuyor mu?</b>Aracınızı seçin, hemen kontrol edelim.</span><a href="#ana-sayfa" data-goto="finder">Araç seç</a></div>`
  :f?`<div class="fitbox y">${I("check")}<span><b>${esc(car.brand+" "+car.model)} aracınıza uygun</b>${esc(car.eng)} · ${yearsOf(car.brand,car.model)}</span></div>`
  :`<div class="fitbox n">${I("alert")}<span><b>${esc(car.brand+" "+car.model+" "+car.eng)} aracınıza uygun değil</b>Uyumlu araçlar listesine bakın ya da benzer parçalara geçin.</span><a href="#parcalar" data-cat="${esc(p.c)}">Uyanları göster</a></div>`;
 return `<div class="wrap pg">${crumb([["Yedek parçalar","#parcalar"],[p.c,"#parcalar",p.c],[p.n]]).replace(`href="#parcalar">${esc(p.c)}`,`href="#parcalar" data-cat="${esc(p.c)}">${esc(p.c)}`)}
 <div class="pd"><div class="gal">${p.b?`<span class="bdg ${p.b[1]}">${p.b[0]}</span>`:""}<img src="img/${p.img}.webp" alt="${esc(p.n)}"></div>
  <div class="buy"><span class="mk">${esc(p.mk.toLocaleUpperCase("en"))}</span><h1>${esc(p.n)}</h1>
   <div class="meta"><span class="oem">OEM ${esc(p.oem)}</span><span class="typ ${p.t=="Muadil"?"m":""}">${p.t}</span><span class="st2 ${st[0]}">${st[1]}</span></div>
   ${fitBox}
   <div class="bigp"><strong>${tl(p.p)}</strong>${p.o?`<s>${tl(p.o)}</s><em>−%${Math.round((1-p.p/p.o)*100)}</em>`:""}</div><p class="kdv">KDV dahil fiyat</p>
   <div class="brow"><div class="qty"><button id="qm" aria-label="Azalt" disabled>−</button><input id="qv" value="1" inputmode="numeric" aria-label="Adet"><button id="qp" aria-label="Artır" ${p.s<2?"disabled":""}>+</button></div>
    <button class="btn big" id="buy" ${p.s==0?"disabled":""}>${p.s==0?"Stokta yok":I("cart")+"Sepete ekle"}</button>
    <button class="favb${fav.has(p.id)?" on":""}" data-f="${p.id}" aria-label="Favorilere ekle" aria-pressed="${fav.has(p.id)}">${I("heart")}</button></div>
   <div class="perks"><div>${I("truck")}<span><b>Saat 14:00'e kadar verilen siparişler</b> aynı gün kargoda</span></div><div>${I("return")}<span><b>14 gün içinde iade</b>, takılmamış ve kutusu açılmamış parçada</span></div><div>${I("shield")}<span><b>Faturalı ve garantili</b> ürün</span></div></div>
  </div></div>
 <div class="dt"><div class="dtabs" role="tablist" aria-label="Ürün bilgileri"><button class="on" role="tab" id="dt-fit" aria-controls="dp" aria-selected="true" data-pt="fit">Uyumlu araçlar</button><button role="tab" id="dt-eq" aria-controls="dp" aria-selected="false" tabindex="-1" data-pt="eq">Muadil kodlar</button><button role="tab" id="dt-sp" aria-controls="dp" aria-selected="false" tabindex="-1" data-pt="sp">Teknik özellikler</button></div><div class="dpane" id="dp" role="tabpanel" aria-labelledby="dt-fit"></div></div>
 ${sim.length?`<div class="sh" style="margin-top:clamp(32px,4vw,48px)"><div><h2>${car?`${esc(car.brand+" "+car.model)} aracına uyan diğer parçalar`:"Aynı kategoride"}</h2></div><a class="ghost" href="#parcalar"${car?"":` data-cat="${esc(p.c)}"`}>Tümünü gör${I("right")}</a></div><div class="${car?"prods":"grid"}">${sim.map(card).join("")}</div>`:""}</div>`};
const drawDP=p=>{let h;
 if(ptab=="fit"){h=p.all?`<p style="margin:0">Bu ürün çoğu binek araçla uyumludur. Emin olmak için ürün özelliklerini aracınızın kullanım kılavuzuyla karşılaştırın ya da bize danışın.</p>`
  :`<div class="scroll"><table class="tbl"><thead><tr><th>Marka</th><th>Model</th><th>Üretim yılı</th><th>Motor</th></tr></thead><tbody>${p.fit.map(m=>{const b=brandOf(m),me=car&&car.model==m&&fits(p);return `<tr class="${me?"me":""}"><td>${b}</td><td>${esc(m)}${me?" · sizin aracınız":""}</td><td class="nw">${yearsOf(b,m)}</td><td class="eng">${p.en?ENG[b].filter(e=>p.en.includes(e)).map(e=>`<span>${esc(e)}</span>`).join(", "):"Tüm motorlar"}</td></tr>`}).join("")}</tbody></table></div><p class="note">Sunum sürümü: model ve motor eşleşmeleri örnektir.</p>`}
 else if(ptab=="eq"){h=p.eq.length?`<div class="scroll"><table class="tbl"><thead><tr><th>Kod</th><th>Tür</th></tr></thead><tbody><tr><td class="mono">${esc(p.oem)}</td><td>Orijinal (OEM)</td></tr>${p.eq.map(c=>`<tr><td class="mono">${esc(c)}</td><td>Muadil üretici kodu</td></tr>`).join("")}</tbody></table></div>`:`<p style="margin:0;color:var(--mute)">Bu parça için kayıtlı muadil kod yok.</p>`}
 else h=`<div class="scroll"><table class="tbl"><tbody><tr><td>Üretici</td><td>${esc(p.mk)}</td></tr><tr><td>Parça tipi</td><td>${p.t}</td></tr><tr><td>Kategori</td><td>${esc(p.c)}</td></tr>${p.sp.map(s=>`<tr><td>${esc(s[0])}</td><td>${esc(s[1])}</td></tr>`).join("")}</tbody></table></div>`;
 $("#dp").innerHTML=h};
const bindProduct=p=>{drawDP(p);
 $(".dtabs").onclick=e=>{const b=e.target.closest("[data-pt]");if(!b)return;ptab=b.dataset.pt;$$(".dtabs button").forEach(x=>{x.classList.toggle("on",x==b);x.setAttribute("aria-selected",x==b);x.tabIndex=x==b?0:-1});$("#dp").setAttribute("aria-labelledby",b.id);drawDP(p)};
 const max=Math.max(1,Math.min(p.s,99)),q=$("#qv");const setQ=v=>{qty=Math.max(1,Math.min(max,v||1));q.value=qty;$("#qm").disabled=qty<=1;$("#qp").disabled=qty>=max};
 $("#qm").onclick=()=>setQ(qty-1);$("#qp").onclick=()=>setQ(qty+1);q.onchange=()=>setQ(parseInt(q.value,10));
 $("#buy").onclick=()=>{if(p.s==0||!addCart(p.id,qty))return;const b=$("#buy");b.classList.add("done");b.innerHTML=I("check")+"Sepete eklendi";setTimeout(()=>{b.classList.remove("done");b.innerHTML=I("cart")+"Sepete ekle"},1500)}};

/* ---------- cart ---------- */
const SHIP=89.9,FREE=1500;
const coupon={code:""};
const viewCart=()=>{
 if(!cart.length)return `<div class="wrap pg">${crumb([["Sepetim"]])}<div class="empty">${I("cart","big")}<h2>Sepetin boş</h2><p>Aracını seç, uyumlu parçaları bul ve sepete ekle.</p><a class="btn" href="#parcalar">Parçalara göz at</a></div></div>`;
 return `<div class="wrap pg">${crumb([["Sepetim"]])}<div class="ptitle"><div><h1>Sepetim</h1><p id="cSub"></p></div></div>
 <div class="cart"><div class="clist" id="clist"></div><aside class="sumc" id="sum"></aside></div></div>`};
const drawCart=()=>{if(!cart.length){render();return}
 $("#clist").innerHTML=cart.map(x=>{const p=byId(x.id);return `<div class="ci"><a class="th" href="#urun-${p.id}"><img src="img/${p.img}.webp" alt=""></a><div><h2><a href="#urun-${p.id}">${esc(p.n)}</a></h2><span class="oem">OEM ${esc(p.oem)}</span>${car?`<div style="margin-top:6px">${fitLine(p)}</div>`:""}</div>
 <div class="qty s"><button data-cq="${p.id}" data-d="-1" aria-label="Azalt" ${x.q<=1?"disabled":""}>−</button><input value="${x.q}" readonly aria-label="Adet"><button data-cq="${p.id}" data-d="1" aria-label="Artır" ${x.q>=p.s?"disabled":""}>+</button></div>
 <span class="lt">${tl(p.p*x.q)}</span><button class="rm" data-cr="${p.id}" aria-label="Sepetten çıkar">${I("trash")}</button></div>`}).join("");
 const n=cart.reduce((a,x)=>a+x.q,0),sub=cart.reduce((a,x)=>a+byId(x.id).p*x.q,0),save=cart.reduce((a,x)=>{const p=byId(x.id);return a+(p.o?(p.o-p.p)*x.q:0)},0);
 const disc=coupon.code=="BOGAZICI10"?Math.round(sub*.1*100)/100:0,ship=sub-disc>=FREE?0:SHIP,tot=sub-disc+ship,left=Math.max(0,FREE-(sub-disc));
 $("#cSub").textContent=`${n} ürün`;
 $("#sum").innerHTML=`<h2>Sipariş özeti</h2><div class="srow"><span>Ara toplam</span><span>${tl(sub)}</span></div>${save?`<div class="srow" style="color:var(--ok)"><span>İndirim kazancın</span><span>${tl(save)}</span></div>`:""}${disc?`<div class="srow" style="color:var(--ok)"><span>Kupon (BOGAZICI10)</span><span>−${tl(disc)}</span></div>`:""}<div class="srow"><span>Kargo</span><span>${ship?tl(ship):"Ücretsiz"}</span></div>
 <div class="ship">${left?`Ücretsiz kargo için <b>${tl(left)}</b> daha ekle.`:"Ücretsiz kargo kazandın."}<div class="bar"><i style="width:${Math.min(100,(sub-disc)/FREE*100)}%"></i></div></div>
 <form class="cpn" id="cpn"><input id="cpI" placeholder="Kupon kodu" aria-label="Kupon kodu" value="${esc(coupon.code)}"><button class="ghost">Uygula</button></form>
 <div class="srow t"><span>Toplam</span><span>${tl(tot)}</span></div><p class="kdv">KDV dahil</p>
 <button class="btn" id="checkout" style="width:100%;height:52px;font-size:16px">Siparişi tamamla${I("right")}</button>
 <p class="small">Örnek kupon: BOGAZICI10</p>`;
 $("#cpn").onsubmit=e=>{e.preventDefault();const v=$("#cpI").value.trim().toLocaleUpperCase("tr").replace(/İ/g,"I");if(v=="BOGAZICI10"){coupon.code=v;toast("Kupon uygulandı: %10 indirim");drawCart()}else{toast(v?"Bu kupon kodu geçerli değil.":"Bir kupon kodu yazın.")}};
 $("#checkout").onclick=()=>toast("Ödeme adımı sistem kurulumunda eklenecek. Şu an sipariş alınmıyor.")};
const bindCart=()=>{if(!cart.length)return;drawCart();
 $("#clist").addEventListener("click",e=>{const q=e.target.closest("[data-cq]"),r=e.target.closest("[data-cr]");
  if(q){const x=cart.find(x=>x.id==q.dataset.cq);x.q=Math.max(1,Math.min(byId(x.id).s,x.q+ +q.dataset.d));saveCart();drawCart()}
  if(r){const p=byId(r.dataset.cr);cart=cart.filter(x=>x.id!=r.dataset.cr);saveCart();drawCart();toast(`${p.n} sepetten çıkarıldı`)}})};

/* ---------- favourites ---------- */
const viewFav=()=>`<div class="wrap pg">${crumb([["Favorilerim"]])}<div class="ptitle"><div><h1>Favorilerim</h1><p>${fav.size?fav.size+" ürün":"Beğendiğin parçaları burada sakla."}</p></div></div>
 ${fav.size?`<div class="grid">${[...fav].map(id=>card(byId(id))).join("")}</div>`:`<div class="empty">${I("heart","big")}<h2>Henüz favori parçan yok</h2><p>Ürün kartlarındaki kalbe dokunarak parçaları buraya ekleyebilirsin.</p><a class="btn" href="#parcalar">Parçalara göz at</a></div>`}</div>`;

/* ---------- auth ---------- */
let amode="in",aType="b";
const fld=(id,l,type="text",ph="",er="Bu alanı doldurun.",ex="")=>`<label class="fld" id="w-${id}"><span>${l}</span><input id="${id}" aria-describedby="e-${id}" type="${type}" placeholder="${ph}" ${ex}><em class="er" id="e-${id}">${er}</em></label>`;
const viewAuth=()=>`<div class="wrap pg">${crumb([["Giriş yap / Üye ol"]])}<div class="authw">
 <div class="side"><h2>Aracını kaydet, parçayı tek tıkla bul.</h2><p>Üyelikle garajındaki araçlar, siparişlerin ve favorilerin hep elinin altında.</p>
 <ul><li>${I("check")}Garajına birden fazla araç ekle</li><li>${I("check")}Sipariş ve kargo takibi</li><li>${I("check")}Bayilere özel toptan fiyat</li></ul>${carSVG("hatch","blue").replace('class="drw"','class="drw carart"')}</div>
 <div class="form" id="authF"></div></div></div>`;
const drawAuth=()=>{const f=$("#authF");
 f.innerHTML=`<div class="seg" role="group" aria-label="İşlem"><button class="${amode=="in"?"on":""}" aria-pressed="${amode=="in"}" data-am="in">Giriş yap</button><button class="${amode=="up"?"on":""}" aria-pressed="${amode=="up"}" data-am="up">Üye ol</button></div>
 <div class="seg" role="group" aria-label="Hesap türü" style="margin-top:-8px"><button class="${aType=="b"?"on":""}" aria-pressed="${aType=="b"}" data-at="b">Bireysel</button><button class="${aType=="d"?"on":""}" aria-pressed="${aType=="d"}" data-at="d">Bayi / servis</button></div>
 <form id="aform" novalidate><h1>${amode=="in"?"Tekrar hoş geldin":"Hesap oluştur"}</h1><p class="lead2">${aType=="d"?"Bayi hesabınla toptan fiyatları görürsün.":"Siparişlerini ve araçlarını tek yerden yönet."}</p>
 ${amode=="up"?`<div class="r2">${fld("ad","Ad")}${fld("soyad","Soyad")}</div>`:""}
 ${aType=="d"&&amode=="in"?fld("bkod","Bayi kodu","text","Örn. BM-1042","Bayi kodunuzu yazın."):""}
 ${aType=="d"&&amode=="up"?fld("firma","Firma unvanı","text","","Firma unvanını yazın."):""}
 ${fld("mail","E-posta","email","ornek@mail.com","Geçerli bir e-posta yazın.",'autocomplete="email"')}
 ${amode=="up"?fld("tel","Cep telefonu","tel","05xx xxx xx xx","10 haneli telefon numarası yazın.",'inputmode="tel"'):""}
 ${fld("pw","Şifre","password","En az 8 karakter","Şifre en az 8 karakter olmalı.",amode=="in"?'autocomplete="current-password"':'autocomplete="new-password"')}
 ${amode=="in"?`<div style="display:flex;justify-content:space-between;align-items:center;margin:-4px 0 16px"><label class="cb" style="margin:0"><input type="checkbox">Beni hatırla</label><button type="button" class="lnk demo">Şifremi unuttum</button></div>`
 :`<label class="cb" id="w-kvkk"><input type="checkbox" id="kvkk"><span><a href="#" class="demo">Üyelik sözleşmesini</a> ve <a href="#" class="demo">KVKK aydınlatma metnini</a> okudum, kabul ediyorum.</span></label>`}
 <button class="btn full">${amode=="in"?"Giriş yap":"Üye ol"}</button>
 ${aType=="d"&&amode=="up"?`<p class="small">Toptan fiyat için <a href="#bayi-basvuru" style="color:var(--line);font-weight:600">bayi başvuru formunu</a> doldurman yeterli.</p>`:`<p class="small">Bu bir sunum örneğidir, bilgiler kaydedilmez.</p>`}</form>`;
 f.querySelectorAll("[data-am]").forEach(b=>b.onclick=()=>{amode=b.dataset.am;drawAuth();$(`[data-am="${amode}"]`).focus()});
 f.querySelectorAll("[data-at]").forEach(b=>b.onclick=()=>{aType=b.dataset.at;drawAuth();$(`[data-at="${aType}"]`).focus()});
 $("#aform").onsubmit=e=>{e.preventDefault();if(!validate($("#aform")))return;
  f.innerHTML=`<div class="okbox"><div class="ok">${I("check")}</div><h2>${amode=="in"?"Giriş başarılı (örnek)":"Hesabın oluşturuldu (örnek)"}</h2><p>Sunum sürümünde gerçek hesap açılmaz. Sistem kurulunca bu ekran hesabına yönlendirecek.</p><a class="btn" href="#ana-sayfa">Ana sayfaya dön</a></div>`}};
const RULES={mail:v=>/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v),pw:v=>v.length>=8,tel:v=>v.replace(/\D/g,"").replace(/^0/,"").length==10,vno:v=>/^\d{10,11}$/.test(v.replace(/\D/g,""))};
const validate=form=>{let ok=true,first=null;
 form.querySelectorAll(".fld").forEach(w=>{const i=w.querySelector("input,select,textarea");if(!i||w.dataset.opt)return;const v=i.value.trim();const r=RULES[i.id];const good=r?r(v):v!=="";w.classList.toggle("bad",!good);i.setAttribute("aria-invalid",!good);if(!good){ok=false;first=first||i}});
 const k=form.querySelector("#kvkk");if(k){const w=k.closest(".cb");w.classList.toggle("bad",!k.checked);if(!k.checked){ok=false;first=first||k}}
 if(!ok){first.focus();toast("Eksik ya da hatalı alanları düzeltin.")}return ok};
document.addEventListener("input",e=>{const w=e.target.closest(".fld.bad");if(w){w.classList.remove("bad");e.target.removeAttribute("aria-invalid")}const c=e.target.closest(".cb.bad");if(c&&e.target.checked)c.classList.remove("bad")});

/* ---------- dealer application ---------- */
const sel=(id,l,o,er="Bir seçim yapın.")=>`<label class="fld" id="w-${id}"><span>${l}</span><select id="${id}" aria-describedby="e-${id}" class="sel" style="height:48px"><option value="">Seçin</option>${o.map(x=>`<option>${x}</option>`).join("")}</select><em class="er" id="e-${id}">${er}</em></label>`;
const viewDealer=()=>`<div class="wrap pg">${crumb([["Bayi başvurusu"]])}<div class="ptitle" style="max-width:860px;margin-inline:auto"><div><h1>Bayi başvurusu</h1><p>Servis, yedek parça satıcısı ya da filo işletmesiysen toptan fiyatlardan yararlan. Başvurun 1 iş günü içinde değerlendirilir.</p></div></div>
 <div class="bform"><form class="form" id="bf" novalidate>
 <h2>Firma bilgileri</h2><div class="r2">${fld("unvan","Firma unvanı","text","","Firma unvanını yazın.")}${sel("tur","Faaliyet türü",["Oto servis","Yedek parça satıcısı","Filo / kiralama","Diğer"])}</div>
 <div class="r2">${fld("vd","Vergi dairesi","text","","Vergi dairesini yazın.")}${fld("vno","Vergi / TC kimlik no","text","10 ya da 11 hane","10 ya da 11 haneli numara yazın.",'inputmode="numeric" maxlength="11"')}</div>
 <div class="r2">${sel("il","İl",["İstanbul","Ankara","İzmir","Bursa","Kocaeli","Antalya","Diğer"])}${fld("ilce","İlçe","text","","İlçeyi yazın.")}</div>
 <hr><h2>Yetkili kişi</h2><div class="r2">${fld("yad","Ad soyad","text","","Ad soyad yazın.")}${fld("tel","Cep telefonu","tel","05xx xxx xx xx","10 haneli telefon numarası yazın.",'inputmode="tel"')}</div>
 ${fld("mail","E-posta","email","ornek@firma.com","Geçerli bir e-posta yazın.")}
 <hr><h2>Alım bilgileri</h2><div class="r2">${sel("hacim","Aylık tahmini alım",["10.000 ₺ altı","10.000 – 50.000 ₺","50.000 – 150.000 ₺","150.000 ₺ üzeri"])}<label class="fld" data-opt="1"><span>Çalıştığınız markalar (isteğe bağlı)</span><input placeholder="Örn. Opel, Peugeot, Citroën"></label></div>
 <label class="fld" data-opt="1"><span>Not (isteğe bağlı)</span><textarea placeholder="Eklemek istedikleriniz"></textarea></label>
 <label class="cb"><input type="checkbox" id="kvkk"><span><a href="#" class="demo">KVKK aydınlatma metnini</a> okudum, bilgilerimin başvuru için işlenmesini kabul ediyorum.</span></label>
 <button class="btn full">Başvuruyu gönder</button><p class="small">Bu bir sunum örneğidir, form bilgileri hiçbir yere gönderilmez.</p></form></div></div>`;
const bindDealer=()=>{$("#bf").onsubmit=e=>{e.preventDefault();if(!validate($("#bf")))return;$("#bf").innerHTML=`<div class="okbox"><div class="ok">${I("check")}</div><h2>Başvurun alındı (örnek)</h2><p>Gerçek sistemde ekibimiz 1 iş günü içinde seni arayacak ve iskonto grubunu bildirecek. Sunum sürümünde bilgiler gönderilmedi.</p><a class="btn" href="#ana-sayfa">Ana sayfaya dön</a></div>`;scrollTo({top:0,behavior:"smooth"})}};

/* ---------- about + contact ---------- */
/* FİRMADAN GELECEK: açık adres. Gelince ADRES içine yazılır, sayfada kendiliğinden görünür. */
const ADRES="";
const viewAbout=()=>`<div class="wrap pg">${crumb([["Hakkımızda"]])}<div class="about">
 <div class="ab-t"><h1>Hakkımızda</h1>
  <p class="ab-l">Boğaziçi Motorlu Araçlar, sekiz marka için orijinal ve muadil yedek parça satar. İstanbul'dan Türkiye'nin her yerine kargo gönderir.</p>
  <p>${BR.slice(0,-1).join(", ")} ve ${BR[BR.length-1]} araçların parçalarını burada bulursun. Aracını seçtiğinde yalnızca ona uyan parçalar listelenir. Elinde OEM numarası varsa doğrudan onunla da arayabilirsin.</p>
  <p>Hangi parçanın uyduğundan emin değilsen parça danışmanını ara. Servis ya da parçacıysan toptan fiyat için bayi başvurusu yapabilirsin.</p>
  <div class="ab-b"><a class="btn big" href="#parcalar">Parçalara göz at</a><a class="ghost" href="#bayi-basvuru">Bayi başvurusu</a></div></div>
 <section class="ab-c" aria-labelledby="ab-h"><h2 id="ab-h">İletişim</h2><dl>
  <div>${I("pin")}<dt>Adres</dt><dd>${ADRES?esc(ADRES):'İstanbul, Türkiye<small>Açık adres yakında eklenecek.</small>'}</dd></div>
  <div>${I("phone")}<dt>Telefon</dt><dd><a href="tel:+908503330606">0850 333 06 06</a></dd></div>
  <div>${I("mail")}<dt>E-posta</dt><dd><a href="mailto:destek@bogaziciyedekparca.com">destek@bogaziciyedekparca.com</a></dd></div>
  <div>${I("head")}<dt>Parça danışmanı</dt><dd>Hafta içi 09–18</dd></div></dl></section></div></div>`;

/* ---------- router ---------- */
const VIEWS={parcalar:[viewList,bindList],sepet:[viewCart,bindCart],giris:[viewAuth,drawAuth],favoriler:[viewFav,()=>{}],"bayi-basvuru":[viewDealer,bindDealer],hakkimizda:[viewAbout,()=>{}]};
const home=$("#home"),view=$("#view");
let last="";
const render=()=>{const h=location.hash.slice(1);let v=VIEWS[h],p=null;
 if(!v&&h.startsWith("urun-")){p=byId(h.slice(5));if(p)v=[()=>viewProduct(p),()=>bindProduct(p)]}
 $("#ov").classList.remove("on");
 if(v){home.hidden=true;view.hidden=false;view.innerHTML=v[0]();v[1]();if(h!=last)scrollTo(0,0);last=h;document.title=(view.querySelector("h1")?.textContent||"")+" · Boğaziçi Motorlu Araçlar"}
 else{const was=!home.hidden;home.hidden=false;view.hidden=true;view.innerHTML="";drawHome();document.title="Boğaziçi Motorlu Araçlar";
  const el=h&&h!="ana-sayfa"&&document.getElementById(h);if(el)el.scrollIntoView();else if(last&&last!=h&&!pendingFinder)scrollTo(0,0);last=h;
  if(pendingFinder){pendingFinder=false;setTimeout(()=>{$("#finder").scrollIntoView({behavior:"smooth",block:"center"});sB.focus({preventScroll:true})},60)}}
 $$(".tabbar button").forEach(b=>b.classList.remove("on"));({"":"tbHome","ana-sayfa":"tbHome",sepet:"tbCart",favoriler:"tbFav"}[h]&&$("#"+{"":"tbHome","ana-sayfa":"tbHome",sepet:"tbCart",favoriler:"tbFav"}[h]).classList.add("on"))};
const route=render;let pendingFinder=false;
window.addEventListener("hashchange",render);

/* ---------- global events ---------- */
$("#tbHome").onclick=()=>{location.hash="ana-sayfa";scrollTo({top:0,behavior:"smooth"})};
$("#tbCar").onclick=()=>{pendingFinder=true;if(location.hash=="#ana-sayfa"||!location.hash){render()}else location.hash="ana-sayfa"};
$("#tbFav").onclick=()=>location.hash="favoriler";$("#tbCart").onclick=()=>location.hash="sepet";
$("#brandNav").addEventListener("click",e=>{const b=e.target.closest("[data-nb]");if(!b)return;wallB=b.dataset.nb;drawWall();if(location.hash.slice(1) in VIEWS||location.hash.startsWith("#urun-"))location.hash="araclar";else $("#araclar").scrollIntoView({behavior:"smooth"})});
$("#srch").onsubmit=e=>{e.preventDefault();const v=$("#q").value.trim();if(!v){$("#q").focus();return}resetF();F.q=$("#q").value=v;if(location.hash=="#parcalar")render();else location.hash="parcalar"};
document.addEventListener("click",e=>{
 /* parça listesine giden her bağlantı temiz filtreyle başlar, sonra kendi filtresini kurar */
 const c=e.target.closest('a[href="#parcalar"]');if(c){resetF();if(c.dataset.cat)F.cats.add(c.dataset.cat);if(c.dataset.sub)F.sub=c.dataset.sub;if(location.hash=="#parcalar"){e.preventDefault();render();scrollTo(0,0)}}
 const g=e.target.closest("[data-goto=finder]");if(g){pendingFinder=true;if(location.hash=="#ana-sayfa"){e.preventDefault();render()}}
 const a=e.target.closest("[data-a]");if(a){if(a.disabled||!addCart(a.dataset.a))return;a.classList.add("done");a.innerHTML=I("check")+"Eklendi";setTimeout(()=>{a.classList.remove("done");a.innerHTML=I("cart")+"Sepete ekle"},1300);return}
 const f=e.target.closest("[data-f]");if(f){const id=f.dataset.f;const on=!fav.has(id);on?fav.add(id):fav.delete(id);saveFav();$$(`[data-f="${id}"]`).forEach(x=>{x.classList.toggle("on",on);x.setAttribute("aria-pressed",on)});toast(on?"Favorilere eklendi":"Favorilerden çıkarıldı");if(location.hash=="#favoriler")render();return}
 const d=e.target.closest(".demo");if(d){e.preventDefault();toast("Bu bölüm sunum örneğidir, sonraki aşamada çalışacak.")}});
$(".skip").onclick=e=>{e.preventDefault();$("#icerik").focus();$("#icerik").scrollIntoView()};
/* sekmelerde sağ/sol ok tuşları */
document.addEventListener("keydown",e=>{const tb=e.target.closest&&e.target.closest("[role=tab]");if(!tb||!["ArrowLeft","ArrowRight"].includes(e.key))return;const a=[...tb.parentElement.querySelectorAll("[role=tab]")],n=a[(a.indexOf(tb)+(e.key=="ArrowRight"?1:a.length-1))%a.length];e.preventDefault();n.click();n.focus()});
document.addEventListener("keydown",e=>{if(e.key=="Escape"){const fl=$("#flt");if(fl&&fl.classList.contains("open")){fl.classList.remove("open");$("#ov").classList.remove("on")}}});

/* ---------- boot ---------- */
if(car){wallB=car.brand;setBrand(car.brand);setModel(car.model);sE.value=car.eng;step()}
setCar(car);hdr();render();
}
