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

const PAINT={silver:"#b9bfc7",white:"#f1f4f6",black:"#3a3f47",red:"#c2353d",blue:"#3567b0",grey:"#7d848e",wine:"#7d2a35",beige:"#c4b293",yellow:"#d9a92e",green:"#3f6b5d"};
const carDefs=()=>`<linearGradient id="cshade" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff" stop-opacity=".5"/><stop offset=".42" stop-color="#fff" stop-opacity=".1"/><stop offset=".56" stop-color="#000" stop-opacity=".04"/><stop offset="1" stop-color="#000" stop-opacity=".38"/></linearGradient><linearGradient id="cglass" x1="0" y1="0" x2=".5" y2="1"><stop offset="0" stop-color="#5b6b78"/><stop offset=".5" stop-color="#2b363f"/><stop offset="1" stop-color="#182027"/></linearGradient><linearGradient id="crim" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#eef1f3"/><stop offset="1" stop-color="#9aa4ac"/></linearGradient><radialGradient id="cground"><stop offset="0" stop-color="#10181f" stop-opacity=".34"/><stop offset="1" stop-color="#10181f" stop-opacity="0"/></radialGradient>`;
/* lastik, jant, beş kol */
const wheelL=(x,y,r)=>{const k=r*.66,n=a=>[(x+Math.cos(a)*k*.9).toFixed(1),(y+Math.sin(a)*k*.9).toFixed(1)];
 return `<circle cx="${x}" cy="${y}" r="${r}" fill="#1a2026"/><circle cx="${x}" cy="${y}" r="${k.toFixed(1)}" fill="#39434b"/><path d="${[0,1,2,3,4].map(i=>{const a=-Math.PI/2+i*Math.PI*.4,p=n(a-.17),q=n(a+.17);return `M${x} ${y}L${p}L${q}Z`}).join("")}" fill="url(#crim)" stroke="#cfd6db" stroke-width="1.6" stroke-linejoin="round"/><circle cx="${x}" cy="${y}" r="${k.toFixed(1)}" fill="none" stroke="#c3cbd1" stroke-width="1.5"/><circle cx="${x}" cy="${y}" r="${(r*.16).toFixed(1)}" fill="#78838c"/>`};
/* boyalı gövde: renk, üstüne ışık-gölge, koyu cam, farlar, tekerlekler */
const carBody=(t,paint)=>{const s=SHAPES[t],c=PAINT[paint]||"#b9bfc7";return `<g transform="translate(${s.dx} 0)">${s.w.map(x=>`<circle cx="${x}" cy="${s.cy}" r="${s.arch}" fill="#12181d"/>`).join("")}<path d="${s.body}" fill="${c}"/><path d="${s.body}" fill="url(#cshade)" stroke="#10181f" stroke-opacity=".32" stroke-width=".8"/>${s.win.map(w=>`<path d="${w}" fill="url(#cglass)"/>`).join("")}${s.rail?`<path d="${s.rail}" fill="none" stroke="#39434b" stroke-width="2" stroke-linecap="round"/>`:""}<path d="${s.belt}" fill="none" stroke="#fff" stroke-opacity=".55" stroke-width="1" stroke-linecap="round"/>${s.door.map(d=>`<path d="M${d[0]} ${d[1]}L${d[2]} ${d[3]}" stroke="#10181f" stroke-opacity=".35" stroke-width=".8"/>`).join("")}<path d="M${s.door[0][0]+5} ${s.door[0][1]+8}h8" stroke="#10181f" stroke-opacity=".5" stroke-width="1.6" stroke-linecap="round"/><path d="${s.head}" fill="#f3f8fb" stroke="#10181f" stroke-opacity=".4" stroke-width=".6"/><path d="${s.tail}" fill="#c8262e"/>${s.w.map(x=>wheelL(x,s.cy,s.r)).join("")}</g>`};
const carSVG=(t,paint)=>`<svg class="drw" viewBox="0 0 240 108" aria-hidden="true"><ellipse cx="${SHAPES[t].dx+120}" cy="${SHAPES[t].cy+SHAPES[t].r}" rx="116" ry="6" fill="url(#cground)"/>${carBody(t,paint)}</svg>`;
