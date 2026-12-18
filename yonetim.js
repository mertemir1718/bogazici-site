/* Yönetim ekranı: ürün listesi ve ürün formu. Veriyi DEPO (veri.js) üzerinden okur ve yazar. */
{
const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];
const esc=s=>String(s??"").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const tl=n=>"₺"+n.toLocaleString("tr-TR",{minimumFractionDigits:2,maximumFractionDigits:2});
const yazi=n=>n==null?"":n.toLocaleString("tr-TR",{minimumFractionDigits:n%1?2:0,maximumFractionDigits:2});
/* "1.299,90", "1299.90" ve "1299" aynı şekilde anlaşılır; sayı değilse NaN */
const sayi=v=>{v=String(v).replace(/[₺\s]/g,"");if(v.includes(","))v=v.replace(/\./g,"").replace(",",".");else if(/^\d{1,3}(\.\d{3})+$/.test(v))v=v.replace(/\./g,"");return /^\d+(\.\d+)?$/.test(v)?Math.round(+v*100)/100:NaN};
const ana=$("#y"),t=$("#toast");let tm;
const bildir=m=>{t.textContent=m;t.classList.add("on");clearTimeout(tm);tm=setTimeout(()=>t.classList.remove("on"),3200)};
const kaydet=yeni=>{try{DEPO.yaz(yeni);P=yeni;return true}catch(e){bildir("Kaydedilemedi: tarayıcının alanı doldu. Birkaç fotoğrafı kaldırıp yeniden dene.");return false}};
const sor=(b,m,d,f,mavi)=>{$("#dlgH").textContent=b;$("#dlgP").textContent=m;$("#dlgY").textContent=d;$("#dlgY").className="btn "+(mavi?"ana":"kirm");$("#dlgY").onclick=()=>{$("#dlg").close();f()};$("#dlgN").onclick=()=>$("#dlg").close();$("#dlg").showModal()};

/* ---------- liste ---------- */
const S={q:"",c:"",d:""};
const stokSinif=s=>s==0?"yok":s<5?"az":"";
const suz=()=>{const q=S.q.toLocaleLowerCase("tr").replace(/\s/g,"");return P.filter(p=>(!q||[p.n,p.oem,p.mk,...p.eq].join("|").toLocaleLowerCase("tr").replace(/\s/g,"").includes(q))&&(!S.c||p.c==S.c)&&(!S.d||(S.d=="yok"?p.s==0:S.d=="az"?p.s>0&&p.s<5:S.d=="ind"?!!p.o:p.v)))};
const ozet=()=>{const y=P.filter(p=>p.s==0).length,a=P.filter(p=>p.s>0&&p.s<5).length;return `${P.length} ürün${y?`, ${y} tanesinin stoğu bitti`:""}${a?`, ${a} tanesi azalıyor`:""}.`};
const satirlar=()=>{const L=suz();$("#yl").innerHTML=L.length?`<div class="yr bas" aria-hidden="true"><span></span><span>Ürün</span><span>Kategori</span><span>Fiyat (₺)</span><span>Stok</span><span></span></div>`+L.map(p=>`<div class="yr" data-id="${p.id}"><div class="fo"><img src="${imgOf(p)}" alt="" loading="lazy"></div>
 <div class="ad"><b>${esc(p.n)}</b><span>${esc(p.mk)} · ${esc(p.oem)}</span>${p.v?` <em>Ana sayfada</em>`:""}</div><span class="kt">${esc(p.c)}</span>
 <label class="f1"><span>Fiyat (₺)</span><input data-h="p" inputmode="decimal" value="${yazi(p.p)}" aria-label="${esc(p.n)} fiyatı"></label>
 <label><span>Stok</span><input data-h="s" inputmode="numeric" class="${stokSinif(p.s)}" value="${p.s}" aria-label="${esc(p.n)} stok adedi"></label>
 <div class="is"><a class="ghost" href="#duzenle-${p.id}">Düzenle</a><button class="ghost" data-sil="${p.id}">Sil</button></div></div>`).join("")
 :`<div class="ybos"><h2>${P.length?"Bu aramaya uyan ürün yok":"Henüz ürün yok"}</h2><p>${P.length?"Aramayı ya da filtreleri değiştir.":"İlk ürününü ekleyerek başla."}</p>${P.length?`<button class="ghost" id="temiz">Aramayı temizle</button>`:`<a class="btn ana" href="#yeni">Yeni ürün ekle</a>`}</div>`;
 if($("#temiz"))$("#temiz").onclick=()=>{S.q=S.c=S.d="";liste()}};
const liste=()=>{document.title="Ürünler · Yönetim";
 ana.innerHTML=`<div class="yt"><div><h1>Ürünler</h1><p id="oz">${ozet()}</p></div><a class="btn ana" href="#yeni">Yeni ürün ekle</a></div>
 <div class="ys"><input class="inp" id="sq" type="search" placeholder="Ürün adı, üretici ya da OEM ara" aria-label="Ürün ara" value="${esc(S.q)}">
 <select class="sel" id="sc" aria-label="Kategori"><option value="">Bütün kategoriler</option>${CATS.map(c=>`<option ${c==S.c?"selected":""}>${c}</option>`).join("")}</select>
 <select class="sel" id="sd" aria-label="Durum">${[["","Bütün ürünler"],["yok","Stoğu bitenler"],["az","Stoğu azalanlar"],["ind","İndirimdekiler"],["v","Ana sayfadakiler"]].map(x=>`<option value="${x[0]}" ${x[0]==S.d?"selected":""}>${x[1]}</option>`).join("")}</select></div>
 <div class="yl" id="yl"></div><p class="yalt">Fiyatı ve stoğu bu listeden de değiştirebilirsin, kutudan çıkınca kaydedilir. <button class="lnk" id="sif">Örnek ürünlere geri dön</button></p>`;
 satirlar();$("#sq").oninput=e=>{S.q=e.target.value;satirlar()};$("#sc").onchange=e=>{S.c=e.target.value;satirlar()};$("#sd").onchange=e=>{S.d=e.target.value;satirlar()};
 $("#sif").onclick=()=>sor("Örnek ürünlere dönülsün mü?","Eklediğin ürünler, yaptığın değişiklikler ve deneme siparişleri silinir. Geri alınamaz.","Evet, dön",()=>{DEPO.sifirla();SIPARIS.yaz([]);rozet();P=DEPO.oku();S.q=S.c=S.d="";liste();bildir("Örnek ürünler geri geldi")})};
const silSor=id=>{const p=byId(id);if(p)sor("Ürün silinsin mi?",`“${p.n}” siteden kalkar. Geri alınamaz.`,"Sil",()=>{if(kaydet(P.filter(x=>x.id!=id))){bildir("Ürün silindi");if(location.hash.startsWith("#duzenle"))location.hash="liste";else liste()}})};
ana.addEventListener("click",e=>{const b=e.target.closest("[data-sil]");if(b)silSor(b.dataset.sil)});
ana.addEventListener("keydown",e=>{if(e.key=="Enter"&&e.target.dataset.h)e.target.blur()});
ana.addEventListener("change",e=>{const h=e.target.dataset.h;if(!h)return;const p=byId(e.target.closest("[data-id]").dataset.id),v=sayi(e.target.value);
 const iyi=h=="p"?v>0:Number.isInteger(v);if(!iyi){e.target.value=h=="p"?yazi(p.p):p.s;bildir(h=="p"?"Fiyatı rakamla yaz, örneğin 349,90":"Stok tam sayı olmalı");return}
 const y={...p,[h]:v};if(h=="p"&&y.o&&y.o<=v){y.o=undefined;if(y.b&&y.b[0]=="İndirimli")y.b=undefined}
 if(kaydet(P.map(x=>x.id==p.id?y:x))){e.target.value=h=="p"?yazi(v):v;if(h=="s")e.target.className=stokSinif(v);$("#oz").textContent=ozet();bildir(`${p.n}: ${h=="p"?"fiyat":"stok"} kaydedildi`)}});

/* ---------- form ---------- */
/* fotoğrafı tarayıcıda küçültür: en uzun kenar 900 piksel, beyaz zemin */
const kucult=async f=>{const b=await createImageBitmap(f),k=Math.min(1,900/Math.max(b.width,b.height)),c=document.createElement("canvas");c.width=Math.round(b.width*k);c.height=Math.round(b.height*k);const x=c.getContext("2d");x.fillStyle="#fff";x.fillRect(0,0,c.width,c.height);x.drawImage(b,0,0,c.width,c.height);return {url:c.toDataURL("image/jpeg",.84),kucuk:Math.max(b.width,b.height)<600}};
const alan=(id,l,v="",ek="",ipu="",er="Bu alanı doldur.")=>`<label class="fld" id="w-${id}"><span>${l}</span><input id="${id}" value="${esc(v)}" aria-describedby="e-${id}" ${ek}>${ipu?`<small class="ipu">${ipu}</small>`:""}<em class="er" id="e-${id}">${er}</em></label>`;
const form=eski=>{const p=eski||{n:"",c:"",mk:"",t:"Muadil",oem:"",eq:[],s:"",fit:[],sp:[],all:false,v:false,foto:"",img:""};let foto=p.foto,kirli=false;
 document.title=(eski?p.n:"Yeni ürün")+" · Yönetim";
 const mks=[...new Set(P.map(x=>x.mk))].sort((a,b)=>a.localeCompare(b,"tr"));
 ana.innerHTML=`<a class="geri" href="#liste">Ürün listesine dön</a><h1>${eski?"Ürünü düzenle":"Yeni ürün"}</h1>
 <form id="yf" class="yf" novalidate><div>
 <section class="yb"><h2>Fotoğraf</h2><div class="fotok"><label class="kutu" for="foto" id="kutu"></label><div><p>Beyaz zeminde, en az 1000 piksel genişlikte bir fotoğraf en iyi sonucu verir. Dosyayı kutuya sürükleyebilirsin.</p><div class="bt"><input type="file" id="foto" accept="image/*"><label class="btn" for="foto">Fotoğraf seç</label><button type="button" class="ghost" id="fsil">Fotoğrafı kaldır</button></div></div></div></section>
 <section class="yb"><h2>Ürün bilgileri</h2>${alan("n","Ürün adı",p.n,'maxlength="80" placeholder="Ön fren balatası"',"","Ürün adını yaz.")}
 <div class="r2"><label class="fld" id="w-c"><span>Kategori</span><select id="c" class="sel" aria-describedby="e-c"><option value="">Seç</option>${CATS.map(c=>`<option ${c==p.c?"selected":""}>${c}</option>`).join("")}</select><em class="er" id="e-c">Bir kategori seç.</em></label>
 ${alan("mk","Üretici marka",p.mk,'maxlength="40" list="mks" placeholder="Bosch"',"","Üreticiyi yaz.")}</div><datalist id="mks">${mks.map(m=>`<option value="${esc(m)}">`).join("")}</datalist>
 <div class="r2">${alan("oem","OEM ya da parça numarası",p.oem,'maxlength="40" autocomplete="off" placeholder="1K0698151"',"","Parça numarasını yaz.")}<label class="fld"><span>Parça tipi</span><select id="t" class="sel"><option ${p.t=="Muadil"?"selected":""}>Muadil</option><option ${p.t=="Orijinal"?"selected":""}>Orijinal</option></select></label></div>
 ${alan("eq","Muadil kodlar (isteğe bağlı)",p.eq.join(", "),'placeholder="0 986 494 524, GDB1550"',"Birden fazlaysa virgülle ayır. Müşteri bu kodlarla da arayabilir.")}</section>
 <section class="yb"><h2>Fiyat ve stok</h2><div class="r3">${alan("p","Satış fiyatı (₺)",p.p?yazi(p.p):"",'inputmode="decimal" placeholder="899,90"',"KDV dahil","Fiyatı rakamla yaz, örneğin 899,90.")}${alan("o","İndirimden önceki fiyat",yazi(p.o),'inputmode="decimal"',"İndirim yoksa boş bırak","Satış fiyatından yüksek olmalı.")}${alan("s","Stok adedi",p.s,'inputmode="numeric" placeholder="10"',"0 yazarsan “Stokta yok” görünür","Adedi tam sayı yaz.")}</div></section>
 <section class="yb" id="arac" tabindex="-1"><h2>Uyduğu araçlar</h2><label class="tgl" style="margin-bottom:10px">Bütün araçlara uyar (yağ, akü gibi)<input type="checkbox" id="all" ${p.all?"checked":""}></label>
 <div id="araclar">${BR.map(b=>`<details class="mrk" data-b="${esc(b)}" ${CARS[b].some(m=>p.fit.includes(m[0]))?"open":""}><summary>${b}<em></em></summary><div class="kuts">${CARS[b].map(m=>`<label class="chk"><input type="checkbox" name="fit" value="${esc(m[0])}" ${p.fit.includes(m[0])?"checked":""}><span>${esc(m[0])} <small>${m[1]}</small></span></label>`).join("")}</div></details>`).join("")}<div class="mot" id="mot"></div></div><p class="hata" id="e-arac" role="alert" hidden></p></section>
 <section class="yb"><h2>Teknik özellikler</h2><p>İsteğe bağlı. Örneğin: Çap, 288 mm</p><div id="ozl"></div><button type="button" class="ghost" id="ozE" style="margin-bottom:12px">Özellik ekle</button></section>
 <section class="yb"><h2>Sitede görünüm</h2><label class="fld"><span>Etiket</span><select id="b" class="sel"><option value="">Etiket yok</option>${ETIKET.map(e=>`<option ${p.b&&p.b[0]==e[0]?"selected":""}>${e[0]}</option>`).join("")}</select></label><label class="tgl">Ana sayfada “Çok satanlar”da göster<input type="checkbox" id="v" ${p.v?"checked":""}></label><small class="ipu" style="margin:0 0 12px">Orada en fazla 5 ürün görünür.</small></section>
 <div class="yka"><button class="btn ana">${eski?"Kaydet":"Ürünü ekle"}</button><a class="ghost" href="#liste">Vazgeç</a>${eski?`<button type="button" class="ghost sil" data-sil="${p.id}">Sil</button>`:""}</div>
 </div><aside class="yon" aria-label="Önizleme"><h2>Sitede böyle görünecek</h2><div id="onz"></div></aside></form>`;
 const F=$("#yf"),secili=()=>$$("[name=fit]:checked").map(x=>x.value);let enSec=new Set(p.en||[]),enHep=!p.en;
 const ozSatir=(a="",b="")=>{const d=document.createElement("div");d.className="oz";d.innerHTML=`<input class="inp" placeholder="Çap" aria-label="Özellik adı" value="${esc(a)}"><input class="inp" placeholder="288 mm" aria-label="Değeri" value="${esc(b)}"><button type="button" class="rm" aria-label="Özelliği sil">×</button>`;d.lastChild.onclick=()=>{d.remove();kirli=true};$("#ozl").append(d);return d};
 p.sp.forEach(x=>ozSatir(...x));$("#ozE").onclick=()=>ozSatir().firstChild.focus();
 const motorlar=()=>{const bs=BR.filter(b=>CARS[b].some(m=>secili().includes(m[0])));return [...new Set(bs.flatMap(b=>ENG[b]))]};
 const motorCiz=()=>{const L=motorlar();$("#mot").hidden=!L.length;$("#mot").innerHTML=`<h3>Motor</h3><label class="tgl">Bu modellerin bütün motorlarına uyar<input type="checkbox" id="enH" ${enHep?"checked":""}></label><div class="kuts" ${enHep?"hidden style='display:none'":""}>${L.map(e=>`<label class="chk"><input type="checkbox" name="en" value="${esc(e)}" ${enSec.has(e)?"checked":""}><span>${esc(e)}</span></label>`).join("")}</div>`};
 const sayac=()=>$$(".mrk").forEach(d=>{const n=d.querySelectorAll("input:checked").length;d.querySelector("em").textContent=n?n+" model seçili":""});
 const topla=()=>{const all=$("#all").checked,fit=all?[]:secili(),m=motorlar(),en=all||enHep?undefined:[...enSec].filter(e=>m.includes(e)),o=$("#o").value.trim(),b=$("#b").value||(o?"İndirimli":"");
  return {id:eski?p.id:"u"+Date.now().toString(36),n:$("#n").value.trim(),c:$("#c").value,mk:$("#mk").value.trim(),t:$("#t").value,oem:$("#oem").value.trim().toLocaleUpperCase("en"),eq:$("#eq").value.split(",").map(x=>x.trim()).filter(Boolean),p:sayi($("#p").value),o:o?sayi(o):undefined,s:sayi($("#s").value),img:p.img,foto,all,fit,en,b:ETIKET.find(e=>e[0]==b),sp:$$(".oz").map(d=>[...d.querySelectorAll("input")].map(i=>i.value.trim())).filter(x=>x[0]&&x[1]),sub:p.c==$("#c").value?p.sub||[]:[],v:$("#v").checked}};
 const onizle=()=>{const x=topla(),f=x.p>0?x.p:0,s=x.s||0;$("#onz").innerHTML=`<article class="p"><div class="pi">${x.b?`<span class="bdg ${x.b[1]}">${x.b[0]}</span>`:""}<img src="${gorsel()}" alt=""></div><div class="pb"><span class="mk2">${esc(x.mk||"Üretici")}</span><h3>${esc(x.n||"Ürün adı")}</h3><span class="oem">OEM ${esc(x.oem||"…")}</span><span class="st2 ${s==0?"o":s<5?"l":""}">${s==0?"Stokta yok":s<5?`Son ${s} adet`:"Stokta"}</span><div class="pr"><strong>${tl(f)}</strong>${x.o>f&&f?`<s>${tl(x.o)}</s><em>−%${Math.round((1-f/x.o)*100)}</em>`:""}</div></div></article>`};
 const gorsel=()=>imgOf({foto,img:$("#c").value==p.c?p.img:"",c:$("#c").value});
 const fotoCiz=()=>{$("#kutu").innerHTML=foto||p.img?`<img src="${gorsel()}" alt="Ürün fotoğrafı">`:"Fotoğrafı buraya sürükle ya da seç";$("#fsil").hidden=!foto;$("#fsil").style.display=foto?"":"none"};
 const al=async f=>{if(!f)return;if(!f.type.startsWith("image/")){bildir("Bu bir fotoğraf dosyası değil. JPG ya da PNG seç.");return}try{const r=await kucult(f);foto=r.url;kirli=true;fotoCiz();onizle();if(r.kucuk)bildir("Fotoğraf eklendi ama küçük, sitede bulanık durabilir.")}catch(e){bildir("Bu fotoğraf açılamadı. JPG ya da PNG olarak dene.")}};
 $("#foto").onchange=e=>{al(e.target.files[0]);e.target.value=""};$("#fsil").onclick=()=>{foto="";kirli=true;fotoCiz();onizle()};
 const k=$("#kutu");k.ondragover=e=>{e.preventDefault();k.classList.add("ust")};k.ondragleave=()=>k.classList.remove("ust");k.ondrop=e=>{e.preventDefault();k.classList.remove("ust");al(e.dataTransfer.files[0])};
 const aracAc=()=>{$("#araclar").hidden=$("#all").checked};
 F.addEventListener("change",e=>{const x=e.target;if(x.id=="foto")return;if(x.name=="fit"){sayac();motorCiz()}if(x.id=="all")aracAc();if(x.id=="enH"){enHep=x.checked;motorCiz();$("#enH").focus()}if(x.name=="en")x.checked?enSec.add(x.value):enSec.delete(x.value);if(x.id=="c")fotoCiz();$("#e-arac").hidden=true;kirli=true;onizle()});
 F.addEventListener("input",e=>{const w=e.target.closest(".fld.bad");if(w){w.classList.remove("bad");e.target.removeAttribute("aria-invalid")}kirli=true;onizle()});
 F.onsubmit=e=>{e.preventDefault();const x=topla(),bos={n:x.n,c:x.c,mk:x.mk,oem:x.oem,p:x.p>0,o:x.o===undefined||x.o>(x.p||0),s:Number.isInteger(x.s)};let ilk=null;
  Object.entries(bos).forEach(([id,ok])=>{$("#w-"+id).classList.toggle("bad",!ok);$("#"+id).setAttribute("aria-invalid",!ok);if(!ok)ilk=ilk||$("#"+id)});
  const motorsuz=x.en&&BR.find(b=>CARS[b].some(m=>x.fit.includes(m[0]))&&!ENG[b].some(m=>x.en.includes(m)));
  const ah=!x.all&&!x.fit.length?"En az bir model seç ya da “Bütün araçlara uyar”ı aç.":motorsuz?`${motorsuz} için en az bir motor seç ya da bütün motorları aç.`:"";
  $("#e-arac").textContent=ah;$("#e-arac").hidden=!ah;
  if(ilk||ah){(ilk||$("#arac")).focus();bildir("Eksik ya da hatalı alanları düzelt.");return}
  const ikiz=P.find(y=>y.id!=x.id&&y.oem.replace(/\s/g,"")==x.oem.replace(/\s/g,"")&&y.mk==x.mk);
  const yap=()=>{if(kaydet(eski?P.map(y=>y.id==x.id?x:y):[x,...P])){kirli=false;S.q=S.c=S.d="";location.hash="liste";bildir(eski?"Değişiklikler kaydedildi":`${x.n} siteye eklendi`)}};
  ikiz?sor("Bu ürün zaten olabilir",`${ikiz.mk} ${ikiz.n} aynı parça numarasıyla kayıtlı. Yine de kaydedilsin mi?`,"Yine de kaydet",yap):yap()};
 kirliMi=()=>kirli;sayac();motorCiz();aracAc();fotoCiz();onizle()};

/* ---------- siparişler ---------- */
const G={q:"",d:""};
const odeme=o=>o.od=="kart"?["Kartla ödendi","ok"]:o.odendi?["Havale geldi","ok"]:o.d=="iptal"?["Havale",""]:["Havale bekleniyor","bek"];
const rozet=()=>{const n=SIPARIS.oku().filter(o=>o.d=="yeni").length;$("#nSn").hidden=!n;$("#nSn").textContent=n;$("#nSn").setAttribute("aria-label",n+" yeni")};
const sipSatir=()=>{const A=SIPARIS.oku(),q=G.q.toLocaleLowerCase("tr").replace(/\s/g,""),L=A.filter(o=>(!G.d||o.d==G.d)&&(!q||[o.no,o.ad,o.tel,...o.ur.map(u=>u.oem+u.n)].join("|").toLocaleLowerCase("tr").replace(/\s/g,"").includes(q)));
 $("#sd2").innerHTML=[["","Hepsi"],...Object.entries(DURUM)].map(([k,v])=>`<button class="${G.d==k?"on":""}" aria-pressed="${G.d==k}" data-gd="${k}">${v} <span>${k?A.filter(o=>o.d==k).length:A.length}</span></button>`).join("");
 $("#sl").innerHTML=L.length?L.map(o=>{const od=odeme(o),n=o.ur.reduce((a,u)=>a+u.q,0);return `<a class="sr" href="#siparis-${o.no}"><span class="s1"><b>${o.no}</b><small>${tarih(o.t)}</small></span><span class="s2"><b>${esc(o.ad)}</b><small>${esc(o.ilce)} / ${esc(o.il)}</small></span><span class="s3"><b>${esc(o.ur[0].n)}${o.ur.length>1?` ve ${o.ur.length-1} ürün daha`:""}</b><small>${n} adet</small></span><span class="s4"><b>${tl(o.top)}</b><small class="${od[1]}">${od[0]}</small></span><span class="dr ${o.d}">${DURUM[o.d]}</span></a>`}).join("")
 :`<div class="ybos"><h2>${A.length?"Bu seçime uyan sipariş yok":"Henüz sipariş yok"}</h2><p>${A.length?"Aramayı ya da durumu değiştir.":"Siteden bir deneme siparişi ver ya da örnek siparişleri ekle."}</p>${A.length?"":'<button class="btn ana" id="orn">Örnek siparişleri ekle</button>'}</div>`;
 if($("#orn"))$("#orn").onclick=ornekler};
/* sunum için açıkça örnek olan üç sipariş */
const ornekler=()=>{const u=(id,q,uy)=>{const p=byId(id);return p&&p.s>=q&&{id,n:p.n,mk:p.mk,oem:p.oem,p:p.p,q,uy}};let n=0;
 [{ad:"Örnek Müşteri 1",il:"Ankara",ilce:"Örnek ilçe",od:"kart",odendi:true,arac:"Opel Astra J 1.6 Benzin",ur:[u("p5",2,true)],g:26},{ad:"Örnek Müşteri 2",il:"İzmir",ilce:"Örnek ilçe",od:"havale",odendi:false,arac:"Volkswagen Golf 7 1.4 TSI",ur:[u("p2",1,true),u("p3",1,true)],g:5},{ad:"Örnek Müşteri 3",il:"İstanbul",ilce:"Örnek ilçe",od:"kart",odendi:true,arac:"Peugeot 308 1.6 HDi",ur:[u("p14",1,true),u("p20",1,false)],g:1}].forEach(({g,...o},i)=>{o.ur=o.ur.filter(Boolean);if(!o.ur.length)return;const ara=Math.round(o.ur.reduce((a,x)=>a+x.p*x.q,0)*100)/100,kargo=ara>=1500?0:89.9;
  const s=SIPARIS.ekle({...o,tel:"0500 000 00 0"+(i+1),mail:`ornek${i+1}@example.com`,adres:"Örnek Mahallesi, Örnek Sokak No: "+(i+1),not:i==2?"Balatanın uyduğundan emin değilim, arar mısınız?":"",ara,kup:0,kargo,top:Math.round((ara+kargo)*100)/100,t:Date.now()-g*36e5});if(s.no)n++});
 siparisler();bildir(n+" örnek sipariş eklendi")};
const siparisler=()=>{document.title="Siparişler · Yönetim";const A=SIPARIS.oku(),y=A.filter(o=>o.d=="yeni").length,b=A.filter(o=>o.od=="havale"&&!o.odendi&&o.d!="iptal").length;
 ana.innerHTML=`<div class="yt"><div><h1>Siparişler</h1><p>${y?y+" yeni sipariş seni bekliyor.":"Bekleyen yeni sipariş yok."}${b?` ${b} havale bekleniyor.`:""}</p></div></div><div class="sd2" id="sd2" role="group" aria-label="Durum"></div><input class="inp sq2" id="sq2" type="search" placeholder="Sipariş no, müşteri adı ya da telefon ara" aria-label="Sipariş ara" value="${esc(G.q)}"><div class="yl" id="sl"></div>`;
 sipSatir();rozet();$("#sq2").oninput=e=>{G.q=e.target.value;sipSatir()};$("#sd2").onclick=e=>{const b=e.target.closest("[data-gd]");if(b){G.d=b.dataset.gd;sipSatir();$(`[data-gd="${G.d}"]`).focus()}}};
const siparis=o=>{document.title=o.no+" · Yönetim";const od=odeme(o),bek=od[1]=="bek";
 const is=o.d=="yeni"?`<p>Parçaları kontrol et, sonra hazırlamaya başla.</p><button class="btn ana" id="iH">Hazırlamaya başla</button>`:o.d=="hazir"?`<form id="kf" novalidate><p>Paketi kargoya verince bilgileri yaz. Müşteri takip numarasını sipariş sayfasında görür.</p>${alan("firma","Kargo firması","",'maxlength="40"',"","Kargo firmasını yaz.")}${alan("takip","Takip numarası","",'maxlength="40" autocomplete="off"',"","Takip numarasını yaz.")}<button class="btn ana">Kargoya verildi</button></form>`:o.d=="kargo"?`<p>${esc(o.firma)} · Takip no: <b>${esc(o.takip)}</b></p><button class="btn ana" id="iT">Teslim edildi</button>`:o.d=="teslim"?`<p>Bu sipariş tamamlandı. ${esc(o.firma)} · ${esc(o.takip)}</p>`:"<p>Bu sipariş iptal edildi, ürünler stoğa geri eklendi.</p>";
 ana.innerHTML=`<a class="geri" href="#siparisler">Siparişlere dön</a><div class="yt sb"><div><h1>${o.no}</h1><p>${tarih(o.t)}</p></div><span class="dr ${o.d}">${DURUM[o.d]}</span></div>
 <div class="sg"><div>${o.not?`<section class="yb nt"><h2>Müşterinin notu</h2><p>${esc(o.not)}</p></section>`:""}
 <section class="yb"><h2>Ürünler</h2><p>${o.arac?`Müşterinin aracı: <b>${esc(o.arac)}</b>`:"Müşteri sipariş verirken araç seçmemiş."}</p><ul class="su">${o.ur.map(u=>{const p=byId(u.id);return `<li><div class="fo">${p?`<img src="${imgOf(p)}" alt="">`:""}</div><div><b>${esc(u.n)}</b><small>${esc(u.mk)} · ${esc(u.oem)}</small>${u.uy===false?'<em class="uyr">Müşterinin aracına uymuyor, göndermeden önce ara</em>':u.uy?'<em class="uyg">Aracına uyuyor</em>':""}</div><span>${u.q} adet</span><strong>${tl(u.p*u.q)}</strong></li>`}).join("")}</ul>
 <dl class="tp"><div><dt>Ara toplam</dt><dd>${tl(o.ara)}</dd></div>${o.kup?`<div><dt>Kupon</dt><dd>−${tl(o.kup)}</dd></div>`:""}<div><dt>Kargo</dt><dd>${o.kargo?tl(o.kargo):"Ücretsiz"}</dd></div><div class="t"><dt>Toplam</dt><dd>${tl(o.top)}</dd></div></dl></section>
 <section class="yb"><h2>Müşteri ve teslimat</h2><dl class="ms"><div><dt>Ad soyad</dt><dd>${esc(o.ad)}</dd></div><div><dt>Telefon</dt><dd><a href="tel:${esc(o.tel.replace(/[^\d+]/g,""))}">${esc(o.tel)}</a></dd></div><div><dt>E-posta</dt><dd>${esc(o.mail)}</dd></div><div><dt>Adres</dt><dd>${esc(o.adres)}, ${esc(o.ilce)} / ${esc(o.il)}</dd></div></dl></section></div>
 <aside><section class="yb"><h2>Sıradaki adım</h2>${is}</section><section class="yb"><h2>Ödeme</h2><p><span class="od ${od[1]}">${od[0]}</span></p>${bek?`<p>Banka hesabında ${tl(o.top)} tutarını ve açıklamada ${o.no} yazdığını kontrol et.</p><button class="ghost" id="iO">Havale geldi</button>`:""}</section>
 ${o.d=="yeni"||o.d=="hazir"?'<button class="ghost sil" id="iX">Siparişi iptal et</button>':""}</aside></div>`;
 const yap=(y,m)=>{SIPARIS.degis(o.no,y);siparis(SIPARIS.bul(o.no));rozet();bildir(m)};
 if($("#iO"))$("#iO").onclick=()=>yap({odendi:true},"Havale geldi olarak işaretlendi");
 if($("#iH"))$("#iH").onclick=()=>bek?sor("Havale henüz gelmedi","Ödeme gelmeden hazırlamaya başlamak istiyor musun?","Yine de başla",()=>yap({d:"hazir"},"Sipariş hazırlanıyor"),true):yap({d:"hazir"},"Sipariş hazırlanıyor");
 if($("#iT"))$("#iT").onclick=()=>yap({d:"teslim"},"Sipariş teslim edildi");
 if($("#iX"))$("#iX").onclick=()=>sor("Sipariş iptal edilsin mi?",`Ürünler stoğa geri eklenir.${o.odendi?" Müşterinin ödemesini ayrıca iade etmen gerekir.":""} Geri alınamaz.`,"Siparişi iptal et",()=>{SIPARIS.iptal(o.no);siparis(SIPARIS.bul(o.no));rozet();bildir("Sipariş iptal edildi, stok geri eklendi")});
 if($("#kf")){$("#kf").oninput=e=>e.target.closest(".fld").classList.remove("bad");$("#kf").onsubmit=e=>{e.preventDefault();const b=["firma","takip"].filter(k=>{const z=!$("#"+k).value.trim();$("#w-"+k).classList.toggle("bad",z);return z});if(b.length){$("#"+b[0]).focus();return}const go=()=>yap({d:"kargo",firma:$("#firma")?.value.trim(),takip:$("#takip")?.value.trim()},"Sipariş kargoda");bek?sor("Havale henüz gelmedi","Ödeme gelmeden kargoya vermek istiyor musun?","Yine de kargoya ver",go,true):go()}}};

/* ---------- sayfalar ---------- */
let kirliMi=()=>false,son="";
const ciz=()=>{const h=location.hash.slice(1);kirliMi=()=>false;if(h=="yeni")form();else if(h.startsWith("duzenle-")&&byId(h.slice(8)))form(byId(h.slice(8)));else if(h=="liste")liste();else if(h.startsWith("siparis-")&&SIPARIS.bul(h.slice(8)))siparis(SIPARIS.bul(h.slice(8)));else siparisler();const u=h=="yeni"||h=="liste"||h.startsWith("duzenle");[["#nU",u],["#nS",!u]].forEach(([s,v])=>v?$(s).setAttribute("aria-current","page"):$(s).removeAttribute("aria-current"));rozet();son=location.hash;scrollTo(0,0)};
/* kaydedilmemiş formdan çıkarken sorar */
document.addEventListener("click",e=>{const a=e.target.closest('a[href^="#"]');if(a&&kirliMi()){e.preventDefault();sor("Kaydetmeden çıkılsın mı?","Bu formda yazdıkların kaybolur.","Çık",()=>{kirliMi=()=>false;location.hash=a.getAttribute("href")})}});
addEventListener("beforeunload",e=>{if(kirliMi())e.preventDefault()});
/* başka sekmede sipariş gelince ya da stok değişince ekran tazelenir; açık form bozulmaz */
addEventListener("storage",e=>{if(!acik())return;if(e.key!=DEPO.anahtar&&e.key!=SIPARIS.anahtar)return;P=DEPO.oku();rozet();const h=location.hash.slice(1),f=document.activeElement;if(h=="yeni"||h.startsWith("duzenle")||$("#dlg").open||(f&&f.matches("#y input")))return;if(h=="liste")satirlar();else if(!h.startsWith("siparis-"))siparisler()});
addEventListener("hashchange",()=>{if(acik()&&location.hash!=son)ciz()});

/* ---------- giriş ----------
   Sunum sürümü: kullanıcı adı ve şifre bu dosyada yazılı, gerçek koruma sağlamaz.
   Gerçek sistemde giriş veritabanı tarafında yapılacak. */
const GIRIS={kullanici:"1",sifre:"1"},OTURUM="bma-yonetim-giris";
const acik=()=>sessionStorage.getItem(OTURUM)=="1";
const kilitle=k=>{document.body.classList.toggle("kilit",k);if(k){$("#gF").reset();$("#gHata").hidden=true;$("#gK").focus()}else ciz()};
$("#gF").addEventListener("submit",e=>{e.preventDefault();const k=$("#gK").value.trim(),s=$("#gS").value,h=$("#gHata");
 if(!k||!s){h.textContent="Kullanıcı adını ve şifreni yaz.";h.hidden=false;(k?$("#gS"):$("#gK")).focus();return}
 if(k!=GIRIS.kullanici||s!=GIRIS.sifre){h.textContent="Kullanıcı adı ya da şifre yanlış.";h.hidden=false;$("#gS").value="";$("#gS").focus();return}
 sessionStorage.setItem(OTURUM,"1");kilitle(false)});
$("#cikis").addEventListener("click",()=>{const c=()=>{sessionStorage.removeItem(OTURUM);kirliMi=()=>false;kilitle(true)};kirliMi()?sor("Çıkış yapılsın mı?","Bu formda yazdıkların kaybolur.","Çıkış yap",c):c()});
kilitle(!acik());
}
