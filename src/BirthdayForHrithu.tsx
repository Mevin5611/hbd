import React, {
  useState,
  useEffect,
  useRef,
  useMemo,
  useCallback,
} from "react";
import {
  Heart,
  Lock,
  Unlock,
  Sparkles,
  Clock,
  Gift,
  Volume2,
  VolumeX,
  MapPin,
  Star,
  Camera,
  Flame,
  CheckCircle,
  X,
  Key,
  Compass,
  PartyPopper,
  Quote,
  Maximize2,
  Play,
  Pause,
  Disc3,
  Mail,
  Activity,
  Coffee,
  Moon,
  Sun,
} from "lucide-react";

import Hero from "./assets/hrithu.PNG";
import Song from "./assets/song.mp3";
import train from "./assets/train.JPG";
import rose from "./assets/rose.JPG";
import ride from "./assets/ride.JPG";
import tly from "./assets/tly.JPG";
import mirror from "./assets/mirror.JPG";
import kurinji from "./assets/kurinji.JPG";
import cafe1 from "./assets/cafe1.JPG";
import cafe2 from "./assets/cafe2.JPG";

/* ════════════════════════════════════════════════════════════════════════════
   ✏️  CUSTOMIZE EVERYTHING HERE  ✏️
   ────────────────────────────────────────────────────────────────────────────
   Every text, photo, date, song and colour-free setting lives in this one
   CONFIG object. You normally never need to touch anything below it.
   • Photos  → put your pictures in  /public/photos/  and change the paths
               (or paste any https:// image link).
   • Texts   → just edit the quoted strings.
   • Icons   → journey/openWhen "icon" accepts: compass, gift, heart, star,
               sparkles, mail, moon, sun, coffee
   ════════════════════════════════════════════════════════════════════════════ */
const CONFIG = {
  /* ── 1. BASICS ───────────────────────────────────────────────────────────── */
  herName: "Hrithu",
  age: 24, // 🎂 the age she is turning
  birthday: { year: 2026, month: 12, day: 28 }, // site unlocks at midnight of this date
  togetherSince: "2026-09-05", // used for the "days loving you" counter
  passcode: "5611", // secret key to peek before the birthday
  showDevControls: true, // ⚠️ set to false before you send it to her!
  defaultMode: "dark" as "dark" | "light", // starting light/dark mode

  /* ── 2. PHOTOS ───────────────────────────────────────────────────────────── */
  images: {
    hero: "./assets/hrithu.png", // big photo at the top
    songCover: "/photos/stargazing.jpg", // small cover art in the song section
    moment1: train, // polaroid 1
    moment2: rose, // polaroid 2
    moment3: mirror, // polaroid 3
    moment4: ride, // polaroid 4
    moment5: kurinji, // polaroid 5
    moment6: tly, // polaroid 6
    moment7: cafe1, // polaroid 6
    moment8: cafe2, // polaroid 6
  },

  /* ── 3. LOCKED COUNTDOWN SCREEN ──────────────────────────────────────────── */
  lock: {
    badge: "A surprise is waiting",
    title: "Counting down to you",
    text: "Something I made with all my heart opens by itself at midnight on",
    quote:
      "Every tick of the clock is another quiet reminder of how grateful I am that you were born into this world. Until then, rest easy knowing you are cherished beyond words.",
  },

  /* ── 4. HERO (top of the page) ───────────────────────────────────────────── */
  hero: {
    ribbon: "Dec 28 · A day made for you",
    tag: "For my beloved",
    quote:
      "In a world of billions, my soul recognized you the second you smiled. Today is about celebrating the rarest, sweetest soul I have ever known.",
    // {days} is replaced with the real number of days since "togetherSince"
    stats: [
      { value: "{days}+", label: "Days loving you" },
      { value: "Infinite", label: "Laughs & inside jokes" },
      { value: "100%", label: "My safe haven" },
      { value: "Forever", label: "Holding your hand" },
    ],
  },

  /* ── 5. HER FAVOURITE SONG 🎵 ────────────────────────────────────────────── */
  song: {
    title: "Samjhawan",
    artist: "Arijit Singh & Shreya Ghoshal",
    dedication: "For You My Love...",
    src: "./assets/song.mp3", // or import songFile from './assets/song.mp3' and use src: songFile
    lines: [
      "The way your nose crinkles when you laugh is my favourite masterpiece.",
      "I loved you yesterday, I love you still, I always have, I always will.",
    ],
  },

  /* ── 6. HEARTBEAT CARD ───────────────────────────────────────────────────── */
  heartbeat: {
    title: "Touch & feel my heartbeat",
    text: "Press and hold below to hear how my heart races whenever you are near.",
    quote:
      "Science says a heart beats about 100,000 times a day. Mine dedicates every single beat to you.",
  },

  /* ── 7. CAKE & WISH ──────────────────────────────────────────────────────── */
  cake: {
    chip: "Make a wish",
    title: "Close your eyes & blow the candles",
    text: "Before you scroll further, take a slow breath, think of the one dream that makes your heart smile the most — then blow out your candles!",
    wishTitle: "Wish sealed in the stars!",
    wishText:
      "May every silent wish you whispered come true this year. You deserve all the joy in this universe.",
  },

  /* ── 8. "OPEN WHEN…" LETTERS ─────────────────────────────────────────────── */
  openWhen: [
    {
      id: "miss",
      icon: "mail",
      title: "When the miles between us feel too long",
      teaser: "For when the distance between Kannur, Palakkad feels too heavy.",
      letter:
        "My Hrithu, close your eyes and go back to that early morning on October 1st. Feel the cold wind on the scooter from Kochi to Munnar, just you and me on the road to see the Neelakurinji. Even when we are miles apart and it feels unfair, you are always right here with me. I’m counting down every single day until I don't have to miss you through a screen anymore.",
    },
    {
      id: "fight",
      icon: "heart",
      title: "When we fight and everything feels heavy",
      teaser:
        "For when my overthinking gets in the way and everything feels messy.",
      letter:
        "I’m sorry, Hrithu. I know we’ve fought and broken up more times than we should have, and I know sometimes—like that day in Thalassery—I try to make things right in the wrong way and end up hurting you instead. Please never doubt that I love you. Even when I mess up or let my own thoughts ruin the moment, I am still learning how to love you better. Take a breath, and remember I am always on your side.",
    },
    {
      id: "tired",
      icon: "moon",
      title: "When the day drains all your energy",
      teaser: "For when college, life, or the world just feels like too much.",
      letter:
        "Put your phone down after this, take a deep breath, and just rest, my love. You carry so much on your shoulders, and I am so proud of how hard you try every single day. You don’t have to be strong with me. Whenever you're ready, tell me everything—the good and the bad, just like we always have. You are safe with me, always.",
    },
    {
      id: "sleepless",
      icon: "coffee",
      title: "When it's late and you wish we were talking",
      teaser: "For midnight overthinking and quiet nights.",
      letter:
        "Remember when we first started talking after that one 'hey' message, and four hours felt like four minutes? Nothing has changed—I’d still stay up all night just to listen to you talk. Whenever sleep won’t come, remember how we swore we wouldn’t fall in love and still did anyway. Think about our next road trip, smile a little, and get some rest. I’m always yours, Hrithu.",
    },
  ],

  /* ── 9. POLAROID MOMENTS 📸 (add / remove freely) ───────────────────────── */
  moments: [
    {
      image: "moment1",
      title: "The first time I saw you",
      timestamp: "30 Sep · Train Journey",
      location: "On the Train",
      tag: "First meet",
      hearts: 28,
      caption:
        "After all those endless chats where four hours felt like four minutes, finally seeing you in person on that train felt unreal. My heart was racing, and for the first time, there was no screen between us.",
    },
    {
      image: "moment2",
      title: "Your first rose and sweets",
      timestamp: "30 Sep · First Gift",
      location: "Right Beside You",
      tag: "Sweet beginnings",
      hearts: 34,
      caption:
        "Handing you your first rose and the sweets I brought for you—watching that shy, genuine smile light up your face made every bit of nervousness disappear.",
    },
    {
      image: "moment4",
      title: "Our very first ride together",
      timestamp: "01 Oct · Early Morning",
      location: "Kochi to Munnar",
      tag: "First ride",
      hearts: 42,
      caption:
        "Cold morning air, the open road ahead of us, and you sitting right behind me on the scooter. Having you that close felt like the safest, happiest place in the world.",
    },
    {
      image: "moment3",
      title: "Our first mirror picture",
      timestamp: "01 Oct · Together",
      location: "In the Same Frame",
      tag: "Favorite frame",
      hearts: 39,
      caption:
        "Standing side by side in front of the mirror, finally seeing us together in real life instead of miles apart. I still look back at this photo whenever I miss you.",
    },
    {
      image: "moment5",
      title: "Chasing Neelakurinji in Munnar",
      timestamp: "01 Oct · Unforgettable",
      location: "Munnar, Kerala",
      tag: "First trip",
      hearts: 56,
      caption:
        "Going all the way from Kochi to Munnar just to see the Neelakurinji bloom with you. That trip—and the day before it—will always be the happiest memory I carry in my heart.",
    },
    {
      image: "moment6",
      title: "When you came to Thalassery",
      timestamp: "My Hometown",
      location: "Thalassery, Kannur",
      tag: "My homeland",
      hearts: 48,
      caption:
        "Even though that day didn’t go the way I hoped and my overthinking got in the way, having you in my own hometown meant everything to me. Looking at this reminds me to always love you the way you deserve.",
    },
    {
      image: "moment7",
      title: "A whole day in your world",
      timestamp: "22 Nov · Kuttippuram",
      location: "College, Mall & Movie",
      tag: "Our day out",
      hearts: 52,
      caption:
        "Traveling to Kuttippuram just to be with you—seeing your college, sitting next to you in the movie theater, and wandering around the mall together. Being part of your everyday places made me feel so close to you.",
    },
    {
      image: "moment8",
      title: "Cafe talks & station goodbyes",
      timestamp: "22 Nov · Evening",
      location: "Cafe & Kuttippuram Railway Station",
      tag: "Simple & real",
      hearts: 60,
      caption:
        "From sharing quiet laughs at the cafe to just sitting side by side at the railway station talking until it was time to leave. No matter where we are, the best part of any day is always just sitting next to you and talking.",
    },
  ],

  /* ── 10. SCRATCH-TO-REVEAL SECRETS ───────────────────────────────────────── */
  secrets: [
    {
      hint: "Tap to reveal secret memory #1",
      secret:
        "That first day we met, when you looked back at my eyes in the bed i lost my control ",
    },
    {
      hint: "Tap to reveal secret thought #2",
      secret:
        "I keep every single candid photo of you in a hidden locked album. Looking at your peaceful sleeping face is my remedy for bad days.",
    },
    {
      hint: "Tap to reveal secret promise #3",
      secret:
        "I will never let you go to sleep wondering if you are loved. I will spend every tomorrow proving it to you over and over again.",
    },
  ],

  /* ── 11. OUR JOURNEY TIMELINE (icon: compass|gift|heart|star|sparkles) ───── */
  journey: [
    {
      date: "September 2023",
      icon: "compass",
      tag: "The beginning",
      title: "When our paths first crossed",
      description:
        "An unexpected conversation on an ordinary day that quietly changed the trajectory of my entire life. Your voice brought a calm I had never known.",
    },
    {
      date: "December 28, 2023",
      icon: "gift",
      tag: "First birthday together",
      title: "Celebrating your birthday for the first time",
      description:
        "The very first midnight birthday call. Hearing your sleepy yet joyful laughter made me wish I could stop the hands of the clock right there.",
    },
    {
      date: "Summer 2024",
      icon: "heart",
      tag: "Deepening love",
      title: "The seaside & infinite conversations",
      description:
        "Barefoot walks along wet sand, sharing earphones listening to acoustic songs, and comfortable silences where words were never needed.",
    },
    {
      date: "Winter getaway",
      icon: "star",
      tag: "Our shared future",
      title: "Fairy lights, campfires & big dreams",
      description:
        "Wrapped in blankets overlooking the quiet valleys, planning the trips we will take, the cozy home we will build, and laughing at our inside jokes.",
    },
    {
      date: "December 28 · Today & forever",
      icon: "sparkles",
      tag: "Today's milestone",
      title: "Celebrating the queen of my heart",
      description:
        "Another year more radiant, more graceful, and more deeply cherished. Happy Birthday to the girl who holds my whole world in her smile.",
    },
  ],

  /* ── 12. REASONS I LOVE YOU ──────────────────────────────────────────────── */
  reasonsTitle: "6 reasons you are my world",
  reasons: [
    {
      title: "The way you laugh with your whole body",
      text: "How you crinkle your nose and cover your face with your hands whenever you laugh. It melts every ounce of stress in me.",
    },
    {
      title: "How you quietly check on me",
      text: "A random text asking if I had water, making sure I ate on busy days, and knowing when I need comfort before I say a single word.",
    },
    {
      title: "Late-night drives & shared hot tea",
      text: "Cool breeze on our faces, holding hands over the gear shift, and spontaneous stops for hot tea in the quiet of the night.",
    },
    {
      title: "Your fierce, beautiful kindness",
      text: "The gentle empathy you show to street puppies, strangers, and everyone around you. Having a partner with a heart this pure is my greatest honour.",
    },
    {
      title: "How you feel like home",
      text: "In a restless, chaotic world full of noise, resting my head near you is the only place where my mind finally feels at peace.",
    },
    {
      title: "The little pouts & silly faces",
      text: "When you playfully argue over the last bite of dessert, steal my oversized jackets, and pretend to be angry just so I will pamper you more.",
    },
  ],

  /* ── 13. THE BIRTHDAY LETTER (cream paper with wax seal) ─────────────────── */
  letter: {
    title: "A birthday letter for Hrithu",
    sub: "Confidential · For her eyes only",
    teaser:
      "This letter holds all the words my voice could never find enough quiet to say...",
    greeting: "My dearest Hrithu,",
    paragraphs: [
      "Ente Hrithu ottum expect cheyyathe ente ee cheriye life lek oru Hey message ill nammal ithrayum connect avum ennu njn orikalum vicharichathe alla. adyam kanumbol jada ayi thoni enkilum arodum call samsarikathe njn entho ninnod samsarichu arodum kittatha oru comfort enik ninnil kitty athond thanne enik bayankara pedi ayirunnu enik ninnod ishtam thonuoo athum enne hurt cheyunee pole avasanikkuoo idk but njn oru karyame chindhichullu nammlil aaru feelings catch cheythalum enik ente kuttavum koravum ellam ninnod paranje nammal set avvu . njn ente bestfriends nod polum parayathe health issue ninnod thorannu paranjath ...... 27/11/2026 enik eni ee letter ezhuthan pattum thonunilla , karanjond annu njn ith ezuthunnath njn idunna efforts eni ariyam but njn ath ninnod parayan nikkathilla njn orikalum ithu pole present cheyyan alla aghrahiche but ..... i think this is the end of my dreams by always i love u ❤",
    ],
    signoff:
      "Happy 24th Birthday, my Hrithu. Forever and unconditionally yours. ❤️",
    footer: "December 28 · Birthday edition",
  },

  /* ── 14. COUPLE QUIZ (correct = index of the right option, starting at 0) ── */
  quiz: [
    {
      question: "What is Hrithu's ultimate comfort treat on a cozy day?",
      options: [
        "Hot chocolate & warm pastries",
        "Spicy street food feast",
        "Creamy pasta & garlic bread",
        "Warm soup & bedtime stories",
      ],
      correct: 0,
    },
    {
      question: "Where was our most unforgettable heart-to-heart talk?",
      options: [
        "In a noisy subway",
        "By the shoreline watching the amber sunset",
        "Waiting in a grocery line",
        "During a boring movie",
      ],
      correct: 1,
    },
    {
      question: "Who loves Hrithu the most in the entire galaxy?",
      options: [
        "The moon",
        "The stars",
        "Me, hands down, 1000%!",
        "All of the universe combined",
      ],
      correct: 2,
    },
  ],

  /* ── 15. WISH JAR (starting wishes — she can add more on the page) ───────── */
  wishes: [
    {
      text: "To travel to our dream destination together and take a thousand candid pictures.",
      author: "For Hrithu",
    },
    {
      text: "May your year ahead be filled with endless good health, unstoppable success, and boundless peace.",
      author: "Always with you",
    },
    {
      text: "That we will celebrate every December 28 side by side, forever and ever.",
      author: "Yours forever",
    },
  ],

  /* ── 16. FINAL QUESTION & FOOTER ─────────────────────────────────────────── */
  forever: {
    title: "One last question for you, Hrithu...",
    text: "Will you promise to celebrate all our next birthdays together, through all of life's adventures?",
    yes: "Yes, always & forever! 💖",
    no: "Let me think 🤔",
    doneTitle: "Promise sealed for eternity! ✨",
    doneText:
      "You have my whole heart today, tomorrow, and across every single lifetime.",
  },
  footer: {
    line1: "Made with all my heart for Hrithu",
    line2: "December 28 · A birthday never to be forgotten",
  },
};
/* ═════════════════════════════ END OF CUSTOMIZATION ═════════════════════════ */

/* ─────────────────────────────── helpers ─────────────────────────────── */
type Mode = "dark" | "light";

const ICONS: Record<string, React.ComponentType<{ className?: string }>> = {
  compass: Compass,
  gift: Gift,
  heart: Heart,
  star: Star,
  sparkles: Sparkles,
  mail: Mail,
  moon: Moon,
  sun: Sun,
  coffee: Coffee,
};

const ordinal = (n: number) => {
  const s = ["th", "st", "nd", "rd"];
  const v = n % 100;
  return n + (s[(v - 20) % 10] || s[v] || s[0]);
};

const SECTIONS = [
  { id: "hero-section", label: "Greeting" },
  { id: "song-section", label: "Our Song 🎵" },
  { id: "cake-section", label: "Make a Wish 🎂" },
  { id: "letters-section", label: "Open When 💌" },
  { id: "moments-section", label: "Moments 📸" },
  { id: "journey-section", label: "Our Journey" },
  { id: "letter-section", label: "Love Letter" },
  { id: "quiz-section", label: "Quiz 🎯" },
];

const imageFor = (key: string) =>
  (CONFIG.images as Record<string, string>)[key] ?? key;

/* ─────────────────────────── confetti engine ─────────────────────────── */
type Piece = {
  x: number;
  y: number;
  vx: number;
  vy: number;
  rot: number;
  vr: number;
  size: number;
  color: string;
  shape: "rect" | "circle" | "heart" | "star" | "strip";
  g: number;
  drag: number;
  age: number;
  max: number;
  sway: number;
};

// 💗 love palette — every popper piece is a heart in one of these shades
const PARTY_COLORS = [
  "#ff4d8d",
  "#f43f5e",
  "#e11d48",
  "#fb7185",
  "#f9a8d4",
  "#ff8fb1",
  "#fda4af",
  "#ffffff",
  "#fcd88a",
];

function drawPiece(ctx: CanvasRenderingContext2D, p: Piece) {
  ctx.save();
  ctx.translate(p.x, p.y);
  ctx.rotate(p.rot);
  ctx.globalAlpha = Math.max(0, Math.min(1, (p.max - p.age) / 40));
  ctx.fillStyle = p.color;
  const s = p.size;
  switch (p.shape) {
    case "circle":
      ctx.beginPath();
      ctx.arc(0, 0, s / 2, 0, Math.PI * 2);
      ctx.fill();
      break;
    case "strip":
      ctx.fillRect(-s / 2, -s / 6, s, s / 3);
      break;
    case "heart": {
      const h = s * 0.6;
      ctx.beginPath();
      ctx.moveTo(0, h * 0.35);
      ctx.bezierCurveTo(-h, -h * 0.4, -h * 0.5, -h, 0, -h * 0.4);
      ctx.bezierCurveTo(h * 0.5, -h, h, -h * 0.4, 0, h * 0.35);
      ctx.fill();
      break;
    }
    case "star": {
      ctx.beginPath();
      for (let i = 0; i < 10; i++) {
        const r = i % 2 === 0 ? s / 2 : s / 4;
        const a = (Math.PI / 5) * i - Math.PI / 2;
        ctx.lineTo(Math.cos(a) * r, Math.sin(a) * r);
      }
      ctx.closePath();
      ctx.fill();
      break;
    }
    default:
      ctx.fillRect(-s / 2, -s / 3, s, (s * 2) / 3);
  }
  ctx.restore();
}

/* ═════════════════════════════════ COMPONENT ═════════════════════════════ */
export default function BirthdayForHrithu() {
  /* ── birthday date / countdown ── */
  const birthdayDate = useMemo(
    () =>
      new Date(
        CONFIG.birthday.year,
        CONFIG.birthday.month - 1,
        CONFIG.birthday.day,
        0,
        0,
        0,
      ),
    [],
  );
  const daysTogether = useMemo(
    () =>
      Math.max(
        1,
        Math.floor(
          (Date.now() - new Date(CONFIG.togetherSince).getTime()) / 86400000,
        ),
      ),
    [],
  );

  /* ── state ── */
  const [mode, setMode] = useState<Mode>(CONFIG.defaultMode);
  const [isUnlocked, setIsUnlocked] = useState(
    () => Date.now() >= birthdayDate.getTime(),
  );
  const [passcodeModalOpen, setPasscodeModalOpen] = useState(false);
  const [passcodeInput, setPasscodeInput] = useState("");
  const [passcodeError, setPasscodeError] = useState("");
  const [activeSection, setActiveSection] = useState("hero-section");
  const [candleBlown, setCandleBlown] = useState(false);
  const [bannerOpen, setBannerOpen] = useState(false);
  const [letterOpen, setLetterOpen] = useState(false);
  const [selectedPhoto, setSelectedPhoto] = useState<number | null>(null);
  const [selectedOpenWhen, setSelectedOpenWhen] = useState<number | null>(null);
  const [toastMessage, setToastMessage] = useState("");
  const [lyricIndex, setLyricIndex] = useState(0);
  const [heartbeatActive, setHeartbeatActive] = useState(false);
  const [bpm, setBpm] = useState(112);
  const [scratched, setScratched] = useState<Record<number, boolean>>({});
  const [foreverAccepted, setForeverAccepted] = useState(false);
  const [noPos, setNoPos] = useState({ x: 0, y: 0 });
  const [quizAnswers, setQuizAnswers] = useState<Record<number, number>>({});
  const [wishes, setWishes] = useState(
    CONFIG.wishes.map((w, i) => ({ ...w, id: i })),
  );
  const [newWish, setNewWish] = useState("");
  const [moments, setMoments] = useState(
    CONFIG.moments.map((m, i) => ({ ...m, id: i })),
  );
  const [timeLeft, setTimeLeft] = useState({
    days: 0,
    hours: 0,
    minutes: 0,
    seconds: 0,
  });
  const [partyCannons, setPartyCannons] = useState(false);

  /* ── refs ── */
  const bgCanvasRef = useRef<HTMLCanvasElement>(null);
  const confettiCanvasRef = useRef<HTMLCanvasElement>(null);
  const piecesRef = useRef<Piece[]>([]);
  const confettiLoopRef = useRef<number | null>(null);
  const partyTimersRef = useRef<number[]>([]);

  const heartCtxRef = useRef<AudioContext | null>(null);
  const heartIntervalRef = useRef<number | null>(null);
  const toastTimerRef = useRef<number | null>(null);

  const toast = useCallback((msg: string) => {
    setToastMessage(msg);
    if (toastTimerRef.current) window.clearTimeout(toastTimerRef.current);
    toastTimerRef.current = window.setTimeout(() => setToastMessage(""), 3800);
  }, []);

  /* ── countdown ── */
  useEffect(() => {
    const tick = () => {
      const diff = birthdayDate.getTime() - Date.now();
      if (diff <= 0) {
        setTimeLeft({ days: 0, hours: 0, minutes: 0, seconds: 0 });
        setIsUnlocked(true);
      } else {
        setTimeLeft({
          days: Math.floor(diff / 86400000),
          hours: Math.floor((diff / 3600000) % 24),
          minutes: Math.floor((diff / 60000) % 60),
          seconds: Math.floor((diff / 1000) % 60),
        });
      }
    };
    tick();
    const id = window.setInterval(tick, 1000);
    return () => window.clearInterval(id);
  }, [birthdayDate]);

  /* ── ambient background: petals, hearts & fireflies ── */
  useEffect(() => {
    const canvas = bgCanvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    let raf = 0;
    let w = (canvas.width = window.innerWidth);
    let h = (canvas.height = window.innerHeight);
    const onResize = () => {
      w = canvas.width = window.innerWidth;
      h = canvas.height = window.innerHeight;
    };
    window.addEventListener("resize", onResize);

    const items = Array.from({ length: 60 }, (_, i) => ({
      x: Math.random() * w,
      y: Math.random() * h,
      r: Math.random() * 2.4 + 0.8,
      vy: Math.random() * 0.55 + 0.25,
      phase: Math.random() * Math.PI * 2,
      op: Math.random() * 0.5 + 0.3,
      kind: i % 5 === 0 ? "heart" : i % 3 === 0 ? "petal" : "glow",
      rot: Math.random() * 360,
    }));

    const draw = () => {
      ctx.clearRect(0, 0, w, h);
      const t = Date.now() / 1000;
      items.forEach((p) => {
        p.y += p.vy * 0.8;
        p.x += Math.sin(t * 0.8 + p.phase) * 0.45;
        p.rot += 0.6;
        if (p.y > h + 20) {
          p.y = -12;
          p.x = Math.random() * w;
        }
        ctx.save();
        ctx.translate(p.x, p.y);
        if (p.kind === "heart") {
          ctx.rotate(Math.sin(t + p.phase) * 0.4);
          ctx.fillStyle = `rgba(251,113,160,${p.op * 0.8})`;
          const s = p.r * 3;
          ctx.beginPath();
          ctx.moveTo(0, s * 0.35);
          ctx.bezierCurveTo(-s, -s * 0.4, -s * 0.5, -s, 0, -s * 0.4);
          ctx.bezierCurveTo(s * 0.5, -s, s, -s * 0.4, 0, s * 0.35);
          ctx.fill();
        } else if (p.kind === "petal") {
          ctx.rotate((p.rot * Math.PI) / 180);
          ctx.fillStyle = `rgba(244,114,182,${p.op * 0.8})`;
          ctx.beginPath();
          ctx.ellipse(0, 0, p.r * 2.8, p.r * 1.5, 0, 0, Math.PI * 2);
          ctx.fill();
        } else {
          ctx.fillStyle = `rgba(253,224,138,${p.op})`;
          ctx.shadowBlur = 10;
          ctx.shadowColor = "rgba(251,191,36,0.9)";
          ctx.beginPath();
          ctx.arc(0, 0, p.r, 0, Math.PI * 2);
          ctx.fill();
        }
        ctx.restore();
      });
      raf = requestAnimationFrame(draw);
    };
    draw();
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", onResize);
    };
  }, []);

  /* ── 🎉 CONFETTI / PARTY POPPER ENGINE (full-screen) ── */
  const startConfettiLoop = useCallback(() => {
    if (confettiLoopRef.current !== null) return;
    const canvas = confettiCanvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    const step = () => {
      const W = (canvas.width = window.innerWidth);
      const H = (canvas.height = window.innerHeight);
      ctx.clearRect(0, 0, W, H);
      const alive: Piece[] = [];
      for (const p of piecesRef.current) {
        p.age++;
        p.vx *= p.drag;
        p.vy = p.vy * p.drag + p.g;
        p.x += p.vx + Math.sin(p.age / 12 + p.sway) * 0.7;
        p.y += p.vy;
        p.rot += p.vr;
        if (p.y < H + 40 && p.age < p.max) {
          drawPiece(ctx, p);
          alive.push(p);
        }
      }
      piecesRef.current = alive;
      if (alive.length > 0) {
        confettiLoopRef.current = requestAnimationFrame(step);
      } else {
        confettiLoopRef.current = null;
        ctx.clearRect(0, 0, W, H);
      }
    };
    confettiLoopRef.current = requestAnimationFrame(step);
  }, []);

  const addPieces = useCallback(
    (n: number, make: () => Piece) => {
      const list = piecesRef.current;
      for (let i = 0; i < n && list.length < 1400; i++) list.push(make());
      startConfettiLoop();
    },
    [startConfettiLoop],
  );

  const mkPiece = (
    x: number,
    y: number,
    vx: number,
    vy: number,
    g = 0.28,
    drag = 0.985,
  ): Piece => {
    const shapes: Piece["shape"][] = ["heart"]; // all hearts ❤️
    return {
      x,
      y,
      vx,
      vy,
      g,
      drag,
      rot: Math.random() * 6,
      vr: (Math.random() - 0.5) * 0.4,
      size: Math.random() * 14 + 14,
      color: PARTY_COLORS[Math.floor(Math.random() * PARTY_COLORS.length)],
      shape: shapes[Math.floor(Math.random() * shapes.length)],
      age: 0,
      max: 260 + Math.random() * 160,
      sway: Math.random() * 6,
    };
  };

  const playPop = () => {
    try {
      const AC = window.AudioContext || (window as any).webkitAudioContext;
      const ctx = new AC();
      const len = ctx.sampleRate * 0.25;
      const buf = ctx.createBuffer(1, len, ctx.sampleRate);
      const d = buf.getChannelData(0);
      for (let i = 0; i < len; i++)
        d[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / len, 3);
      const src = ctx.createBufferSource();
      src.buffer = buf;
      const g = ctx.createGain();
      g.gain.value = 0.35;
      src.connect(g);
      g.connect(ctx.destination);
      src.start();
      window.setTimeout(() => ctx.close().catch(() => {}), 600);
    } catch {
      /* sound is optional */
    }
  };

  /** 🎊 Big celebration: cannons from both corners + bursts + a long confetti rain. */
  const fireParty = useCallback(
    (long = true) => {
      const W = window.innerWidth,
        H = window.innerHeight;
      const later = (ms: number, fn: () => void) => {
        partyTimersRef.current.push(window.setTimeout(fn, ms));
      };

      const cannon = () => {
        playPop();
        for (const side of [0, 1]) {
          const ox = side ? W + 4 : -4;
          const base = side ? -Math.PI * 0.64 : -Math.PI * 0.36;
          addPieces(110, () => {
            const a = base + (Math.random() - 0.5) * 0.7;
            const sp = Math.random() * 15 + 12;
            return mkPiece(ox, H + 4, Math.cos(a) * sp, Math.sin(a) * sp);
          });
        }
      };
      const burst = (cx: number, cy: number) => {
        addPieces(120, () => {
          const a = Math.random() * Math.PI * 2;
          const sp = Math.random() * 11 + 3;
          return mkPiece(
            cx,
            cy,
            Math.cos(a) * sp,
            Math.sin(a) * sp - 2,
            0.16,
            0.96,
          );
        });
      };

      setPartyCannons(true);
      later(2600, () => setPartyCannons(false));
      cannon();
      burst(W / 2, H * 0.35);
      if (!long) return;
      later(600, cannon);
      later(1100, () => burst(W * 0.25, H * 0.3));
      later(1400, () => burst(W * 0.75, H * 0.28));
      later(1900, cannon);
      later(2400, () => burst(W / 2, H * 0.22));
      // gentle confetti rain from the top of the whole page
      for (let t = 0; t < 7000; t += 140) {
        later(t, () =>
          addPieces(6, () =>
            mkPiece(
              Math.random() * W,
              -20,
              (Math.random() - 0.5) * 2,
              Math.random() * 3 + 1.5,
              0.05,
              0.995,
            ),
          ),
        );
      }
    },
    [addPieces],
  );

  useEffect(
    () => () => {
      partyTimersRef.current.forEach((t) => window.clearTimeout(t));
      if (confettiLoopRef.current)
        cancelAnimationFrame(confettiLoopRef.current);
    },
    [],
  );

  /* ── 🕯️ blowing the candles ── */
  const blowCandles = () => {
    setCandleBlown(true);
    setBannerOpen(true);
    fireParty(true);
    toast(
      `🎉 Happy ${ordinal(CONFIG.age)} Birthday, ${CONFIG.herName}! Wish sent to the stars 💖`,
    );
    // window.setTimeout(() => setBannerOpen(false), 20000);
  };

  /* ── passcode ── */
  const handlePasscode = (e?: React.FormEvent) => {
    e?.preventDefault();
    if (passcodeInput.trim() === CONFIG.passcode) {
      setIsUnlocked(true);
      setPasscodeModalOpen(false);
      setPasscodeInput("");
      setPasscodeError("");
      toast(`✨ Secret key accepted! Welcome, ${CONFIG.herName} 💖`);
    } else setPasscodeError("That key is not right. Try again, my love 💭");
  };

  /* ── 🎵 YouTube song (controlled through the iframe postMessage API) ── */
  const audioRef = useRef(null);
  const [songPlaying, setSongPlaying] = useState(false);
  const [progress, setProgress] = useState(0);
  const [currentTime, setCurrentTime] = useState("0:00");
  const [duration, setDuration] = useState("0:00");

  const formatTime = (sec) => {
    if (!sec || isNaN(sec)) return "0:00";
    const m = Math.floor(sec / 60);
    const s = Math.floor(sec % 60);
    return `${m}:${s < 10 ? "0" : ""}${s}`;
  };

  const toggleSong = () => {
    const audio = audioRef.current;
    if (!audio) return;

    if (audio.paused) {
      audio.play();
      setSongPlaying(true);
    } else {
      audio.pause();
      setSongPlaying(false);
    }
  };

  const handleTimeUpdate = () => {
    const audio = audioRef.current;
    if (!audio || !audio.duration) return;
    setProgress((audio.currentTime / audio.duration) * 100);
    setCurrentTime(formatTime(audio.currentTime));
  };

  const handleLoadedMetadata = () => {
    const audio = audioRef.current;
    if (audio) setDuration(formatTime(audio.duration));
  };

  const handleSeek = (e) => {
    const audio = audioRef.current;
    if (!audio || !audio.duration) return;
    const pct = Number(e.target.value);
    audio.currentTime = (pct / 100) * audio.duration;
    setProgress(pct);
  };

  /* ── 💓 heartbeat sound ── */
  const startHeartbeat = () => {
    setHeartbeatActive(true);
    setBpm(Math.floor(Math.random() * 8 + 110));
    try {
      const AC = window.AudioContext || (window as any).webkitAudioContext;
      const ctx: AudioContext = new AC();
      heartCtxRef.current = ctx;
      const thump = (
        t: number,
        f0: number,
        f1: number,
        vol: number,
        dur: number,
      ) => {
        const o = ctx.createOscillator();
        const g = ctx.createGain();
        o.type = "sine";
        o.frequency.setValueAtTime(f0, t);
        o.frequency.exponentialRampToValueAtTime(f1, t + dur - 0.02);
        g.gain.setValueAtTime(vol, t);
        g.gain.exponentialRampToValueAtTime(0.001, t + dur);
        o.connect(g);
        g.connect(ctx.destination);
        o.start(t);
        o.stop(t + dur + 0.02);
      };
      const lubDub = () => {
        const t = ctx.currentTime;
        thump(t, 75, 45, 0.28, 0.14);
        thump(t + 0.14, 85, 50, 0.22, 0.12);
      };
      lubDub();
      heartIntervalRef.current = window.setInterval(lubDub, 650);
    } catch {
      /* sound is optional */
    }
  };
  const stopHeartbeat = () => {
    setHeartbeatActive(false);
    if (heartIntervalRef.current) {
      window.clearInterval(heartIntervalRef.current);
      heartIntervalRef.current = null;
    }
    heartCtxRef.current?.close().catch(() => {});
    heartCtxRef.current = null;
  };
  useEffect(() => () => stopHeartbeat(), []);

  /* ── nav highlight while scrolling ── */
  useEffect(() => {
    if (!isUnlocked) return;
    const obs = new IntersectionObserver(
      (entries) =>
        entries.forEach(
          (e) => e.isIntersecting && setActiveSection(e.target.id),
        ),
      { rootMargin: "-35% 0px -55% 0px" },
    );
    SECTIONS.forEach((s) => {
      const el = document.getElementById(s.id);
      if (el) obs.observe(el);
    });
    return () => obs.disconnect();
  }, [isUnlocked]);

  const scrollTo = (id: string) => {
    document
      .getElementById(id)
      ?.scrollIntoView({ behavior: "smooth", block: "start" });
    setActiveSection(id);
  };

  /* ── small actions ── */
  const likeMoment = (id: number) => {
    setMoments((prev) =>
      prev.map((m) => (m.id === id ? { ...m, hearts: m.hearts + 1 } : m)),
    );
    toast("💖 Added love to this memory!");
  };
  const addWish = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newWish.trim()) return;
    setWishes((w) => [
      { id: Date.now(), text: newWish.trim(), author: "Just now" },
      ...w,
    ]);
    setNewWish("");
    toast("✨ Wish dropped into the jar!");
  };
  const dodgeNo = () =>
    setNoPos({ x: (Math.random() - 0.5) * 180, y: (Math.random() - 0.5) * 90 });

  const heroStats = CONFIG.hero.stats.map((s) => ({
    ...s,
    value: s.value.replace("{days}", String(daysTogether)),
  }));
  const floatingHearts = useMemo(
    () =>
      Array.from({ length: 12 }, (_, i) => ({
        left: `${(i * 8.3 + Math.random() * 6) % 100}%`,
        delay: `${Math.random() * 6}s`,
        dur: `${7 + Math.random() * 6}s`,
        size: 12 + Math.random() * 16,
      })),
    [],
  );

  /* ════════════════════════════════ RENDER ════════════════════════════════ */
  return (
    <div className="bd-root" data-mode={mode}>
      <ThemeStyles />

      {/* 🌸 / ❄️ ambient background canvas (petals & fireflies, or snow) */}
      <canvas
        ref={bgCanvasRef}
        className="fixed inset-0 pointer-events-none z-0 opacity-80"
      />
      <div className="bd-glow bd-glow-a" />
      <div className="bd-glow bd-glow-b" />

      {/* 🎊 full-screen confetti layer – sits above EVERYTHING */}
      <canvas
        ref={confettiCanvasRef}
        className="fixed inset-0 pointer-events-none z-[90]"
      />
      {partyCannons && (
        <>
          <div className="bd-cannon bd-cannon-l">💖</div>
          <div className="bd-cannon bd-cannon-r">💖</div>
        </>
      )}

      {/* 🔔 toast */}
      {toastMessage && (
        <div className="bd-toast">
          <Sparkles
            className="w-5 h-5 shrink-0"
            style={{ color: "var(--gold)" } as React.CSSProperties}
          />
          <span className="text-sm font-medium">{toastMessage}</span>
        </div>
      )}

      {/* 🎂 big birthday banner shown right after blowing the candles */}
      {bannerOpen && (
        <div className="bd-banner" onClick={() => setBannerOpen(false)}>
          <div className="bd-banner-card">
            <div className="text-5xl mb-2">🎂</div>
            <div className="bd-script text-3xl sm:text-5xl bd-grad-text">
              Happy {ordinal(CONFIG.age)} Birthday
            </div>
            <div className="bd-display text-4xl sm:text-6xl font-bold mt-1 bd-text">
              {CONFIG.herName}!
            </div>
            <p className="bd-muted mt-3 text-sm sm:text-base">
              {CONFIG.cake.wishText}
            </p>
          </div>
        </div>
      )}

      {/* ═══════════ HEADER ═══════════ */}
      <header className="bd-header">
        <div className="max-w-6xl mx-auto flex items-center justify-between gap-2">
          <div className="flex items-center gap-2.5 min-w-0">
            <span className="">
              <Heart
                className="w-6 h-6 animate-pulse"
                style={{ fill: "var(--accent)", color: "var(--accent)" }}
              />
            </span>
            <span className="bd-display font-semibold text-sm sm:text-lg truncate bd-text">
              {CONFIG.herName}us {ordinal(CONFIG.age)} Birthday
            </span>
          </div>
          <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
            {/* 🎨 Light / Dark */}
            <button
              className="bd-btn-ghost"
              onClick={() => setMode(mode === "dark" ? "light" : "dark")}
              title="Switch light / dark mode"
              aria-label="Toggle light or dark mode"
            >
              {mode === "dark" ? (
                <Sun className="w-4 h-4" />
              ) : (
                <Moon className="w-4 h-4" />
              )}
              <span className="hidden md:inline">
                {mode === "dark" ? "Light" : "Dark"}
              </span>
            </button>
            {isUnlocked && (
              <button
                className={`bd-btn-ghost ${songPlaying ? "bd-on" : ""}`}
                onClick={toggleSong}
                title="Play her favourite song"
              >
                {songPlaying ? (
                  <Volume2 className="w-4 h-4 animate-pulse" />
                ) : (
                  <VolumeX className="w-4 h-4" />
                )}
                <span className="hidden md:inline">
                  {songPlaying ? "Playing" : "Song"}
                </span>
              </button>
            )}
            {CONFIG.showDevControls &&
              (isUnlocked ? (
                <button
                  className="bd-btn-ghost"
                  onClick={() => {
                    setIsUnlocked(false);
                    toast("Back to the countdown screen");
                  }}
                  title="Preview the locked countdown"
                >
                  <Unlock className="w-4 h-4" />
                  <span className="hidden lg:inline">Re-lock</span>
                </button>
              ) : (
                <button
                  className="bd-btn-ghost"
                  onClick={() => setPasscodeModalOpen(true)}
                >
                  <Key className="w-4 h-4" />
                  <span className="hidden sm:inline">Peek</span>
                </button>
              ))}
          </div>
        </div>
      </header>

      {/* ═══════════ PASSCODE MODAL ═══════════ */}
      {passcodeModalOpen && (
        <div className="bd-overlay">
          <div className="bd-card relative w-full max-w-md p-6 sm:p-8 text-center">
            <button
              className="bd-close"
              onClick={() => {
                setPasscodeModalOpen(false);
                setPasscodeError("");
              }}
              aria-label="Close"
            >
              <X className="w-4 h-4" />
            </button>
            <div className="bd-icon-pill mx-auto !w-14 !h-14 mb-4">
              <Lock className="w-7 h-7" />
            </div>
            <h3 className="bd-display text-2xl font-bold bd-text mb-1">
              Secret key
            </h3>
            <p className="text-xs bd-muted mb-5">
              The surprise opens on its own at midnight. If you know the secret
              key, you can peek early.
            </p>
            <form onSubmit={handlePasscode} className="space-y-4">
              <input
                type="password"
                maxLength={12}
                autoFocus
                value={passcodeInput}
                onChange={(e) => {
                  setPasscodeInput(e.target.value);
                  setPasscodeError("");
                }}
                placeholder="• • • •"
                className="bd-input text-center text-2xl tracking-[0.4em] font-mono"
              />
              {passcodeError && (
                <p
                  className="text-xs font-medium"
                  style={{ color: "var(--accent)" }}
                >
                  {passcodeError}
                </p>
              )}
              <button type="submit" className="bd-btn w-full justify-center">
                <Unlock className="w-4 h-4" /> Unlock
              </button>
            </form>
          </div>
        </div>
      )}

      {/* ═══════════════════════════════════════════════════════════════════
          STATE 1 — LOCKED COUNTDOWN SCREEN (before the birthday)
          ✏️ Texts: CONFIG.lock
         ═══════════════════════════════════════════════════════════════════ */}
      {!isUnlocked ? (
        <main className="relative z-10 min-h-[calc(100vh-64px)] flex flex-col items-center justify-center px-4 py-12">
          <div className="max-w-xl w-full text-center space-y-8">
            <div className="bd-icon-pill mx-auto !w-24 !h-24 !rounded-[2rem] relative">
              <Lock className="w-12 h-12 animate-pulse" />
              <Sparkles
                className="w-6 h-6 absolute -top-2 -right-2 animate-bounce"
                style={{ color: "var(--gold)" } as React.CSSProperties}
              />
            </div>
            <div className="space-y-3">
              <span className="bd-chip">{CONFIG.lock.badge}</span>
              <h1 className="bd-display text-4xl sm:text-6xl font-bold bd-grad-text leading-tight">
                {CONFIG.lock.title}, {CONFIG.herName}{" "}
              </h1>
              <p className="text-sm sm:text-base bd-muted max-w-md mx-auto leading-relaxed">
                {CONFIG.lock.text}{" "}
                <strong className="bd-text">
                  {birthdayDate.toLocaleDateString(undefined, {
                    day: "numeric",
                    month: "long",
                    year: "numeric",
                  })}
                </strong>
                .
              </p>
            </div>
            <div className="grid grid-cols-4 gap-2.5 sm:gap-4 max-w-lg mx-auto">
              {(
                [
                  ["Days", timeLeft.days],
                  ["Hours", timeLeft.hours],
                  ["Mins", timeLeft.minutes],
                  ["Secs", timeLeft.seconds],
                ] as const
              ).map(([l, v]) => (
                <div key={l} className="bd-card p-3 sm:p-4 text-center">
                  <div
                    className="bd-display text-3xl sm:text-5xl font-bold"
                    style={{ color: "var(--accent)" }}
                  >
                    {String(v).padStart(2, "0")}
                  </div>
                  <div className="text-[10px] sm:text-xs bd-muted uppercase tracking-widest mt-1">
                    {l}
                  </div>
                </div>
              ))}
            </div>
            <div className="bd-card p-5 text-left flex items-start gap-3">
              <Quote
                className="w-5 h-5 shrink-0 mt-0.5"
                style={{ color: "var(--accent)" }}
              />
              <p className="italic leading-relaxed bd-display bd-text">
                “{CONFIG.lock.quote}”
              </p>
            </div>
            {CONFIG.showDevControls && (
              <button
                className="bd-btn mx-auto"
                onClick={() => setPasscodeModalOpen(true)}
              >
                <Key className="w-4 h-4" /> Enter secret key to peek
              </button>
            )}
          </div>
        </main>
      ) : (
        <main className="relative z-10 space-y-20 sm:space-y-28 pb-24">
          {/* ── sticky section nav ── */}
          <nav className="bd-nav no-scrollbar">
            <div className="max-w-5xl mx-auto flex items-center sm:justify-center gap-1.5 sm:gap-2 min-w-max text-xs sm:text-sm">
              {SECTIONS.map((s) => (
                <button
                  key={s.id}
                  onClick={() => scrollTo(s.id)}
                  className={`bd-navbtn ${activeSection === s.id ? "bd-active" : ""}`}
                >
                  {s.label}
                </button>
              ))}
            </div>
          </nav>

          {/* ═══════════════════════════════════════════════════════════════
              1. HERO — big photo + "Happy 24th Birthday"
              ✏️ Photo: CONFIG.images.hero · Texts: CONFIG.hero · Age: CONFIG.age
             ═══════════════════════════════════════════════════════════════ */}
          <section
            id="hero-section"
            className="relative px-4 pt-2 max-w-5xl mx-auto"
          >
            <div className="bd-card bd-herocard overflow-hidden !p-0">
              <div className="relative h-80 sm:h-[460px] w-full">
                <img
                  src={Hero}
                  alt="Us under the stars"
                  className="w-full h-full object-cover object-center"
                />
                <div className="absolute inset-0 bd-hero-fade" />
                {floatingHearts.map((h, i) => (
                  <span
                    key={i}
                    className="bd-floaty"
                    style={{
                      left: h.left,
                      animationDelay: h.delay,
                      animationDuration: h.dur,
                      fontSize: h.size,
                    }}
                  >
                    💗
                  </span>
                ))}
                <div className="absolute top-4 right-4 bd-chip !bg-black/45 !text-white backdrop-blur-md">
                  <Sparkles className="w-3.5 h-3.5" /> {CONFIG.hero.ribbon}
                </div>
              </div>
              <div className="relative -mt-32 sm:-mt-40 px-6 sm:px-10 pb-10 text-center space-y-4">
                {/* big age badge */}
                <div className="bd-age mx-auto">
                  <span className="bd-display">{CONFIG.age}</span>
                </div>
                <span className="bd-chip">
                  <Heart
                    className="w-3.5 h-3.5 animate-pulse"
                    style={{ fill: "var(--accent)" }}
                  />{" "}
                  {CONFIG.hero.tag}
                </span>
                <h1 className="leading-none">
                  <span className="bd-script block text-3xl sm:text-5xl bd-grad-text">
                    Happy {ordinal(CONFIG.age)} Birthday
                  </span>
                  <span className="bd-display block text-5xl sm:text-8xl font-bold bd-text mt-1">
                    {CONFIG.herName}
                  </span>
                </h1>
                <p className="max-w-2xl mx-auto text-sm sm:text-lg bd-muted leading-relaxed bd-display italic">
                  “{CONFIG.hero.quote}”
                </p>
                {/* <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-4 max-w-3xl mx-auto">
                  {heroStats.map((s) => (
                    <div key={s.label} className="bd-card-soft p-3.5 text-center">
                      <div className="bd-display text-xl sm:text-2xl font-bold" style={{ color: 'var(--accent)' }}>{s.value}</div>
                      <div className="text-[11px] bd-muted uppercase tracking-wider">{s.label}</div>
                    </div>
                  ))}
                </div> */}
              </div>
            </div>
          </section>

          {/* ═══════════════════════════════════════════════════════════════
              3. MAKE A WISH — cake with number candles
              Blowing the candles = full-screen party poppers & confetti
              ✏️ Texts: CONFIG.cake · Candle numbers come from CONFIG.age
             ═══════════════════════════════════════════════════════════════ */}
          <section id="cake-section" className="max-w-5xl mx-auto px-4">
            <div className="bd-card p-6 sm:p-10 grid md:grid-cols-2 gap-8 items-center">
              <div className="flex flex-col items-center gap-4">
                <CakeSvg
                  age={CONFIG.age}
                  blown={candleBlown}
                  onFlameClick={!candleBlown ? blowCandles : undefined}
                />
                {candleBlown && (
                  <div className="bd-card-soft p-4 text-center max-w-[300px] bd-fade">
                    <PartyPopper
                      className="w-7 h-7 mx-auto mb-1"
                      style={{ color: "var(--gold)" }}
                    />
                    <h4 className="bd-display font-bold bd-text">
                      {CONFIG.cake.wishTitle}
                    </h4>
                    <p className="text-xs bd-muted italic leading-relaxed mt-1">
                      “{CONFIG.cake.wishText}”
                    </p>
                  </div>
                )}
              </div>
              <div className="space-y-4">
                <span className="bd-chip">
                  <Flame className="w-3.5 h-3.5" /> {CONFIG.cake.chip}
                </span>
                <h2 className="bd-display text-3xl sm:text-4xl font-bold bd-text leading-tight">
                  {CONFIG.cake.title} 🕯️
                </h2>
                <p className="text-sm bd-muted leading-relaxed">
                  {CONFIG.cake.text}
                </p>
                <div className="flex flex-wrap gap-3 pt-1">
                  {!candleBlown ? (
                    <button className="bd-btn" onClick={blowCandles}>
                      <Flame className="w-4 h-4" /> Blow out the candles
                    </button>
                  ) : (
                    <>
                      <button
                        className="bd-btn"
                        onClick={() => fireParty(true)}
                      >
                        <PartyPopper className="w-4 h-4" /> More hearts! 💖
                      </button>
                      <button
                        className="bd-btn-ghost"
                        onClick={() => {
                          setCandleBlown(false);
                          toast("Candles relit — make another wish!");
                        }}
                      >
                        <Sparkles className="w-4 h-4" /> Relight
                      </button>
                    </>
                  )}
                </div>
                <p className="text-[11px] bd-muted">
                  Tip: tap a flame or the button — and watch the whole page
                  celebrate ✨
                </p>
              </div>
            </div>
          </section>

          {/* ═══════════════════════════════════════════════════════════════
              2. HER FAVOURITE SONG 🎵 (YouTube) + HEARTBEAT
              ✏️ Song id / title / artist / lyric lines: CONFIG.song
             ═══════════════════════════════════════════════════════════════ */}
          <section
            id="song-section"
            className="max-w-5xl mx-auto px-4 grid lg:grid-cols-5 gap-6"
          >
            <div className="bd-card lg:col-span-3 p-5 sm:p-7 flex flex-col justify-between space-y-5">
              <div className="flex items-center justify-between gap-2">
                <span className="bd-chip">
                  <Disc3
                    className={`w-3.5 h-3.5 ${songPlaying ? "animate-spin" : ""}`}
                  />{" "}
                  Now playing · her favourite
                </span>
                <span className="text-xs font-mono bd-muted">
                  {currentTime} / {duration}
                </span>
              </div>

              <div className="flex items-center gap-4">
                <div className={`bd-vinyl ${songPlaying ? "bd-spin" : ""}`}>
                  <img src={imageFor(CONFIG.images.songCover)} alt="" />
                  <i />
                </div>
                <div className="min-w-0 space-y-1">
                  <h3 className="bd-display text-xl sm:text-3xl font-bold bd-text">
                    {CONFIG.song.title}
                  </h3>
                  <p className="text-sm" style={{ color: "var(--accent)" }}>
                    {CONFIG.song.artist}
                  </p>
                  <p className="text-xs bd-muted italic">
                    {CONFIG.song.dedication}
                  </p>
                </div>
              </div>

              {/* Local MP3 player */}
              <audio
                ref={audioRef}
                src={Song}
                preload="metadata"
                onTimeUpdate={handleTimeUpdate}
                onLoadedMetadata={handleLoadedMetadata}
                onEnded={() => setSongPlaying(false)}
              />

              {/* Progress / Seek Bar */}
              <div className="space-y-1.5">
                <input
                  type="range"
                  min="0"
                  max="100"
                  step="0.1"
                  value={progress}
                  onChange={handleSeek}
                  aria-label="Seek song"
                  className="w-full h-1.5 rounded-lg cursor-pointer"
                  style={{ accentColor: "var(--accent)" }}
                />
              </div>

              <div className="flex items-center gap-4">
                <button
                  className="bd-btn !rounded-full !p-3.5"
                  onClick={toggleSong}
                  aria-label={songPlaying ? "Pause song" : "Play song"}
                >
                  {songPlaying ? (
                    <Pause className="w-5 h-5" />
                  ) : (
                    <Play className="w-5 h-5" />
                  )}
                </button>
                <div className="flex-1 min-w-0">
                  <div
                    className="flex items-end gap-[3px] h-6 mb-1"
                    aria-hidden
                  >
                    {Array.from({ length: 28 }).map((_, i) => (
                      <span
                        key={i}
                        className="bd-bar"
                        style={{
                          height: songPlaying
                            ? `${Math.abs(Math.sin(i * 0.9 + lyricIndex)) * 18 + 5}px`
                            : "4px",
                          animationDelay: `${i * 55}ms`,
                          opacity: songPlaying ? 1 : 0.35,
                        }}
                      />
                    ))}
                  </div>
                  <p className="text-xs bd-muted italic bd-display truncate">
                    “{CONFIG.song.lines[lyricIndex]}”
                  </p>
                </div>
              </div>
            </div>

            {/* heartbeat */}
            <div className="bd-card lg:col-span-2 p-6 sm:p-7 flex flex-col justify-between text-center">
              <div>
                <span className="bd-chip">
                  <Activity className="w-3.5 h-3.5" /> Live heart pulse
                </span>
                <h3 className="bd-display text-2xl font-bold bd-text mt-3">
                  {CONFIG.heartbeat.title}
                </h3>
                <p className="text-xs bd-muted mt-1">{CONFIG.heartbeat.text}</p>
              </div>
              <div className="my-6 flex flex-col items-center">
                <button
                  onPointerDown={startHeartbeat}
                  onPointerUp={stopHeartbeat}
                  onPointerLeave={stopHeartbeat}
                  onPointerCancel={stopHeartbeat}
                  className={`bd-heartbtn ${heartbeatActive ? "bd-beating" : ""}`}
                  aria-label="Press and hold to feel my heartbeat"
                >
                  <Heart
                    className="w-11 h-11"
                    style={
                      heartbeatActive
                        ? { fill: "#fff", color: "#fff" }
                        : { color: "var(--accent)" }
                    }
                  />
                </button>
                <div
                  className="mt-3 text-xs font-mono font-bold"
                  style={{ color: "var(--accent)" }}
                >
                  {heartbeatActive
                    ? `${bpm} BPM · POUNDING FOR ${CONFIG.herName.toUpperCase()}`
                    : "PRESS & HOLD"}
                </div>
              </div>
              <p className="text-[11px] bd-muted italic">
                “{CONFIG.heartbeat.quote}”
              </p>
            </div>
          </section>

          {/* ═══════════════════════════════════════════════════════════════
              4. "OPEN WHEN…" LETTERS
              ✏️ CONFIG.openWhen (add or remove letters freely)
             ═══════════════════════════════════════════════════════════════ */}
          <section
            id="letters-section"
            className="max-w-5xl mx-auto px-4 space-y-6"
          >
            <SectionHead
              icon={<Mail className="w-3.5 h-3.5" />}
              chip="Special keepsakes"
              title={`“Open when…” letters for ${CONFIG.herName}`}
              sub="Secret envelopes for very specific moments. Tap one whenever you need me."
            />

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
              {CONFIG.openWhen.map((l, idx) => {
                const Icon = ICONS[l.icon] ?? Mail;
                return (
                  <div key={l.id} className="flex flex-col items-center gap-3">
                    <button
                      onClick={() => setSelectedOpenWhen(idx)}
                      className="real-envelope w-full h-36 flex items-center justify-center group cursor-pointer"
                    >
                      {/* Wax seal centered right on the V-flap tip */}
                      <div className="real-wax-seal translate-y-2" />
                    </button>

                    <h4 className="font-handwriting font-bold text-2xl leading-tight text-center bd-text">
                      {l.title}
                    </h4>
                  </div>
                );
              })}
            </div>
          </section>

          {selectedOpenWhen !== null &&
            (() => {
              const letter = CONFIG.openWhen[selectedOpenWhen];
              return (
                <div
                  className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-sm"
                  onClick={() => setSelectedOpenWhen(null)}
                >
                  <div
                    className="paper-sheet rounded-sm w-full max-w-lg max-h-[85vh] overflow-y-auto px-6 py-8 pl-14 sm:px-8 sm:py-10 sm:pl-16"
                    onClick={(e) => e.stopPropagation()}
                  >
                    {/* Translucent tape strip at top */}
                    <div className="paper-tape" aria-hidden />

                    {/* Close button */}
                    <button
                      onClick={() => setSelectedOpenWhen(null)}
                      aria-label="Close letter"
                      className="absolute top-3 right-3 w-8 h-8 rounded-full flex items-center justify-center text-[#6b5a48] hover:bg-black/5 transition cursor-pointer"
                    >
                      ✕
                    </button>

                    {/* Letter header */}
                    <p className="font-handwriting text-lg text-[#7a6855] mb-1">
                      Dear {CONFIG.herName},
                    </p>
                    <h3 className="font-handwriting text-3xl sm:text-4xl font-bold text-[#1f1915] leading-[32px] mb-4">
                      {letter.title}
                    </h3>

                    {/* Handwritten body aligned to the 32px ruled lines */}
                    <div className="font-handwriting text-[22px] sm:text-[24px] leading-[32px] text-[#26201a] whitespace-pre-line">
                      {letter.teaser}
                    </div>
                    <div className="font-handwriting text-[22px] sm:text-[24px] leading-[32px] text-[#26201a] whitespace-pre-line">
                      {letter.letter}
                    </div>

                    {/* Handwritten sign-off */}
                    <div className="mt-8 text-right">
                      <p className="font-handwriting text-xl text-[#6b5a48] leading-none">
                        Always yours,
                      </p>
                      <p className="font-signature text-4xl text-[#7d2430] mt-1">
                        Mevin
                      </p>
                    </div>
                  </div>
                </div>
              );
            })()}

          {/* ═══════════════════════════════════════════════════════════════
              5. POLAROID WALL 📸
              ✏️ Photos: CONFIG.images.moment1-4 · Texts: CONFIG.moments
             ═══════════════════════════════════════════════════════════════ */}
          <section
            id="moments-section"
            className="max-w-5xl mx-auto px-4 space-y-10 overflow-x-clip"
          >
            <SectionHead
              icon={<Camera className="w-3.5 h-3.5" />}
              chip="Pinned polaroid wall"
              title="Our little moments, timestamped forever"
              sub="Tap any polaroid to open the full memory."
            />

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-14 pt-8">
              {moments.map((m, i) => (
                <div key={m.id} className="relative">
                  {/* Hanging fairy light wire across the top of each photo */}
                  <div className="bd-wire flex items-center justify-between px-3">
                    {[0, 1, 2, 3].map((bulbIdx) => (
                      <Heart
                        key={bulbIdx}
                        className="bd-heart-bulb w-3.5 h-3.5 fill-rose-400 text-amber-200 -mt-0.5"
                        style={{
                          animationDelay: `${(i * 0.4 + bulbIdx * 0.55) % 2.4}s`,
                        }}
                      />
                    ))}
                  </div>

                  {/* Hard-copy Polaroid card */}
                  <div
                    className="bd-hardcopy relative"
                    style={
                      {
                        ["--r" as string]: `${[-2.2, 2, -1.6, 2.4, -1.8, 1.5][i % 6]}deg`,
                      } as React.CSSProperties
                    }
                  >
                    {/* Wooden clothespin */}
                    <div className="bd-clip" />

                    {/* Photo frame */}
                    <button
                      onClick={() => setSelectedPhoto(m.id)}
                      className="relative block w-full overflow-hidden bg-stone-200 aspect-[4/3] group shadow-inner"
                      aria-label={`Open ${m.title}`}
                    >
                      <img
                        src={imageFor(m.image)}
                        alt={m.title}
                        className="w-full h-full object-cover group-hover:scale-105 transition duration-500"
                      />
                      <span className="absolute inset-0 bg-black/25 opacity-0 group-hover:opacity-100 transition flex items-center justify-center text-white">
                        <Maximize2 className="w-6 h-6" />
                      </span>
                    </button>

                    {/* Polaroid bottom caption area */}
                    <div className="mt-3.5 px-1 space-y-1.5">
                      <div
                        className="flex items-center gap-1 text-[11px] font-mono font-semibold"
                        style={{ color: "#be185d" }}
                      >
                        <Clock className="w-3 h-3" />
                        {m.timestamp}
                      </div>
                      <h3 className="bd-display font-bold text-[15px] leading-snug text-stone-900">
                        {m.title}
                      </h3>
                      <div className="flex items-center gap-1 text-[11px] text-stone-500">
                        <MapPin className="w-3 h-3 shrink-0" />
                        <span className="truncate">{m.location}</span>
                      </div>
                      <p className="text-xs text-stone-700 italic bd-display leading-relaxed line-clamp-3">
                        “{m.caption}”
                      </p>
                      <div className="pt-2.5 mt-2 flex items-center justify-between border-t border-stone-200/80">
                        <span className="text-[10px] uppercase font-bold tracking-wider px-2 py-0.5 rounded bg-rose-100 text-rose-700">
                          {m.tag}
                        </span>
                        <button
                          onClick={() => likeMoment(m.id)}
                          className="flex items-center gap-1 text-xs font-semibold text-rose-600 bg-rose-50 hover:bg-rose-100 px-2.5 py-1 rounded-full transition"
                        >
                          <Heart className="w-3.5 h-3.5 fill-rose-500 text-rose-500" />
                          {m.hearts}
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </section>

          {/* Opened Hard-Copy Polaroid Modal */}
          {selectedPhoto !== null &&
            (() => {
              const m = moments.find((x) => x.id === selectedPhoto)!;
              return (
                <div
                  className="bd-overlay p-4 flex items-center justify-center"
                  onClick={() => setSelectedPhoto(null)}
                >
                  <div
                    className="relative max-w-lg w-full bg-[#fffefb] p-3.5 sm:p-5 pb-6 rounded-[4px] shadow-2xl border border-stone-200 bd-fade max-h-[92vh] overflow-y-auto"
                    onClick={(e) => e.stopPropagation()}
                  >
                    {/* Close button */}
                    <button
                      className="absolute top-3 right-3 z-20 w-8 h-8 rounded-full bg-stone-900/75 hover:bg-stone-900 text-white flex items-center justify-center transition"
                      onClick={() => setSelectedPhoto(null)}
                      aria-label="Close"
                    >
                      <X className="w-4 h-4" />
                    </button>

                    {/* Properly aligned photo container (no awkward cropping) */}
                    <div className="w-full bg-stone-100 border border-stone-200/80 flex items-center justify-center overflow-hidden">
                      <img
                        src={imageFor(m.image)}
                        alt={m.title}
                        className="w-full max-h-[55vh] object-contain mx-auto block"
                      />
                    </div>

                    {/* Hard-copy print footer */}
                    <div className="pt-4 px-1 space-y-2.5">
                      <div className="flex flex-wrap items-center justify-between gap-2 text-[11px] font-mono text-rose-700">
                        <span className="flex items-center gap-1.5">
                          <Clock className="w-3.5 h-3.5" />
                          {m.timestamp}
                        </span>
                        <span className="flex items-center gap-1.5 text-stone-500">
                          <MapPin className="w-3.5 h-3.5" />
                          {m.location}
                        </span>
                      </div>

                      <h3 className="bd-display text-xl sm:text-2xl font-bold text-stone-900">
                        {m.title}
                      </h3>

                      <p className="text-sm text-stone-700 leading-relaxed italic bd-display">
                        “{m.caption}”
                      </p>

                      <div className="pt-3 flex items-center justify-between border-t border-stone-200">
                        <span className="text-[11px] uppercase font-bold tracking-wider px-2.5 py-1 rounded bg-rose-100 text-rose-700">
                          {m.tag}
                        </span>
                        <button
                          className="flex items-center gap-1.5 text-xs font-semibold text-white bg-rose-600 hover:bg-rose-700 px-4 py-1.5 rounded-full transition"
                          onClick={() => likeMoment(m.id)}
                        >
                          <Heart className="w-3.5 h-3.5 fill-white" /> Loved (
                          {m.hearts})
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              );
            })()}

          {/* ═══════════════════════════════════════════════════════════════
              6. SCRATCH-TO-REVEAL SECRETS
              ✏️ CONFIG.secrets
             ═══════════════════════════════════════════════════════════════ */}
          {/* <section
            id="secrets-section"
            className="max-w-5xl mx-auto px-4 space-y-6"
          >
            <SectionHead
              icon={<Sparkles className="w-3.5 h-3.5" />}
              chip="Unspoken confessions"
              title="Scratch & reveal secret notes"
              sub="Tap each golden card to reveal something I have never told you."
            />
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
              {CONFIG.secrets.map((n, i) => (
                <button
                  key={i}
                  onClick={() => {
                    setScratched((s) => ({ ...s, [i]: true }));
                    if (!scratched[i])
                      toast("✨ Secret revealed — sealed in our memory jar ❤️");
                  }}
                  className="bd-card bd-hover relative min-h-[170px] p-4 text-center overflow-hidden"
                >
                  {!scratched[i] ? (
                    <div className="absolute inset-0 bd-foil flex flex-col items-center justify-center p-4">
                      <Sparkles className="w-7 h-7 mb-2 animate-bounce" />
                      <span className="text-xs font-bold tracking-wider uppercase">
                        {n.hint}
                      </span>
                      <span className="text-[10px] opacity-80 mt-1">
                        tap to scratch the foil
                      </span>
                    </div>
                  ) : (
                    <div className="bd-fade flex flex-col items-center justify-center h-full gap-2">
                      <Heart
                        className="w-5 h-5"
                        style={{
                          fill: "var(--accent)",
                          color: "var(--accent)",
                        }}
                      />
                      <p className="text-sm bd-text italic bd-display leading-relaxed">
                        “{n.secret}”
                      </p>
                    </div>
                  )}
                </button>
              ))}
            </div>
          </section> */}

          {/* ═══════════════════════════════════════════════════════════════
              7. OUR JOURNEY TIMELINE
              ✏️ CONFIG.journey
             ═══════════════════════════════════════════════════════════════ */}
          {/* <section
            id="journey-section"
            className="max-w-4xl mx-auto px-4 space-y-10"
          >
            <SectionHead
              icon={<Compass className="w-3.5 h-3.5" />}
              chip="Chronological journey"
              title="How our love unfolded"
              sub="Step by step, every milestone turned ordinary time into forever."
            />
            <div
              className="relative border-l-2 ml-4 sm:ml-36 space-y-8 sm:space-y-12"
              style={{ borderColor: "var(--border)" }}
            >
              {CONFIG.journey.map((m, idx) => {
                const Icon = ICONS[m.icon] ?? Heart;
                return (
                  <div key={idx} className="relative pl-6 sm:pl-8 group">
                    <div className="bd-dot">
                      <span />
                    </div>
                    <div
                      className="hidden sm:block absolute -left-40 top-1 text-right w-32 text-xs font-mono font-bold"
                      style={{ color: "var(--accent)" }}
                    >
                      {m.date}
                    </div>
                    <div className="bd-card bd-hover p-5">
                      <div
                        className="sm:hidden text-xs font-mono font-semibold mb-1"
                        style={{ color: "var(--accent)" }}
                      >
                        {m.date}
                      </div>
                      <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
                        <h3 className="bd-display text-lg font-bold bd-text flex items-center gap-2">
                          <Icon className="w-4 h-4" />
                          {m.title}
                        </h3>
                        <span className="bd-chip !text-[10px] !py-0.5">
                          {m.tag}
                        </span>
                      </div>
                      <p className="text-sm bd-muted leading-relaxed">
                        {m.description}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          </section> */}

          {/* ═══════════════════════════════════════════════════════════════
              8. REASONS I LOVE YOU
              ✏️ CONFIG.reasonsTitle, CONFIG.reasons
             ═══════════════════════════════════════════════════════════════ */}
          {/* <section
            id="reasons-section"
            className="max-w-5xl mx-auto px-4 space-y-6"
          >
            <SectionHead
              icon={<Star className="w-3.5 h-3.5" />}
              chip="Wonder of you"
              title={CONFIG.reasonsTitle}
            />
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {CONFIG.reasons.map((r, i) => (
                <div key={i} className="bd-card bd-hover p-5 space-y-3">
                  <div className="flex items-center justify-between">
                    <span
                      className="bd-display text-4xl font-bold"
                      style={{ color: "var(--accent)", opacity: 0.35 }}
                    >
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    <Heart
                      className="w-4 h-4"
                      style={{ color: "var(--accent)" }}
                    />
                  </div>
                  <h3 className="bd-display text-lg font-bold bd-text">
                    {r.title}
                  </h3>
                  <p className="text-sm bd-muted leading-relaxed">{r.text}</p>
                </div>
              ))}
            </div>
          </section> */}

          {/* ═══════════════════════════════════════════════════════════════
              9. THE BIRTHDAY LETTER (wax seal)
              ✏️ CONFIG.letter
             ═══════════════════════════════════════════════════════════════ */}
          <section id="letter-section" className="max-w-3xl mx-auto px-4">
            {!letterOpen ? (
              /* === CLOSED SEALED ENVELOPE === */
              <div className="bd-envelope-wrap px-6 pt-28 pb-8 text-center">
                {/* Top triangular flap */}
                <div className="bd-envelope-flap">
                  <div className="bd-envelope-flap-inner" />
                </div>

                {/* Wax seal centered on the flap tip */}
                <div className="relative z-20 -mt-10 mb-5">
                  <button
                    className="bd-wax-seal-btn"
                    onClick={() => {
                      setLetterOpen(true);
                      toast("💌 Wax seal broken — read with love ❤️");
                    }}
                    aria-label="Break the wax seal"
                  >
                    
                  </button>
                </div>

                {/* Envelope front details */}
                <div className="relative z-10 space-y-2.5">
                  <p className="text-[11px] uppercase tracking-[0.22em] font-mono text-amber-950/60">
                    For {CONFIG.herName} · Open with love
                  </p>
                  <h2
                    className="bd-script text-3xl sm:text-4xl"
                    style={{ color: "#7f1d1d" }}
                  >
                    {CONFIG.letter.title}
                  </h2>
                  {/* <p className="max-w-sm mx-auto text-xs sm:text-sm text-stone-700 italic bd-display">
                    “{CONFIG.letter.teaser}”
                  </p> */}
                  <p className="pt-2 text-[11px] font-mono text-rose-800/80 animate-pulse">
                    Tap the wax seal to open the letter
                  </p>
                </div>
              </div>
            ) : (
              /* === OPENED REAL PAPER HANDWRITTEN LETTER === */
              <div className="bd-real-paper px-6 py-10 sm:px-14 sm:py-14">
                {/* Top date / stamp header */}
                <div className="flex items-center justify-between border-b border-amber-900/15 pb-3 mb-7 text-xs font-mono text-amber-950/60">
                  <span>{CONFIG.letter.sub}</span>
                  <span className="text-rose-800 font-semibold">28 Dec</span>
                </div>

                {/* Handwritten letter body */}
                <div className="bd-handwriting space-y-5">
                  <p className="text-2xl sm:text-3xl font-bold text-rose-950">
                    {CONFIG.letter.greeting}
                  </p>

                  {CONFIG.letter.paragraphs.map((p, i) => (
                    <p key={i}>{p}</p>
                  ))}

                  <div className="pt-4 text-right">
                    <p className="text-2xl sm:text-3xl font-bold text-rose-950">
                      {CONFIG.letter.signoff}
                    </p>
                  </div>
                </div>

                {/* Bottom fold-back footer */}
                <div className="mt-10 pt-4 flex justify-between items-center text-xs font-mono text-amber-950/60 border-t border-amber-900/15">
                  <span>{CONFIG.letter.footer}</span>
                  <button
                    className="font-semibold text-rose-800 hover:underline cursor-pointer"
                    onClick={() => setLetterOpen(false)}
                  >
                    Fold back into envelope
                  </button>
                </div>
              </div>
            )}
          </section>

          {/* ═══════════════════════════════════════════════════════════════
              10. COUPLE QUIZ
              ✏️ CONFIG.quiz  (correct = number of the right option, from 0)
             ═══════════════════════════════════════════════════════════════ */}
          <section
            id="quiz-section"
            className="max-w-3xl mx-auto px-4 space-y-6"
          >
            <SectionHead
              icon={<CheckCircle className="w-3.5 h-3.5" />}
              chip="Couple trivia"
              title="How well do you know our story?"
            />
            <div className="space-y-4">
              {CONFIG.quiz.map((q, qi) => {
                const sel = quizAnswers[qi];
                return (
                  <div key={qi} className="bd-card p-5 space-y-3">
                    <h3 className="bd-display text-lg font-bold bd-text">
                      {q.question}
                    </h3>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                      {q.options.map((opt, oi) => {
                        const chosen = sel === oi;
                        const right = oi === q.correct;
                        const cls = chosen
                          ? right
                            ? "bd-opt bd-right"
                            : "bd-opt bd-wrong"
                          : "bd-opt";
                        return (
                          <button
                            key={oi}
                            className={cls}
                            onClick={() => {
                              setQuizAnswers((a) => ({ ...a, [qi]: oi }));
                              if (right) {
                                fireParty(false);
                                toast("💖 Correct! You know us so well!");
                              } else toast("Hmm, try another one 💕");
                            }}
                          >
                            <span className="font-mono opacity-60 mr-2">
                              {String.fromCharCode(65 + oi)}.
                            </span>
                            {opt}
                          </button>
                        );
                      })}
                    </div>
                  </div>
                );
              })}
            </div>
          </section>

          {/* ═══════════════════════════════════════════════════════════════
              11. WISH JAR
              ✏️ CONFIG.wishes (she can also add her own on the page)
             ═══════════════════════════════════════════════════════════════ */}
          <section
            id="wishes-section"
            className="max-w-3xl mx-auto px-4 space-y-6"
          >
            <SectionHead
              icon={<Gift className="w-3.5 h-3.5" />}
              chip="Time-capsule jar"
              title="Drop a birthday wish into the jar"
              sub="Leave a secret wish or dream for the year ahead."
            />
            <form onSubmit={addWish} className="flex gap-2">
              <input
                className="bd-input flex-1"
                type="text"
                value={newWish}
                onChange={(e) => setNewWish(e.target.value)}
                placeholder={`Type a wish for ${CONFIG.herName}'s next year...`}
              />
              <button type="submit" className="bd-btn">
                <Sparkles className="w-4 h-4" />
                <span className="hidden sm:inline">Drop in jar</span>
              </button>
            </form>
            <div className="space-y-2">
              {wishes.map((w) => (
                <div
                  key={w.id}
                  className="bd-card-soft p-3.5 flex items-start justify-between gap-3 text-sm bd-fade"
                >
                  <div className="flex items-start gap-2.5">
                    <Sparkles
                      className="w-4 h-4 shrink-0 mt-0.5"
                      style={{ color: "var(--gold)" }}
                    />
                    <p className="bd-text">{w.text}</p>
                  </div>
                  <span className="text-[10px] bd-muted font-mono shrink-0">
                    {w.author}
                  </span>
                </div>
              ))}
            </div>
          </section>

          {/* ═══════════════════════════════════════════════════════════════
              12. THE FINAL QUESTION 💍
              ✏️ CONFIG.forever
             ═══════════════════════════════════════════════════════════════ */}
          <section
            id="forever-section"
            className="max-w-2xl mx-auto px-4 text-center"
          >
            <div className="bd-card p-8 sm:p-10">
              <div className="bd-icon-pill mx-auto !w-16 !h-16 mb-4">
                <Heart
                  className="w-8 h-8 animate-pulse"
                  style={{ fill: "var(--accent)" }}
                />
              </div>
              <h3 className="bd-display text-3xl sm:text-4xl font-bold bd-text mb-2">
                {CONFIG.forever.title}
              </h3>
              <p className="text-sm sm:text-base bd-muted max-w-md mx-auto mb-7 bd-display italic">
                {CONFIG.forever.text}
              </p>
              {!foreverAccepted ? (
                <div className="relative flex flex-wrap items-center justify-center gap-4 min-h-[64px]">
                  <button
                    className="bd-btn !px-8 !py-3.5"
                    onClick={() => {
                      setForeverAccepted(true);
                      fireParty(true);
                      toast("💖 PROMISE SEALED FOREVER! 🎉");
                    }}
                  >
                    {CONFIG.forever.yes}
                  </button>
                  <button
                    className="bd-btn-ghost"
                    onMouseEnter={dodgeNo}
                    onClick={dodgeNo}
                    onTouchStart={dodgeNo}
                    style={{
                      transform: `translate(${noPos.x}px, ${noPos.y}px)`,
                      transition: "transform .2s ease-out",
                    }}
                  >
                    {CONFIG.forever.no}
                  </button>
                </div>
              ) : (
                <div className="bd-card-soft p-6 bd-fade">
                  <h4
                    className="bd-display text-2xl font-bold"
                    style={{ color: "var(--accent)" }}
                  >
                    {CONFIG.forever.doneTitle}
                  </h4>
                  <p className="text-sm bd-muted mt-1 bd-display italic">
                    {CONFIG.forever.doneText}
                  </p>
                </div>
              )}
            </div>
          </section>

          {/* FOOTER ✏️ CONFIG.footer */}
          <footer
            className="text-center pt-10 pb-6 border-t text-xs bd-muted space-y-2"
            style={{ borderColor: "var(--border)" }}
          >
            <div
              className="flex items-center justify-center gap-2 font-medium"
              style={{ color: "var(--accent)" }}
            >
              <span>{CONFIG.footer.line1}</span>
              <Heart
                className="w-3.5 h-3.5"
                style={{ fill: "var(--accent)" }}
              />
            </div>
            <p>{CONFIG.footer.line2}</p>
          </footer>
        </main>
      )}
    </div>
  );
}

/* ───────────────────────── small presentational pieces ───────────────────── */
function SectionHead({
  icon,
  chip,
  title,
  sub,
}: {
  icon: React.ReactNode;
  chip: string;
  title: string;
  sub?: string;
}) {
  return (
    <div className="text-center space-y-3">
      <span className="bd-chip">
        {icon}
        {chip}
      </span>
      <h2 className="bd-display text-3xl sm:text-5xl font-bold bd-text leading-tight">
        {title}
      </h2>
      {sub && <p className="text-sm bd-muted max-w-md mx-auto">{sub}</p>}
    </div>
  );
}

/** 🎂 Hand-drawn SVG cake with number candles (shows the age). Colours follow the theme. */
function CakeSvg({
  age,
  blown,
  onFlameClick,
}: {
  age: number;
  blown: boolean;
  onFlameClick?: () => void;
}) {
  const digits = String(age).split("");
  const startX = 160 - ((digits.length - 1) * 34) / 2;
  const frosting = "#fff1f5";
  const tier1 = "#f472a6";
  const tier2 = "#fbcfe8";
  return (
    <svg
      viewBox="0 0 320 330"
      className="w-full max-w-[380px] drop-shadow-2xl"
      role="img"
      aria-label={`Birthday cake with ${age} candles`}
    >
      <ellipse cx="160" cy="305" rx="150" ry="16" fill="rgba(0,0,0,.25)" />
      <ellipse cx="160" cy="292" rx="140" ry="16" fill="#e5e7eb" />
      <ellipse cx="160" cy="288" rx="140" ry="16" fill="#f9fafb" />
      {/* bottom tier */}
      <rect x="40" y="200" width="240" height="84" rx="12" fill={tier1} />
      <path
        d="M40 212 q15 26 30 0 q15 30 30 0 q15 24 30 0 q15 30 30 0 q15 24 30 0 q15 30 30 0 q15 24 30 0 q15 26 20 0 v-14 h-240 z"
        fill={frosting}
      />
      {/* top tier */}
      <rect x="80" y="136" width="160" height="70" rx="12" fill={tier2} />
      <path
        d="M80 148 q13 24 27 0 q13 28 27 0 q13 22 27 0 q13 28 27 0 q13 22 26 0 q13 26 26 0 v-12 h-160 z"
        fill={frosting}
      />
      {/* decorations */}
      {[60, 100, 140, 180, 220, 260].map((x, i) => (
        <circle key={x} cx={x} cy={262 - (i % 2) * 4} r="7" fill="#e11d48" />
      ))}
      {[110, 135, 160, 185, 210].map((x, i) => (
        <circle
          key={x}
          cx={x}
          cy={188}
          r="5"
          fill={i % 2 ? "#fde68a" : "#fb7185"}
        />
      ))}
      <text
        x="160"
        y="245"
        textAnchor="middle"
        fontFamily="'Dancing Script', cursive"
        fontSize="26"
        fontWeight="700"
        fill="#fff"
      >
        Happy Birthday
      </text>
      {/* number candles */}
      {digits.map((d, i) => {
        const cx = startX + i * 34;
        return (
          <g key={i}>
            <rect
              x={cx - 15}
              y="62"
              width="30"
              height="76"
              rx="6"
              fill={i % 2 ? "#a78bfa" : "#fb7185"}
            />
            <path
              d={`M${cx - 15} 80 l30 -10 M${cx - 15} 100 l30 -10 M${cx - 15} 120 l30 -10`}
              stroke="rgba(255,255,255,.5)"
              strokeWidth="4"
            />
            <text
              x={cx}
              y="124"
              textAnchor="middle"
              fontFamily="'Playfair Display', serif"
              fontSize="52"
              fontWeight="800"
              fill="#fff"
              stroke="rgba(0,0,0,.2)"
              strokeWidth="1"
            >
              {d}
            </text>
            <rect x={cx - 1.5} y="50" width="3" height="14" fill="#44403c" />
            {!blown ? (
              <g
                className="bd-flame"
                onClick={onFlameClick}
                style={{ cursor: onFlameClick ? "pointer" : "default" }}
              >
                <ellipse
                  cx={cx}
                  cy="34"
                  rx="22"
                  ry="26"
                  fill="rgba(253,224,71,.28)"
                />
                <path
                  d={`M${cx} 14 C${cx + 12} 28 ${cx + 10} 46 ${cx} 50 C${cx - 10} 46 ${cx - 12} 28 ${cx} 14Z`}
                  fill="#fbbf24"
                />
                <path
                  d={`M${cx} 26 C${cx + 6} 34 ${cx + 5} 44 ${cx} 47 C${cx - 5} 44 ${cx - 6} 34 ${cx} 26Z`}
                  fill="#fff7ed"
                />
              </g>
            ) : (
              <g className="bd-smoke">
                <path
                  d={`M${cx} 46 q-8 -10 0 -20 q8 -10 0 -22`}
                  stroke="rgba(180,180,180,.7)"
                  strokeWidth="3"
                  fill="none"
                  strokeLinecap="round"
                />
              </g>
            )}
          </g>
        );
      })}
    </svg>
  );
}

/* ════════════════════════════════════════════════════════════════════════════
   🎨 THEME STYLES — 2 palettes: dark | light
   Change colours here if you ever want a different palette.
   ════════════════════════════════════════════════════════════════════════════ */
function ThemeStyles() {
  return (
    <style>{`
@import url('https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,500;0,700;0,800;1,500&family=Dancing+Script:wght@600;700&family=Inter:wght@400;500;600;700&display=swap');

.bd-root{
  --bg:#12060f; --bg2:#240a22; --card:rgba(44,15,40,.72); --card2:rgba(255,255,255,.05);
  --border:rgba(244,114,182,.28); --text:#fff0f6; --muted:#e0b4c8; --accent:#f43f7a; --accent2:#ff8fb1;
  --gold:#fcd88a; --on-accent:#fff; --shadow:0 20px 50px -20px rgba(244,63,122,.35);
  position:relative; min-height:100vh; overflow-x:hidden; color:var(--text);
  font-family:'Inter',system-ui,sans-serif;
  background:radial-gradient(1200px 700px at 15% -10%, var(--bg2), transparent 60%),
             radial-gradient(900px 600px at 100% 40%, color-mix(in srgb,var(--accent) 14%,transparent), transparent 60%), var(--bg);
  transition:background .6s ease,color .4s ease;
}
/* 🌸 light */
.bd-root[data-mode=light]{
  --bg:#fff6f8; --bg2:#ffe1ea; --card:rgba(255,255,255,.82); --card2:rgba(244,63,122,.06);
  --border:rgba(225,29,100,.2); --text:#4a1330; --muted:#86556d; --accent:#e11d64; --accent2:#f472a6;
  --gold:#b7791f; --shadow:0 20px 50px -25px rgba(225,29,100,.35);
}

.bd-display{font-family:'Playfair Display',Georgia,serif}
.bd-script{font-family:'Dancing Script',cursive;font-weight:700}
.bd-text{color:var(--text)} .bd-muted{color:var(--muted)}
.bd-grad-text{background:linear-gradient(90deg,var(--accent),var(--accent2),var(--gold));-webkit-background-clip:text;background-clip:text;color:transparent}
.bd-glow{position:fixed;border-radius:9999px;filter:blur(150px);pointer-events:none;z-index:0;opacity:.35}
.bd-glow-a{top:-100px;left:15%;width:520px;height:520px;background:var(--accent)}
.bd-glow-b{bottom:5%;right:10%;width:560px;height:560px;background:var(--accent2);opacity:.2}

.bd-card{background:var(--card);border:1px solid var(--border);border-radius:1.75rem;backdrop-filter:blur(14px);-webkit-backdrop-filter:blur(14px);box-shadow:var(--shadow);transition:transform .3s,border-color .3s,box-shadow .3s}
.bd-card-soft{background:var(--card2);border:1px solid var(--border);border-radius:1.25rem;backdrop-filter:blur(8px)}
.bd-hover:hover{transform:translateY(-4px);border-color:var(--accent)}
.bd-chip{display:inline-flex;align-items:center;gap:.4rem;padding:.3rem .85rem;border-radius:9999px;font-size:.72rem;font-weight:600;letter-spacing:.06em;text-transform:uppercase;background:color-mix(in srgb,var(--accent) 16%,transparent);color:var(--accent);border:1px solid var(--border)}
.bd-btn{display:inline-flex;align-items:center;gap:.5rem;padding:.8rem 1.5rem;border-radius:1rem;font-weight:600;font-size:.875rem;color:var(--on-accent);background:linear-gradient(135deg,var(--accent),color-mix(in srgb,var(--accent) 60%,#7c2d92));box-shadow:0 10px 25px -10px var(--accent);transition:transform .2s,filter .2s;cursor:pointer;border:0}
.bd-btn:hover{transform:translateY(-2px) scale(1.02);filter:brightness(1.08)} .bd-btn:active{transform:scale(.97)}
.bd-btn-ghost{display:inline-flex;align-items:center;gap:.4rem;padding:.45rem .8rem;border-radius:9999px;font-size:.75rem;font-weight:600;color:var(--text);background:var(--card2);border:1px solid var(--border);cursor:pointer;transition:background .2s,border-color .2s}
.bd-btn-ghost:hover,.bd-btn-ghost.bd-on{background:color-mix(in srgb,var(--accent) 22%,transparent);border-color:var(--accent)}
.bd-icon-pill{display:inline-flex;align-items:center;justify-content:center;width:2.5rem;height:2.5rem;border-radius:.9rem;color:var(--accent);background:color-mix(in srgb,var(--accent) 16%,transparent);border:1px solid var(--border)}
.bd-input{width:100%;padding:.8rem 1rem;border-radius:1rem;background:var(--card2);border:1px solid var(--border);color:var(--text);outline:none;font-size:.9rem}
.bd-input:focus{border-color:var(--accent);box-shadow:0 0 0 3px color-mix(in srgb,var(--accent) 25%,transparent)}
.bd-input::placeholder{color:var(--muted);opacity:.7}
.bd-close{position:absolute;top:1rem;right:1rem;padding:.5rem;border-radius:9999px;background:rgba(0,0,0,.45);color:#fff;border:0;cursor:pointer}
.bd-overlay{position:fixed;inset:0;z-index:80;display:flex;align-items:center;justify-content:center;padding:1rem;background:rgba(0,0,0,.72);backdrop-filter:blur(8px)}

.bd-header{position:sticky;top:0;z-index:40;padding:.7rem 1rem;background:color-mix(in srgb,var(--bg) 80%,transparent);backdrop-filter:blur(16px);border-bottom:1px solid var(--border)}
.bd-nav{position:sticky;top:57px;z-index:30;padding:.55rem 1rem;overflow-x:auto;background:color-mix(in srgb,var(--bg) 75%,transparent);backdrop-filter:blur(14px);border-bottom:1px solid var(--border)}
.bd-navbtn{padding:.4rem .9rem;border-radius:9999px;font-weight:500;color:var(--muted);background:transparent;border:0;cursor:pointer;white-space:nowrap;transition:all .2s}
.bd-navbtn:hover{color:var(--text)} .bd-navbtn.bd-active{color:#fff;background:linear-gradient(135deg,var(--accent),var(--accent2));box-shadow:0 6px 16px -6px var(--accent)}
.no-scrollbar::-webkit-scrollbar{display:none} .no-scrollbar{scrollbar-width:none}

.bd-toast{position:fixed;bottom:1.5rem;right:1rem;left:1rem;margin-inline:auto;max-width:28rem;z-index:95;display:flex;gap:.6rem;align-items:center;padding:.8rem 1.1rem;border-radius:1rem;background:var(--card);border:1px solid var(--border);color:var(--text);backdrop-filter:blur(14px);box-shadow:var(--shadow);animation:bdFade .4s ease}
@media(min-width:640px){.bd-toast{left:auto;right:1.5rem;margin:0}}
.bd-banner{position:fixed;inset:0;z-index:85;display:flex;align-items:center;justify-content:center;padding:1rem;pointer-events:auto;cursor:pointer;background:radial-gradient(circle at center,rgba(0,0,0,.45),rgba(0,0,0,.1) 70%)}
.bd-banner-card{text-align:center;padding:2rem 2.2rem;border-radius:2rem;background:var(--card);border:1px solid var(--border);backdrop-filter:blur(18px);box-shadow:0 30px 80px -20px var(--accent);animation:bdPop .7s cubic-bezier(.2,1.4,.4,1) both;max-width:34rem}
.bd-fade{animation:bdFade .5s ease both}

.bd-herocard{background:var(--bg)}
.bd-hero-fade{background:linear-gradient(to top,var(--bg) 0%,color-mix(in srgb,var(--bg) 55%,transparent) 45%,transparent 100%)}
.bd-floaty{position:absolute;bottom:-20px;animation:bdFloat linear infinite;opacity:0;pointer-events:none}
.bd-age{position:relative;display:inline-flex;align-items:center;justify-content:center;width:6.5rem;height:6.5rem;border-radius:9999px;font-size:3.4rem;font-weight:800;color:#fff;background:linear-gradient(135deg,var(--accent),var(--accent2));box-shadow:0 0 0 6px color-mix(in srgb,var(--accent) 25%,transparent),0 20px 50px -10px var(--accent);animation:bdBeat 2.4s ease-in-out infinite}

.bd-vinyl{position:relative;flex-shrink:0;width:5.5rem;height:5.5rem;border-radius:9999px;overflow:hidden;border:3px solid #111;box-shadow:0 10px 25px -8px rgba(0,0,0,.6)}
.bd-vinyl img{width:100%;height:100%;object-fit:cover}
.bd-vinyl i{position:absolute;inset:0;margin:auto;width:1.1rem;height:1.1rem;border-radius:9999px;background:var(--bg);border:2px solid #111}
.bd-spin{animation:bdSpin 5s linear infinite}
.bd-video{position:relative;aspect-ratio:16/9;border-radius:1.25rem;overflow:hidden;border:1px solid var(--border);background:#000}
.bd-video iframe{position:absolute;inset:0;width:100%;height:100%;border:0}
.bd-bar{display:block;width:4px;border-radius:9999px;background:linear-gradient(to top,var(--accent),var(--accent2));transition:height .3s}

.bd-heartbtn{width:7rem;height:7rem;border-radius:9999px;display:flex;align-items:center;justify-content:center;cursor:pointer;touch-action:none;user-select:none;background:color-mix(in srgb,var(--accent) 14%,transparent);border:2px solid var(--accent);transition:transform .15s}
.bd-heartbtn:active{transform:scale(.94)}
.bd-beating{background:linear-gradient(135deg,var(--accent),var(--accent2));box-shadow:0 0 0 10px color-mix(in srgb,var(--accent) 25%,transparent),0 0 60px var(--accent);animation:bdBeat .55s ease-in-out infinite}

.bd-flame{transform-origin:center 50px;animation:bdFlicker .35s ease-in-out infinite alternate}
.bd-flame ellipse{animation:bdGlowPulse 1.2s ease-in-out infinite}
.bd-smoke{animation:bdSmoke 2.2s ease-out forwards;opacity:0}

.bd-polaroid{position:relative;background:#fdfbf7;color:#1c1917;padding:.75rem .75rem 1.1rem;border-radius:.6rem;border:1px solid #d6d3d1;box-shadow:0 25px 40px -18px rgba(0,0,0,.55);transform:rotate(var(--r,0deg));transition:transform .35s}
.bd-polaroid:hover{transform:rotate(0) scale(1.05);z-index:5}
.bd-tape{width:3.4rem;height:.9rem;margin:-1.1rem auto .5rem;background:rgba(253,224,71,.65);border:1px solid rgba(217,119,6,.35);border-radius:3px;transform:rotate(2deg)}

.bd-foil{background:linear-gradient(135deg,#f9d976,#f39f86 35%,#f9d976 60%,#e7b34a);color:#5b2a05;background-size:200% 200%;animation:bdShimmer 4s ease infinite}
.bd-dot{position:absolute;left:-.8rem;top:.4rem;width:1.5rem;height:1.5rem;border-radius:9999px;display:flex;align-items:center;justify-content:center;background:var(--bg);border:2px solid var(--accent);box-shadow:0 0 14px var(--accent)}
.bd-dot span{width:.5rem;height:.5rem;border-radius:9999px;background:var(--accent)}
.bd-opt{text-align:left;padding:.8rem 1rem;border-radius:.9rem;font-size:.875rem;color:var(--text);background:var(--card2);border:1px solid var(--border);cursor:pointer;transition:all .2s}
.bd-opt:hover{border-color:var(--accent)}
.bd-right{background:rgba(16,185,129,.2);border-color:#10b981;color:#10b981;font-weight:600}
.bd-wrong{background:rgba(239,68,68,.15);border-color:#ef4444;color:#ef4444}

.bd-paper{background:#fbf3df;color:#44302a;border:1px solid rgba(180,120,40,.25)}
.bd-letter{background:linear-gradient(135deg,#fdf8ee,#f7ecd6);color:#292524;border-radius:1.75rem;border:6px double #e7d3a7;box-shadow:0 30px 60px -25px rgba(0,0,0,.55)}
.bd-seal{margin:0 auto;width:3.8rem;height:3.8rem;border-radius:9999px;display:flex;align-items:center;justify-content:center;font-family:'Playfair Display',serif;font-size:1.8rem;font-weight:800;color:#fde68a;background:radial-gradient(circle at 30% 30%,#c2410c,#7f1d1d);box-shadow:0 8px 18px -6px rgba(127,29,29,.7), inset 0 0 0 3px rgba(253,230,138,.25)}


/* 🎉 party poppers in the corners */
.bd-cannon{position:fixed;bottom:.5rem;font-size:4.2rem;z-index:91;pointer-events:none;animation:bdCannon 2.4s ease-out forwards}
.bd-cannon-l{left:.5rem;transform-origin:bottom left}
.bd-cannon-r{right:.5rem;transform:scaleX(-1);transform-origin:bottom right}

@keyframes bdFade{from{opacity:0;transform:translateY(10px)}to{opacity:1;transform:none}}
@keyframes bdPop{0%{opacity:0;transform:scale(.4) rotate(-6deg)}100%{opacity:1;transform:none}}
@keyframes bdFloat{0%{transform:translateY(0) scale(.6);opacity:0}15%{opacity:.9}100%{transform:translateY(-380px) scale(1.2);opacity:0}}
@keyframes bdBeat{0%,100%{transform:scale(1)}50%{transform:scale(1.07)}}
@keyframes bdSpin{to{transform:rotate(360deg)}}
@keyframes bdFlicker{from{transform:scale(1,1) rotate(-2deg)}to{transform:scale(.94,1.08) rotate(2deg)}}
@keyframes bdGlowPulse{0%,100%{opacity:.6}50%{opacity:1}}
@keyframes bdSmoke{0%{opacity:.9;transform:translateY(0)}100%{opacity:0;transform:translateY(-26px)}}
@keyframes bdShimmer{0%,100%{background-position:0 50%}50%{background-position:100% 50%}}
@keyframes bdTwinkle{from{opacity:.45;transform:scale(.9)}to{opacity:1;transform:scale(1.05)}}
@keyframes bdCannon{0%{opacity:0;transform:translate(-30px,30px) scale(.4)}20%{opacity:1;transform:none}80%{opacity:1}100%{opacity:0}}
.bd-cannon-r{animation-name:bdCannonR}
@keyframes bdCannonR{0%{opacity:0;transform:scaleX(-1) translate(-30px,30px) scale(.4)}20%{opacity:1;transform:scaleX(-1)}80%{opacity:1}100%{opacity:0;transform:scaleX(-1)}}
@media (prefers-reduced-motion:reduce){.bd-floaty,.bd-age,.bd-flame{animation:none}}
    `}</style>
  );
}
