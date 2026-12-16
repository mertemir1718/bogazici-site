/* araç fotoğrafları: "Marka|Model":[dosya, özgün ad, fotoğrafçı, lisans, kaynak sayfası]
   Listede olmayan model çizimle gösterilir. Wikimedia Commons fotoğraflarının arka planları silindi, küçültüldü. */
const ARACFOTO={
 /* firmadan/kullanıcıdan gelen resimler (yalnızca dosya adı) */
 "Opel|Astra G":["astra-g"],
 "Opel|Astra H":["astra-h"],
 "Opel|Astra J":["astra-j"],
 "Opel|Astra K":["astra-k"],
 "Opel|Astra L":["astra-l"],
 "Opel|Corsa C":["corsa-c"],
 "Opel|Corsa D":["corsa-d"],
 "Opel|Corsa E":["corsa-e"],
 "Opel|Corsa F":["corsa-f"],
 /* Wikimedia Commons */
 "Opel|Insignia":["insignia","Opel Insignia 20090717 front","M 93","Attribution","https://commons.wikimedia.org/wiki/File:Opel_Insignia_20090717_front.jpg"],
 "Opel|Vectra C":["vectra-c","Opel Vectra C front 20080331","Rudolf Stricker","CC BY-SA 3.0","https://commons.wikimedia.org/wiki/File:Opel_Vectra_C_front_20080331.jpg"],
 "Opel|Meriva":["meriva","Opel Meriva B front 20100612","M 93","Attribution","https://commons.wikimedia.org/wiki/File:Opel_Meriva_B_front_20100612.jpg"],
 "Opel|Zafira":["zafira","Opel Zafira B Facelift front 20090923","M 93","Attribution","https://commons.wikimedia.org/wiki/File:Opel_Zafira_B_Facelift_front_20090923.jpg"],
 "Opel|Mokka":["mokka","Opel Mokka 1.4 Turbo ecoFLEX Innovation – Frontansicht, 13. Oktober 2015, Düsseldorf","M 93","CC BY-SA 3.0 de","https://commons.wikimedia.org/wiki/File:Opel_Mokka_1.4_Turbo_ecoFLEX_Innovation_%E2%80%93_Frontansicht,_13._Oktober_2015,_D%C3%BCsseldorf.jpg"],
 "Opel|Combo":["combo","Opel Combo 1.6 CDTI Edition (D) – Frontansicht, 18. März 2012, Wuppertal","M 93","CC BY-SA 3.0 de","https://commons.wikimedia.org/wiki/File:Opel_Combo_1.6_CDTI_Edition_(D)_%E2%80%93_Frontansicht,_18._M%C3%A4rz_2012,_Wuppertal.jpg"]
};
const LISANS={"CC BY-SA 2.0":"by-sa/2.0/","CC BY-SA 2.0 de":"by-sa/2.0/de/","CC BY-SA 3.0":"by-sa/3.0/","CC BY-SA 3.0 de":"by-sa/3.0/de/","CC BY-SA 4.0":"by-sa/4.0/","CC BY 2.0":"by/2.0/","CC BY 3.0":"by/3.0/","CC BY 4.0":"by/4.0/","CC0":"zero/1.0/"};
const carPic=(b,m)=>{const f=ARACFOTO[b+"|"+m[0]];return f?`<img class="cfo" src="img/arac/${f[0]}.webp" alt="" width="480" height="250" loading="lazy">`:carSVG(m[2],m[3])};
