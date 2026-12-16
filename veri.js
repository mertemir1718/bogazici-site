/* Ürün ve araç verisi. Hem site (app.js) hem yönetim ekranı (yonetim.js) bunu kullanır. */
const ENG={Opel:["1.2 Benzin","1.4 Benzin","1.4 Turbo","1.6 Benzin","1.3 CDTI","1.6 CDTI"],Chevrolet:["1.2 Benzin","1.4 Benzin","1.6 Benzin","2.0 VCDi"],Volkswagen:["1.0 TSI","1.2 TSI","1.4 TSI","1.6 TDI","2.0 TDI"],Audi:["1.0 TFSI","1.4 TFSI","2.0 TFSI","1.6 TDI","2.0 TDI"],Skoda:["1.0 TSI","1.2 TSI","1.4 TSI","1.6 TDI","2.0 TDI"],Seat:["1.0 TSI","1.2 TSI","1.4 TSI","1.6 TDI"],Peugeot:["1.2 PureTech","1.4 Benzin","1.6 Benzin","1.6 HDi","1.5 BlueHDi"],"Citroën":["1.2 PureTech","1.4 Benzin","1.6 Benzin","1.6 HDi","1.5 BlueHDi"]};
const CARS={
 Opel:[["Astra G","1998–2004","sedan","silver"],["Astra H","2004–2010","hatch","blue"],["Astra J","2009–2015","hatch","white"],["Astra K","2015–2021","hatch","red"],["Astra L","2021 →","hatch","silver"],["Corsa C","2000–2006","hatch","yellow"],["Corsa D","2006–2014","hatch","red"],["Corsa E","2014–2019","hatch","white"],["Corsa F","2019 →","hatch","yellow"],["Insignia","2008–2017","sedan","black"],["Insignia B","2017–2022","sedan","silver"],["Vectra C","2002–2008","sedan","grey"],["Meriva","2010–2017","mpv","silver"],["Zafira","2005–2014","mpv","blue"],["Mokka","2012–2019","suv","beige"],["Mokka B","2020 →","suv","silver"],["Combo C","2001–2011","van","silver"],["Combo","2011–2018","van","white"],["Combo E","2018 →","van","white"]],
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
const ORNEK=[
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
const VITRIN=["p1","p2","p3","p5","p6"];
ORNEK.forEach(p=>{p.en=ENGINES[p.id];p.sub=SUBOF[p.id]||[];p.v=VITRIN.includes(p.id)});
const CATIMG={"Fren sistemi":"c-fren","Filtreler":"c-filtre","Süspansiyon":"c-susp","Motor grubu":"c-motor","Debriyaj":"c-sanziman","Elektrik":"c-elek","Aydınlatma":"c-far","Kaporta":"c-kaporta","Yağ ve bakım":"c-bakim"};
/* sitede görünebilecek etiketler: [yazı, renk sınıfı] */
const ETIKET=[["Yeni","n"],["Çok satan",""],["Popüler","p2"],["İndirimli","d"],["Orijinal ayarında","o"]];

/* ---------- ürün deposu ----------
   SUNUM SÜRÜMÜ: yönetim ekranındaki değişiklikler yalnızca bu tarayıcıda (localStorage) saklanır.
   Gerçek sistemde yalnızca oku / yaz / sifirla veritabanına bağlanacak; ekranların geri kalanı aynı kalır. */
const DEPO={anahtar:"bma-urunler",
 /* kayıttan gelen ürünü beklenen biçime sokar */
 duzelt(x){if(!x||!/^[a-z0-9]+$/i.test(x.id)||!x.n)return null;const s=v=>String(v??""),l=v=>Array.isArray(v)?v:[];
  return {id:x.id,n:s(x.n),c:CATS.includes(x.c)?x.c:CATS[0],mk:s(x.mk),t:x.t=="Orijinal"?"Orijinal":"Muadil",oem:s(x.oem),eq:l(x.eq).map(s),p:Math.max(0,+x.p||0),o:+x.o>+x.p?+x.o:undefined,s:Math.max(0,Math.floor(+x.s||0)),img:/^[a-z0-9-]+$/i.test(x.img)?x.img:"",foto:/^data:image\/(jpeg|png|webp);base64,[A-Za-z0-9+/=]+$/.test(x.foto)?x.foto:"",fotolar:l(x.fotolar).filter(f=>/^data:image\/(jpeg|png|webp);base64,[A-Za-z0-9+/=]+$/.test(f)).slice(0,4),all:!!x.all,fit:l(x.fit).filter(m=>brandOf(m)),en:l(x.en).length?x.en.map(s):undefined,b:ETIKET.find(e=>x.b&&e[0]==x.b[0]),sp:l(x.sp).map(r=>[s(r&&r[0]),s(r&&r[1])]),sub:l(x.sub).map(s),v:!!x.v}},
 oku(){try{const v=JSON.parse(localStorage.getItem(this.anahtar));if(Array.isArray(v))return v.map(x=>this.duzelt(x)).filter(Boolean)}catch(e){}return ORNEK.map(x=>this.duzelt(x))},
 yaz(liste){localStorage.setItem(this.anahtar,JSON.stringify(liste))},
 sifirla(){localStorage.removeItem(this.anahtar)}};
let P=DEPO.oku();
const byId=id=>P.find(p=>p.id==id);
/* kendi fotoğrafı yoksa kategorinin görseli */
const imgOf=p=>p.foto||`img/${p.img||CATIMG[p.c]||"c-motor"}.webp`;

/* ---------- sipariş deposu (sunum sürümü: yalnızca bu tarayıcıda) ---------- */
/* ---------- firma ayarları: yönetim ekranındaki Ayarlar'dan değişir (sunum sürümü: yalnızca bu tarayıcıda) ---------- */
const AYAR={anahtar:"bma-ayarlar",
 ilk:{tel:"0850 333 06 06",mail:"destek@bogaziciyedekparca.com",adres:"",saat:"Hafta içi 09–18",banka:"",hesapAd:"",iban:"",kargo:89.9,ucretsiz:1500,ses:true},
 oku(){let v={};try{v=JSON.parse(localStorage.getItem(this.anahtar))||{}}catch(e){}const i=this.ilk,s=x=>typeof x=="string"?x.trim():"",n=(x,d)=>typeof x=="number"&&isFinite(x)&&x>=0?x:d;
  return {tel:s(v.tel)||i.tel,mail:s(v.mail)||i.mail,adres:s(v.adres),saat:s(v.saat)||i.saat,banka:s(v.banka),hesapAd:s(v.hesapAd),iban:s(v.iban),kargo:n(v.kargo,i.kargo),ucretsiz:n(v.ucretsiz,i.ucretsiz),ses:v.ses!==false}},
 yaz(a){localStorage.setItem(this.anahtar,JSON.stringify(a))},
 sifirla(){localStorage.removeItem(this.anahtar)}};
/* havale bilgileri Ayarlar'dan gelir; yazılınca müşterinin sipariş sayfasında kendiliğinden görünür */
const HAVALE={get ad(){return AYAR.oku().hesapAd},get banka(){return AYAR.oku().banka},get iban(){return AYAR.oku().iban}};
const DURUM={yeni:"Yeni",hazir:"Hazırlanıyor",kargo:"Kargoda",teslim:"Teslim edildi",iptal:"İptal edildi"};
const ILLER="Adana,Adıyaman,Afyonkarahisar,Ağrı,Aksaray,Amasya,Ankara,Antalya,Ardahan,Artvin,Aydın,Balıkesir,Bartın,Batman,Bayburt,Bilecik,Bingöl,Bitlis,Bolu,Burdur,Bursa,Çanakkale,Çankırı,Çorum,Denizli,Diyarbakır,Düzce,Edirne,Elazığ,Erzincan,Erzurum,Eskişehir,Gaziantep,Giresun,Gümüşhane,Hakkari,Hatay,Iğdır,Isparta,İstanbul,İzmir,Kahramanmaraş,Karabük,Karaman,Kars,Kastamonu,Kayseri,Kırıkkale,Kırklareli,Kırşehir,Kilis,Kocaeli,Konya,Kütahya,Malatya,Manisa,Mardin,Mersin,Muğla,Muş,Nevşehir,Niğde,Ordu,Osmaniye,Rize,Sakarya,Samsun,Siirt,Sinop,Sivas,Şanlıurfa,Şırnak,Tekirdağ,Tokat,Trabzon,Tunceli,Uşak,Van,Yalova,Yozgat,Zonguldak".split(",");
const SIPARIS={anahtar:"bma-siparisler",
 oku(){try{const v=JSON.parse(localStorage.getItem(this.anahtar));if(Array.isArray(v))return v.filter(o=>o&&/^BM-\d+$/.test(o.no)&&DURUM[o.d]&&Array.isArray(o.ur))}catch(e){}return[]},
 yaz(l){localStorage.setItem(this.anahtar,JSON.stringify(l))},
 bul(no){return this.oku().find(o=>o.no==no)},
 /* stoğu yeniden okur; yetmeyen ürün varsa sipariş açılmaz */
 ekle(o){const urun=DEPO.oku(),eksik=o.ur.find(u=>{const p=urun.find(x=>x.id==u.id);return !p||p.s<u.q});if(eksik)return {eksik};
  const l=this.oku(),no="BM-"+(Math.max(1000,...l.map(x=>+x.no.slice(3)))+1),t=o.t||Date.now(),s={...o,no,t,d:"yeni",takip:"",firma:"",gecmis:[{t,m:"Sipariş alındı"}]};
  this.yaz([s,...l]);P=urun.map(p=>{const u=o.ur.find(x=>x.id==p.id);return u?{...p,s:p.s-u.q}:p});DEPO.yaz(P);return s},
 degis(no,y){this.yaz(this.oku().map(o=>o.no==no?{...o,...y}:o))},
 /* geçmişe bir satır ekler: {m: ne oldu, k: kim yaptı, not: firmanın notu mu} */
 olay(no,kayit,y={}){this.yaz(this.oku().map(o=>o.no==no?{...o,...y,gecmis:[...this.gecmis(o),{t:Date.now(),...kayit}]}:o))},
 gecmis(o){return Array.isArray(o.gecmis)?o.gecmis.filter(g=>g&&g.m):[{t:o.t,m:"Sipariş alındı"}]},
 iptal(no){const o=this.bul(no);if(!o||o.d=="iptal")return;this.degis(no,{d:"iptal"});P=DEPO.oku().map(p=>{const u=o.ur.find(x=>x.id==p.id);return u?{...p,s:p.s+u.q}:p});DEPO.yaz(P)}};
const tarih=t=>new Date(t).toLocaleString("tr-TR",{day:"numeric",month:"long",year:"numeric",hour:"2-digit",minute:"2-digit"});
