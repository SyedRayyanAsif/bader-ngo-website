import { useId } from 'react';

/* Original illustrated scenes used wherever a photograph has not been supplied yet.
   Each scene is drawn on an 800x500 canvas and cropped with "slice" so it fills any ratio. */

const THEMES = {
  dawn:  { sky: ['#cde6dd', '#f7e8c4'], sun: '#f2c262', far: '#a6cfc3', mid: '#63a898', near: '#1f7d70', deep: '#0f4c45', warm: '#e9b44c', clay: '#c4552d', light: '#fbf8f2' },
  sky:   { sky: ['#b9daf0', '#eef7f6'], sun: '#fbe08a', far: '#a8d3cc', mid: '#6bb3a1', near: '#2c8a77', deep: '#0f4c45', warm: '#e9b44c', clay: '#c4552d', light: '#fbf8f2' },
  sand:  { sky: ['#f6dfb2', '#fcf3df'], sun: '#f0b94d', far: '#e2c79a', mid: '#cfa66c', near: '#a97d45', deep: '#5a3f1f', warm: '#e9b44c', clay: '#c4552d', light: '#fbf8f2' },
  night: { sky: ['#0a2530', '#1c5560'], sun: '#f6e3a1', far: '#1f5560', mid: '#16424c', near: '#0d2f38', deep: '#071d25', warm: '#e9b44c', clay: '#e08a5b', light: '#fbf8f2', stars: true },
  warm:  { sky: ['#f4cfb2', '#fcefe0'], sun: '#f0a24d', far: '#e6b690', mid: '#cf9068', near: '#9c5f3c', deep: '#4d2a17', warm: '#e9b44c', clay: '#c4552d', light: '#fbf8f2' },
};

const SCENE_THEME = {
  hero: 'dawn', hands: 'dawn', qurban: 'sand', coins: 'sand', heart: 'warm', water: 'sky', mosque: 'dawn',
  children: 'sand', sponsor: 'dawn', quran: 'night', ramadan: 'night', food: 'sand', tents: 'warm',
  school: 'sky', health: 'sky', globe: 'dawn',
};

const SKIN = ['#c89466', '#a9744b', '#d9a679', '#8a5a3a'];

function Hills({ c, o }) {
  return (
    <g>
      <path d={`M0 330 C 120 ${290 + o} 240 320 380 300 S 640 ${282 - o} 800 310 V500 H0Z`} fill={c.far} />
      <path d={`M0 380 C 150 ${350 - o} 300 390 460 365 S 700 340 800 ${375 + o} V500 H0Z`} fill={c.mid} />
      <path d="M0 432 C 200 412 420 452 600 428 S 760 418 800 428 V500 H0Z" fill={c.near} />
    </g>
  );
}

function Stars({ c }) {
  const pts = [[80, 60], [160, 120], [260, 40], [340, 100], [470, 50], [560, 130], [650, 70], [730, 140], [120, 200], [700, 220], [30, 150], [600, 30]];
  return (
    <g fill={c.light}>
      {pts.map(([x, y], i) => (
        <circle key={i} cx={x} cy={y} r={i % 3 === 0 ? 2.4 : 1.4} opacity={0.5 + (i % 4) * 0.12} />
      ))}
    </g>
  );
}

function Kid({ x, h = 120, body, skin, hair = '#2b1d14', girl = false }) {
  const legH = h * 0.38;
  return (
    <g transform={`translate(${x} 432)`}>
      <ellipse cx="0" cy="2" rx="26" ry="5" fill="#000" opacity=".12" />
      <rect x={-13} y={-legH} width="9" height={legH} rx="3" fill="#33384a" />
      <rect x={4} y={-legH} width="9" height={legH} rx="3" fill="#33384a" />
      {girl ? (
        <path d={`M-24 ${-legH + 8} L-14 ${-h * 0.74} H14 L24 ${-legH + 8}Z`} fill={body} />
      ) : (
        <rect x="-17" y={-h * 0.74} width="34" height={h * 0.38} rx="9" fill={body} />
      )}
      <rect x="-30" y={-h * 0.72} width="9" height={h * 0.3} rx="4.5" fill={body} transform={`rotate(14 -25 ${-h * 0.72})`} />
      <rect x="21" y={-h * 0.72} width="9" height={h * 0.3} rx="4.5" fill={body} transform={`rotate(-14 25 ${-h * 0.72})`} />
      <circle cx="0" cy={-h * 0.86} r={h * 0.14} fill={skin} />
      <path d={`M${-h * 0.15} ${-h * 0.88} a${h * 0.15} ${h * 0.15} 0 0 1 ${h * 0.3} 0 q-${h * 0.08} -${h * 0.05} -${h * 0.3} 0z`} fill={hair} />
      {girl && <path d={`M${-h * 0.15} ${-h * 0.86} q-6 ${h * 0.2} 2 ${h * 0.24} M${h * 0.15} ${-h * 0.86} q6 ${h * 0.2} -2 ${h * 0.24}`} stroke={hair} strokeWidth="6" fill="none" strokeLinecap="round" />}
    </g>
  );
}

function Mosque({ c, x = 400, s = 1, tone }) {
  const wall = tone || '#efe6d2';
  return (
    <g transform={`translate(${x} 432) scale(${s})`}>
      <rect x="-190" y="-60" width="380" height="60" fill={wall} />
      <path d="M-120 -60 V-120 Q-120 -128 -112 -128 H112 Q120 -128 120 -120 V-60Z" fill={wall} />
      <path d="M-82 -128 a82 82 0 0 1 164 0Z" fill={c.deep} />
      <rect x="-3" y="-232" width="6" height="26" fill={c.warm} />
      <path d="M0 -258 a15 15 0 1 0 8 26 a12 12 0 1 1 -8 -26z" fill={c.warm} />
      {[-190, 190].map((mx) => (
        <g key={mx} transform={`translate(${mx} 0)`}>
          <rect x="-13" y="-230" width="26" height="230" fill={wall} />
          <rect x="-18" y="-170" width="36" height="8" fill={c.deep} />
          <path d="M-14 -230 L0 -272 L14 -230Z" fill={c.deep} />
          <rect x="-4" y="-120" width="8" height="30" rx="4" fill={c.deep} opacity=".7" />
        </g>
      ))}
      <path d="M-170 -60 a28 28 0 0 1 56 0Z M114 -60 a28 28 0 0 1 56 0Z" fill={c.deep} opacity=".85" />
      {[-84, -28, 28, 84].map((ax) => (
        <path key={ax} d={`M${ax - 14} 0 V-34 a14 14 0 0 1 28 0 V0Z`} fill={c.deep} opacity=".85" />
      ))}
      <path d="M-34 0 V-54 a34 34 0 0 1 68 0 V0Z" fill={c.clay} />
    </g>
  );
}

const SCENES = {
  water: (c) => (
    <g>
      <ellipse cx="400" cy="434" rx="130" ry="12" fill={c.deep} opacity=".22" />
      <rect x="320" y="340" width="160" height="92" rx="6" fill="#d9cdb4" />
      <path d="M320 366h160M320 394h160M360 340v26M440 340v26M400 366v28M360 394v38M440 394v38" stroke="#b8a888" strokeWidth="3" fill="none" />
      <ellipse cx="400" cy="340" rx="82" ry="16" fill="#e8dfca" />
      <ellipse cx="400" cy="341" rx="66" ry="11" fill={c.deep} />
      <ellipse cx="400" cy="344" rx="56" ry="7" fill="#5bb6d6" />
      <rect x="326" y="232" width="10" height="110" fill={c.deep} />
      <rect x="464" y="232" width="10" height="110" fill={c.deep} />
      <path d="M308 236 L400 182 L492 236Z" fill={c.clay} />
      <rect x="330" y="238" width="140" height="8" fill={c.deep} />
      <path d="M400 246v60" stroke="#6b5a3e" strokeWidth="3" />
      <path d="M386 306h28l-4 24h-20z" fill={c.warm} />
      <g>
        <rect x="598" y="366" width="40" height="66" rx="4" fill={c.deep} />
        <rect x="609" y="304" width="18" height="66" fill="#46605c" />
        <path d="M600 304h58l10 -22" stroke="#46605c" strokeWidth="9" fill="none" strokeLinecap="round" />
        <path d="M638 396c16 0 22 6 22 16" stroke="#5bb6d6" strokeWidth="6" fill="none" strokeLinecap="round" />
        <path d="M660 418c5 9 9 14 0 20c-9-6-5-11 0-20z" fill="#5bb6d6" />
      </g>
      <g fill={c.warm}>
        <rect x="190" y="388" width="34" height="44" rx="6" />
        <rect x="232" y="398" width="30" height="34" rx="6" />
        <rect x="198" y="380" width="14" height="8" rx="2" fill={c.deep} />
      </g>
      <Kid x={150} h={104} body={c.clay} skin={SKIN[1]} />
      <Kid x={690} h={96} body={c.warm} skin={SKIN[0]} girl />
    </g>
  ),
  mosque: (c) => (
    <g>
      <Mosque c={c} x={400} s={1.05} />
      <Kid x={160} h={100} body={c.warm} skin={SKIN[1]} />
      <Kid x={650} h={110} body={c.clay} skin={SKIN[2]} girl />
      <g fill={c.deep}>
        <rect x="90" y="330" width="8" height="100" /><circle cx="94" cy="318" r="30" fill={c.mid} />
        <rect x="716" y="340" width="8" height="90" /><circle cx="720" cy="326" r="26" fill={c.mid} />
      </g>
    </g>
  ),
  children: (c) => (
    <g>
      <g transform="translate(560 432)">
        <rect x="-70" y="-110" width="140" height="110" fill="#efe6d2" />
        <path d="M-84 -110 L0 -170 L84 -110Z" fill={c.clay} />
        <rect x="-16" y="-62" width="32" height="62" rx="3" fill={c.deep} />
        <rect x="-56" y="-88" width="26" height="26" rx="2" fill={c.sky ? c.sky[0] : '#cde6dd'} />
        <rect x="30" y="-88" width="26" height="26" rx="2" fill="#cde6dd" />
      </g>
      <Kid x={230} h={108} body="#3f8fb0" skin={SKIN[0]} />
      <Kid x={320} h={130} body={c.clay} skin={SKIN[1]} girl />
      <Kid x={410} h={98} body={c.warm} skin={SKIN[2]} />
      <path d="M255 360 L295 358 M345 360 L385 362" stroke={SKIN[0]} strokeWidth="7" strokeLinecap="round" />
      <g transform="translate(120 300)"><path d="M0 0c-14-18 -36 -2 -22 16c8 10 22 20 22 20s14-10 22-20c14-18 -8-34 -22-16z" fill={c.clay} opacity=".9" /></g>
    </g>
  ),
  sponsor: (c) => (
    <g>
      <Mosque c={c} x={620} s={0.5} />
      <Kid x={330} h={150} body={c.deep} skin={SKIN[3]} />
      <Kid x={410} h={96} body={c.warm} skin={SKIN[0]} girl />
      <path d="M352 356 L392 362" stroke={SKIN[3]} strokeWidth="8" strokeLinecap="round" />
      <g transform="translate(372 190)"><path d="M0 0c-22-28 -56-4 -34 24c12 16 34 30 34 30s22-14 34-30c22-28 -12-52 -34-24z" fill={c.clay} /></g>
      <g transform="translate(150 410)" fill={c.deep}>
        <rect x="-24" y="-12" width="48" height="12" rx="2" fill={c.warm} />
        <rect x="-28" y="-26" width="56" height="12" rx="2" fill={c.light} />
        <rect x="-22" y="-38" width="44" height="12" rx="2" fill={c.clay} />
      </g>
    </g>
  ),
  quran: (c) => (
    <g>
      <g opacity=".22" fill={c.warm}>
        <path d="M400 330 L180 0 H280Z M400 330 L360 0 H440Z M400 330 L520 0 H620Z" />
      </g>
      <g transform="translate(400 432)">
        <path d="M-90 0 L0 -110 L90 0" stroke={c.deep} strokeWidth="14" fill="none" strokeLinejoin="round" />
        <path d="M-92 0 L-4 -118" stroke="#8a5a3a" strokeWidth="10" />
        <path d="M92 0 L4 -118" stroke="#6b4429" strokeWidth="10" />
        <path d="M-150 -130 L0 -112 V-212 L-150 -232Z" fill={c.light} />
        <path d="M150 -130 L0 -112 V-212 L150 -232Z" fill="#f1e8d3" />
        <path d="M-150 -130 L0 -112 L0 -104 L-150 -122Z" fill={c.clay} />
        <path d="M150 -130 L0 -112 L0 -104 L150 -122Z" fill={c.clay} />
        <g stroke="#b9ad90" strokeWidth="3" fill="none" strokeLinecap="round">
          <path d="M-130 -208 L-20 -192 M-130 -186 L-20 -170 M-130 -164 L-20 -148 M-130 -142 L-60 -132" />
          <path d="M130 -208 L20 -192 M130 -186 L20 -170 M130 -164 L20 -148 M130 -142 L60 -132" />
        </g>
        <circle cx="0" cy="-256" r="22" fill={c.warm} opacity=".35" />
        <circle cx="0" cy="-256" r="10" fill={c.warm} />
      </g>
    </g>
  ),
  ramadan: (c) => (
    <g>
      <g transform="translate(560 140)">
        <circle r="78" fill={c.sun} />
        <circle cx="34" cy="-14" r="70" fill={c.sky[0]} />
      </g>
      <path d="M640 250l6 14 15 2-11 10 3 15-13-8-13 8 3-15-11-10 15-2z" fill={c.sun} />
      <Mosque c={c} x={250} s={0.62} tone="#cfe0dc" />
      <g transform="translate(560 200)">
        <path d="M0 -90 V0" stroke={c.warm} strokeWidth="3" />
        <path d="M-6 0 h12 l8 14 h-28z" fill={c.warm} />
        <path d="M-26 14 h52 l-6 70 h-40z" fill={c.clay} />
        <path d="M-22 22 h44 M-20 40 h40 M-18 58 h36" stroke={c.warm} strokeWidth="3" />
        <circle cx="0" cy="52" r="12" fill={c.sun} opacity=".9" />
        <path d="M-20 84 h40 l-4 14 h-32z" fill={c.warm} />
      </g>
      <g transform="translate(470 432)">
        <path d="M-60 0 q0 -34 60 -34 q60 0 60 34z" fill={c.clay} />
        {[-30, -8, 14, 36].map((dx, i) => <ellipse key={i} cx={dx} cy={-38 + (i % 2) * 3} rx="10" ry="6" fill="#5a3f1f" />)}
      </g>
    </g>
  ),
  food: (c) => (
    <g>
      <g transform="translate(300 432)">
        <rect x="-110" y="-70" width="110" height="70" fill="#c89466" />
        <rect x="0" y="-70" width="110" height="70" fill="#b9825a" />
        <rect x="-110" y="-140" width="110" height="70" fill="#d6a577" />
        <rect x="0" y="-140" width="110" height="70" fill="#c89466" />
        <path d="M-55 -140v70M55 -140v70M-55 -70v70M55 -70v70" stroke="#efe6d2" strokeWidth="10" />
        <rect x="-40" y="-120" width="30" height="20" fill={c.light} rx="2" />
        <path d="M-34 -112h18M-34 -106h12" stroke={c.clay} strokeWidth="2.5" />
      </g>
      <g transform="translate(560 432)">
        <path d="M-50 0 q-6 -70 10 -100 h60 q16 30 10 100z" fill="#e9dfc9" />
        <path d="M-40 -100 q20 -26 60 0" fill="#d2c6a8" />
        <path d="M-30 -60 h60" stroke={c.clay} strokeWidth="6" />
        <circle cx="0" cy="-34" r="12" fill={c.warm} />
      </g>
      <g transform="translate(450 432)">
        <path d="M-40 0 q-6 -44 0 -48 q30 -14 60 0 q6 4 0 48z" fill={c.warm} />
        <path d="M-24 -44 l8 40 M0 -50 l0 44 M24 -44 l-8 40" stroke="#c68a1f" strokeWidth="3" />
      </g>
      <g transform="translate(150 432)">
        <path d="M-40 0 q-10 -50 0 -60 h60 q10 10 0 60z" fill={c.clay} />
        <rect x="-34" y="-72" width="48" height="12" rx="3" fill={c.deep} />
        <path d="M-28 -40 h36" stroke="#f5c8b0" strokeWidth="4" />
      </g>
    </g>
  ),
  tents: (c) => (
    <g>
      {[{ x: 210, s: 1.1, f: c.light }, { x: 420, s: 1.3, f: '#f3e3c8' }, { x: 620, s: 1, f: c.light }].map((t, i) => (
        <g key={i} transform={`translate(${t.x} 432) scale(${t.s})`}>
          <path d="M-90 0 L0 -105 L90 0Z" fill={t.f} />
          <path d="M0 -105 L90 0 H30Z" fill="#00000012" />
          <path d="M-22 0 L0 -58 L22 0Z" fill={c.deep} />
          <path d="M0 -105 V-132" stroke={c.deep} strokeWidth="3" />
          <path d="M0 -132 h28 l-6 9 6 9 h-28z" fill={c.clay} />
        </g>
      ))}
      <g transform="translate(320 432)">
        <rect x="-26" y="-34" width="52" height="34" fill="#c89466" />
        <rect x="-26" y="-34" width="52" height="8" fill="#b9825a" />
        <path d="M0 -62c-10-14 -28-2 -18 10c6 8 18 12 18 12s12-4 18-12c10-12 -8-24 -18-10z" fill={c.clay} />
      </g>
      <g transform="translate(530 432)">
        <rect x="-30" y="-26" width="60" height="26" fill="#6e8fa3" />
        <rect x="-30" y="-26" width="60" height="7" fill="#5a7b8e" />
      </g>
      <Kid x={120} h={90} body={c.deep} skin={SKIN[2]} girl />
      <Kid x={700} h={104} body={c.warm} skin={SKIN[1]} />
    </g>
  ),
  school: (c) => (
    <g>
      <g transform="translate(400 120)">
        <rect x="-230" y="0" width="460" height="230" rx="10" fill="#6e4b2f" />
        <rect x="-216" y="14" width="432" height="202" rx="4" fill="#1f4a45" />
        <g stroke="#e8efe9" strokeWidth="5" fill="none" strokeLinecap="round" opacity=".9">
          <path d="M-170 70 q20 -40 40 0 q20 40 40 0" />
          <path d="M-60 60 h60 M-60 90 h96" />
          <path d="M70 50 l30 60 l30 -60" />
          <path d="M-170 150 h120 M-170 180 h84" />
          <circle cx="130" cy="160" r="22" />
        </g>
        <rect x="-60" y="216" width="120" height="8" fill={c.warm} />
      </g>
      <g transform="translate(250 432)">
        <rect x="-70" y="-50" width="140" height="10" fill="#8a5a3a" />
        <rect x="-60" y="-40" width="8" height="40" fill="#6b4429" /><rect x="52" y="-40" width="8" height="40" fill="#6b4429" />
        <rect x="-40" y="-78" width="80" height="14" rx="2" fill={c.clay} /><rect x="-36" y="-64" width="72" height="14" rx="2" fill={c.warm} />
      </g>
      <Kid x={560} h={118} body={c.warm} skin={SKIN[1]} girl />
      <Kid x={650} h={104} body="#3f8fb0" skin={SKIN[0]} />
    </g>
  ),
  health: (c) => (
    <g>
      <g transform="translate(400 250)">
        <circle r="150" fill="#ffffff" opacity=".55" />
        <path d="M0 70c-80-52 -96-110 -56-136c28-18 54 0 56 24c2-24 28-42 56-24c40 26 24 84 -56 136z" fill={c.clay} />
        <path d="M-9 -32h18v22h22v18h-22v22h-18v-22h-22v-18h22z" fill="#fff" />
      </g>
      <g transform="translate(160 432)">
        <rect x="-60" y="-80" width="120" height="80" rx="10" fill={c.deep} />
        <rect x="-26" y="-98" width="52" height="22" rx="8" fill="none" stroke={c.deep} strokeWidth="8" />
        <rect x="-10" y="-62" width="20" height="44" rx="2" fill="#fff" /><rect x="-22" y="-50" width="44" height="20" rx="2" fill="#fff" />
      </g>
      <g transform="translate(650 432)" fill="none" stroke={c.deep} strokeWidth="7" strokeLinecap="round">
        <path d="M-40 -150 v60 a40 40 0 0 0 80 0 v-60" /><path d="M0 -50 v20 a30 30 0 0 0 60 0" />
        <circle cx="60" cy="-26" r="14" fill={c.warm} stroke={c.deep} />
      </g>
    </g>
  ),
  globe: (c) => (
    <g>
      <g transform="translate(400 235)">
        <circle r="140" fill="#3f8fb0" />
        <g fill={c.near}>
          <path d="M-96 -52c20-34 60-44 90-32c14 6 6 28 -10 32c-18 4 -20 24 -40 28c-22 4 -50 -8 -40 -28z" />
          <path d="M30 -10c28-8 60 4 70 30c8 24 -8 52 -30 62c-22 10 -34 -14 -34 -34c0 -22 -20 -30 -6 -58z" />
          <path d="M-60 40c20-6 40 6 38 28c-2 22 -22 34 -34 18c-10 -14 -20 -38 -4 -46z" />
        </g>
        <circle r="140" fill="none" stroke="#fff" strokeWidth="3" opacity=".5" />
        <ellipse rx="60" ry="140" fill="none" stroke="#fff" strokeWidth="2" opacity=".35" />
        <path d="M-140 0h280M-120 -70h240M-120 70h240" stroke="#fff" strokeWidth="2" opacity=".35" />
      </g>
      <path d="M170 420c20-60 90-62 120-30l60 0c30 0 60 8 80 30z" fill={c.clay} />
      <path d="M630 420c-20-60 -90-62 -120-30l-60 0c-30 0 -60 8 -80 30z" fill={c.warm} />
      <Kid x={120} h={96} body={c.deep} skin={SKIN[1]} girl />
      <Kid x={690} h={108} body={c.clay} skin={SKIN[0]} />
    </g>
  ),
  coins: (c) => (
    <g>
      {[0, 1, 2, 3, 4].map((i) => (
        <g key={i} transform={`translate(300 ${420 - i * 22})`}>
          <ellipse cx="0" cy="14" rx="70" ry="20" fill="#c68a1f" />
          <rect x="-70" y="0" width="140" height="14" fill="#c68a1f" />
          <ellipse cx="0" cy="0" rx="70" ry="20" fill={c.warm} />
          <ellipse cx="0" cy="0" rx="52" ry="13" fill="none" stroke="#c68a1f" strokeWidth="3" />
        </g>
      ))}
      <g transform="translate(300 266)"><path d="M0 -22 a14 14 0 1 0 7 24 a11 11 0 1 1 -7 -24z" fill="#a8751a" /></g>
      {[0, 1, 2].map((i) => (
        <g key={i} transform={`translate(480 ${420 - i * 22})`}>
          <ellipse cx="0" cy="14" rx="60" ry="17" fill="#c68a1f" /><rect x="-60" y="0" width="120" height="14" fill="#c68a1f" />
          <ellipse cx="0" cy="0" rx="60" ry="17" fill={c.warm} />
        </g>
      ))}
      <g transform="translate(600 432)"><path d="M0 0 q-6 -90 6 -130 M6 -70 q-30 -10 -34 -40 q32 0 34 40 M6 -96 q30 -10 34 -40 q-32 0 -34 40" stroke={c.deep} strokeWidth="5" fill={c.near} strokeLinecap="round" /></g>
    </g>
  ),
  heart: (c) => (
    <g>
      <g transform="translate(400 300)">
        <path d="M0 40c-100-64 -122-140 -72-172c36-22 70 2 72 34c2-32 36-56 72-34c50 32 28 108 -72 172z" fill={c.clay} />
        <path d="M-60 -92c12-14 30-12 40 2" stroke="#fff" strokeWidth="9" fill="none" strokeLinecap="round" opacity=".5" />
      </g>
      <path d="M200 420 C 240 350 330 350 400 372 C 470 350 560 350 600 420 C 520 446 470 446 400 430 C 330 446 280 446 200 420Z" fill="#d9a679" />
      <path d="M210 424 C 270 400 330 404 400 418 C 470 404 530 400 590 424" stroke="#b9825a" strokeWidth="4" fill="none" />
      <circle cx="120" cy="150" r="5" fill={c.warm} /><circle cx="680" cy="190" r="4" fill={c.warm} /><circle cx="150" cy="260" r="3" fill={c.clay} />
    </g>
  ),
  hands: (c) => (
    <g>
      <g transform="translate(400 270)">
        <circle r="120" fill="#ffffff" opacity=".5" />
        <path d="M0 52c-72-46 -86-100 -50-122c26-14 48 2 50 22c2-20 24-36 50-22c36 22 22 76 -50 122z" fill={c.clay} />
      </g>
      <path d="M130 410 C 200 350 300 340 380 380 C 330 410 250 440 130 440Z" fill="#d9a679" />
      <path d="M670 410 C 600 350 500 340 420 380 C 470 410 550 440 670 440Z" fill="#c89466" />
      <path d="M180 392 C 240 372 300 372 360 388 M620 392 C 560 372 500 372 440 388" stroke="#b9825a" strokeWidth="3" fill="none" />
      <Kid x={90} h={92} body={c.deep} skin={SKIN[1]} />
      <Kid x={710} h={102} body={c.warm} skin={SKIN[2]} girl />
    </g>
  ),
  qurban: (c) => {
    const Sheep = ({ x, s }) => (
      <g transform={`translate(${x} 432) scale(${s})`}>
        <ellipse cx="0" cy="2" rx="80" ry="8" fill="#000" opacity=".12" />
        <rect x="-44" y="-44" width="10" height="46" rx="4" fill="#3a2f2a" /><rect x="-20" y="-44" width="10" height="46" rx="4" fill="#3a2f2a" />
        <rect x="18" y="-44" width="10" height="46" rx="4" fill="#3a2f2a" /><rect x="42" y="-44" width="10" height="46" rx="4" fill="#3a2f2a" />
        {[[-40, -84, 30], [-10, -96, 34], [24, -92, 32], [50, -78, 28], [-26, -66, 30], [10, -68, 32], [40, -58, 26]].map(([cx, cy, r], i) => <circle key={i} cx={cx} cy={cy} r={r} fill="#f5efe2" />)}
        <ellipse cx="74" cy="-82" rx="22" ry="26" fill="#3a2f2a" />
        <ellipse cx="62" cy="-96" rx="10" ry="6" fill="#3a2f2a" transform="rotate(-30 62 -96)" />
        <circle cx="80" cy="-88" r="3" fill="#fff" />
      </g>
    );
    return (
      <g>
        <Sheep x={330} s={1.15} />
        <Sheep x={560} s={0.8} />
        <g fill={c.warm} opacity=".9"><path d="M120 432 q10 -40 18 0 M140 432 q8 -50 22 0 M100 432 q6 -30 14 0" stroke="#c68a1f" strokeWidth="4" /></g>
        <g transform="translate(700 150)"><circle r="40" fill={c.sun} opacity=".5" /></g>
        <Kid x={700} h={118} body={c.deep} skin={SKIN[3]} />
      </g>
    );
  },
  hero: (c) => (
    <g>
      <Mosque c={c} x={240} s={0.82} />
      <g transform="translate(610 0) scale(.78)" >
        <g transform="translate(0 100)">
          <ellipse cx="400" cy="434" rx="130" ry="12" fill={c.deep} opacity=".22" />
          <rect x="330" y="350" width="140" height="82" rx="6" fill="#d9cdb4" />
          <ellipse cx="400" cy="350" rx="74" ry="14" fill="#e8dfca" /><ellipse cx="400" cy="351" rx="60" ry="10" fill={c.deep} /><ellipse cx="400" cy="354" rx="50" ry="6" fill="#5bb6d6" />
          <rect x="334" y="250" width="9" height="102" fill={c.deep} /><rect x="457" y="250" width="9" height="102" fill={c.deep} />
          <path d="M318 254 L400 204 L482 254Z" fill={c.clay} />
        </g>
      </g>
      <Kid x={400} h={122} body={c.warm} skin={SKIN[1]} girl />
      <Kid x={470} h={104} body={c.clay} skin={SKIN[0]} />
      <Kid x={335} h={108} body="#3f8fb0" skin={SKIN[2]} />
    </g>
  ),
};

export default function Art({ scene = 'hero', seed = 0, className = '', label = '' }) {
  const uid = useId().replace(/[^a-zA-Z0-9]/g, '');
  const theme = THEMES[SCENE_THEME[scene] || 'dawn'];
  const c = theme;
  const body = (SCENES[scene] || SCENES.hero)(c);
  const o = (seed * 17) % 40;
  const flip = seed % 2 === 1;
  const sunX = 120 + ((seed * 131) % 560);
  return (
    <svg
      viewBox="0 0 800 500"
      preserveAspectRatio="xMidYMid slice"
      className={className}
      role={label ? 'img' : undefined}
      aria-label={label || undefined}
      aria-hidden={label ? undefined : true}
    >
      <defs>
        <linearGradient id={`sky${uid}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor={c.sky[0]} />
          <stop offset="1" stopColor={c.sky[1]} />
        </linearGradient>
      </defs>
      <rect width="800" height="500" fill={`url(#sky${uid})`} />
      {c.stars && <Stars c={c} />}
      {scene !== 'ramadan' && scene !== 'quran' && <circle cx={sunX} cy={120 + (seed % 3) * 14} r="46" fill={c.sun} opacity={c.stars ? 0.9 : 0.85} />}
      <Hills c={c} o={o} />
      <g transform={flip ? 'translate(800 0) scale(-1 1)' : undefined}>{body}</g>
    </svg>
  );
}

export const SCENE_NAMES = Object.keys(SCENES);
