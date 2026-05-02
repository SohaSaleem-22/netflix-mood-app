import { useState, useEffect, useRef } from "react";
import "./Netflix.css";

/* ═══════════════════════════════════════════════════════════════
   SHOW DATA  — hardcoded, accurate, real shows
═══════════════════════════════════════════════════════════════ */
const TMDB = "https://image.tmdb.org/t/p/w500";

const ALL_SHOWS = [
  // ── TRENDING ───────────────────────────────────────────────
  {
    id: 1, title: "Stranger Things", genre: "Sci-Fi / Horror", year: 2016, rating: "8.7",
    color: "#c0392b", color2: "#1a0000",
    image: `${TMDB}/49WJfeN0moxb9IPfGn8AIqMGskD.jpg`,
    desc: "A group of kids in a small town uncover supernatural forces, secret experiments, and a terrifying alternate dimension called the Upside Down.",
    mood_tags: ["thrill", "excited", "curious", "dark"], section: "trending",
  },
  {
    id: 2, title: "Wednesday", genre: "Comedy / Horror", year: 2022, rating: "8.1",
    color: "#2d2d2d", color2: "#000",
    image: `${TMDB}/9PFonBhy4cQy7Jz20NpMygczOkv.jpg`,
    desc: "Wednesday Addams navigates life at Nevermore Academy, solving a murder mystery while mastering her growing psychic powers.",
    mood_tags: ["thrill", "curious", "dark", "funny"], section: "trending",
  },
  {
    id: 3, title: "Squid Game", genre: "Thriller / Drama", year: 2021, rating: "8.0",
    color: "#e84393", color2: "#1a001a",
    image: `${TMDB}/dDlEmu3EZ0Pgg93K2SVNLCjCSvE.jpg`,
    desc: "456 cash-strapped contestants risk their lives competing in deadly children's games for a life-changing prize of 45.6 billion won.",
    mood_tags: ["thrill", "excited", "dark"], section: "trending",
  },
  {
    id: 4, title: "Ozark", genre: "Crime / Drama", year: 2017, rating: "8.4",
    color: "#1a3a4a", color2: "#000a10",
    image: `${TMDB}/pCGyPVrI9Fzw6rE1Pb3hfwOus53.jpg`,
    desc: "A financial advisor is forced to relocate his family to the Ozarks to launder money for a ruthless Mexican drug cartel.",
    mood_tags: ["thrill", "dark", "curious"], section: "trending",
  },
  {
    id: 5, title: "Dark", genre: "Sci-Fi / Mystery", year: 2017, rating: "8.8",
    color: "#1a1a3e", color2: "#000010",
    image: `${TMDB}/apbrbWs5M6cFBqHbMWZIBt6xaOv.jpg`,
    desc: "Four interconnected families in a small German town unravel a conspiracy spanning multiple generations and time periods.",
    mood_tags: ["curious", "dark", "thrill"], section: "trending",
  },
  {
    id: 6, title: "The Witcher", genre: "Fantasy / Action", year: 2019, rating: "8.2",
    color: "#2d5a27", color2: "#001000",
    image: `${TMDB}/7vjaCdMw15FEbXyLQTVa04URsPm.jpg`,
    desc: "Geralt of Rivia, a solitary monster hunter, struggles to find his place in a world where people often prove more wicked than the beasts.",
    mood_tags: ["excited", "action", "thrill"], section: "trending",
  },
  {
    id: 7, title: "Money Heist", genre: "Crime / Thriller", year: 2017, rating: "8.2",
    color: "#c0392b", color2: "#1a0000",
    image: `${TMDB}/reEMJA1uzscCbkipeJt2fB5PQhT.jpg`,
    desc: "A criminal mastermind known as the Professor recruits eight thieves to pull off the most ambitious heist in history — robbing the Royal Mint of Spain.",
    mood_tags: ["excited", "thrill", "action"], section: "trending",
  },
  {
    id: 8, title: "Black Mirror", genre: "Sci-Fi / Thriller", year: 2011, rating: "8.7",
    color: "#424242", color2: "#0a0a0a",
    image: `${TMDB}/7PRddO7z7MChdynamics4yqr788A.jpg`,
    desc: "A chilling anthology series exploring the dark and often terrifying ways modern technology could evolve and impact human behaviour.",
    mood_tags: ["curious", "dark", "thrill"], section: "trending",
  },
  {
    id: 9, title: "The Crown", genre: "Drama / History", year: 2016, rating: "8.6",
    color: "#8b7355", color2: "#1a1000",
    image: `${TMDB}/1M876KPjulVwppEpldhdc8V4o68.jpg`,
    desc: "A lavish drama following Queen Elizabeth II's reign, exploring the political rivalries, personal struggles, and historical events that shaped modern Britain.",
    mood_tags: ["curious", "cozy", "sad"], section: "trending",
  },
  {
    id: 10, title: "Narcos", genre: "Crime / Drama", year: 2015, rating: "8.8",
    color: "#6d4c41", color2: "#100800",
    image: `${TMDB}/rTmal9fDbwh5F0waol2hq35U4ah.jpg`,
    desc: "The gripping true story of the rise and fall of Pablo Escobar and the ruthless Colombian cocaine empire he built from nothing.",
    mood_tags: ["excited", "thrill", "action", "curious"], section: "trending",
  },

  // ── POPULAR ────────────────────────────────────────────────
  {
    id: 11, title: "Breaking Bad", genre: "Crime / Drama", year: 2008, rating: "9.5",
    color: "#4a7c0f", color2: "#051000",
    image: `${TMDB}/ggFHVNu6YYI5L9pCfOacjizRGt.jpg`,
    desc: "A mild-mannered chemistry teacher diagnosed with terminal cancer transforms into a ruthless drug kingpin to secure his family's future.",
    mood_tags: ["thrill", "dark", "curious", "excited"], section: "popular",
  },
  {
    id: 12, title: "The Office", genre: "Comedy", year: 2005, rating: "9.0",
    color: "#5b8dd9", color2: "#001030",
    image: `${TMDB}/qWnJzyZhyy74gjpSjIXWmuk0ifX.jpg`,
    desc: "A mockumentary sitcom following the hilariously mundane daily lives of office employees at Dunder Mifflin paper company in Scranton, Pennsylvania.",
    mood_tags: ["funny", "happy", "bored", "cozy"], section: "popular",
  },
  {
    id: 13, title: "Friends", genre: "Comedy / Romance", year: 1994, rating: "8.9",
    color: "#f0a500", color2: "#1a0f00",
    image: `${TMDB}/f496cm9enuEsZkSPzCwnTESEK5s.jpg`,
    desc: "Six friends navigate the ups and downs of love, careers, and life in New York City in this beloved and timeless sitcom.",
    mood_tags: ["happy", "funny", "cozy", "romantic"], section: "popular",
  },
  {
    id: 14, title: "Game of Thrones", genre: "Fantasy / Drama", year: 2011, rating: "9.2",
    color: "#7b7b7b", color2: "#0a0a0a",
    image: `${TMDB}/1XS1oqL89opfnbLl8WnZY1O1uJx.jpg`,
    desc: "Noble families wage war for the Iron Throne while an ancient enemy rises in the frozen north and a young queen builds her army across the sea.",
    mood_tags: ["excited", "thrill", "action", "dark"], section: "popular",
  },
  {
    id: 15, title: "Mindhunter", genre: "Crime / Drama", year: 2017, rating: "8.6",
    color: "#37474f", color2: "#050a0c",
    image: `${TMDB}/z4DzHJPxTAMBGFTsVFVTEk4GFmJ.jpg`,
    desc: "FBI agents interview imprisoned serial killers to understand how they think — revolutionising criminal profiling and psychological analysis.",
    mood_tags: ["curious", "dark", "thrill"], section: "popular",
  },
  {
    id: 16, title: "Brooklyn Nine-Nine", genre: "Comedy", year: 2013, rating: "8.4",
    color: "#1565c0", color2: "#000d1a",
    image: `${TMDB}/hgRMSOt7a1b8qyQR68vUixJPang.jpg`,
    desc: "The hilarious detectives of New York's 99th precinct solve crimes while navigating workplace relationships under their eccentric captain.",
    mood_tags: ["funny", "happy", "bored", "excited"],
    section: "popular",
  },
  {
    id: 17, title: "Peaky Blinders", genre: "Crime / Drama", year: 2013, rating: "8.8",
    color: "#6a1515", color2: "#0f0000",
    image: `${TMDB}/vUUqzWa2LnHIVqkaKVgCharacter.jpg`,
    desc: "The Shelby crime family rises from the streets of Birmingham after World War I to become one of the most powerful gangs in England.",
    mood_tags: ["excited", "thrill", "action", "dark"], section: "popular",
  },
  {
    id: 18, title: "The Umbrella Academy", genre: "Superhero / Comedy", year: 2019, rating: "7.9",
    color: "#5c6bc0", color2: "#08001a",
    image: `${TMDB}/scZlQQqnAHGLRLgPFP2K6PqANBC.jpg`,
    desc: "Seven dysfunctional adopted superhero siblings reunite after their father's death and must work together to prevent an apocalypse.",
    mood_tags: ["excited", "action", "funny", "thrill"], section: "popular",
  },
  {
    id: 19, title: "Schitt's Creek", genre: "Comedy", year: 2015, rating: "8.5",
    color: "#8d6e63", color2: "#120a08",
    image: `${TMDB}/a3CaHMRsrqPSKm9DpyBkCMHBSmE.jpg`,
    desc: "A formerly wealthy family is forced to rebuild their lives in a small town they once bought as a joke — with hilarious and heartwarming results.",
    mood_tags: ["funny", "happy", "cozy", "bored"], section: "popular",
  },
  {
    id: 20, title: "Bridgerton", genre: "Romance / Drama", year: 2020, rating: "7.3",
    color: "#b784a7", color2: "#1a0818",
    image: `${TMDB}/luoKpgVwi1E5nQsi7W0UuKHu2Rq.jpg`,
    desc: "In Regency-era London, the eight Bridgerton siblings compete for love and coveted marriages in a glittering society of gossip and scandal.",
    mood_tags: ["romantic", "happy", "cozy"], section: "popular",
  },

  // ── K-DRAMAS ───────────────────────────────────────────────
  {
    id: 21, title: "Crash Landing on You", genre: "K-Drama / Romance", year: 2019, rating: "8.7",
    color: "#4a90d9", color2: "#000d1a",
    image: `${TMDB}/3OBRfjI9FlsPHOaHzAaFAXNDwHM.jpg`,
    desc: "A South Korean heiress accidentally paraglides into North Korea and falls for a stoic military officer who risks everything to protect her.",
    mood_tags: ["romantic", "happy", "excited", "cozy"],
    section: "kdramas",
  },
  {
    id: 22, title: "Goblin", genre: "K-Drama / Fantasy", year: 2016, rating: "8.7",
    color: "#7b5ea7", color2: "#0d0018",
    image: `${TMDB}/4Hc3u2zMPDWMjDQBFOHlMkbOALv.jpg`,
    desc: "An immortal goblin cursed to live forever seeks his human bride — the only one who can pull the sword from his chest and end his eternal life.",
    mood_tags: ["romantic", "sad", "curious", "dark"], section: "kdramas",
  },
  {
    id: 23, title: "Vincenzo", genre: "K-Drama / Crime", year: 2021, rating: "8.5",
    color: "#2c3e50", color2: "#050a0f",
    image: `${TMDB}/bEREpPCBeXOvFCnEXKvIBkJcBuM.jpg`,
    desc: "An Italian-Korean Mafia consigliere returns to Korea and takes down a corrupt conglomerate using his own villainous methods.",
    mood_tags: ["excited", "thrill", "action", "funny"], section: "kdramas",
  },
  {
    id: 24, title: "Itaewon Class", genre: "K-Drama / Drama", year: 2020, rating: "8.1",
    color: "#c0392b", color2: "#1a0000",
    image: `${TMDB}/sIhGdFHzCHlNKHOENwLdYgJdpVT.jpg`,
    desc: "An ex-convict opens a small bar in Itaewon and fights with everything he has against the powerful food empire that destroyed his family.",
    mood_tags: ["excited", "action", "sad", "thrill"], section: "kdramas",
  },
  {
    id: 25, title: "My Love from the Star", genre: "K-Drama / Romance", year: 2013, rating: "8.5",
    color: "#3d6b8a", color2: "#000d18",
    image: `${TMDB}/5mPDSKeJKHFHMhBJmkDPFUoRYuN.jpg`,
    desc: "An alien who landed on Earth 400 years ago falls in love with a top Hallyu actress just as his long-awaited chance to return home finally arrives.",
    mood_tags: ["romantic", "funny", "excited", "happy"], section: "kdramas",
  },
  {
    id: 26, title: "The Glory", genre: "K-Drama / Thriller", year: 2022, rating: "8.3",
    color: "#1a1a2e", color2: "#000008",
    image: `${TMDB}/lKDIhc9FQibHkE3wJSQtGLGNmSG.jpg`,
    desc: "A woman who suffered brutal school bullying methodically rebuilds her entire life to take precise revenge on those who destroyed her youth.",
    mood_tags: ["thrill", "dark", "curious", "sad"], section: "kdramas",
  },
  {
    id: 27, title: "All of Us Are Dead", genre: "K-Drama / Horror", year: 2022, rating: "7.6",
    color: "#6b2020", color2: "#0f0000",
    image: `${TMDB}/c4JLZPKSMVyJNkTMPEkKGjJhGCR.jpg`,
    desc: "Students trapped inside a school overrun by zombies must fight to survive while the government scrambles to contain the catastrophic outbreak.",
    mood_tags: ["thrill", "excited", "action", "dark"], section: "kdramas",
  },
  {
    id: 28, title: "Twenty-Five Twenty-One", genre: "K-Drama / Romance", year: 2022, rating: "8.4",
    color: "#e8845c", color2: "#1a0800",
    image: `${TMDB}/lVPxX4ZEBIJpXQMHDxRNm2VISB4.jpg`,
    desc: "Two young people first meet at a difficult crossroads in their lives, and slowly fall into a beautiful first love filled with hope and heartbreak.",
    mood_tags: ["romantic", "sad", "cozy", "happy"], section: "kdramas",
  },
];

/* ═══════════════════════════════════════════════════════════════
   MOOD → matching logic
═══════════════════════════════════════════════════════════════ */
const MOOD_MAP = {
  "Bored":           ["excited", "action", "funny", "thrill"],
  "Sad":             ["cozy", "happy", "funny", "romantic"],
  "Stressed":        ["funny", "cozy", "happy", "bored"],
  "Romantic":        ["romantic", "cozy", "happy"],
  "Excited":         ["action", "thrill", "excited"],
  "Thrill-seeker":   ["thrill", "dark", "action", "curious"],
  "Curious":         ["curious", "dark", "thrill"],
  "Need to Laugh":   ["funny", "happy", "bored"],
};

function getRecommendations(moodLabel, freeText) {
  let tags = MOOD_MAP[moodLabel] || [];

  // also parse free text for keywords
  const lower = freeText.toLowerCase();
  if (lower.includes("sad") || lower.includes("cry"))         tags = [...tags, "sad", "cozy"];
  if (lower.includes("laugh") || lower.includes("funny"))     tags = [...tags, "funny", "happy"];
  if (lower.includes("scared") || lower.includes("horror"))   tags = [...tags, "thrill", "dark"];
  if (lower.includes("love") || lower.includes("romantic"))   tags = [...tags, "romantic", "cozy"];
  if (lower.includes("action") || lower.includes("adventure"))tags = [...tags, "action", "excited"];
  if (lower.includes("think") || lower.includes("mind"))      tags = [...tags, "curious", "dark"];
  if (lower.includes("bored"))                                tags = [...tags, "excited", "funny"];
  if (lower.includes("stress") || lower.includes("relax"))    tags = [...tags, "cozy", "funny"];
  if (lower.includes("korean") || lower.includes("kdrama"))   return ALL_SHOWS.filter(s => s.section === "kdramas").slice(0, 4);

  if (!tags.length) return ALL_SHOWS.slice(0, 4);

  // score each show
  const scored = ALL_SHOWS.map(s => ({
    show: s,
    score: (s.mood_tags || []).filter(t => tags.includes(t)).length,
  }));
  scored.sort((a, b) => b.score - a.score);
  return scored.filter(s => s.score > 0).slice(0, 4).map(s => s.show);
}

const MOOD_MESSAGES = {
  "Bored":         "Boredom? Not on our watch. These picks will have you glued to the screen all night.",
  "Sad":           "It's okay to feel down sometimes. These shows will wrap you up like a warm blanket.",
  "Stressed":      "Take a breath — these shows are the perfect escape from whatever's on your mind.",
  "Romantic":      "In the mood for love? These shows will give you all the feels.",
  "Excited":       "You've got energy to burn! These action-packed picks will match your vibe perfectly.",
  "Thrill-seeker": "Buckle up. These shows will keep you on the edge of your seat all night.",
  "Curious":       "Your curious mind deserves something deep and thought-provoking. Here you go.",
  "Need to Laugh": "Laughter is the best medicine — and these shows are the prescription.",
};

/* ═══════════════════════════════════════════════════════════════
   POSTER  — pure SVG, genre-art, no emoji
═══════════════════════════════════════════════════════════════ */
const SHAPE_TYPES = ["circles","triangles","lines","diamonds","waves","grid"];

function getShapeType(id) {
  return SHAPE_TYPES[id % SHAPE_TYPES.length];
}

function PosterArt({ show }) {
  const c      = show.color  || "#e50914";
  const c2     = show.color2 || "#0a0a0a";
  const shapes = getShapeType(show.id);
  const uid    = show.id;

  const Shapes = () => {
    switch (shapes) {
      case "circles": return (
        <>
          <circle cx="150" cy="105" r="100" fill={c} opacity="0.10"/>
          <circle cx="150" cy="105" r="72"  fill={c} opacity="0.14"/>
          <circle cx="150" cy="105" r="46"  fill={c} opacity="0.20"/>
          <circle cx="150" cy="105" r="22"  fill={c} opacity="0.32"/>
          <circle cx="50"  cy="45"  r="38"  fill={c} opacity="0.06"/>
          <circle cx="250" cy="170" r="44"  fill={c} opacity="0.06"/>
        </>
      );
      case "triangles": return (
        <>
          <polygon points="150,12 295,232 5,232"    fill={c} opacity="0.11"/>
          <polygon points="150,50 250,212 50,212"   fill={c} opacity="0.13"/>
          <polygon points="150,85 218,196 82,196"   fill={c} opacity="0.20"/>
          <polygon points="150,115 190,178 110,178" fill={c} opacity="0.28"/>
        </>
      );
      case "lines": return (
        <>
          {[0,1,2,3,4,5,6,7,8].map(i => (
            <line key={i} x1={i*38-20} y1="0" x2={i*38+60} y2="240"
              stroke={c} strokeWidth="22" opacity="0.07"/>
          ))}
          <line x1="0" y1="76"  x2="300" y2="76"  stroke={c} strokeWidth="1" opacity="0.25"/>
          <line x1="0" y1="152" x2="300" y2="152" stroke={c} strokeWidth="1" opacity="0.18"/>
        </>
      );
      case "diamonds": return (
        <>
          <rect x="105" y="35"  width="90" height="90"  transform="rotate(45 150 80)"  fill={c} opacity="0.14"/>
          <rect x="118" y="58"  width="64" height="64"  transform="rotate(45 150 90)"  fill={c} opacity="0.17"/>
          <rect x="132" y="80"  width="36" height="36"  transform="rotate(45 150 98)"  fill={c} opacity="0.26"/>
          <rect x="24"  y="128" width="46" height="46"  transform="rotate(45 47 151)"  fill={c} opacity="0.07"/>
          <rect x="210" y="54"  width="46" height="46"  transform="rotate(45 233 77)"  fill={c} opacity="0.07"/>
        </>
      );
      case "waves": return (
        <>
          <path d="M0,48  Q75,16  150,48  Q225,80  300,48  L300,0   L0,0Z"   fill={c} opacity="0.20"/>
          <path d="M0,108 Q75,76  150,108 Q225,140 300,108 L300,48  L0,48Z"  fill={c} opacity="0.15"/>
          <path d="M0,168 Q75,136 150,168 Q225,200 300,168 L300,108 L0,108Z" fill={c} opacity="0.10"/>
          <path d="M0,228 Q75,196 150,228 Q225,260 300,228 L300,168 L0,168Z" fill={c} opacity="0.06"/>
        </>
      );
      default: return (
        <>
          {[0,1,2,3,4].map(r =>
            [0,1,2,3,4,5].map(col => (
              <rect key={`${r}-${col}`}
                x={col*50+3} y={r*48+3} width="44" height="42" rx="6"
                fill={c} opacity={0.03 + (r+col)*0.012}/>
            ))
          )}
        </>
      );
    }
  };

  return (
    <svg viewBox="0 0 300 240" xmlns="http://www.w3.org/2000/svg" className="poster-svg">
      <defs>
        <linearGradient id={`lg-${uid}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%"   stopColor={c2}   stopOpacity="0.9"/>
          <stop offset="100%" stopColor="#000" stopOpacity="1"/>
        </linearGradient>
        <radialGradient id={`rg-${uid}`} cx="50%" cy="42%" r="55%">
          <stop offset="0%"   stopColor={c}   stopOpacity="0.25"/>
          <stop offset="100%" stopColor="#000" stopOpacity="0"/>
        </radialGradient>
        <linearGradient id={`fd-${uid}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="55%"  stopColor="#000" stopOpacity="0"/>
          <stop offset="100%" stopColor="#000" stopOpacity="0.97"/>
        </linearGradient>
      </defs>

      {/* base */}
      <rect width="300" height="240" fill="#080808"/>
      <rect width="300" height="240" fill={`url(#lg-${uid})`}/>
      <Shapes/>
      <ellipse cx="150" cy="100" rx="160" ry="130" fill={`url(#rg-${uid})`}/>
      <rect width="300" height="240" fill={`url(#fd-${uid})`}/>

      {/* top accent line */}
      <rect x="0" y="0" width="300" height="3" fill={c} opacity="0.8"/>

      {/* genre pill */}
      <rect x="10" y="10" width={Math.min(show.genre.replace(/ \/ .*/,"").length * 7.5 + 18, 160)} height="20" rx="3" fill={c} opacity="0.85"/>
      <text x="19" y="23" fontSize="9" fontWeight="700" fill="#fff"
        fontFamily="Arial,sans-serif" letterSpacing="0.8">
        {show.genre.replace(/ \/ .*/,"").toUpperCase()}
      </text>

      {/* year bottom-right */}
      <text x="288" y="230" fontSize="9" fill={c} opacity="0.55"
        textAnchor="end" fontFamily="Arial,sans-serif">{show.year}</text>
    </svg>
  );
}

/* ═══════════════════════════════════════════════════════════════
   SKELETON
═══════════════════════════════════════════════════════════════ */
function Skeleton() {
  return (
    <div className="skeleton">
      <div className="skeleton__poster"/>
      <div className="skeleton__info">
        <div className="skeleton__line" style={{ height:13, width:"72%" }}/>
        <div className="skeleton__line" style={{ height:10, width:"44%" }}/>
      </div>
    </div>
  );
}

/* ═══════════════════════════════════════════════════════════════
   SHOW CARD
═══════════════════════════════════════════════════════════════ */
function ShowCard({ show, index, highlighted }) {
  const [hovered, setHovered] = useState(false);
  const [imgErr,  setImgErr]  = useState(false);

  return (
    <div
      className={`show-card${highlighted ? " show-card--highlighted" : ""}`}
      style={{ animationDelay: `${index * 0.07}s` }}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
      <div className="show-card__poster">
        {show.image && !imgErr ? (
          <img
            src={show.image}
            alt={show.title}
            onError={() => setImgErr(true)}
          />
        ) : (
          <PosterArt show={show}/>
        )}
        {highlighted && <div className="show-card__badge">TOP PICK</div>}
        <div className="show-card__rating">★ {show.rating}</div>
        {hovered && (
          <div className="show-card__overlay">
            <p>{show.desc.slice(0,130)}{show.desc.length > 130 ? "…" : ""}</p>
          </div>
        )}
      </div>
      <div className="show-card__info">
        <div className="show-card__title">{show.title}</div>
        <div className="show-card__meta">{show.genre} &nbsp;•&nbsp; {show.year}</div>
      </div>
    </div>
  );
}

/* ═══════════════════════════════════════════════════════════════
   HERO BANNER
═══════════════════════════════════════════════════════════════ */
function HeroBanner({ shows }) {
  const [idx, setIdx] = useState(0);
  useEffect(() => {
    const t = setInterval(() => setIdx(p => (p+1) % Math.min(shows.length, 5)), 5500);
    return () => clearInterval(t);
  }, [shows.length]);

  const s = shows[idx];
  if (!s) return null;

  return (
    <div className="hero">
      {s.image ? (
        <img
          key={s.image}
          src={s.image}
          alt={s.title}
          className="hero__backdrop"
        />
      ) : (
        <div className="hero__bg"><PosterArt show={{ ...s, id: `hero-${s.id}` }}/></div>
      )}
      <div className="hero__overlay"/>
      <div className="hero__content">
        <div className="hero__label">Now Streaming</div>
        <div className="hero__title">{s.title}</div>
        <div className="hero__genres">
          {s.genre.split(" / ").map(g => (
            <span key={g} className="hero__genre-tag">{g}</span>
          ))}
        </div>
        <div className="hero__meta">
          <span className="hero__rating">★ {s.rating}</span>
          <span>{s.year}</span>
        </div>
        <div className="hero__desc">{s.desc.slice(0,200)}</div>
        <div className="hero__buttons">
          <button className="hero__btn--play">&#9654; Play</button>
          <button className="hero__btn--info">&#9432; More Info</button>
        </div>
      </div>
      <div className="hero__dots">
        {shows.slice(0,5).map((_,i) => (
          <div key={i}
            className={`hero__dot${i===idx ? " hero__dot--active" : ""}`}
            onClick={() => setIdx(i)}
          />
        ))}
      </div>
    </div>
  );
}

/* ═══════════════════════════════════════════════════════════════
   SHOW ROW
═══════════════════════════════════════════════════════════════ */
function ShowRow({ title, shows, badge }) {
  return (
    <div className="show-row">
      <div className="show-row__header">
        <h2 className="show-row__title">{title}</h2>
        {badge && <span className="show-row__badge">{badge}</span>}
      </div>
      <div className="show-row__grid">
        {shows.map((s,i) => <ShowCard key={s.id} show={s} index={i} highlighted={false}/>)}
      </div>
    </div>
  );
}

/* ═══════════════════════════════════════════════════════════════
   MAIN APP
═══════════════════════════════════════════════════════════════ */
const MOODS = ["Bored","Sad","Stressed","Romantic","Excited","Thrill-seeker","Curious","Need to Laugh"];

export default function App() {
  const [mood,   setMood]   = useState("");
  const [recs,   setRecs]   = useState(null);
  const [msg,    setMsg]    = useState("");
  const [topIds, setTopIds] = useState([]);
  const inputRef  = useRef(null);
  const recRef    = useRef(null);

  const trending = ALL_SHOWS.filter(s => s.section === "trending");
  const popular  = ALL_SHOWS.filter(s => s.section === "popular");
  const kdramas  = ALL_SHOWS.filter(s => s.section === "kdramas");

  function handleSearch(moodLabel, freeText = "") {
    const results = getRecommendations(moodLabel, freeText || moodLabel);
    setRecs(results);
    setTopIds(results.slice(0,2).map(s => s.id));
    setMsg(MOOD_MESSAGES[moodLabel] || "Here are your picks for tonight!");
    // scroll to results smoothly after state update
    setTimeout(() => recRef.current?.scrollIntoView({ behavior: "smooth", block: "start" }), 50);
  }

  function handleChip(m) { setMood(m); handleSearch(m); }

  function handleSubmit() {
    if (!mood.trim()) return;
    const matched = MOODS.find(m => mood.toLowerCase().includes(m.toLowerCase()));
    handleSearch(matched || "Bored", mood);
  }

  function handleReset() {
    setMood(""); setRecs(null); setMsg(""); setTopIds([]);
  }

  return (
    <div className="app">

      {/* Navbar */}
      <nav className="navbar">
        <div className="navbar__logo" onClick={handleReset} style={{cursor:"pointer"}}>NETFLIX</div>
        <span className="navbar__link">Home</span>
        <div className="navbar__avatar">N</div>
      </nav>

      {/* Hero */}
      <HeroBanner shows={trending}/>

      {/* Trending */}
      <div style={{ marginTop: 36 }}>
        <ShowRow title="Trending Now" shows={trending}/>
      </div>

      {/* Browse rows — always visible */}
      <ShowRow title="Popular on Netflix" shows={popular}/>
      <ShowRow title="K-Dramas" shows={kdramas} badge="HOT"/>

      {/* Mood Section */}
      <div className="mood-section">
        <div className="mood-section__glow"/>
        <div className="mood-section__header">
          <div className="mood-section__eyebrow">Mood Match</div>
          <h2 className="mood-section__title">What's your mood tonight?</h2>
          <p className="mood-section__subtitle">Pick a mood or describe how you feel — we'll find the perfect show</p>
        </div>

        <div className="mood-section__chips">
          {MOODS.map(m => (
            <button
              key={m}
              className={`mood-chip${mood===m ? " mood-chip--active" : ""}`}
              onClick={() => handleChip(m)}
            >{m}</button>
          ))}
        </div>

        <div className="mood-section__input-row">
          <input
            ref={inputRef}
            className="mood-input"
            value={mood}
            onChange={e => setMood(e.target.value)}
            onKeyDown={e => e.key==="Enter" && handleSubmit()}
            placeholder="e.g. 'feeling lonely, need something cozy…'"
          />
          <button className="mood-btn" onClick={handleSubmit} disabled={!mood.trim()}>
            Find Shows
          </button>
        </div>

        {/* ── Recommendations appear right here, below the chips ── */}
        {recs && (
          <div ref={recRef} className="rec-inline">
            <div className="mood-result-msg">
              <div className="mood-result-msg__icon">♥</div>
              <div>
                <div className="mood-result-msg__label">Mood Match</div>
                <div className="mood-result-msg__text">{msg}</div>
              </div>
            </div>

            <h2 className="rec-title">Picks for you</h2>
            <div className="rec-grid">
              {recs.map((s,i) => (
                <ShowCard key={s.id} show={s} index={i} highlighted={topIds.includes(s.id)}/>
              ))}
            </div>

            <div className="rec-retry">
              <button className="rec-retry__btn" onClick={handleReset}>Try a different mood</button>
            </div>
          </div>
        )}
      </div>

      <div className="footer-spacer"/>
    </div>
  );
}