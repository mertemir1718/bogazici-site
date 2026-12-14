const SHAPES={
sedan:{w:[60,180],r:16,arch:20,cy:84,dx:0,
 body:"M18 84C12 84 10 80 10 74L11 68C12 63 16 61 24 60L66 55C76 47 88 39 101 36.5L148 35.5C160 35.5 170 43 182 52L214 55C222 56 228 60 229 66L230 80C230 83 228 84 224 84L200 84A20 20 0 0 0 160 84L80 84A20 20 0 0 0 40 84Z",
 win:["M73 56C83 48 93 41.5 103 39.5L123 39L123 55.5Z","M127 39L147 39C156 39.5 165 45 173 53L127 55.5Z"],
 door:[[124,57,123,82]],head:"M11 66L25 62.5L24 67.5L11.5 70Z",tail:"M223 59.5L229.5 63L230 70L223 67.5Z",belt:"M26 61.5L66 57M150 56L213 57"},
hatch:{w:[60,172],r:16,arch:20,cy:84,dx:16,
 body:"M18 84C12 84 10 80 10 74L11 68C12 63 16 61 24 60L66 54C75 46 88 37 102 34.5L160 33.5C170 33.5 177 38 183 45.5L195 59C199 64 200 70 200 77L199.5 81C199.3 83 198 84 195 84L192 84A20 20 0 0 0 152 84L80 84A20 20 0 0 0 40 84Z",
 win:["M73 55C83 46.5 93 40 104 37.5L126 37L126 54Z","M130 37L159 37C167 37.5 174 42 179 48.5L183 54L130 54Z"],
 door:[[128,55,127,82]],head:"M11 66L25 62.5L24 67.5L11.5 70Z",tail:"M194 59L199 63L199.5 70L195 68Z",belt:"M26 61.5L66 56.5M140 55L190 57"},
suv:{w:[62,182],r:18,arch:22,cy:82,dx:0,
 body:"M18 82C12 82 10 78 10 72L10 60C11 55 15 52 22 51L64 46.5C73 36 84 25 97 21.5L170 20.5C182 20.5 191 27 199 36L213 46C222 48 228 52 229 58L230 77C230 80.5 228 82 225 82L204 82A22 22 0 0 0 160 82L84 82A22 22 0 0 0 40 82Z",
 win:["M72 47C81 38 90 28 99 25L128 24.5L128 46Z","M132 24.5L169 24.5C178 25 186 31 193 40L196 46L132 46Z"],
 door:[[130,47,129,78]],head:"M10.5 58L25 54L24.5 59.5L11 62Z",tail:"M223 48.5L229 52.5L229.5 60L223 57.5Z",belt:"M24 53L64 48.5M150 47.5L212 48.5",rail:"M101 19.2L168 18.4",clad:true},
mpv:{w:[60,178],r:16,arch:20,cy:84,dx:6,
 body:"M18 84C12 84 10 80 10 74L11 66C12 61 16 58 24 56L54 50C64 38 79 26.5 96 22.5L188 21.5C199 21.5 205 27 209 37L215.5 57C217.5 63 218 71 218 79C218 82.5 216.5 84 213 84L198 84A20 20 0 0 0 158 84L80 84A20 20 0 0 0 40 84Z",
 win:["M60 50C70 39.5 82 30.5 98 26.5L122 26L122 48Z","M126 26L160 26L160 48L126 48Z","M164 26L187 26C195 26.5 200 31 203 39.5L205.5 48L164 48Z"],
 door:[[124,49,123,82],[162,49,162,82]],head:"M11 64L25 60.5L24 65.5L11.5 68Z",tail:"M212 44L216.5 47L217.5 58L213 56Z",belt:"M26 58L54 52.5M130 50L208 51"},
van:{w:[60,178],r:16,arch:20,cy:84,dx:6,
 body:"M18 84C12 84 10 80 10 74L11 66C12 61 16 58 24 56L52 50C61 37 76 23 94 19L192 18C202 18 207 23 209 32L216 56C217.5 63 218 71 218 79C218 82.5 216.5 84 213 84L198 84A20 20 0 0 0 158 84L80 84A20 20 0 0 0 40 84Z",
 win:["M58 50C68 38.5 80 27.5 96 23.5L120 23L120 48Z"],
 door:[[122,22,122,82],[150,50,150,82]],head:"M11 64L25 60.5L24 65.5L11.5 68Z",tail:"M212 40L216.5 43L217.5 58L213 56Z",belt:"M26 58L52 52.5"}
};

const PAINT={silver:"#b9bfc7",white:"#dfe3e6",black:"#3a3f47",red:"#c2353d",blue:"#3567b0",grey:"#7d848e",wine:"#7d2a35",beige:"#c4b293",yellow:"#d9a92e",green:"#3f6b5d"};
const carDefs=()=>`<pattern id="hatch" width="5" height="5" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><line x1="0" y1="0" x2="0" y2="5" stroke="currentColor" stroke-width=".7" opacity=".55"/></pattern>`;
const wheelL=(x,y,r,cl)=>`<circle cx="${x}" cy="${y}" r="${r}" class="ln tire"/><circle cx="${x}" cy="${y}" r="${(r*.62).toFixed(1)}" class="ln"/><circle cx="${x}" cy="${y}" r="${(r*.18).toFixed(1)}" class="ln"/>${cl?`<path d="M${x-r-5} ${y}H${x+r+5}M${x} ${y-r-5}V${y+r+5}" class="cl"/>`:""}`;
/* line drawing of a body type; paint shows as a faint tint so models stay told apart */
const carBody=(t,paint,cl)=>{const s=SHAPES[t];return `<g transform="translate(${s.dx} 0)"><path d="${s.body}" class="ln body" style="fill:color-mix(in srgb,${PAINT[paint]||"#fff"} 16%,#fff)"/>${s.win.map(w=>`<path d="${w}" class="ln glass"/>`).join("")}${s.rail?`<path d="${s.rail}" class="ln"/>`:""}${s.door.map(d=>`<path d="M${d[0]} ${d[1]}L${d[2]} ${d[3]}" class="ln thin"/>`).join("")}<path d="${s.head}" class="ln thin"/><path d="${s.tail}" class="ln thin"/>${s.w.map(x=>wheelL(x,s.cy,s.r,cl)).join("")}</g>`};
const carSVG=(t,paint)=>`<svg class="drw" viewBox="0 0 240 108" aria-hidden="true"><path d="M4 ${SHAPES[t].cy+SHAPES[t].r}H236" class="gl"/>${carBody(t,paint,false)}</svg>`;
/* the catalogue plate: big side elevation with numbered callouts that lead to part groups */
const PLATE_CALLOUTS=[["Motor grubu",s=>[s.dx+44,s.cy-30],[10,24]],["Filtreler",s=>[s.dx+60,s.cy-22],[170,24]],["Kaporta",s=>[s.dx+120,(s.cy-48)],[318,24]],["Aydınlatma",s=>[s.dx+16,s.cy-16],[0,300]],["Fren sistemi",s=>[s.dx+s.w[0],s.cy],[150,300]],["Debriyaj",s=>[s.dx+(s.w[0]+s.w[1])/2,s.cy-2],[318,300]],["Süspansiyon",s=>[s.dx+s.w[1],s.cy-s.r-2],[440,300]],["Elektrik",s=>[s.dx+200,s.cy-30],[454,24]]];
const plateSVG=(t,paint)=>{const s=SHAPES[t],k=2.15,ox=42,oy=58;const P=([x,y])=>[ox+x*k,oy+y*k];
 const calls=PLATE_CALLOUTS.map((c,i)=>{const a=P(c[1](s)),b=[c[2][0]+20,c[2][1]+(c[2][1]<100?0:0)];const by=c[2][1]<100?b[1]+14:b[1]-14;
  return `<a href="#parcalar" data-cat="${c[0]}" class="co" style="--i:${i}"><path d="M${a[0].toFixed(1)} ${a[1].toFixed(1)}L${b[0]} ${by}" class="lead"/><circle cx="${a[0].toFixed(1)}" cy="${a[1].toFixed(1)}" r="2.6" class="dot"/><circle cx="${b[0]}" cy="${b[1]}" r="14" class="bal"/><text x="${b[0]}" y="${b[1]+5}" class="num">${i+1}</text><text x="${b[0]+22}" y="${b[1]+5}" class="lbl">${c[0]}</text></a>`}).join("");
 return `<svg class="plate" viewBox="0 0 600 330" role="img" aria-label="Aracın yan görünüşü, parça gruplarına giden numaralı işaretlerle"><path d="M10 ${oy+(s.cy+s.r)*k}H590" class="gl"/><g transform="translate(${ox} ${oy}) scale(${k})" class="car">${carBody(t,paint,true)}</g>${calls}</svg>`};
