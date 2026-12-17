import React, { useState, useEffect, useRef } from 'react';
import { supabase } from './supabase.js';
import {
  Search, MapPin, Compass, Calendar, Clock, IndianRupee, Star, ShieldCheck, Plus, Trash2, Edit,
  ChevronRight, ChevronLeft, X, Heart, Send, CheckCircle, Sparkles, Globe, Camera, BookOpen,
  MessageSquare, Upload, AlertCircle, ArrowUp, Mail, Phone
} from 'lucide-react';


/* Brand icons (not available in newer lucide versions, so custom SVGs are used) */
const Svg = ({ children, className }) => (
  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>{children}</svg>
);
const Instagram = (p) => <Svg {...p}><rect width="20" height="20" x="2" y="2" rx="5" ry="5" /><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" /><line x1="17.5" x2="17.51" y1="6.5" y2="6.5" /></Svg>;
const Youtube = (p) => <Svg {...p}><path d="M2.5 17a24.1 24.1 0 0 1 0-10 2 2 0 0 1 1.4-1.4 49.6 49.6 0 0 1 16.2 0A2 2 0 0 1 21.5 7a24.1 24.1 0 0 1 0 10 2 2 0 0 1-1.4 1.4 49.6 49.6 0 0 1-16.2 0A2 2 0 0 1 2.5 17" /><path d="m10 15 5-3-5-3z" /></Svg>;
const Facebook = (p) => <Svg {...p}><path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" /></Svg>;
const Twitter = (p) => <Svg {...p}><path d="M22 4s-.7 2.1-2 3.4c1.6 10-9.4 17.3-18 11.6 2.2.1 4.4-.6 6-2C3 15.5.5 9.6 3 5c2.2 2.6 5.6 4.1 9 4-.9-4.2 4-6.6 7-3.8 1.1 0 3-1.2 3-1.2z" /></Svg>;

/* ----------------------------- DATA ----------------------------- */
const U = (id, w = 800) => `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=${w}&q=80`;
const TAJ = "1564507592333-c60657eea523", KERALA = "1602216056096-3b40cc0c9944", RAJ = "1477587458883-47145ed94245",
  VNS = "1561359313-0639aad4996b", GOA = "1512343879784-a960bf40e7f2", LADAKH = "1581793745862-99fce7bc96f2";

const HERO_SLIDES = [
  { id: 1, title: "Taj Mahal, Agra", subtitle: "A Monument of Eternal Love & Mughal Splendor", image: U(TAJ, 1600), tag: "North India • Wonder of the World" },
  { id: 2, title: "Kerala Backwaters & Munnar", subtitle: "God's Own Country: Houseboats & Tea Gardens", image: U(KERALA, 1600), tag: "South India • Nature & Serenity" },
  { id: 3, title: "Jaipur & Udaipur (Rajasthan)", subtitle: "The Royal Pink City & City of Lakes", image: U(RAJ, 1600), tag: "West India • Royal Heritage" },
  { id: 4, title: "Varanasi Spiritual Ghats", subtitle: "The Eternal City of Light & Ancient Traditions", image: U(VNS, 1600), tag: "North India • Spiritual Soul" },
  { id: 5, title: "Goa Beaches & Heritage", subtitle: "Sun, Sand, Portuguese Culture & Vibrant Nightlife", image: U(GOA, 1600), tag: "West India • Coastal Paradise" }
];

const INITIAL_DESTINATIONS = [
  { id: 1, title: "Leh Ladakh", tagline: "Land of High Passes & Pristine Lakes", category: "Mountains", region: "North India", state: "Ladakh",
    designation: "Adventure Hub & High Altitude Wonderland", rating: 4.9, reviewsCount: 342, image: U(LADAKH, 1000),
    description: "Experience dramatic landscapes, crystal-clear blue high-altitude lakes like Pangong Tso, ancient Buddhist monasteries, and world-class stargazing.",
    bestTime: "May to October", duration: "6-8 Days", estimatedCostINR: 28000,
    highlights: ["Pangong Lake Camping", "Nubra Valley ATV & Camels", "Khardung La Pass", "Thiksey Monastery"],
    gallery: [U(LADAKH), U("1626621341517-bbf3d9990a23")] },
  { id: 2, title: "Goa Beaches & Heritage", tagline: "Sun, Sand, Portuguese Culture & Nightlife", category: "Beaches", region: "West India", state: "Goa",
    designation: "Coastal Capital & Party Destination", rating: 4.7, reviewsCount: 520, image: U(GOA, 1000),
    description: "Relax on golden sand beaches, explore colonial Goan-Portuguese churches in Old Goa, and enjoy vibrant coastal shacks and water sports.",
    bestTime: "November to March", duration: "4-5 Days", estimatedCostINR: 18000,
    highlights: ["Palolem & Baga Beach", "Dudhsagar Waterfalls Trek", "Fontainhas Latin Quarter", "Sunset Cruise"],
    gallery: [U(GOA), U("1507525428034-b723cf961d3e")] },
  { id: 3, title: "Jaipur & Udaipur (Rajasthan)", tagline: "The Royal Pink City & City of Lakes", category: "Heritage", region: "West India", state: "Rajasthan",
    designation: "Royal Heritage Capital", rating: 4.8, reviewsCount: 410, image: U(RAJ, 1000),
    description: "Immerse yourself in regal palaces, majestic hilltop forts, vibrant Rajasthani bazaars, and romantic boat rides on shimmering lakes.",
    bestTime: "October to March", duration: "5-7 Days", estimatedCostINR: 22000,
    highlights: ["Amber Fort Jeep Ride", "City Palace Udaipur", "Hawa Mahal", "Lake Pichola Sunset Boat Ride"],
    gallery: [U(RAJ), U("1599661046827-dacff0c0f09a")] },
  { id: 4, title: "Kerala Backwaters & Munnar", tagline: "God's Own Country: Houseboats & Tea Gardens", category: "Nature", region: "South India", state: "Kerala",
    designation: "Eco & Wellness Sanctuary", rating: 4.9, reviewsCount: 485, image: U(KERALA, 1000),
    description: "Glide through serene palm-fringed backwaters in an authentic houseboat and stroll through misty emerald-green tea plantations in Munnar.",
    bestTime: "September to March", duration: "5-6 Days", estimatedCostINR: 20000,
    highlights: ["Alleppey Houseboat Stay", "Munnar Tea Gardens", "Periyar Sanctuary", "Kathakali Cultural Show"],
    gallery: [U(KERALA), U("1593693397690-362cb9666fc2")] },
  { id: 5, title: "Varanasi Spiritual Ghats", tagline: "The Eternal City of Light & Ancient Traditions", category: "Spiritual", region: "North India", state: "Uttar Pradesh",
    designation: "Spiritual Capital of India", rating: 4.8, reviewsCount: 290, image: U(VNS, 1000),
    description: "Witness timeless rituals along the holy River Ganges, experience the hypnotic Ganga Aarti at Dashashwamedh Ghat, and explore ancient alleys.",
    bestTime: "October to March", duration: "3-4 Days", estimatedCostINR: 12000,
    highlights: ["Sunrise Boat Ride on Ganges", "Evening Grand Ganga Aarti", "Sarnath Site", "Street Food Trail"],
    gallery: [U(VNS)] },
  { id: 6, title: "Andaman Islands", tagline: "Crystal Turquoise Waters & Coral Reefs", category: "Beaches", region: "South India", state: "Andaman & Nicobar",
    designation: "Marine & Island Paradise", rating: 4.9, reviewsCount: 275, image: U("1589182373726-e4f658ab50f0", 1000),
    description: "Discover pristine white beaches at Radhanagar, world-class scuba diving in Havelock Island, and historic Cellular Jail in Port Blair.",
    bestTime: "October to May", duration: "5-7 Days", estimatedCostINR: 32000,
    highlights: ["Radhanagar Beach Sunset", "Scuba Diving", "Cellular Jail Sound Show", "Neil Island Ferry"],
    gallery: [U("1589182373726-e4f658ab50f0")] }
];

const INITIAL_DIARIES = [
  { id: 101, author: "Prishu", designation: "Lead Explorer & Creator", title: "Magical 5 Days in Leh Ladakh", state: "Ladakh", date: "2026-06-10",
    content: "Pangong Tso lake color changing at sunset was surreal! Camping under the Milky Way galaxy in Nubra Valley is an experience I will never forget.",
    image: U(LADAKH), pin: "7890", likes: 42, comments: ["Amazing photos Prishu!", "Bucket list for sure!"] },
  { id: 102, author: "Prishu", designation: "Lead Explorer & Creator", title: "Sunset & Seafood at Palolem Beach, Goa", state: "Goa", date: "2026-02-14",
    content: "Explored the colorful Latin quarter of Fontainhas in Panjim and enjoyed peaceful coconut groves at Palolem. Goan fish curry is absolute heaven!",
    image: U(GOA), pin: "7890", likes: 38, comments: ["Looks so peaceful!"] }
];

const INITIAL_MEDIA = [
  { id: 1, type: "image", url: U(TAJ), title: "Taj Mahal Sunrise", state: "Uttar Pradesh" },
  { id: 2, type: "image", url: U(KERALA), title: "Kerala Backwaters", state: "Kerala" },
  { id: 3, type: "image", url: U(RAJ), title: "Jaipur Amber Fort", state: "Rajasthan" },
  { id: 4, type: "image", url: U(LADAKH), title: "Pangong Lake", state: "Ladakh" }
];

const INITIAL_INQUIRIES = [
  { id: 1, name: "Aarav Sharma", email: "aarav@example.com", message: "Can you share the itinerary for the Kerala Backwaters houseboat stay?", date: "2026-06-01" },
  { id: 2, name: "Priya Patel", email: "priya@example.com", message: "Loved your Ladakh diary! What was the approximate cab expense?", date: "2026-06-05" }
];

const USER_TABS = [
  { id: "explore", label: "Explore India", icon: Globe },
  { id: "diaries", label: "Travel Diaries", icon: BookOpen },
  { id: "gallery", label: "Media Gallery", icon: Camera },
  { id: "budget", label: "INR Budget Calc", icon: IndianRupee },
  { id: "contact", label: "Contact", icon: Send }
];

const EMPTY_DEST = { title: "", tagline: "", category: "Mountains", region: "North India", state: "", designation: "", image: "",
  description: "", bestTime: "", duration: "5 Days", estimatedCostINR: 20000, highlights: "" };
/* ADMIN SETTINGS
   The admin panel opens only through the secret link:  your-site.com/#admin
   With Supabase connected, admin signs in with an email + password (set in Supabase).
   ADMIN_PIN below is used ONLY in offline/local mode (when Supabase keys are missing). */
const ADMIN_PIN = "7890";
/* SOCIAL LINKS (footer icons)
   Paste your own links between the quotes. Icons with an empty link are hidden. */
const SOCIAL_LINKS = {
  youtube: "https://www.youtube.com/@WanderWithPrishu",    // e.g. "https://www.youtube.com/@yourchannel"
  instagram: "https://www.instagram.com/WanderWithPrishu", //Pass :- WanderWithPrishu
  //  // e.g. "https://www.instagram.com/yourname"
};

const EMPTY_SLIDE = { title: "", subtitle: "", tag: "", location: "", destId: "", image: "" };
const EMPTY_DIARY = { author: "Prishu", designation: "Lead Explorer & Creator", title: "", state: "Goa", content: "", image: "", pin: "7890" };

/* --------------------------- HELPERS ---------------------------- */
const inp = "w-full bg-slate-950 border border-slate-800 rounded-2xl px-4 py-3 text-sm text-white focus:outline-none focus:border-amber-500";
const sinp = "w-full bg-slate-900 border border-slate-800 rounded-lg px-3 py-2 text-xs text-white";
const lbl = "block text-xs font-bold text-slate-300 uppercase mb-2";
const card = "bg-slate-900 border border-slate-800 rounded-3xl";
const btnP = "bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold transition shadow-lg shadow-amber-500/20";
const btnS = "bg-slate-800 hover:bg-slate-700 text-slate-200 font-semibold transition";
const btnD = "bg-rose-500/10 hover:bg-rose-500/20 text-rose-400 border border-rose-500/20 font-semibold transition";
const badge = "bg-amber-500/10 text-amber-400 text-xs font-bold px-3 py-1 rounded-full border border-amber-500/20 uppercase tracking-widest";

// Supports youtube.com/watch, youtu.be, /shorts/, /embed/ and /live/ links
const ytId = (url = "") => {
  const m = url.match(/(?:youtu\.be\/|youtube\.com\/(?:watch\?(?:.*&)?v=|embed\/|shorts\/|live\/))([\w-]{11})/i);
  return m ? m[1] : null;
};
const isVideoUrl = (url = "") => !!ytId(url) || /^data:video/i.test(url) || /\.(mp4|webm|ogg|mov)(\?.*)?$/i.test(url);

const MediaView = ({ url, className = "", onClick }) => {
  const yt = ytId(url);
  if (yt) {
    // Thumbnail (with play button) inside grids; full YouTube player in the lightbox / previews
    if (onClick) {
      return (
        <div className="relative w-full h-full cursor-pointer" onClick={onClick}>
          <img src={`https://img.youtube.com/vi/${yt}/hqdefault.jpg`} alt="YouTube video" className={className} />
          <span className="absolute inset-0 flex items-center justify-center pointer-events-none">
            <span className="w-14 h-14 rounded-full bg-red-600/90 flex items-center justify-center shadow-xl"><span className="ml-1 border-y-[9px] border-y-transparent border-l-[15px] border-l-white"></span></span>
          </span>
        </div>
      );
    }
    return (
      <iframe src={`https://www.youtube.com/embed/${yt}`} title="YouTube video" className={className}
        style={{ aspectRatio: "16 / 9", width: className.includes("max-w-full") ? "min(90vw, 900px)" : undefined }}
        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" allowFullScreen />
    );
  }
  return isVideoUrl(url)
    ? <video src={url} controls className={className} />
    : <img src={url} alt="media" className={className} onClick={onClick} />;
};

const readFiles = (files, cb) => {
  Array.from(files).forEach(file => {
    const r = new FileReader();
    r.onload = ev => cb({ url: ev.target.result, name: file.name, type: file.type.startsWith("video") ? "video" : "image" });
    r.readAsDataURL(file);
  });
};

/* ---------------------- PHOTO CROP MODAL ---------------------- */
const ASPECTS = [["16:9", 16 / 9], ["4:3", 4 / 3], ["1:1", 1], ["3:4", 3 / 4]];

function CropModal({ src, aspectInit, remaining, onDone, onSkip, onCancel }) {
  const [aspect, setAspect] = useState(aspectInit);
  const [zoom, setZoom] = useState(1);
  const [pos, setPos] = useState({ x: 0, y: 0 });
  const [nat, setNat] = useState(null);
  const imgRef = useRef(null);
  const drag = useRef(null);

  const W = Math.min(560, (typeof window !== "undefined" ? window.innerWidth : 600) - 48);
  const H = Math.round(W / aspect);
  const base = nat ? Math.max(W / nat.w, H / nat.h) : 1;
  const scale = base * zoom;

  const clamp = (p, sc = scale) => nat
    ? { x: Math.min(0, Math.max(W - nat.w * sc, p.x)), y: Math.min(0, Math.max(H - nat.h * sc, p.y)) }
    : p;

  useEffect(() => {
    if (!nat) return;
    const sc = Math.max(W / nat.w, H / nat.h);
    setZoom(1);
    setPos({ x: (W - nat.w * sc) / 2, y: (H - nat.h * sc) / 2 });
  }, [nat, aspect]); // eslint-disable-line

  const changeZoom = (z) => {
    if (!nat) return;
    const ns = base * z;
    const cx = (W / 2 - pos.x) / scale, cy = (H / 2 - pos.y) / scale;
    setZoom(z);
    setPos(clamp({ x: W / 2 - cx * ns, y: H / 2 - cy * ns }, ns));
  };

  const down = (e) => { drag.current = { sx: e.clientX, sy: e.clientY, px: pos.x, py: pos.y }; e.currentTarget.setPointerCapture(e.pointerId); };
  const move = (e) => {
    if (!drag.current) return;
    setPos(clamp({ x: drag.current.px + e.clientX - drag.current.sx, y: drag.current.py + e.clientY - drag.current.sy }));
  };
  const up = () => { drag.current = null; };

  const apply = () => {
    if (!nat) return;
    const sx = -pos.x / scale, sy = -pos.y / scale, sw = W / scale, sh = H / scale;
    const outW = Math.min(1600, Math.round(sw));
    const outH = Math.round(outW * H / W);
    const c = document.createElement("canvas");
    c.width = outW; c.height = outH;
    c.getContext("2d").drawImage(imgRef.current, sx, sy, sw, sh, 0, 0, outW, outH);
    onDone(c.toDataURL("image/jpeg", 0.85));
  };

  return (
    <div className="fixed inset-0 z-[70] bg-slate-950/90 backdrop-blur-sm flex items-center justify-center p-4 overflow-y-auto">
      <div className="bg-slate-900 border border-slate-800 rounded-3xl p-5 sm:p-6 w-full max-w-[620px] space-y-4 shadow-2xl">
        <div className="flex items-center justify-between">
          <h3 className="text-lg font-black text-white">✂️ Crop Photo</h3>
          {remaining > 1 && <span className="text-xs text-slate-400">{remaining - 1} more photo(s) in queue</span>}
        </div>

        <div className="flex gap-2 flex-wrap">
          {ASPECTS.map(([l, v]) => (
            <button key={l} onClick={() => setAspect(v)} className={`px-3 py-1.5 rounded-lg text-xs font-bold transition ${aspect === v ? 'bg-amber-500 text-slate-950' : 'bg-slate-950 text-slate-300 border border-slate-800 hover:bg-slate-800'}`}>{l}</button>
          ))}
        </div>

        <div className="relative overflow-hidden mx-auto rounded-xl bg-black cursor-grab active:cursor-grabbing touch-none select-none border border-amber-500/40"
          style={{ width: W, height: H }} onPointerDown={down} onPointerMove={move} onPointerUp={up} onPointerCancel={up}>
          <img ref={imgRef} src={src} alt="crop" draggable={false} onLoad={(e) => setNat({ w: e.target.naturalWidth, h: e.target.naturalHeight })}
            className="absolute pointer-events-none select-none"
            style={nat ? { left: pos.x, top: pos.y, width: nat.w * scale, height: nat.h * scale, maxWidth: "none" } : { opacity: 0 }} />
          <div className="absolute inset-0 pointer-events-none">
            <div className="absolute left-1/3 top-0 bottom-0 w-px bg-white/30"></div>
            <div className="absolute left-2/3 top-0 bottom-0 w-px bg-white/30"></div>
            <div className="absolute top-1/3 left-0 right-0 h-px bg-white/30"></div>
            <div className="absolute top-2/3 left-0 right-0 h-px bg-white/30"></div>
          </div>
        </div>
        <p className="text-xs text-slate-500 text-center">Drag the photo to reposition it, and use the slider below to zoom.</p>

        <div className="flex items-center gap-3">
          <span className="text-xs text-slate-400">Zoom</span>
          <input type="range" min="1" max="4" step="0.01" value={zoom} onChange={(e) => changeZoom(Number(e.target.value))} className="flex-1 accent-amber-500" />
        </div>

        <div className="flex flex-wrap gap-3 pt-1">
          <button onClick={apply} className={`flex-1 ${btnP} py-3 rounded-xl text-sm`}>Crop & Save</button>
          <button onClick={onSkip} className={`${btnS} px-4 py-3 rounded-xl text-sm`}>Use Original</button>
          <button onClick={onCancel} className={`${btnD} px-4 py-3 rounded-xl text-sm`}>Cancel</button>
        </div>
      </div>
    </div>
  );
}

function useLS(key, init) {
  const [v, setV] = useState(() => {
    try { const s = localStorage.getItem(key); return s ? JSON.parse(s) : init; } catch { return init; }
  });
  useEffect(() => {
    try { localStorage.setItem(key, JSON.stringify(v)); }
    catch { alert("Browser storage is full! Please use image or video URLs instead of uploading large files."); }
  }, [key, v]);
  return [v, setV];
}

/* ---------------------- SUPABASE HELPERS ---------------------- */
const cacheSet = (key, val) => { try { localStorage.setItem(key, JSON.stringify(val)); } catch { /* storage full: ignore */ } };

// Site content (destinations, diaries, slides, gallery): everyone reads it from Supabase,
// only the admin can write it. Without Supabase keys it falls back to this browser's localStorage.
function useCloud(key, init) {
  const [v, setV] = useState(() => {
    try { const s = localStorage.getItem(key); return s ? JSON.parse(s) : init; } catch { return init; }
  });
  const ref = useRef(v);
  useEffect(() => {
    if (!supabase) return;
    supabase.from('site_content').select('value').eq('key', key).maybeSingle().then(({ data }) => {
      if (data && data.value != null) { ref.current = data.value; setV(data.value); cacheSet(key, data.value); }
    });
  }, [key]);
  const set = (next) => {
    const val = typeof next === 'function' ? next(ref.current) : next;
    ref.current = val; setV(val); cacheSet(key, val);
    if (supabase) {
      supabase.from('site_content').upsert({ key, value: val, updated_at: new Date().toISOString() }).then(({ error }) => {
        if (error) alert("Could not save to the server. Please sign in as admin and try again.\n" + error.message);
      });
    }
  };
  return [v, set];
}

const BUCKET = 'media';
async function uploadToCloud(blob, extHint) {
  const sub = (blob.type || '').split('/')[1] || extHint || 'jpg';
  const ext = sub.replace('jpeg', 'jpg').replace(/[^a-z0-9]/gi, '').toLowerCase() || 'jpg';
  const path = `${Date.now()}-${Math.random().toString(36).slice(2, 8)}.${ext}`;
  const { error } = await supabase.storage.from(BUCKET).upload(path, blob, { contentType: blob.type || undefined, cacheControl: '31536000' });
  if (error) throw error;
  return supabase.storage.from(BUCKET).getPublicUrl(path).data.publicUrl;
}

const mapInq = (r) => ({ id: r.id, name: r.name, email: r.email, message: r.message, date: r.date, reply: r.reply, repliedAt: r.replied_at, seen: r.seen });
const mapMine = (r) => ({ id: r.id, message: r.message, date: r.date, reply: r.reply, repliedAt: r.replied_at, seen: r.seen });

const Field = ({ label, children }) => (<div><label className={lbl}>{label}</label>{children}</div>);
const SectionHead = ({ tag, title, sub }) => (
  <div className="text-center max-w-2xl mx-auto space-y-3">
    <span className={badge}>{tag}</span>
    <h2 className="text-3xl sm:text-4xl font-black text-white">{title}</h2>
    <p className="text-slate-400 text-sm">{sub}</p>
  </div>
);

/* ----------------------------- APP ------------------------------ */
export default function App() {
  const [destinations, setDestinations] = useCloud('prishu_destinations', INITIAL_DESTINATIONS);
  const [diaries, setDiaries] = useCloud('prishu_diaries', INITIAL_DIARIES);
  const [heroSlides, setHeroSlides] = useCloud('prishu_hero_slides', HERO_SLIDES);
  const [mediaGallery, setMediaGallery] = useCloud('prishu_media_gallery', INITIAL_MEDIA);

  // Inquiries: Supabase table (cloud mode) or localStorage (offline mode)
  const [localInq, setLocalInq] = useLS('prishu_inquiries', INITIAL_INQUIRIES);
  const [cloudInq, setCloudInq] = useState([]);
  const inquiries = supabase ? cloudInq : localInq;
  const [mine, setMine] = useState([]);
  const [reactions, setReactions] = useState([]);
  const [likedIds, setLikedIds] = useLS('prishu_liked', []);
  const [uploading, setUploading] = useState(0);

  const getPortal = () => (typeof window !== "undefined" && window.location.hash === "#admin" ? "admin" : "user");
  const [activePortal, setActivePortal] = useState(getPortal);
  useEffect(() => {
    const onHash = () => setActivePortal(getPortal());
    window.addEventListener("hashchange", onHash);
    return () => window.removeEventListener("hashchange", onHash);
  }, []);
  const leaveAdmin = () => {
    if (window.location.hash) window.history.replaceState(null, "", window.location.pathname + window.location.search);
    setActivePortal("user");
  };
  const [userTab, setUserTab] = useState("explore");
  const [adminTab, setAdminTab] = useState("destinations");

  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [selectedRegion, setSelectedRegion] = useState("All");
  const [selectedDest, setSelectedDest] = useState(null);
  const [currentSlide, setCurrentSlide] = useState(0);
  const [slideForm, setSlideForm] = useState(EMPTY_SLIDE);
  const [editingSlideId, setEditingSlideId] = useState(null);

  const [session, setSession] = useState(null);
  const [pinOk, setPinOk] = useState(false);
  const isAdmin = supabase ? !!session : pinOk;
  const [adminEmail, setAdminEmail] = useState("");
  const [adminPass, setAdminPass] = useState("");
  const [pinInput, setPinInput] = useState("");
  const [authError, setAuthError] = useState("");

  // Destination form
  const [editingDestId, setEditingDestId] = useState(null);
  const [form, setForm] = useState(EMPTY_DEST);
  const setF = (k, v) => setForm(f => ({ ...f, [k]: v }));
  const [newGallery, setNewGallery] = useState([]);
  const [newGalleryUrl, setNewGalleryUrl] = useState("");

  // Diary form
  const [dForm, setDForm] = useState(EMPTY_DIARY);
  const setD = (k, v) => setDForm(f => ({ ...f, [k]: v }));

  // Media admin
  const [mediaQueue, setMediaQueue] = useState([]);
  const [mediaUrlInput, setMediaUrlInput] = useState("");
  const [queueState, setQueueState] = useState("");
  const [mediaEditingId, setMediaEditingId] = useState(null);
  const [editTitle, setEditTitle] = useState("");
  const [editState, setEditState] = useState("");
  const [editUrl, setEditUrl] = useState("");

  // Budget
  const [calcDest, setCalcDest] = useState(destinations[0] || INITIAL_DESTINATIONS[0]);
  const [travelers, setTravelers] = useState(2);
  const [travelStyle, setTravelStyle] = useState("Standard");
  const [includeFlights, setIncludeFlights] = useState(true);

  // Contact / comments / footer
  const [contact, setContact] = useState({ name: "", email: "", msg: "" });
  const [contactSuccess, setContactSuccess] = useState(false);
  const [openComments, setOpenComments] = useState(null);
  const [commentText, setCommentText] = useState("");
  const [lightbox, setLightbox] = useState(null);
  const [newsEmail, setNewsEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);
  const [myEmail, setMyEmail] = useLS('prishu_my_email', "");
  const [checkEmail, setCheckEmail] = useState("");
  const [cropQueue, setCropQueue] = useState([]);
  const [replyDrafts, setReplyDrafts] = useState({});

  useEffect(() => {
    if (activePortal !== "user" || userTab !== "explore" || selectedDest || heroSlides.length < 2) return;
    const t = setInterval(() => setCurrentSlide(p => (p + 1) % heroSlides.length), 4000);
    return () => clearInterval(t);
  }, [activePortal, userTab, selectedDest, heroSlides.length, currentSlide]);

  const activeIdx = heroSlides.length ? currentSlide % heroSlides.length : 0;

  /* ---------- Hero slides (admin) ---------- */
  const saveSlide = (e) => {
    e.preventDefault();
    if (!slideForm.title || !slideForm.image) { alert("Slide title and image are required!"); return; }
    if (editingSlideId) {
      setHeroSlides(heroSlides.map(sl => sl.id === editingSlideId ? { ...sl, ...slideForm } : sl));
    } else {
      setHeroSlides([...heroSlides, { id: Date.now(), ...slideForm, tag: slideForm.tag || "Incredible India" }]);
    }
    setSlideForm(EMPTY_SLIDE); setEditingSlideId(null);
  };
  const startEditSlide = (sl) => {
    setEditingSlideId(sl.id);
    setSlideForm({ title: sl.title, subtitle: sl.subtitle || "", tag: sl.tag || "", location: sl.location || "", destId: sl.destId || "", image: sl.image });
    window.scrollTo({ top: 0, behavior: "smooth" });
  };
  const deleteSlide = (id) => {
    if (heroSlides.length <= 1) { alert("At least one slide must remain!"); return; }
    if (window.confirm("Are you sure you want to delete this slide?")) { setHeroSlides(heroSlides.filter(sl => sl.id !== id)); setCurrentSlide(0); }
  };
  const moveSlide = (i, dir) => {
    const j = i + dir;
    if (j < 0 || j >= heroSlides.length) return;
    const arr = [...heroSlides];
    [arr[i], arr[j]] = [arr[j], arr[i]];
    setHeroSlides(arr);
  };
  // Admin logged-in ho to home page ki chalti slide seedha edit / nayi slide add kar sakta hai
  const editCurrentSlide = () => {
    const sl = heroSlides[activeIdx];
    if (!sl) return;
    startEditSlide(sl); setAdminTab("slides"); window.location.hash = "#admin";
  };
  const addSlideFromHome = () => {
    setEditingSlideId(null); setSlideForm(EMPTY_SLIDE); setAdminTab("slides"); window.location.hash = "#admin";
  };
  const resetSlides = () => {
    if (window.confirm("Reset all slides to the default set?")) { setHeroSlides(HERO_SLIDES); setCurrentSlide(0); }
  };

  // Photos go through the crop window first. With Supabase connected, every file is uploaded
  // to cloud storage and only its public URL is saved (so visitors see it too).
  const pickFiles = (files, aspect, onItem) => {
    Array.from(files).forEach(file => {
      const isVideo = file.type.startsWith("video");
      const uploadAndDeliver = async (blob, type) => {
        setUploading(n => n + 1);
        try {
          const url = await uploadToCloud(blob, type === "video" ? "mp4" : "jpg");
          onItem({ url, name: file.name, type });
        } catch (err) {
          alert("Upload failed: " + (err.message || err) + "\nVideos must be under 50 MB. Make sure you are signed in as admin.");
        } finally { setUploading(n => n - 1); }
      };

      if (supabase && isVideo) { uploadAndDeliver(file, "video"); return; }

      const r = new FileReader();
      r.onload = ev => {
        const url = ev.target.result;
        if (isVideo) { onItem({ url, name: file.name, type: "video" }); return; }
        setCropQueue(q => [...q, {
          id: Date.now() + Math.random(), src: url, aspect,
          onDone: async (out) => {
            if (!supabase) { onItem({ url: out, name: file.name, type: "image" }); return; }
            const blob = await (await fetch(out)).blob();
            uploadAndDeliver(blob, "image");
          }
        }]);
      };
      r.readAsDataURL(file);
    });
  };

  const scrollTop = () => window.scrollTo({ top: 0, behavior: "smooth" });
  const goTab = (id) => { leaveAdmin(); setSelectedDest(null); setUserTab(id); scrollTop(); };
  const openDest = (d) => { leaveAdmin(); setUserTab("explore"); setSelectedDest(d); scrollTop(); };

  const filtered = destinations.filter(d => {
    const q = searchQuery.toLowerCase();
    const hit = [d.title, d.state, d.description, d.region, d.designation].some(x => (x || "").toLowerCase().includes(q));
    return hit && (selectedCategory === "All" || d.category === selectedCategory) && (selectedRegion === "All" || d.region === selectedRegion);
  });

  /* ---------- Admin auth ---------- */
  useEffect(() => {
    if (!supabase) return;
    supabase.auth.getSession().then(({ data }) => setSession(data.session));
    const { data: sub } = supabase.auth.onAuthStateChange((_e, sess) => setSession(sess));
    return () => sub.subscription.unsubscribe();
  }, []);

  const handleAdminLogin = async (e) => {
    e.preventDefault();
    if (supabase) {
      const { error } = await supabase.auth.signInWithPassword({ email: adminEmail.trim(), password: adminPass });
      if (error) setAuthError("Incorrect email or password."); else { setAuthError(""); setAdminPass(""); }
      return;
    }
    if (pinInput === ADMIN_PIN) { setPinOk(true); setAuthError(""); setPinInput(""); }
    else setAuthError("Incorrect PIN!");
  };
  const handleLogout = async () => {
    if (supabase) await supabase.auth.signOut();
    setPinOk(false); leaveAdmin();
  };

  /* ---------- Cloud data loading ---------- */
  const loadInquiries = async () => {
    if (!supabase || !session) return;
    const { data } = await supabase.from('inquiries').select('*').order('id', { ascending: false });
    setCloudInq((data || []).map(mapInq));
  };
  useEffect(() => { loadInquiries(); }, [session]); // eslint-disable-line

  const refreshMine = async (email) => {
    if (!supabase || !email) return;
    const { data } = await supabase.rpc('my_inquiries', { p_email: email });
    setMine((data || []).map(mapMine));
  };
  useEffect(() => { refreshMine(myEmail); }, [myEmail]); // eslint-disable-line
  useEffect(() => { if (userTab === "contact") refreshMine(myEmail); }, [userTab]); // eslint-disable-line

  useEffect(() => {
    if (!supabase) return;
    supabase.from('diary_reactions').select('*').order('id').then(({ data }) => setReactions(data || []));
  }, []);

  /* ---------- Destinations ---------- */
  const addGalleryUrl = () => {
    if (!newGalleryUrl.trim()) return;
    setNewGallery(g => [...g, newGalleryUrl.trim()]);
    setNewGalleryUrl("");
  };
  const handleGalleryFiles = (e) => { pickFiles(e.target.files, 4 / 3, f => setNewGallery(g => [...g, f.url])); e.target.value = ""; };
  const removeGalleryItem = (i) => setNewGallery(g => g.filter((_, idx) => idx !== i));

  const resetDestForm = () => { setEditingDestId(null); setForm(EMPTY_DEST); setNewGallery([]); };

  const handleSaveDestination = (e) => {
    e.preventDefault();
    if (!form.title || !form.state || !form.image) { alert("Please fill in Title, State and Image!"); return; }
    const highlights = form.highlights ? form.highlights.split(",").map(h => h.trim()).filter(Boolean) : ["Scenic Views", "Local Heritage"];
    const cost = Number(form.estimatedCostINR);
    if (editingDestId) {
      setDestinations(destinations.map(d => d.id === editingDestId ? {
        ...d, ...form, tagline: form.tagline || d.tagline, designation: form.designation || d.designation,
        description: form.description || d.description, bestTime: form.bestTime || d.bestTime,
        estimatedCostINR: cost || d.estimatedCostINR, highlights,
        gallery: newGallery.length ? newGallery : (d.gallery || [form.image])
      } : d));
      alert("Destination updated successfully!");
    } else {
      setDestinations([{
        id: Date.now(), ...form, rating: 4.8, reviewsCount: 1,
        tagline: form.tagline || "Explore Incredible India", designation: form.designation || "Featured Destination",
        description: form.description || "Discover the charm and heritage of this amazing Indian destination.",
        bestTime: form.bestTime || "October to March", estimatedCostINR: cost || 15000, highlights,
        gallery: newGallery.length ? newGallery : [form.image]
      }, ...destinations]);
      alert("New Indian destination added successfully!");
    }
    resetDestForm();
    setAdminTab("destinations");
  };

  const startEditDestination = (d) => {
    setEditingDestId(d.id);
    setForm({ ...EMPTY_DEST, ...d, highlights: (d.highlights || []).join(", ") });
    setNewGallery(d.gallery || []);
    setAdminTab("add");
  };

  const deleteDestination = (id) => {
    if (window.confirm("Are you sure you want to delete this destination?")) {
      setDestinations(destinations.filter(d => d.id !== id));
      if (selectedDest?.id === id) setSelectedDest(null);
    }
  };

  /* ---------- Diaries ---------- */
  const handleAddDiary = (e) => {
    e.preventDefault();
    if (!dForm.title || !dForm.content || !dForm.state) { alert("Please fill in Diary Title, State, and Content!"); return; }
    setDiaries([{
      id: Date.now(), ...dForm, author: dForm.author || "Prishu", designation: dForm.designation || "Lead Explorer & Creator",
      date: new Date().toISOString().split('T')[0], image: dForm.image || U(RAJ), pin: dForm.pin || "7890", likes: 0, comments: []
    }, ...diaries]);
    setDForm(EMPTY_DIARY);
    alert("Travel diary entry published successfully!");
  };

  const handleDeleteDiary = async (id) => {
    if (!window.confirm("Are you sure you want to delete this diary entry?")) return;
    setDiaries(diaries.filter(d => d.id !== id));
    if (supabase) await supabase.from('diary_reactions').delete().eq('diary_id', id);
  };

  // Likes and comments are visible to everyone and stored in their own table
  const diariesView = diaries.map(d => {
    const rx = reactions.filter(r => String(r.diary_id) === String(d.id));
    return {
      ...d,
      likes: (d.likes || 0) + rx.filter(r => r.kind === 'like').length,
      comments: [...(d.comments || []), ...rx.filter(r => r.kind === 'comment').map(r => r.body)]
    };
  });

  const likeDiary = async (id) => {
    if (likedIds.includes(id)) return;
    setLikedIds([...likedIds, id]);
    if (!supabase) { setDiaries(diaries.map(d => d.id === id ? { ...d, likes: (d.likes || 0) + 1 } : d)); return; }
    const { data, error } = await supabase.from('diary_reactions').insert({ diary_id: id, kind: 'like' }).select().single();
    if (!error && data) setReactions(rx => [...rx, data]);
  };
  const addComment = async (id) => {
    const body = commentText.trim().slice(0, 300);
    if (!body) return;
    setCommentText("");
    if (!supabase) { setDiaries(diaries.map(d => d.id === id ? { ...d, comments: [...(d.comments || []), body] } : d)); return; }
    const { data, error } = await supabase.from('diary_reactions').insert({ diary_id: id, kind: 'comment', body }).select().single();
    if (!error && data) setReactions(rx => [...rx, data]);
  };

  /* ---------- Media gallery ---------- */
  const handleMediaFiles = (e) => {
    pickFiles(e.target.files, 4 / 3, f => setMediaQueue(q => [...q, {
      qid: Date.now() + Math.random(), type: f.type, url: f.url, title: f.name.replace(/\.[^.]+$/, "")
    }]));
    e.target.value = "";
  };
  const addMediaUrlToQueue = () => {
    const url = mediaUrlInput.trim();
    if (!url) return;
    setMediaQueue(q => [...q, { qid: Date.now() + Math.random(), type: isVideoUrl(url) ? "video" : "image", url, title: "" }]);
    setMediaUrlInput("");
  };
  const saveMediaQueue = () => {
    if (!mediaQueue.length) return;
    const items = mediaQueue.map((q, i) => ({ id: Date.now() + i, type: q.type, url: q.url, title: q.title || "Untitled", state: queueState || "India" }));
    setMediaGallery([...items, ...mediaGallery]);
    setMediaQueue([]); setQueueState("");
    alert(`${items.length} item(s) added to the media gallery!`);
  };
  const deleteMedia = (id) => { if (window.confirm("Are you sure you want to delete this media?")) setMediaGallery(mediaGallery.filter(m => m.id !== id)); };
  const startEditMedia = (m) => { setMediaEditingId(m.id); setEditTitle(m.title); setEditState(m.state); setEditUrl(m.url); };
  const handleReplaceMediaFile = (e) => { pickFiles(e.target.files, 4 / 3, f => setEditUrl(f.url)); e.target.value = ""; };
  const updateMedia = () => {
    setMediaGallery(mediaGallery.map(m => m.id === mediaEditingId ? {
      ...m, title: editTitle || m.title, state: editState || m.state, url: editUrl || m.url,
      type: isVideoUrl(editUrl || m.url) ? "video" : "image"
    } : m));
    setMediaEditingId(null);
  };

  /* ---------- Contact / newsletter ---------- */
  const addInquiry = async ({ name, email, message }) => {
    if (supabase) {
      const { error } = await supabase.from('inquiries').insert({ name, email, message, date: todayStr() });
      if (error) { alert("Sorry, your message could not be sent. Please try again."); return false; }
      return true;
    }
    setLocalInq([{ id: Date.now(), name, email, message, date: todayStr() }, ...localInq]);
    return true;
  };
  const handleContactSubmit = async (e) => {
    e.preventDefault();
    if (!contact.name || !contact.email || !contact.msg) return;
    const email = contact.email.trim();
    const ok = await addInquiry({ name: contact.name, email, message: contact.msg });
    if (!ok) return;
    setMyEmail(email);
    refreshMine(email);
    setContact({ name: "", email: "", msg: "" });
    setContactSuccess(true);
    setTimeout(() => setContactSuccess(false), 5000);
  };
  const handleSubscribe = async (e) => {
    e.preventDefault();
    if (!newsEmail) return;
    const ok = await addInquiry({ name: "Newsletter Subscriber", email: newsEmail.trim(), message: "Please add me to the travel newsletter." });
    if (!ok) return;
    setNewsEmail(""); setSubscribed(true);
    setTimeout(() => setSubscribed(false), 4000);
  };

  /* ---------- Inquiry replies (admin) ---------- */
  const sendReply = async (id, text) => {
    if (!text.trim()) { alert("Please write a reply first!"); return; }
    const patch = { reply: text.trim(), repliedAt: todayStr(), seen: false };
    if (supabase) {
      const { error } = await supabase.from('inquiries').update({ reply: patch.reply, replied_at: patch.repliedAt, seen: false }).eq('id', id);
      if (error) { alert("Could not save the reply: " + error.message); return; }
      setCloudInq(prev => prev.map(q => q.id === id ? { ...q, ...patch } : q));
    } else {
      setLocalInq(prev => prev.map(q => q.id === id ? { ...q, ...patch } : q));
    }
    setReplyDrafts(d => { const n = { ...d }; delete n[id]; return n; });
    alert("Reply saved! The user with this email will see a notification pop-up on the site.");
  };
  const deleteInquiry = async (id) => {
    if (!window.confirm("Are you sure you want to delete this inquiry?")) return;
    if (supabase) {
      const { error } = await supabase.from('inquiries').delete().eq('id', id);
      if (error) { alert("Could not delete: " + error.message); return; }
      setCloudInq(prev => prev.filter(q => q.id !== id));
    } else setLocalInq(prev => prev.filter(q => q.id !== id));
  };

  /* ---------- Visitor side: my inquiries & reply notifications ---------- */
  const emailKey = (myEmail || "").trim().toLowerCase();
  const myInquiries = supabase ? mine : (emailKey ? localInq.filter(q => (q.email || "").toLowerCase() === emailKey) : []);
  const unseenReplies = myInquiries.filter(q => q.reply && !q.seen);
  const markRepliesSeen = async () => {
    if (supabase) { await supabase.rpc('mark_seen', { p_email: myEmail }); refreshMine(myEmail); return; }
    setLocalInq(localInq.map(q => unseenReplies.some(u => u.id === q.id) ? { ...q, seen: true } : q));
  };

  /* ---------- Budget ---------- */
  const mult = travelStyle === 'Budget' ? 0.7 : travelStyle === 'Luxury' ? 1.8 : 1.0;
  const total = Math.round(calcDest.estimatedCostINR * travelers * mult + (includeFlights ? 5000 * travelers : 0));

  /* ============================ RENDER ============================ */
  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 font-sans selection:bg-amber-500 selection:text-slate-950">

      {/* Portal switcher */}
      <div className="bg-slate-900 border-b border-slate-800 text-xs py-2 px-4 sm:px-8 flex items-center justify-between z-50 sticky top-0">
        <div className="flex items-center space-x-2">
          <span className="w-2.5 h-2.5 rounded-full bg-emerald-500 animate-pulse"></span>
          <span className="font-bold tracking-wider uppercase text-amber-400">Prishu's India Travel Diary Portal</span>
        </div>
        {activePortal === "admin" && (
          <div className="flex items-center space-x-2">
            <button onClick={leaveAdmin} className="px-3 py-1 rounded-lg font-bold transition flex items-center gap-1.5 bg-slate-800 text-slate-300 hover:bg-slate-700">
              <Globe className="w-3.5 h-3.5" /> View Website
            </button>
            <button onClick={handleLogout} className="px-3 py-1 rounded-lg font-bold transition flex items-center gap-1.5 bg-rose-500/10 text-rose-400 border border-rose-500/20 hover:bg-rose-500/20">
              <ShieldCheck className="w-3.5 h-3.5" /> Logout
            </button>
          </div>
        )}
      </div>

      {/* Header */}
      <header className="sticky top-[37px] z-40 backdrop-blur-md bg-slate-950/85 border-b border-slate-800/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between">
          <div className="flex items-center space-x-3 cursor-pointer" onClick={() => goTab("explore")}>
            <div className="w-11 h-11 rounded-full bg-gradient-to-tr from-amber-500 via-orange-500 to-rose-500 flex items-center justify-center shadow-lg shadow-amber-500/30">
              <Compass className="w-6 h-6 text-slate-950" />
            </div>
            <div>
              <span className="text-xl sm:text-2xl font-extrabold tracking-tight bg-gradient-to-r from-amber-400 via-orange-300 to-rose-400 bg-clip-text text-transparent">Prishu's India Travel Diary</span>
              <p className="text-xs text-slate-400 tracking-wider uppercase font-medium">Whole India Exploration & Logs</p>
            </div>
          </div>
          {activePortal === "user" ? (
            <div className="hidden md:flex items-center space-x-2">
              {USER_TABS.map(({ id, label, icon: Ic }) => (
                <button key={id} onClick={() => goTab(id)}
                  className={`flex items-center space-x-2 px-3.5 py-2 rounded-xl text-sm font-semibold transition ${userTab === id ? 'bg-amber-500 text-slate-950 shadow-md shadow-amber-500/20' : 'text-slate-300 hover:bg-slate-900'}`}>
                  <Ic className="w-4 h-4" /><span>{label}</span>
                </button>
              ))}
            </div>
          ) : (
            <span className="hidden md:block text-xs text-amber-400 font-bold bg-amber-500/10 px-3 py-1.5 rounded-xl border border-amber-500/20">🔒 Admin Management Suite Active</span>
          )}
          {activePortal === "admin" && (
            <button onClick={leaveAdmin} className="md:hidden bg-amber-500 text-slate-950 font-bold px-3 py-2 rounded-xl text-xs flex items-center gap-1.5">
              <Globe className="w-4 h-4" /> View Website
            </button>
          )}
        </div>
      </header>

      <main className="w-full">
        {activePortal === "user" ? (
          <>
            {/* Mobile nav */}
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-4">
              <div className="flex md:hidden overflow-x-auto gap-2 pb-2 mb-4 border-b border-slate-800">
                {USER_TABS.map(({ id, label }) => (
                  <button key={id} onClick={() => goTab(id)}
                    className={`px-4 py-2 rounded-xl text-xs font-bold whitespace-nowrap ${userTab === id ? 'bg-amber-500 text-slate-950' : 'bg-slate-900 text-slate-300'}`}>
                    {label.split(" ")[0]}
                  </button>
                ))}
              </div>
            </div>

            {selectedDest ? (
              /* ---------- Destination detail ---------- */
              <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
                <div className={`${card} overflow-hidden shadow-2xl`}>
                  <div className="relative h-72 sm:h-96 w-full">
                    <img src={selectedDest.image} alt={selectedDest.title} className="w-full h-full object-cover" />
                    <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/40 to-transparent"></div>
                    <button onClick={() => setSelectedDest(null)}
                      className="absolute top-6 left-6 bg-slate-950/80 hover:bg-slate-900 text-slate-200 px-4 py-2 rounded-xl backdrop-blur-md border border-slate-700 transition text-sm font-semibold">
                      ← Back to Destinations
                    </button>
                    <div className="absolute bottom-6 left-6 right-6 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
                      <div>
                        <div className="flex items-center gap-2 mb-2 flex-wrap">
                          <span className="bg-amber-500 text-slate-950 text-xs font-extrabold px-3 py-1 rounded-full">{selectedDest.category}</span>
                          <span className="bg-indigo-600/90 text-white text-xs font-semibold px-3 py-1 rounded-full">{selectedDest.designation || "Explorer Pick"}</span>
                          <span className="bg-slate-800/80 backdrop-blur-md text-amber-300 text-xs font-semibold px-3 py-1 rounded-full flex items-center gap-1">
                            <MapPin className="w-3.5 h-3.5" /> {selectedDest.state}, India ({selectedDest.region})
                          </span>
                        </div>
                        <h1 className="text-3xl sm:text-5xl font-black text-white tracking-tight">{selectedDest.title}</h1>
                        <p className="text-amber-200/90 text-sm sm:text-base mt-1 font-medium">{selectedDest.tagline}</p>
                      </div>
                      <div className="flex items-center gap-3 bg-slate-950/80 backdrop-blur-md px-4 py-3 rounded-2xl border border-slate-800">
                        <Star className="w-5 h-5 text-amber-400 fill-amber-400" />
                        <span className="font-bold text-lg">{selectedDest.rating}</span>
                        <span className="text-xs text-slate-400">({selectedDest.reviewsCount} reviews)</span>
                      </div>
                    </div>
                  </div>

                  <div className="p-6 sm:p-10 grid grid-cols-1 lg:grid-cols-3 gap-10">
                    <div className="lg:col-span-2 space-y-8">
                      <div>
                        <h3 className="text-xl font-bold text-amber-400 mb-3 flex items-center gap-2"><Compass className="w-5 h-5" /> About {selectedDest.title}</h3>
                        <p className="text-slate-300 leading-relaxed">{selectedDest.description}</p>
                      </div>
                      <div>
                        <h3 className="text-xl font-bold text-amber-400 mb-4 flex items-center gap-2"><Sparkles className="w-5 h-5" /> Top Highlights in {selectedDest.state}</h3>
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                          {selectedDest.highlights?.map((h, i) => (
                            <div key={i} className="bg-slate-950/50 border border-slate-800 p-3.5 rounded-xl flex items-center gap-3">
                              <CheckCircle className="w-5 h-5 text-amber-400 shrink-0" />
                              <span className="text-sm font-medium text-slate-200">{h}</span>
                            </div>
                          ))}
                        </div>
                      </div>
                      {selectedDest.gallery?.length > 0 && (
                        <div>
                          <h3 className="text-xl font-bold text-amber-400 mb-4 flex items-center gap-2"><Camera className="w-5 h-5" /> Photo & Video Gallery</h3>
                          <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
                            {selectedDest.gallery.map((url, i) => (
                              <MediaView key={i} url={url} onClick={() => setLightbox(url)}
                                className="w-full h-36 object-cover rounded-2xl border border-slate-800 hover:scale-105 transition duration-300 cursor-pointer" />
                            ))}
                          </div>
                        </div>
                      )}
                    </div>

                    <div className="bg-slate-950 border border-slate-800 p-6 rounded-3xl space-y-6 h-fit">
                      <h4 className="text-lg font-bold text-white border-b border-slate-800 pb-3">Trip Quick Facts</h4>
                      <div className="space-y-4 text-sm">
                        {[[Calendar, "Best Time", selectedDest.bestTime], [Clock, "Duration", selectedDest.duration]].map(([Ic, l, v]) => (
                          <div key={l} className="flex justify-between items-center">
                            <span className="text-slate-400 flex items-center gap-2"><Ic className="w-4 h-4 text-amber-400" /> {l}</span>
                            <span className="font-semibold text-slate-200">{v}</span>
                          </div>
                        ))}
                        <div className="flex justify-between items-center">
                          <span className="text-slate-400 flex items-center gap-2"><IndianRupee className="w-4 h-4 text-amber-400" /> Est. Cost (INR)</span>
                          <span className="font-bold text-amber-400">₹{selectedDest.estimatedCostINR?.toLocaleString()}</span>
                        </div>
                      </div>
                      <button onClick={() => { setCalcDest(selectedDest); setSelectedDest(null); setUserTab("budget"); scrollTop(); }}
                        className={`w-full ${btnP} py-3 rounded-xl`}>Calculate Custom Budget</button>
                    </div>
                  </div>
                </div>
              </div>
            ) : (
              <>
                {/* ---------- EXPLORE ---------- */}
                {userTab === "explore" && (
                  <div className="space-y-12">
                    <div className="relative h-[450px] sm:h-[550px] w-full overflow-hidden bg-slate-950">
                      {heroSlides.map((s, i) => (
                        <div key={s.id} className={`absolute inset-0 transition-opacity duration-1000 ease-in-out ${i === activeIdx ? 'opacity-100 z-10' : 'opacity-0 z-0'}`}>
                          <img src={s.image} alt={s.title} className="w-full h-full object-cover" />
                          <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/50 to-transparent"></div>
                          <div className="absolute inset-0 flex items-center justify-center text-center px-4">
                            <div className="max-w-3xl space-y-4">
                              <span className="bg-amber-500/90 text-slate-950 text-xs sm:text-sm font-extrabold px-4 py-1.5 rounded-full uppercase tracking-wider">{s.tag}</span>
                              <h1 className="text-4xl sm:text-6xl font-black text-white tracking-tight drop-shadow-lg">{s.title}</h1>
                              <p className="text-lg sm:text-xl text-amber-200/90 font-medium drop-shadow">{s.subtitle}</p>
                              {s.location && (
                                <p className="flex items-center justify-center gap-1.5 text-sm text-white/90 font-semibold"><MapPin className="w-4 h-4 text-amber-400" /> {s.location}</p>
                              )}
                              {(() => {
                                const linked = s.destId ? destinations.find(d => String(d.id) === String(s.destId)) : null;
                                return linked ? (
                                  <button onClick={() => openDest(linked)} className={`${btnP} px-6 py-2.5 rounded-full text-sm inline-flex items-center gap-2`}>
                                    Explore {linked.title} <ChevronRight className="w-4 h-4" />
                                  </button>
                                ) : null;
                              })()}
                            </div>
                          </div>
                        </div>
                      ))}
                      <button onClick={() => setCurrentSlide((activeIdx - 1 + heroSlides.length) % heroSlides.length)}
                        className="absolute left-4 top-1/2 -translate-y-1/2 z-20 bg-slate-900/60 hover:bg-slate-900 text-white p-3 rounded-full backdrop-blur-md border border-slate-700 transition"><ChevronLeft className="w-6 h-6" /></button>
                      <button onClick={() => setCurrentSlide((activeIdx + 1) % heroSlides.length)}
                        className="absolute right-4 top-1/2 -translate-y-1/2 z-20 bg-slate-900/60 hover:bg-slate-900 text-white p-3 rounded-full backdrop-blur-md border border-slate-700 transition"><ChevronRight className="w-6 h-6" /></button>
                      {isAdmin && (
                        <div className="absolute top-4 right-4 z-30 flex gap-2">
                          <button onClick={editCurrentSlide} className="bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold px-4 py-2 rounded-xl text-xs shadow-lg flex items-center gap-1.5"><Edit className="w-3.5 h-3.5" /> Edit This Slide</button>
                          <button onClick={addSlideFromHome} className="bg-slate-900/80 hover:bg-slate-900 text-white font-bold px-4 py-2 rounded-xl text-xs border border-slate-700 backdrop-blur-md flex items-center gap-1.5"><Plus className="w-3.5 h-3.5" /> Add Slide</button>
                        </div>
                      )}
                      <div className="absolute bottom-5 left-0 right-0 z-20 flex justify-center gap-2">
                        {heroSlides.map((sl, i) => (
                          <button key={sl.id} onClick={() => setCurrentSlide(i)} className={`h-2 rounded-full transition-all ${i === activeIdx ? 'w-8 bg-amber-400' : 'w-2 bg-white/50'}`}></button>
                        ))}
                      </div>
                    </div>

                    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                      <div className={`${card} p-6 shadow-xl space-y-6`}>
                        <div className="relative">
                          <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" />
                          <input type="text" placeholder="Search destinations, states, monuments (e.g. Ladakh, Goa, Taj Mahal)..."
                            value={searchQuery} onChange={(e) => setSearchQuery(e.target.value)}
                            className="w-full bg-slate-950 border border-slate-800 rounded-2xl pl-12 pr-4 py-4 text-slate-100 placeholder-slate-500 focus:outline-none focus:border-amber-500 text-sm sm:text-base" />
                        </div>
                        <div className="flex items-center gap-2 overflow-x-auto pb-2">
                          {["All", "Mountains", "Beaches", "Heritage", "Nature", "Spiritual"].map(c => (
                            <button key={c} onClick={() => setSelectedCategory(c)}
                              className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-bold whitespace-nowrap transition ${selectedCategory === c ? 'bg-amber-500 text-slate-950 shadow-md shadow-amber-500/20' : 'bg-slate-950 text-slate-300 hover:bg-slate-800 border border-slate-800'}`}>{c}</button>
                          ))}
                        </div>
                        <div className="flex items-center gap-2 overflow-x-auto pb-2 border-t border-slate-800 pt-4">
                          <span className="text-xs text-slate-400 font-semibold uppercase tracking-wider mr-2">Region:</span>
                          {["All", "North India", "South India", "West India", "East India", "Central India"].map(r => (
                            <button key={r} onClick={() => setSelectedRegion(r)}
                              className={`px-3 py-1.5 rounded-lg text-xs font-semibold whitespace-nowrap transition ${selectedRegion === r ? 'bg-indigo-600 text-white' : 'bg-slate-950 text-slate-400 hover:text-slate-200 border border-slate-800'}`}>{r}</button>
                          ))}
                        </div>
                      </div>
                    </div>

                    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                      <h2 className="text-2xl font-black text-white flex items-center gap-2 mb-6">
                        <MapPin className="w-6 h-6 text-amber-400" /> Explore Indian Destinations ({filtered.length})
                      </h2>
                      {filtered.length === 0 ? (
                        <div className={`text-center py-16 ${card}`}>
                          <AlertCircle className="w-12 h-12 text-amber-400 mx-auto mb-4" />
                          <h3 className="text-xl font-bold text-white">No destinations found</h3>
                          <p className="text-slate-400 text-sm mt-1">Try adjusting your search terms or category filters.</p>
                        </div>
                      ) : (
                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                          {filtered.map(d => (
                            <div key={d.id} onClick={() => setSelectedDest(d)}
                              className={`${card} overflow-hidden shadow-xl hover:border-amber-500/50 transition duration-300 group cursor-pointer flex flex-col justify-between`}>
                              <div>
                                <div className="relative h-60 overflow-hidden">
                                  <img src={d.image} alt={d.title} className="w-full h-full object-cover group-hover:scale-110 transition duration-500" />
                                  <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-transparent to-transparent"></div>
                                  <span className="absolute top-4 left-4 bg-slate-950/80 backdrop-blur-md text-amber-400 text-xs font-bold px-3 py-1 rounded-full border border-slate-700">{d.category}</span>
                                  <div className="absolute top-4 right-4 bg-slate-950/80 backdrop-blur-md text-white text-xs font-bold px-2.5 py-1 rounded-full flex items-center gap-1 border border-slate-700">
                                    <Star className="w-3.5 h-3.5 text-amber-400 fill-amber-400" /><span>{d.rating}</span>
                                  </div>
                                  <div className="absolute bottom-4 left-4 right-4">
                                    <span className="text-xs text-amber-300 font-semibold uppercase tracking-wider">{d.state}, {d.region}</span>
                                    <h3 className="text-xl font-black text-white">{d.title}</h3>
                                  </div>
                                </div>
                                <div className="p-6 space-y-4">
                                  <p className="text-slate-400 text-sm line-clamp-2">{d.description}</p>
                                  <div className="flex items-center justify-between text-xs text-slate-300 pt-2 border-t border-slate-800">
                                    <span className="flex items-center gap-1"><Calendar className="w-3.5 h-3.5 text-amber-400" /> {d.duration}</span>
                                    <span className="font-bold text-amber-400 text-sm">₹{d.estimatedCostINR?.toLocaleString()} onwards</span>
                                  </div>
                                </div>
                              </div>
                              <div className="px-6 pb-6">
                                <button className="w-full bg-slate-950 hover:bg-amber-500 hover:text-slate-950 text-amber-400 border border-slate-800 font-bold py-2.5 rounded-xl transition flex items-center justify-center gap-2 text-sm">
                                  <span>View Complete Guide</span><ChevronRight className="w-4 h-4" />
                                </button>
                              </div>
                            </div>
                          ))}
                        </div>
                      )}
                    </div>
                  </div>
                )}

                {/* ---------- DIARIES ---------- */}
                {userTab === "diaries" && (
                  <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-8">
                    <SectionHead tag="Explorer Logs" title="Prishu's Travel Diaries" sub="Personal stories, beautiful captures, and hidden gems across Indian states." />
                    <div className="space-y-8">
                      {diariesView.map(d => (
                        <div key={d.id} className={`${card} overflow-hidden shadow-xl p-6 sm:p-8 space-y-6`}>
                          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-800 pb-4">
                            <div className="flex items-center space-x-3">
                              <div className="w-12 h-12 rounded-full bg-amber-500 text-slate-950 font-black flex items-center justify-center text-lg">{d.author ? d.author[0] : 'P'}</div>
                              <div><h4 className="font-bold text-white">{d.author}</h4><p className="text-xs text-amber-400">{d.designation}</p></div>
                            </div>
                            <div className="flex items-center gap-3">
                              <span className="bg-slate-950 text-slate-300 border border-slate-800 text-xs font-semibold px-3 py-1 rounded-full flex items-center gap-1"><MapPin className="w-3.5 h-3.5 text-amber-400" /> {d.state}</span>
                              <span className="text-xs text-slate-500">{d.date}</span>
                            </div>
                          </div>
                          <div>
                            <h3 className="text-2xl font-black text-white mb-2">{d.title}</h3>
                            <p className="text-slate-300 leading-relaxed">{d.content}</p>
                          </div>
                          {d.image && (
                            <div className="rounded-2xl overflow-hidden border border-slate-800 max-h-[450px]">
                              <MediaView url={d.image} onClick={() => setLightbox(d.image)} className="w-full h-full object-cover cursor-pointer hover:scale-105 transition duration-500" />
                            </div>
                          )}
                          <div className="flex items-center justify-between pt-4 border-t border-slate-800 text-sm">
                            <button onClick={() => likeDiary(d.id)} className="flex items-center space-x-2 text-slate-300 hover:text-amber-400 bg-slate-950 border border-slate-800 px-4 py-2 rounded-xl transition">
                              <Heart className="w-4 h-4 text-rose-500 fill-rose-500" /><span className="font-bold">{d.likes || 0} Likes</span>
                            </button>
                            <button onClick={() => setOpenComments(openComments === d.id ? null : d.id)} className="flex items-center space-x-2 text-slate-300 hover:text-amber-400 bg-slate-950 border border-slate-800 px-4 py-2 rounded-xl transition">
                              <MessageSquare className="w-4 h-4 text-amber-400" /><span>{d.comments?.length || 0} Comments</span>
                            </button>
                          </div>
                          {openComments === d.id && (
                            <div className="bg-slate-950 border border-slate-800 p-4 sm:p-6 rounded-2xl space-y-4">
                              <h5 className="font-bold text-sm text-amber-400">Discussion & Comments</h5>
                              <div className="space-y-3">
                                {d.comments?.length > 0 ? d.comments.map((c, i) => (
                                  <div key={i} className="bg-slate-900 border border-slate-800 p-3 rounded-xl text-sm text-slate-200">{c}</div>
                                )) : <p className="text-xs text-slate-500 italic">No comments yet. Be the first to comment!</p>}
                              </div>
                              <div className="flex gap-2 pt-2">
                                <input type="text" placeholder="Write a comment..." value={commentText} onChange={(e) => setCommentText(e.target.value)}
                                  className="flex-1 bg-slate-900 border border-slate-800 rounded-xl px-4 py-2.5 text-sm text-white placeholder-slate-500 focus:outline-none focus:border-amber-500" />
                                <button onClick={() => addComment(d.id)} className={`${btnP} px-5 py-2.5 rounded-xl text-sm`}>Post</button>
                              </div>
                            </div>
                          )}
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {/* ---------- MEDIA GALLERY ---------- */}
                {userTab === "gallery" && (
                  <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-8">
                    <SectionHead tag="Visual Capture" title="Prishu's Media Gallery" sub="Glimpses of monuments, beaches, mountains, and cultural heritage across India." />
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                      {mediaGallery.map(m => (
                        <div key={m.id} className={`${card} overflow-hidden shadow-xl group`}>
                          <div className="relative h-64 overflow-hidden">
                            <MediaView url={m.url} onClick={() => setLightbox(m.url)} className="w-full h-full object-cover group-hover:scale-110 transition duration-500 cursor-pointer" />
                            <span className="absolute top-4 left-4 bg-slate-950/80 backdrop-blur-md text-amber-400 text-xs font-semibold px-3 py-1 rounded-full border border-slate-700 pointer-events-none">{m.state}</span>
                            <div className="absolute bottom-4 left-4 right-4 pointer-events-none"><h4 className="font-bold text-white drop-shadow">{m.title}</h4></div>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {/* ---------- BUDGET ---------- */}
                {userTab === "budget" && (
                  <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-8">
                    <SectionHead tag="Financial Planner" title="INR Indian Trip Budget Calculator" sub="Plan your estimated expenses for your next Indian state adventure." />
                    <div className={`${card} p-6 sm:p-10 shadow-xl grid grid-cols-1 md:grid-cols-2 gap-8`}>
                      <div className="space-y-6">
                        <Field label="Select Destination">
                          <select value={calcDest.id} onChange={(e) => { const f = destinations.find(d => d.id === Number(e.target.value)); if (f) setCalcDest(f); }} className={inp}>
                            {destinations.map(d => <option key={d.id} value={d.id}>{d.title} ({d.state})</option>)}
                          </select>
                        </Field>
                        <Field label="Number of Travelers">
                          <input type="number" min="1" max="20" value={travelers} onChange={(e) => setTravelers(Math.max(1, Number(e.target.value)))} className={inp} />
                        </Field>
                        <Field label="Travel Style">
                          <select value={travelStyle} onChange={(e) => setTravelStyle(e.target.value)} className={inp}>
                            <option value="Budget">Budget / Backpacker (0.7x)</option>
                            <option value="Standard">Standard / Comfort (1.0x)</option>
                            <option value="Luxury">Luxury / Premium (1.8x)</option>
                          </select>
                        </Field>
                        <div className="flex items-center space-x-3 pt-2">
                          <input type="checkbox" id="flights" checked={includeFlights} onChange={(e) => setIncludeFlights(e.target.checked)} className="w-5 h-5 rounded bg-slate-950 border-slate-800 text-amber-500 focus:ring-0" />
                          <label htmlFor="flights" className="text-sm font-semibold text-slate-200 cursor-pointer">Include Flight/Train Travel Estimates</label>
                        </div>
                      </div>
                      <div className="bg-slate-950 border border-slate-800 p-6 sm:p-8 rounded-2xl flex flex-col justify-between space-y-6">
                        <div className="space-y-4 text-sm">
                          <h4 className="text-lg font-bold text-amber-400 border-b border-slate-800 pb-3">Cost Breakdown ({calcDest.title})</h4>
                          <div className="flex justify-between"><span className="text-slate-400">Base Cost per person:</span><span className="font-semibold">₹{calcDest.estimatedCostINR?.toLocaleString()}</span></div>
                          <div className="flex justify-between"><span className="text-slate-400">Travelers:</span><span className="font-semibold">{travelers} Person(s)</span></div>
                          <div className="flex justify-between"><span className="text-slate-400">Style Multiplier:</span><span className="font-semibold">{mult}x</span></div>
                          {includeFlights && <div className="flex justify-between"><span className="text-slate-400">Interstate Transit:</span><span className="font-semibold">₹{(5000 * travelers).toLocaleString()}</span></div>}
                        </div>
                        <div className="pt-6 border-t border-slate-800 space-y-2">
                          <span className="text-xs uppercase font-bold text-slate-400">Estimated Total Budget</span>
                          <div className="text-3xl sm:text-4xl font-black text-amber-400">₹{total.toLocaleString()}</div>
                          <p className="text-xs text-slate-500 pt-1">* Prices are approximate guidelines for Indian domestic travel.</p>
                        </div>
                      </div>
                    </div>
                  </div>
                )}

                {/* ---------- CONTACT ---------- */}
                {userTab === "contact" && (
                  <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-8">
                    <SectionHead tag="Get in Touch" title="Contact Prishu's Travel Desk" sub="Have questions regarding Indian itineraries or collaboration? Send a message below." />
                    <div className={`${card} p-6 sm:p-10 shadow-xl`}>
                      {contactSuccess && (
                        <div className="mb-6 bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 p-4 rounded-2xl text-sm font-semibold flex items-center gap-3">
                          <CheckCircle className="w-5 h-5 shrink-0" /><span>Your message has been sent successfully! Prishu will get back to you soon.</span>
                        </div>
                      )}
                      <form onSubmit={handleContactSubmit} className="space-y-6">
                        <Field label="Your Name"><input type="text" required placeholder="Enter your full name" value={contact.name} onChange={(e) => setContact({ ...contact, name: e.target.value })} className={inp} /></Field>
                        <Field label="Email Address"><input type="email" required placeholder="name@example.com" value={contact.email} onChange={(e) => setContact({ ...contact, email: e.target.value })} className={inp} /></Field>
                        <Field label="Message / Inquiry"><textarea required rows="4" placeholder="Ask about destinations, travel tips, or custom itineraries..." value={contact.msg} onChange={(e) => setContact({ ...contact, msg: e.target.value })} className={inp}></textarea></Field>
                        <button type="submit" className={`w-full ${btnP} py-4 rounded-2xl flex items-center justify-center gap-2`}><Send className="w-5 h-5" /> Send Message</button>
                      </form>
                    </div>

                    <div className={`${card} p-6 sm:p-10 shadow-xl space-y-5`}>
                      <h3 className="text-xl font-bold text-white">📬 My Inquiries & Replies</h3>
                      <form onSubmit={(e) => { e.preventDefault(); if (checkEmail.trim()) { setMyEmail(checkEmail.trim()); setCheckEmail(""); } }} className="flex flex-col sm:flex-row gap-3">
                        <input type="email" required placeholder="Enter your email to check replies" value={checkEmail} onChange={(e) => setCheckEmail(e.target.value)} className={`flex-1 ${inp}`} />
                        <button type="submit" className={`${btnP} px-6 py-3 rounded-2xl text-sm`}>Check Replies</button>
                      </form>
                      <div className="space-y-4">
                        {myEmail && myInquiries.length === 0 && <p className="text-sm text-slate-500 italic">No inquiries found for this email.</p>}
                        {myInquiries.map(q => (
                          <div key={q.id} className="bg-slate-950 border border-slate-800 rounded-2xl p-4 space-y-3">
                            <div className="flex justify-between text-xs text-slate-500"><span>Your message</span><span>{q.date}</span></div>
                            <p className="text-sm text-slate-300">{q.message}</p>
                            {q.reply ? (
                              <div className="bg-emerald-500/10 border border-emerald-500/20 rounded-xl p-3">
                                <p className="text-xs text-emerald-400 font-bold mb-1 flex items-center gap-1"><CheckCircle className="w-3.5 h-3.5" /> Prishu's Reply • {q.repliedAt}</p>
                                <p className="text-sm text-slate-200">{q.reply}</p>
                              </div>
                            ) : <p className="text-xs text-amber-400">⏳ Awaiting a reply...</p>}
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                )}
              </>
            )}
          </>
        ) : (
          /* ========================= ADMIN ========================= */
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
            {!isAdmin ? (
              <div className={`max-w-md mx-auto ${card} p-8 shadow-2xl space-y-6`}>
                <div className="text-center space-y-2">
                  <div className="w-14 h-14 rounded-full bg-amber-500/10 text-amber-400 border border-amber-500/20 flex items-center justify-center mx-auto mb-2"><ShieldCheck className="w-7 h-7" /></div>
                  <h2 className="text-2xl font-black text-white">Admin Authentication</h2>
                  <p className="text-xs text-slate-400">{supabase ? "Sign in with your admin email and password to manage the site." : "Enter the admin PIN to manage destinations, diaries, media and inquiries."}</p>
                </div>
                {authError && <div className="bg-rose-500/10 border border-rose-500/20 text-rose-400 p-3 rounded-xl text-xs font-semibold text-center">{authError}</div>}
                <form onSubmit={handleAdminLogin} className="space-y-4">
                  {supabase ? (
                    <>
                      <input type="email" required placeholder="Admin email" value={adminEmail} onChange={(e) => setAdminEmail(e.target.value)} className={inp} />
                      <input type="password" required placeholder="Password" value={adminPass} onChange={(e) => setAdminPass(e.target.value)} className={inp} />
                    </>
                  ) : (
                    <input type="password" maxLength="6" placeholder="Enter Admin PIN" value={pinInput} onChange={(e) => setPinInput(e.target.value)}
                      className="w-full bg-slate-950 border border-slate-800 rounded-2xl px-4 py-3.5 text-center tracking-widest text-lg text-white focus:outline-none focus:border-amber-500" />
                  )}
                  <button type="submit" className={`w-full ${btnP} py-3.5 rounded-2xl`}>Authenticate Admin</button>
                </form>
              </div>
            ) : (
              <div className="space-y-8">
                <div className={`${card} p-2 !rounded-2xl flex items-center gap-2 overflow-x-auto`}>
                  {[
                    ["destinations", "Manage Destinations"], ["add", editingDestId ? "Edit Destination" : "Add Destination"],
                    ["diaries", "Manage Travel Diaries"], ["addDiary", "➕ Add Travel Diary"],
                    ["slides", "Manage Hero Slides"], ["media", "Manage Media Gallery"], ["inquiries", "Inquiries"]
                  ].map(([id, label]) => (
                    <button key={id} onClick={() => setAdminTab(id)}
                      className={`px-4 py-2.5 rounded-xl text-xs font-bold whitespace-nowrap transition ${adminTab === id ? 'bg-amber-500 text-slate-950 shadow-md' : 'text-slate-300 hover:bg-slate-800'}`}>{label}</button>
                  ))}
                </div>

                {/* Destinations list */}
                {adminTab === "destinations" && (
                  <div className={`${card} p-6 sm:p-8 space-y-6`}>
                    <div className="flex justify-between items-center">
                      <h3 className="text-xl font-bold text-white">All Indian Destinations ({destinations.length})</h3>
                      <button onClick={() => { resetDestForm(); setAdminTab("add"); }} className={`${btnP} px-4 py-2 rounded-xl text-xs flex items-center gap-2`}><Plus className="w-4 h-4" /> Add Destination</button>
                    </div>
                    <div className="divide-y divide-slate-800">
                      {destinations.map(d => (
                        <div key={d.id} className="py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                          <div className="flex items-center space-x-4">
                            <img src={d.image} alt={d.title} className="w-16 h-16 rounded-2xl object-cover border border-slate-800" />
                            <div>
                              <h4 className="font-bold text-white">{d.title}</h4>
                              <p className="text-xs text-amber-400">{d.state} • {d.category} • ₹{d.estimatedCostINR?.toLocaleString()} • {d.gallery?.length || 0} media</p>
                            </div>
                          </div>
                          <div className="flex items-center gap-2">
                            <button onClick={() => startEditDestination(d)} className={`${btnS} px-3 py-1.5 rounded-xl text-xs flex items-center gap-1`}><Edit className="w-3.5 h-3.5" /> Edit</button>
                            <button onClick={() => deleteDestination(d.id)} className={`${btnD} px-3 py-1.5 rounded-xl text-xs flex items-center gap-1`}><Trash2 className="w-3.5 h-3.5" /> Delete</button>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {/* Add / Edit destination */}
                {adminTab === "add" && (
                  <div className={`${card} p-6 sm:p-10 space-y-6`}>
                    <h3 className="text-xl font-bold text-white border-b border-slate-800 pb-4">{editingDestId ? "Edit Destination Details" : "Add New Indian Destination"}</h3>
                    <form onSubmit={handleSaveDestination} className="space-y-6">
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                        <Field label="Destination Title"><input type="text" required placeholder="e.g. Udaipur City of Lakes" value={form.title} onChange={(e) => setF("title", e.target.value)} className={inp} /></Field>
                        <Field label="State in India"><input type="text" required placeholder="e.g. Rajasthan" value={form.state} onChange={(e) => setF("state", e.target.value)} className={inp} /></Field>
                        <Field label="Category">
                          <select value={form.category} onChange={(e) => setF("category", e.target.value)} className={inp}>
                            {["Mountains", "Beaches", "Heritage", "Nature", "Spiritual"].map(c => <option key={c}>{c}</option>)}
                          </select>
                        </Field>
                        <Field label="Region">
                          <select value={form.region} onChange={(e) => setF("region", e.target.value)} className={inp}>
                            {["North India", "South India", "West India", "East India", "Central India"].map(c => <option key={c}>{c}</option>)}
                          </select>
                        </Field>
                        <Field label="Tagline"><input type="text" placeholder="Short catchy subtitle" value={form.tagline} onChange={(e) => setF("tagline", e.target.value)} className={inp} /></Field>
                        <Field label="Estimated Cost (INR)"><input type="number" value={form.estimatedCostINR} onChange={(e) => setF("estimatedCostINR", e.target.value)} className={inp} /></Field>
                        <Field label="Best Time"><input type="text" placeholder="e.g. October to March" value={form.bestTime} onChange={(e) => setF("bestTime", e.target.value)} className={inp} /></Field>
                        <Field label="Duration"><input type="text" placeholder="e.g. 5 Days" value={form.duration} onChange={(e) => setF("duration", e.target.value)} className={inp} /></Field>
                      </div>

                      <Field label="Cover Image URL or File Upload">
                        <div className="flex gap-4 items-center">
                          <input type="text" required placeholder="https://images.unsplash.com/..." value={form.image.startsWith("data:") ? "(uploaded file)" : form.image}
                            onChange={(e) => setF("image", e.target.value)} className={`flex-1 ${inp}`} />
                          <label className={`${btnS} px-4 py-3 rounded-2xl text-xs cursor-pointer flex items-center gap-2 whitespace-nowrap`}>
                            <Upload className="w-4 h-4" /> Upload
                            <input type="file" accept="image/*" onChange={(e) => { pickFiles(e.target.files, 16 / 9, f => setF("image", f.url)); e.target.value = ""; }} className="hidden" />
                          </label>
                        </div>
                      </Field>

                      <Field label="Trip Gallery (Multiple Photos / Videos)">
                        <div className="flex flex-wrap gap-3 items-center mb-3">
                          <input type="url" placeholder="Photo or video (.mp4) URL" value={newGalleryUrl} onChange={(e) => setNewGalleryUrl(e.target.value)} className={`flex-1 min-w-[200px] ${inp}`} />
                          <button type="button" onClick={addGalleryUrl} className={`${btnS} px-4 py-3 rounded-2xl text-xs`}>+ Add URL</button>
                          <label className={`${btnP} px-4 py-3 rounded-2xl text-xs cursor-pointer flex items-center gap-2 whitespace-nowrap`}>
                            <Upload className="w-4 h-4" /> Upload Multiple
                            <input type="file" accept="image/*,video/*" multiple onChange={handleGalleryFiles} className="hidden" />
                          </label>
                        </div>
                        {newGallery.length > 0 && (
                          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                            {newGallery.map((url, i) => (
                              <div key={i} className="relative">
                                <MediaView url={url} className="w-full h-24 object-cover rounded-xl border border-slate-800" />
                                <button type="button" onClick={() => removeGalleryItem(i)} className="absolute top-1 right-1 bg-rose-500 text-white rounded-full p-1"><X className="w-3 h-3" /></button>
                              </div>
                            ))}
                          </div>
                        )}
                      </Field>

                      <Field label="Description"><textarea rows="4" placeholder="Comprehensive destination overview..." value={form.description} onChange={(e) => setF("description", e.target.value)} className={inp}></textarea></Field>
                      <Field label="Highlights (Comma separated)"><input type="text" placeholder="e.g. City Palace, Lake Pichola Boat Ride, Monsoon Palace" value={form.highlights} onChange={(e) => setF("highlights", e.target.value)} className={inp} /></Field>

                      <div className="flex gap-4">
                        <button type="submit" className={`flex-1 ${btnP} py-4 rounded-2xl`}>{editingDestId ? "Update Destination" : "Save New Destination"}</button>
                        <button type="button" onClick={() => { resetDestForm(); setAdminTab("destinations"); }} className={`${btnS} px-6 py-4 rounded-2xl text-sm`}>Cancel</button>
                      </div>
                    </form>
                  </div>
                )}

                {/* Diaries list */}
                {adminTab === "diaries" && (
                  <div className={`${card} p-6 sm:p-8 space-y-6`}>
                    <div className="flex justify-between items-center">
                      <h3 className="text-xl font-bold text-white">Manage Travel Diaries ({diaries.length})</h3>
                      <button onClick={() => setAdminTab("addDiary")} className={`${btnP} px-4 py-2 rounded-xl text-xs flex items-center gap-2`}><Plus className="w-4 h-4" /> Add Travel Diary</button>
                    </div>
                    <div className="divide-y divide-slate-800">
                      {diaries.map(d => (
                        <div key={d.id} className="py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                          <div><h4 className="font-bold text-white">{d.title}</h4><p className="text-xs text-amber-400">{d.state} • By {d.author} • {d.date}</p></div>
                          <button onClick={() => handleDeleteDiary(d.id)} className={`${btnD} px-3 py-1.5 rounded-xl text-xs flex items-center gap-1`}><Trash2 className="w-3.5 h-3.5" /> Delete Entry</button>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {/* Add diary */}
                {adminTab === "addDiary" && (
                  <div className={`${card} p-6 sm:p-10 space-y-6`}>
                    <h3 className="text-xl font-bold text-white border-b border-slate-800 pb-4">Create New Travel Diary Entry (Admin Only)</h3>
                    <form onSubmit={handleAddDiary} className="space-y-6">
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                        <Field label="Author Name"><input type="text" value={dForm.author} onChange={(e) => setD("author", e.target.value)} className={inp} /></Field>
                        <Field label="Designation / Subtitle"><input type="text" value={dForm.designation} onChange={(e) => setD("designation", e.target.value)} className={inp} /></Field>
                        <Field label="Diary Title"><input type="text" required placeholder="e.g. Magical 5 Days in Leh Ladakh" value={dForm.title} onChange={(e) => setD("title", e.target.value)} className={inp} /></Field>
                        <Field label="State / Location"><input type="text" required placeholder="e.g. Ladakh" value={dForm.state} onChange={(e) => setD("state", e.target.value)} className={inp} /></Field>
                      </div>
                      <Field label="Image URL or File Upload">
                        <div className="flex gap-4 items-center">
                          <input type="text" placeholder="https://images.unsplash.com/..." value={dForm.image.startsWith("data:") ? "(uploaded file)" : dForm.image} onChange={(e) => setD("image", e.target.value)} className={`flex-1 ${inp}`} />
                          <label className={`${btnS} px-4 py-3 rounded-2xl text-xs cursor-pointer flex items-center gap-2 whitespace-nowrap`}>
                            <Upload className="w-4 h-4" /> Upload
                            <input type="file" accept="image/*" onChange={(e) => { pickFiles(e.target.files, 16 / 9, f => setD("image", f.url)); e.target.value = ""; }} className="hidden" />
                          </label>
                        </div>
                      </Field>
                      <Field label="Diary Content / Experience"><textarea required rows="5" placeholder="Write about your travel experience, memories, and highlights..." value={dForm.content} onChange={(e) => setD("content", e.target.value)} className={inp}></textarea></Field>
                      <div className="flex gap-4">
                        <button type="submit" className={`flex-1 ${btnP} py-4 rounded-2xl`}>Publish Diary Entry</button>
                        <button type="button" onClick={() => setAdminTab("diaries")} className={`${btnS} px-6 py-4 rounded-2xl text-sm`}>Cancel</button>
                      </div>
                    </form>
                  </div>
                )}

                {/* Hero slides admin */}
                {adminTab === "slides" && (
                  <div className="space-y-8">
                    <div className={`${card} p-6 sm:p-8 space-y-6`}>
                      <h3 className="text-xl font-bold text-white border-b border-slate-800 pb-4">{editingSlideId ? "Edit Slide" : "Add New Slide"}</h3>
                      <form onSubmit={saveSlide} className="space-y-6">
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                          <Field label="Slide Title"><input type="text" required placeholder="e.g. Taj Mahal, Agra" value={slideForm.title} onChange={(e) => setSlideForm({ ...slideForm, title: e.target.value })} className={inp} /></Field>
                          <Field label="Tag"><input type="text" placeholder="e.g. North India • Wonder of the World" value={slideForm.tag} onChange={(e) => setSlideForm({ ...slideForm, tag: e.target.value })} className={inp} /></Field>
                        </div>
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                          <Field label="Location (other place)"><input type="text" placeholder="e.g. Agra, Uttar Pradesh" value={slideForm.location} onChange={(e) => setSlideForm({ ...slideForm, location: e.target.value })} className={inp} /></Field>
                          <Field label="Link to Destination (optional)">
                            <select value={slideForm.destId} onChange={(e) => setSlideForm({ ...slideForm, destId: e.target.value })} className={inp}>
                              <option value="">— No link —</option>
                              {destinations.map(d => <option key={d.id} value={d.id}>{d.title} ({d.state})</option>)}
                            </select>
                          </Field>
                        </div>
                        <Field label="Subtitle"><input type="text" placeholder="Short line under the title" value={slideForm.subtitle} onChange={(e) => setSlideForm({ ...slideForm, subtitle: e.target.value })} className={inp} /></Field>
                        <Field label="Slide Image URL or File Upload">
                          <div className="flex gap-4 items-center">
                            <input type="text" placeholder="https://images.unsplash.com/..." value={slideForm.image.startsWith("data:") ? "(uploaded file)" : slideForm.image}
                              onChange={(e) => setSlideForm({ ...slideForm, image: e.target.value })} className={`flex-1 ${inp}`} />
                            <label className={`${btnS} px-4 py-3 rounded-2xl text-xs cursor-pointer flex items-center gap-2 whitespace-nowrap`}>
                              <Upload className="w-4 h-4" /> Upload
                              <input type="file" accept="image/*" onChange={(e) => { pickFiles(e.target.files, 16 / 9, f => setSlideForm(sf => ({ ...sf, image: f.url }))); e.target.value = ""; }} className="hidden" />
                            </label>
                          </div>
                        </Field>
                        {slideForm.image && <img src={slideForm.image} alt="Preview" className="w-full h-48 object-cover rounded-2xl border border-slate-800" />}
                        <div className="flex gap-4">
                          <button type="submit" className={`flex-1 ${btnP} py-3.5 rounded-2xl`}>{editingSlideId ? "Update Slide" : "Add Slide"}</button>
                          {editingSlideId && <button type="button" onClick={() => { setEditingSlideId(null); setSlideForm(EMPTY_SLIDE); }} className={`${btnS} px-6 py-3.5 rounded-2xl text-sm`}>Cancel</button>}
                        </div>
                      </form>
                    </div>

                    <div className={`${card} p-6 sm:p-8 space-y-6`}>
                      <div className="flex justify-between items-center">
                        <h3 className="text-xl font-bold text-white">All Hero Slides ({heroSlides.length})</h3>
                        <button onClick={resetSlides} className={`${btnS} px-4 py-2 rounded-xl text-xs`}>Reset to Default</button>
                      </div>
                      <div className="divide-y divide-slate-800">
                        {heroSlides.map((sl, i) => (
                          <div key={sl.id} className="py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                            <div className="flex items-center space-x-4">
                              <span className="text-slate-500 font-bold w-5">{i + 1}</span>
                              <img src={sl.image} alt={sl.title} className="w-28 h-16 rounded-xl object-cover border border-slate-800" />
                              <div><h4 className="font-bold text-white">{sl.title}</h4><p className="text-xs text-amber-400">{sl.tag}</p>{sl.location && <p className="text-xs text-slate-400 flex items-center gap-1 mt-0.5"><MapPin className="w-3 h-3" /> {sl.location}</p>}</div>
                            </div>
                            <div className="flex items-center gap-2">
                              <button disabled={i === 0} onClick={() => moveSlide(i, -1)} className={`${btnS} px-2.5 py-1.5 rounded-xl text-xs disabled:opacity-30`}>↑</button>
                              <button disabled={i === heroSlides.length - 1} onClick={() => moveSlide(i, 1)} className={`${btnS} px-2.5 py-1.5 rounded-xl text-xs disabled:opacity-30`}>↓</button>
                              <button onClick={() => startEditSlide(sl)} className={`${btnS} px-3 py-1.5 rounded-xl text-xs flex items-center gap-1`}><Edit className="w-3.5 h-3.5" /> Edit / Change Image</button>
                              <button onClick={() => deleteSlide(sl.id)} className={`${btnD} px-3 py-1.5 rounded-xl text-xs flex items-center gap-1`}><Trash2 className="w-3.5 h-3.5" /> Delete</button>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                )}

                {/* Media gallery admin */}
                {adminTab === "media" && (
                  <div className="space-y-8">
                    <div className={`${card} p-6 sm:p-8 space-y-6`}>
                      <h3 className="text-xl font-bold text-white">Add Photos & Videos</h3>
                      <div className="flex flex-wrap gap-3 items-center">
                        <input type="text" placeholder="State / Location (applies to all)" value={queueState} onChange={(e) => setQueueState(e.target.value)} className={`flex-1 min-w-[160px] ${inp}`} />
                        <input type="url" placeholder="Photo / video URL" value={mediaUrlInput} onChange={(e) => setMediaUrlInput(e.target.value)} className={`flex-1 min-w-[200px] ${inp}`} />
                        <button onClick={addMediaUrlToQueue} className={`${btnS} px-4 py-3 rounded-2xl text-xs`}>+ Add URL</button>
                        <label className={`${btnP} px-4 py-3 rounded-2xl text-xs cursor-pointer flex items-center gap-2 whitespace-nowrap`}>
                          <Upload className="w-4 h-4" /> Upload Multiple
                          <input type="file" accept="image/*,video/*" multiple onChange={handleMediaFiles} className="hidden" />
                        </label>
                      </div>
                      {mediaQueue.length > 0 && (
                        <>
                          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                            {mediaQueue.map(q => (
                              <div key={q.qid} className="bg-slate-950 border border-slate-800 rounded-2xl p-3 space-y-2 relative">
                                <MediaView url={q.url} className="w-full h-32 object-cover rounded-xl" />
                                <input type="text" placeholder="Title" value={q.title} onChange={(e) => setMediaQueue(mq => mq.map(i => i.qid === q.qid ? { ...i, title: e.target.value } : i))} className={sinp} />
                                <button onClick={() => setMediaQueue(mq => mq.filter(i => i.qid !== q.qid))} className="absolute top-5 right-5 bg-rose-500 text-white rounded-full p-1"><X className="w-3 h-3" /></button>
                              </div>
                            ))}
                          </div>
                          <button onClick={saveMediaQueue} className={`w-full ${btnP} py-3.5 rounded-2xl`}>Publish {mediaQueue.length} Item(s) to Gallery</button>
                        </>
                      )}
                    </div>

                    <div className={`${card} p-6 sm:p-8 space-y-6`}>
                      <h3 className="text-xl font-bold text-white">All Media ({mediaGallery.length})</h3>
                      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                        {mediaGallery.map(m => (
                          <div key={m.id} className="bg-slate-950 border border-slate-800 rounded-2xl p-4 space-y-3">
                            <MediaView url={mediaEditingId === m.id ? editUrl : m.url} className="w-full h-44 object-cover rounded-xl" />
                            {mediaEditingId === m.id ? (
                              <div className="space-y-2">
                                <input type="text" value={editTitle} onChange={(e) => setEditTitle(e.target.value)} placeholder="Title" className={sinp} />
                                <input type="text" value={editState} onChange={(e) => setEditState(e.target.value)} placeholder="State" className={sinp} />
                                <input type="text" value={editUrl.startsWith("data:") ? "(uploaded file)" : editUrl} onChange={(e) => setEditUrl(e.target.value)} placeholder="URL" className={sinp} />
                                <label className={`block ${btnS} px-3 py-2 rounded-lg text-xs cursor-pointer text-center`}>
                                  Replace with new file
                                  <input type="file" accept="image/*,video/*" onChange={handleReplaceMediaFile} className="hidden" />
                                </label>
                                <div className="flex gap-2">
                                  <button onClick={updateMedia} className="flex-1 bg-amber-500 text-slate-950 font-bold py-2 rounded-lg text-xs">Update</button>
                                  <button onClick={() => setMediaEditingId(null)} className="bg-slate-800 text-slate-300 px-3 py-2 rounded-lg text-xs">Cancel</button>
                                </div>
                              </div>
                            ) : (
                              <>
                                <div><h4 className="font-bold text-white text-sm">{m.title}</h4><p className="text-xs text-amber-400">{m.state} • {m.type === "video" ? "🎬 Video" : "🖼️ Photo"}</p></div>
                                <div className="flex gap-2">
                                  <button onClick={() => startEditMedia(m)} className={`${btnS} px-3 py-1.5 rounded-xl text-xs flex items-center gap-1`}><Edit className="w-3.5 h-3.5" /> Edit</button>
                                  <button onClick={() => deleteMedia(m.id)} className={`${btnD} px-3 py-1.5 rounded-xl text-xs flex items-center gap-1`}><Trash2 className="w-3.5 h-3.5" /> Delete</button>
                                </div>
                              </>
                            )}
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                )}

                {/* Inquiries */}
                {adminTab === "inquiries" && (
                  <div className={`${card} p-6 sm:p-8 space-y-6`}>
                    <h3 className="text-xl font-bold text-white">Contact Inquiries ({inquiries.length})</h3>
                    <div className="divide-y divide-slate-800">
                      {inquiries.map(q => (
                        <div key={q.id} className="py-5 space-y-3">
                          <div className="flex flex-wrap justify-between items-center gap-2">
                            <h4 className="font-bold text-white">{q.name} <span className="text-xs text-amber-400 font-normal">({q.email})</span></h4>
                            <div className="flex items-center gap-3">
                              <span className={`text-xs font-bold px-3 py-1 rounded-full border ${q.reply ? 'bg-emerald-500/10 text-emerald-400 border-emerald-500/20' : 'bg-amber-500/10 text-amber-400 border-amber-500/20'}`}>{q.reply ? `✓ Replied${q.seen ? ' • Seen' : ''}` : 'Pending'}</span>
                              <span className="text-xs text-slate-500">{q.date}</span>
                            </div>
                          </div>
                          <p className="text-slate-300 text-sm bg-slate-950 p-3.5 rounded-xl border border-slate-800">{q.message}</p>
                          <textarea rows="3" placeholder="Write your reply here..." value={replyDrafts[q.id] ?? q.reply ?? ""}
                            onChange={(e) => setReplyDrafts({ ...replyDrafts, [q.id]: e.target.value })} className={inp}></textarea>
                          <div className="flex flex-wrap gap-2">
                            <button onClick={() => sendReply(q.id, replyDrafts[q.id] ?? q.reply ?? "")} className={`${btnP} px-4 py-2 rounded-xl text-xs flex items-center gap-2`}><Send className="w-3.5 h-3.5" /> {q.reply ? "Update Reply" : "Save Reply"}</button>
                            <a href={`mailto:${q.email}?subject=${encodeURIComponent("Reply from Prishu's India Travel Diary")}&body=${encodeURIComponent(replyDrafts[q.id] ?? q.reply ?? "")}`}
                              className={`${btnS} px-4 py-2 rounded-xl text-xs flex items-center gap-2`}><Mail className="w-3.5 h-3.5" /> Open in Email App</a>
                            <button onClick={() => deleteInquiry(q.id)} className={`${btnD} px-4 py-2 rounded-xl text-xs flex items-center gap-1`}><Trash2 className="w-3.5 h-3.5" /> Delete</button>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            )}
          </div>
        )}
      </main>

      {/* ============================ FOOTER ============================ */}
      <footer className="relative mt-20 bg-slate-950 border-t border-slate-800 overflow-hidden">
        <div className="h-1 w-full bg-gradient-to-r from-amber-500 via-orange-500 to-rose-500"></div>
        <div className="absolute -top-24 -left-24 w-80 h-80 bg-amber-500/10 rounded-full blur-3xl pointer-events-none"></div>
        <div className="absolute -bottom-24 -right-24 w-80 h-80 bg-rose-500/10 rounded-full blur-3xl pointer-events-none"></div>

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-14 pb-8">
          {/* Newsletter strip */}
          {/* <div className="bg-gradient-to-r from-amber-500/15 via-orange-500/10 to-rose-500/15 border border-amber-500/20 rounded-3xl p-6 sm:p-8 flex flex-col lg:flex-row lg:items-center justify-between gap-6 mb-14">
            <div>
              <h3 className="text-2xl font-black text-white flex items-center gap-2"><Sparkles className="w-6 h-6 text-amber-400" /> Get Travel Stories in Your Inbox</h3>
              <p className="text-slate-400 text-sm mt-1">Hidden gems, itineraries and budget tips from across India. No spam, only wanderlust.</p>
            </div>
            <form onSubmit={handleSubscribe} className="flex flex-col sm:flex-row gap-3 lg:w-[460px]">
              <input type="email" required placeholder="Enter your email" value={newsEmail} onChange={(e) => setNewsEmail(e.target.value)}
                className="flex-1 bg-slate-950/80 border border-slate-700 rounded-2xl px-5 py-3.5 text-sm text-white placeholder-slate-500 focus:outline-none focus:border-amber-500" />
              <button type="submit" className={`${btnP} px-6 py-3.5 rounded-2xl text-sm flex items-center justify-center gap-2`}><Send className="w-4 h-4" /> Subscribe</button>
            </form>
            {subscribed && <p className="text-emerald-400 text-sm font-semibold flex items-center gap-2 lg:absolute lg:right-12 lg:bottom-[calc(100%-5.5rem)]"><CheckCircle className="w-4 h-4" /> Subscribed! 🎉</p>}
          </div> */}

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10">
            {/* Brand */}
            <div className="space-y-5">
              <div className="flex items-center space-x-3 cursor-pointer" onClick={() => goTab("explore")}>
                <div className="w-11 h-11 rounded-full bg-gradient-to-tr from-amber-500 via-orange-500 to-rose-500 flex items-center justify-center shadow-lg shadow-amber-500/30"><Compass className="w-6 h-6 text-slate-950" /></div>
                <span className="text-xl font-extrabold bg-gradient-to-r from-amber-400 via-orange-300 to-rose-400 bg-clip-text text-transparent leading-tight">Prishu's India<br />Travel Diary</span>
              </div>
              <p className="text-slate-400 text-sm leading-relaxed">Exploring every corner of Incredible India, one story at a time. From snowy Himalayan passes to sun-kissed beaches.</p>
              <div className="flex items-center gap-3">
                {[[Youtube, SOCIAL_LINKS.youtube, "YouTube"], [Instagram, SOCIAL_LINKS.instagram, "Instagram"], [Facebook, SOCIAL_LINKS.facebook, "Facebook"], [Twitter, SOCIAL_LINKS.twitter, "Twitter"]]
                  .filter(([, url]) => url).map(([Ic, url, name]) => (
                  <a key={name} href={url} target="_blank" rel="noopener noreferrer" aria-label={name}
                    className="w-10 h-10 rounded-full bg-slate-900 border border-slate-800 flex items-center justify-center text-slate-300 hover:text-slate-950 hover:bg-amber-500 hover:border-amber-500 hover:-translate-y-1 transition duration-300">
                    <Ic className="w-4 h-4" />
                  </a>
                ))}
              </div>
            </div>

            {/* Quick links */}
            <div>
              <h4 className="text-white font-bold text-lg mb-5 flex items-center gap-2"><span className="w-6 h-0.5 bg-amber-500 rounded"></span> Quick Links</h4>
              <ul className="space-y-3">
                {USER_TABS.map(({ id, label }) => (
                  <li key={id}>
                    <button onClick={() => goTab(id)} className="text-slate-400 hover:text-amber-400 text-sm flex items-center gap-2 group transition">
                      <ChevronRight className="w-4 h-4 text-amber-500 group-hover:translate-x-1 transition" /> {label}
                    </button>
                  </li>
                ))}
              </ul>
            </div>

            {/* Popular destinations */}
            <div>
              <h4 className="text-white font-bold text-lg mb-5 flex items-center gap-2"><span className="w-6 h-0.5 bg-amber-500 rounded"></span> Popular Destinations</h4>
              <ul className="space-y-3">
                {destinations.slice(0, 5).map(d => (
                  <li key={d.id}>
                    <button onClick={() => openDest(d)} className="text-slate-400 hover:text-amber-400 text-sm flex items-center gap-2 group transition text-left">
                      <MapPin className="w-4 h-4 text-amber-500 shrink-0" />
                      <span>{d.title} <span className="text-slate-600">• {d.state}</span></span>
                    </button>
                  </li>
                ))}
              </ul>
            </div>

            {/* Contact */}
            <div>
              <h4 className="text-white font-bold text-lg mb-5 flex items-center gap-2"><span className="w-6 h-0.5 bg-amber-500 rounded"></span> Get in Touch</h4>
              <ul className="space-y-4 text-sm text-slate-400">
                <li className="flex items-start gap-3"><MapPin className="w-5 h-5 text-amber-500 shrink-0" /> Chennai, Tamil Nadu, India</li>
                <li className="flex items-center gap-3"><Mail className="w-5 h-5 text-amber-500 shrink-0" /> hello@prishutravel.in</li>
                <li className="flex items-center gap-3"><Phone className="w-5 h-5 text-amber-500 shrink-0" /> +91 98765 43210</li>
              </ul>
              <button onClick={() => goTab("contact")} className={`mt-6 ${btnP} px-5 py-2.5 rounded-xl text-sm flex items-center gap-2`}><Send className="w-4 h-4" /> Plan My Trip</button>
            </div>
          </div>

          {/* Bottom bar */}
          <div className="mt-12 pt-6 border-t border-slate-800 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-500">
            <p>© {new Date().getFullYear()} Prishu's India Travel Diary. All rights reserved.</p>
            <p className="flex items-center gap-1.5">Made with <Heart className="w-3.5 h-3.5 text-rose-500 fill-rose-500" /> for Incredible India 🇮🇳</p>
            <button onClick={scrollTop} className="flex items-center gap-2 bg-slate-900 border border-slate-800 hover:bg-amber-500 hover:text-slate-950 hover:border-amber-500 text-slate-300 px-4 py-2 rounded-full font-semibold transition">
              <ArrowUp className="w-3.5 h-3.5" /> Back to top
            </button>
          </div>
        </div>
      </footer>

      {/* Upload progress */}
      {uploading > 0 && (
        <div className="fixed bottom-6 left-1/2 -translate-x-1/2 z-[80] bg-slate-900 border border-amber-500/40 text-amber-300 text-sm font-semibold px-5 py-3 rounded-full shadow-2xl flex items-center gap-3">
          <span className="w-4 h-4 border-2 border-amber-400 border-t-transparent rounded-full animate-spin"></span> Uploading {uploading} file{uploading > 1 ? "s" : ""}...
        </div>
      )}

      {/* Photo crop modal */}
      {cropQueue[0] && (
        <CropModal key={cropQueue[0].id} src={cropQueue[0].src} aspectInit={cropQueue[0].aspect} remaining={cropQueue.length}
          onDone={(out) => { cropQueue[0].onDone(out); setCropQueue(q => q.slice(1)); }}
          onSkip={() => { cropQueue[0].onDone(cropQueue[0].src); setCropQueue(q => q.slice(1)); }}
          onCancel={() => setCropQueue(q => q.slice(1))} />
      )}

      {/* Reply notification popup */}
      {activePortal === "user" && unseenReplies.length > 0 && (
        <div className="fixed inset-0 z-[60] bg-slate-950/80 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-slate-900 border border-amber-500/40 rounded-3xl p-6 sm:p-8 max-w-md w-full shadow-2xl shadow-amber-500/10 space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 rounded-full bg-amber-500/15 border border-amber-500/30 flex items-center justify-center text-2xl">🔔</div>
              <div>
                <h3 className="text-xl font-black text-white">You have a reply!</h3>
                <p className="text-xs text-slate-400">{unseenReplies.length} new repl{unseenReplies.length > 1 ? "ies" : "y"}</p>
              </div>
            </div>
            <div className="bg-slate-950 border border-slate-800 rounded-2xl p-4 space-y-2 max-h-60 overflow-y-auto">
              <p className="text-xs text-slate-500">Your question:</p>
              <p className="text-sm text-slate-300 line-clamp-2">{unseenReplies[0].message}</p>
              <p className="text-xs text-emerald-400 font-bold pt-2">Prishu's Reply:</p>
              <p className="text-sm text-white">{unseenReplies[0].reply}</p>
            </div>
            <div className="flex gap-3">
              <button onClick={() => { markRepliesSeen(); goTab("contact"); }} className={`flex-1 ${btnP} py-3 rounded-xl text-sm`}>View All Replies</button>
              <button onClick={markRepliesSeen} className={`${btnS} px-5 py-3 rounded-xl text-sm`}>Close</button>
            </div>
          </div>
        </div>
      )}

      {/* Lightbox */}
      {lightbox && (
        <div className="fixed inset-0 z-50 bg-slate-950/90 backdrop-blur-md flex items-center justify-center p-4" onClick={() => setLightbox(null)}>
          <button onClick={() => setLightbox(null)} className="absolute top-6 right-6 bg-slate-900 text-white p-3 rounded-full border border-slate-800 hover:bg-slate-800 transition"><X className="w-6 h-6" /></button>
          <div onClick={(e) => e.stopPropagation()}>
            <MediaView url={lightbox} className="max-w-full max-h-[85vh] object-contain rounded-2xl border border-slate-800 shadow-2xl" />
          </div>
        </div>
      )}
    </div>
  );
}