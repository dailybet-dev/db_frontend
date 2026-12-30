"use client";

import { useEffect, useMemo, useRef, useState } from 'react';
import { Activity, ArrowDown, ArrowUp, Award, ChevronDown, CircleHelp, Globe, Clock3, Dices, Flame, Gamepad2, Home, Menu, Search, ShieldCheck, Smartphone, Share2, Sparkles, MessageCircle, Link2, Facebook, Copy, Check, Ticket, Trophy, Wallet, X, Zap, UserRound, Moon, Sun } from 'lucide-react';

type Sport = 'Football' | 'Basketball' | 'eFootball' | 'Tennis';
type Match = { id: string; sport: Sport; league: string; region: string; start: string; live: boolean; home: string; away: string; odds: [string, string, string] };
type Pick = { key: string; matchId: string; selection: string; price: number; home: string; away: string; league: string; market?: string; previousPrice?: number; isCombo?: boolean; comboSelections?: string[] };

const matches: Match[] = [
  { id:'m1', sport:'Football', league:'Premier League', region:'ENGLAND', start:'17:30', live:true, home:'Arsenal', away:'Manchester City', odds:['2.15','3.40','3.05'] },
  { id:'m2', sport:'Football', league:'La Liga', region:'SPAIN', start:'20:00', live:false, home:'Real Madrid', away:'Barcelona', odds:['2.05','3.65','3.20'] },
  { id:'m3', sport:'Football', league:'Serie A', region:'ITALY', start:'19:45', live:false, home:'Inter Milan', away:'Juventus', odds:['1.95','3.20','3.85'] },
  { id:'m4', sport:'Football', league:'Premier League', region:'UGANDA', start:'16:00', live:false, home:'Vipers SC', away:'Kampala City', odds:['1.78','3.25','4.10'] },
  { id:'m5', sport:'Football', league:'Champions League', region:'EUROPE', start:'21:00', live:true, home:'Bayern Munich', away:'Paris Saint-Germain', odds:['2.30','3.55','2.75'] },
  { id:'m6', sport:'Basketball', league:'NBA', region:'UNITED STATES', start:'22:30', live:false, home:'Boston Celtics', away:'Miami Heat', odds:['1.72','—','2.08'] },
  { id:'m7', sport:'Tennis', league:'ATP Singles', region:'TOUR', start:'14:30', live:true, home:'A. Player', away:'B. Player', odds:['1.85','—','1.95'] },
  { id:'m8', sport:'eFootball', league:'eFootball Champions Cup', region:'GLOBAL', start:'15:15', live:true, home:'Team Alpha', away:'Team Omega', odds:['1.88','3.60','2.20'] },
  { id:'m9', sport:'eFootball', league:'eFootball International', region:'EUROPE', start:'16:00', live:false, home:'Pro United', away:'Digital FC', odds:['2.05','3.40','2.95'] },
];

const sports: Array<{name: 'Football' | 'Basketball' | 'eFootball' | 'Tennis' | 'Live' | 'Virtuals'; icon: string}> = [
  {name:'Football',icon:'⚽'},{name:'Live',icon:'●'},{name:'Basketball',icon:'🏀'},{name:'eFootball',icon:'🎮'},{name:'Tennis',icon:'🎾'},{name:'Virtuals',icon:'✦'}
];

function FlagBadge({ flag, icon }: { flag?: string; icon?: string }) {
  const codes: Record<string,string> = {'🇬🇧':'gb','🏴':'gb','🇪🇸':'es','🇮🇹':'it','🇺🇸':'us','🇹🇷':'tr','🇫🇷':'fr','🇩🇪':'de','🇦🇺':'au','🇺🇬':'ug','🇧🇷':'br','🇦🇷':'ar','🇯🇵':'jp','🇰🇷':'kr','🇵🇹':'pt','🇳🇱':'nl','🇿🇦':'za','🇰🇪':'ke','🇹🇿':'tz','🇳🇬':'ng','🇬🇭':'gh','🇨🇦':'ca'};
  const symbol = flag || icon || '🌐';
  return codes[symbol] ? <img src={`https://flagcdn.com/w40/${codes[symbol]}.png`} alt="" loading="lazy" className="h-5 w-6 object-contain" /> : <span>{symbol}</span>;
}

function Brand() {
  return <a href="#" aria-label="DailyBet home" className="flex shrink-0 items-center gap-2.5 no-underline">
    <img src="/images/dailybet-icon.svg" alt="" width="38" height="38" className="h-[38px] w-[38px] rounded-lg" />
    <span className="hidden flex-col leading-none sm:flex">
      <span className="text-[24px] font-black tracking-[-1.25px] text-white">daily<span className="text-[#6aa4ff]">Bet</span></span>
      <span className="mt-1 text-[8px] font-bold tracking-[2px] text-blue-100/70">YOUR GAME. YOUR CALL.</span>
    </span>
  </a>;
}

export default function Sportsbook() {
  const [pageMode, setPageMode] = useState<'home'|'football'|'casino'|'virtuals'|'outrights'>('home');
  const [casinoCategory, setCasinoCategory] = useState('All games');
  const [virtualTab, setVirtualTab] = useState<'upcoming'|'live'|'results'>('upcoming');
  const [virtualMarket, setVirtualMarket] = useState('1X2');
  const [virtualLeague, setVirtualLeague] = useState('All Leagues');
  const [outrightSport, setOutrightSport] = useState('Football');
  const [outrightSearch, setOutrightSearch] = useState('');
  const [outrightExpanded, setOutrightExpanded] = useState('UEFA Europa League');
  const [homeTab, setHomeTab] = useState<'featured'|'upcoming'|'live'|'outrights'>('featured');
  const [showEarlyPayout, setShowEarlyPayout] = useState(false);
  const [sport, setSport] = useState<string>('Football');
  const [selectedLeague, setSelectedLeague] = useState('');
  const [selectedCountry, setSelectedCountry] = useState('');
  const [openSections, setOpenSections] = useState({leagues:true,popular:true,other:true,football:true,live:true,eFootball:true,Basketball:true,Tennis:true});
  const mainRef = useRef<HTMLElement | null>(null);
  const [filter, setFilter] = useState<'all'|'live'|'upcoming'>('all');
  const [query, setQuery] = useState('');
  const [picks, setPicks] = useState<Pick[]>([]);
  const [stake, setStake] = useState('1.00');
  const [slipOpen, setSlipOpen] = useState(false);
  const [notice, setNotice] = useState('');
  const [mobileMenu, setMobileMenu] = useState(false);
  const [bookingCode, setBookingCode] = useState('');
  const [authMode, setAuthMode] = useState<'login'|'join'|null>(null);
  const [shareModalOpen, setShareModalOpen] = useState(false);
  const [bookingCodeCopied, setBookingCodeCopied] = useState(false);
  const [showBackToTop, setShowBackToTop] = useState(false);
  const [accountDrawerOpen, setAccountDrawerOpen] = useState(false);
  const [mobileSearchOpen, setMobileSearchOpen] = useState(false);
  const [darkTheme, setDarkTheme] = useState(false);

  const slipBookingCode = useMemo(() => {
    if (picks.length === 0) return '';
    const source = picks.map(p => `${p.matchId}:${p.selection}:${p.price}`).join('|');
    let hash = 0;
    for (let i = 0; i < source.length; i++) hash = ((hash << 5) - hash + source.charCodeAt(i)) | 0;
    return Math.abs(hash).toString(36).toUpperCase().padStart(7, '0').slice(-7);
  }, [picks]);

  useEffect(() => {
    const savedTheme = window.localStorage.getItem('dailybet-theme');
    const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
    setDarkTheme(savedTheme ? savedTheme === 'dark' : prefersDark);
  }, []);

  useEffect(() => {
    document.documentElement.classList.toggle('dailybet-dark', darkTheme);
    window.localStorage.setItem('dailybet-theme', darkTheme ? 'dark' : 'light');
  }, [darkTheme]);

  useEffect(() => {
    const updateScrollState = () => setShowBackToTop(
      window.scrollY > 260 || (mainRef.current?.scrollTop ?? 0) > 260
    );
    window.addEventListener('scroll', updateScrollState, { passive: true });
    const main = mainRef.current;
    main?.addEventListener('scroll', updateScrollState, { passive: true });
    updateScrollState();
    return () => {
      window.removeEventListener('scroll', updateScrollState);
      main?.removeEventListener('scroll', updateScrollState);
    };
  }, []);

  function shareSlipBookingCode() {
    if (!slipBookingCode) return;
    setBookingCodeCopied(false);
    setShareModalOpen(true);
  }

  async function copyBookingCode() {
    if (!slipBookingCode) return;
    try {
      await navigator.clipboard.writeText(slipBookingCode);
      setBookingCodeCopied(true);
    } catch {
      setNotice('Unable to copy the booking code on this device.');
    }
  }

  function loadBetslip() {
    const entered = bookingCode.trim().toUpperCase();
    if (!entered) {
      setNotice('Enter a booking code to load a betslip.');
    } else if (entered === slipBookingCode) {
      setSlipOpen(true);
      setNotice('Your current demo betslip has been opened.');
    } else {
      setNotice('Booking-code lookup across devices will be available when the sportsbook backend is connected.');
    }
  }

  const shown = useMemo(() => matches.filter(m => {
    const search = (m.home+' '+m.away+' '+m.league+' '+m.region).toLowerCase().includes(query.toLowerCase());
    return search && (!selectedLeague || m.league===selectedLeague) && (!selectedCountry || m.region===selectedCountry) && (sport==='All' || sport===m.sport || (sport==='Live' && m.live)) && (filter==='all' || (filter==='live' && m.live) || (filter==='upcoming' && !m.live));
  }), [sport, filter, query, selectedLeague, selectedCountry]);
  const combined = picks.reduce((acc,p) => acc*p.price, 1);
  const stakeValue = Math.max(1, Number(stake) || 1);
  const payout = stakeValue*combined;
  const potentialWinnings = Math.max(0, payout - stakeValue);
  const winBonus = picks.length >= 5 ? 125 : picks.length === 4 ? 100 : picks.length === 3 ? 50 : picks.length === 2 ? 25 : 0;
  const winBonusAmount = Math.round((potentialWinnings * winBonus / 100 + Number.EPSILON) * 100) / 100;
  const sportCatalog = sport === 'Basketball' ? {
    leagues:[{name:'NBA',icon:'🇺🇸'},{name:'EuroLeague',icon:'🇪🇺'},{name:'WNBA',icon:'🇺🇸'},{name:'NCAA',icon:'🇺🇸'}],
    popular:[{name:'United States',region:'UNITED STATES',flag:'🇺🇸'},{name:'Spain',region:'SPAIN',flag:'🇪🇸'},{name:'Turkey',region:'TURKEY',flag:'🇹🇷'}],
    other:[{name:'France',region:'FRANCE',flag:'🇫🇷'},{name:'Italy',region:'ITALY',flag:'🇮🇹'},{name:'Germany',region:'GERMANY',flag:'🇩🇪'},{name:'Australia',region:'AUSTRALIA',flag:'🇦🇺'},{name:'Canada',region:'CANADA',flag:'🇨🇦'},{name:'Uganda',region:'UGANDA',flag:'🇺🇬'}]
  } : sport === 'eFootball' ? {
    leagues:[{name:'eFootball Champions Cup',icon:'🎮'},{name:'eFootball International',icon:'🌐'},{name:'eFootball Pro League',icon:'🏆'}],
    popular:[{name:'Global',region:'GLOBAL',flag:'🌐'},{name:'Europe',region:'EUROPE',flag:'🇪🇺'},{name:'Brazil',region:'BRAZIL',flag:'🇧🇷'}],
    other:[{name:'Japan',region:'JAPAN',flag:'🇯🇵'},{name:'South Korea',region:'SOUTH KOREA',flag:'🇰🇷'},{name:'Argentina',region:'ARGENTINA',flag:'🇦🇷'},{name:'United States',region:'UNITED STATES',flag:'🇺🇸'}]
  } : sport === 'Tennis' ? {
    leagues:[{name:'ATP Singles',icon:'🎾'},{name:'WTA Singles',icon:'🎾'},{name:'Grand Slam',icon:'🏆'},{name:'Challenger Tour',icon:'🌍'}],
    popular:[{name:'France',region:'FRANCE',flag:'🇫🇷'},{name:'United Kingdom',region:'UNITED KINGDOM',flag:'🇬🇧'},{name:'United States',region:'UNITED STATES',flag:'🇺🇸'},{name:'Australia',region:'AUSTRALIA',flag:'🇦🇺'}],
    other:[{name:'Spain',region:'SPAIN',flag:'🇪🇸'},{name:'Italy',region:'ITALY',flag:'🇮🇹'},{name:'Germany',region:'GERMANY',flag:'🇩🇪'},{name:'Uganda',region:'UGANDA',flag:'🇺🇬'}]
  } : {
    leagues:[{name:'Premier League',icon:'🇬🇧'},{name:'La Liga',icon:'🇪🇸'},{name:'Serie A',icon:'🇮🇹'},{name:'Champions League',icon:'🇪🇺'},{name:'Bundesliga',icon:'🇩🇪'},{name:'Ligue 1',icon:'🇫🇷'}],
    popular:[{name:'England',region:'ENGLAND',flag:'🇬🇧'},{name:'Spain',region:'SPAIN',flag:'🇪🇸'},{name:'Italy',region:'ITALY',flag:'🇮🇹'},{name:'Uganda',region:'UGANDA',flag:'🇺🇬'},{name:'United States',region:'UNITED STATES',flag:'🇺🇸'}],
    other:[{name:'Germany',region:'GERMANY',flag:'🇩🇪'},{name:'France',region:'FRANCE',flag:'🇫🇷'},{name:'Portugal',region:'PORTUGAL',flag:'🇵🇹'},{name:'Netherlands',region:'NETHERLANDS',flag:'🇳🇱'},{name:'Brazil',region:'BRAZIL',flag:'🇧🇷'},{name:'Argentina',region:'ARGENTINA',flag:'🇦🇷'},{name:'Japan',region:'JAPAN',flag:'🇯🇵'},{name:'Australia',region:'AUSTRALIA',flag:'🇦🇺'},{name:'South Africa',region:'SOUTH AFRICA',flag:'🇿🇦'},{name:'Kenya',region:'KENYA',flag:'🇰🇪'},{name:'Tanzania',region:'TANZANIA',flag:'🇹🇿'},{name:'Nigeria',region:'NIGERIA',flag:'🇳🇬'},{name:'Ghana',region:'GHANA',flag:'🇬🇭'}]
  };
  const leagueCount = (name: string) => matches.filter(m=>m.sport===sport && m.league===name).length;
  const countryCount = (region: string) => matches.filter(m=>m.sport===sport && m.region===region).length;
  const bonusPicks = picks.map(p => `${p.home} vs ${p.away} · ${p.selection} @ ${p.price.toFixed(2)}`);

  function togglePick(match: Match, label: string, value: string) {
    const key = match.id+'-'+label;
    setPicks(old => old.some(p=>p.key===key) ? old.filter(p=>p.key!==key) : [...old.filter(p=>p.matchId!==match.id), {key,matchId:match.id,selection:label,price:Number(value),home:match.home,away:match.away,league:match.region+' · '+match.league,market:'1X2 | Full Time'}]);
  }
  function chooseSport(name: string) {
    setAuthMode(null);
    setPageMode('football');
    setSport(name); setFilter('all'); setSelectedLeague(''); setSelectedCountry(''); setMobileMenu(false);
  }
  function chooseLeague(name: string) {
    setAuthMode(null);
    setPageMode('football');
    setSelectedLeague(name); setSelectedCountry(''); setSport('All'); setFilter('all'); setMobileMenu(false);
  }
  function chooseCountry(region: string) {
    setAuthMode(null);
    setPageMode('football');
    setSelectedCountry(region); setSelectedLeague(''); setSport('All'); setFilter('all'); setMobileMenu(false);
  }

  const slip = <section className="betslip-card overflow-hidden rounded-xl border border-slate-200 bg-white text-slate-900 shadow-lg">
    <div className="flex items-center justify-between border-b border-slate-200 px-3 py-3">
      <div className="flex items-center gap-2"><Ticket size={15}/><h2 className="text-xs font-extrabold">Betslip</h2></div>
      {picks.length>0&&<button onClick={()=>setPicks([])} className="text-[10px] font-bold underline text-slate-500">Clear Betslip</button>}
      {slipOpen&&<button aria-label="Close bet slip" onClick={()=>setSlipOpen(false)} className="rounded-md p-1 text-slate-500"><X size={18}/></button>}
    </div>
    {picks.length===0?<div className="flex flex-col items-center px-5 py-9 text-center"><div className="mb-3 grid h-14 w-14 place-items-center rounded-full border border-[#1769e0]/30 bg-[#1769e0]/15 text-[#79adff]"><Ticket size={27} strokeWidth={1.8}/></div><p className="text-sm font-extrabold">Betslip is empty</p><p className="mt-1.5 max-w-[210px] text-[10px] leading-4 text-slate-500">Select odds from a match to add your first pick.</p><div className="mt-4 flex w-full flex-col gap-2"><button onClick={()=>setNotice('How to bet: 1. Choose a sport and match. 2. Tap an odd to add it to your betslip. 3. Enter your stake to view potential winnings.')} className="w-full rounded-lg bg-[#1769e0] px-3 py-2.5 text-[10px] font-extrabold text-white transition hover:bg-[#2d7df0]">Learn How to Bet</button><button onClick={()=>{setSport('All');setSelectedLeague('');setSelectedCountry('');setFilter('all');setSlipOpen(false);mainRef.current?.scrollTo({top:0,behavior:'smooth'});window.scrollTo({top:0,behavior:'smooth'});}} className="w-full rounded-lg border border-slate-200 bg-slate-50 px-3 py-2.5 text-[10px] font-extrabold text-slate-700 transition hover:bg-slate-100">Discover More Sports</button></div></div>:
    <div className="p-2.5">
      <div className="mb-2 flex items-center justify-between rounded-md bg-slate-100 px-2.5 py-2"><div><p className="text-[9px] font-bold text-slate-500">BOOKING CODE</p><p className="text-sm font-black tracking-wider">{slipBookingCode}</p></div><button onClick={shareSlipBookingCode} className="rounded-md bg-[#1769e0] px-2.5 py-1.5 text-[10px] font-extrabold"><Share2 size={12} className="mr-1 inline"/>Share</button></div>
      <div className="space-y-1.5">{picks.map(p=><div key={p.key} className="relative rounded-md border border-slate-200 bg-slate-50 px-2.5 py-2 pr-8"><button aria-label="Remove pick" onClick={()=>setPicks(old=>old.filter(x=>x.key!==p.key))} className="absolute right-2 top-2 text-slate-400 hover:text-slate-800"><X size={14}/></button><p className="text-[10px] font-bold leading-4">{p.home} - {p.away}</p><div className="mt-1 flex items-center justify-between gap-2"><div className="min-w-0 flex-1"><p className="text-[9px] font-semibold text-slate-600">{p.isCombo ? "Match Combo" : (p.market || "1X2 | Full Time") + " - " + p.selection}</p>{p.isCombo && p.comboSelections?.length ? <div className="mt-1 space-y-0.5">{p.comboSelections.map((part,i)=><p key={i} className="text-[9px] leading-4 text-slate-500">{part}</p>)}</div> : null}</div><div className="flex shrink-0 items-center gap-1.5 pr-1"><span className="text-[11px] font-black tabular-nums text-slate-900">{p.price.toFixed(2)}</span>{p.previousPrice != null && p.price < p.previousPrice ? <ArrowDown size={13} strokeWidth={3} className="text-red-600"/> : p.previousPrice != null && p.price > p.previousPrice ? <ArrowUp size={13} strokeWidth={3} className="text-green-600"/> : null}</div></div></div>)}</div>
      <label htmlFor="betslip-stake" className="mt-3 block text-[10px] font-bold text-slate-700">Stake (UGX)</label><input id="betslip-stake" type="number" min="1" step="1" value={stake} onChange={e=>setStake(e.target.value)} className="mt-1 w-full rounded-md border border-slate-200 bg-white px-3 py-2 text-xs text-slate-900 outline-none focus:border-[#1769e0]"/>
      <p className="mt-1 text-[9px] text-slate-500">Min Stake is UGX 1.00</p>
      <div className="mt-3 space-y-1 text-[10px]"><div className="flex justify-between"><span>Odds:</span><b>{combined.toFixed(2)}</b></div><div className="flex justify-between"><span>Potential Winnings:</span><b>UGX {potentialWinnings.toLocaleString('en-UG',{minimumFractionDigits:2,maximumFractionDigits:2})}</b></div><div className="flex justify-between"><span>Win Bonus:</span><b>UGX {winBonusAmount.toLocaleString("en-UG",{minimumFractionDigits:2,maximumFractionDigits:2})}</b></div><div className="flex justify-between text-xs font-black"><span>Payout:</span><b>UGX {(payout+winBonusAmount).toLocaleString('en-UG',{minimumFractionDigits:2,maximumFractionDigits:2})}</b></div></div>
      <div className="mt-3 rounded-md bg-[#126b7c] px-3 py-2 text-[10px] leading-4">Build your betslip by adding more selections. <b className="underline">Read more</b></div>
      <button onClick={()=>setAuthMode('login')} className="mt-3 w-full rounded-md bg-[#1769e0] px-3 py-3 text-xs font-extrabold text-white">Log In to Place Bet</button>
      <p className="mt-2 text-center text-[9px] text-slate-500">Don’t have an account? <button onClick={()=>setAuthMode('join')} className="font-bold underline text-slate-800">Join Now</button></p>
    </div>}
  </section>;

  return <div className="min-h-screen pb-40 md:pb-0">
    <header className="sticky top-0 z-30 bg-[#071b49] text-white shadow-md">
      <div className="mx-auto flex h-[62px] max-w-[1480px] items-center gap-4 px-3 sm:px-5 lg:gap-7">
        <button aria-label="Open menu" onClick={()=>setMobileMenu(v=>!v)} className="rounded-md p-1.5 text-white/80 hover:bg-white/10 lg:hidden"><Menu size={22}/></button>
        <Brand/>
        <div className="hidden max-w-[520px] flex-1 items-center rounded-full border border-white/15 bg-white/[.08] px-3 md:flex"><Search size={17} className="shrink-0 text-blue-100/70"/><input value={query} onChange={e=>setQuery(e.target.value)} placeholder="Search teams, leagues or matches…" className="w-full rounded-full bg-transparent px-3 py-2.5 text-sm text-white outline-none ring-0 focus:rounded-full focus:outline-none focus:ring-0 placeholder:text-blue-100/60"/></div>
        <div className="ml-auto flex shrink-0 items-center gap-1.5 sm:gap-2"><button onClick={()=>setMobileSearchOpen(v=>!v)} aria-label={mobileSearchOpen?'Close search':'Open search'} aria-expanded={mobileSearchOpen} className="grid h-9 w-9 shrink-0 place-items-center rounded-full border border-white/30 bg-white/10 text-white transition hover:bg-white/20 md:hidden"><Search size={18}/></button><button onClick={()=>setAuthMode('login')} className="rounded-full border border-white/25 bg-white/[.06] px-3 py-2 text-[11px] font-extrabold tracking-wide text-white shadow-sm transition hover:border-white/50 hover:bg-white/10 sm:px-4 sm:text-sm">Log in</button><button onClick={()=>setAuthMode('join')} className="rounded-full bg-gradient-to-r from-[#2d7df0] to-[#1769e0] px-3.5 py-2 text-[11px] font-black tracking-wide text-white shadow-[0_4px_12px_rgba(23,105,224,.35)] ring-1 ring-white/10 transition hover:brightness-110 sm:px-5 sm:text-sm">Join now <span className="ml-0.5 hidden xs:inline">↗</span></button><button onClick={()=>setAccountDrawerOpen(true)} aria-label="Open account options" title="Account" className="hidden h-9 w-9 shrink-0 place-items-center rounded-full border border-white/30 bg-white/10 text-white transition hover:bg-white/20 md:grid"><UserRound size={18}/></button></div>
      </div>
      {mobileSearchOpen&&<div className="border-t border-white/10 bg-[#091f50] px-3 py-2.5 md:hidden"><div className="flex items-center gap-2 rounded-lg border border-white/20 bg-white px-3 shadow-inner"><Search size={16} className="shrink-0 text-slate-400"/><input autoFocus value={query} onChange={e=>setQuery(e.target.value)} onKeyDown={e=>{if(e.key==='Escape')setMobileSearchOpen(false)}} placeholder="Search teams, leagues or matches…" className="min-w-0 flex-1 bg-transparent py-2.5 text-sm text-slate-900 outline-none placeholder:text-slate-400"/><button onClick={()=>{setQuery('');setMobileSearchOpen(false)}} aria-label="Close search" className="rounded-full p-1 text-slate-400 hover:bg-slate-100"><X size={16}/></button></div></div>}
      <nav aria-label="Main navigation" className="flex h-12 items-center gap-1 overflow-x-auto border-t border-white/10 bg-[#091f50] px-3 text-xs font-bold sm:gap-2 sm:px-6">
        <button aria-label="Home" title="Home" onClick={()=>{setPageMode('home');setAuthMode(null);setSport('Football');setFilter('all');setSelectedLeague('');setSelectedCountry('')}} className="flex h-9 w-10 shrink-0 items-center justify-center rounded-xl text-white transition hover:bg-white/10"><Home size={18}/></button>
        {[
          {label:'Football',icon:<Trophy size={15}/>,count:'24',click:()=>chooseSport('Football')},
          {label:'Live',icon:<Activity size={15}/>,count:'8',click:()=>{setAuthMode(null);setPageMode('football');setSport('All');setSelectedLeague('');setSelectedCountry('');setFilter('live');setMobileMenu(false)}},
          {label:'Casino',icon:<Dices size={15}/>,count:'',click:()=>{setAuthMode(null);setPageMode('casino');setMobileMenu(false)}},
          {label:'Virtuals',icon:<Gamepad2 size={15}/>,count:'',click:()=>{setAuthMode(null);setPageMode('virtuals');setVirtualTab('upcoming');setMobileMenu(false)}},
          {label:'Popular',icon:<Flame size={15}/>,count:'10',click:()=>{chooseSport('Football');setFilter('all')}},
          {label:'Outrights',icon:<Award size={15}/>,count:'',click:()=>{setAuthMode(null);setPageMode('outrights');setOutrightSport('Football');setMobileMenu(false)}}
        ].map(item=><button key={item.label} onClick={item.click} className="flex shrink-0 items-center gap-1.5 rounded-xl px-2.5 py-2 text-blue-50 transition hover:bg-white/10 sm:px-3"><span className="text-blue-200">{item.icon}</span><span>{item.label}</span>{item.count&&<span className="rounded-full bg-white/10 px-1.5 py-0.5 text-[9px] font-extrabold leading-none text-blue-100">{item.count}</span>}</button>)}
      </nav>
    </header>

    {accountDrawerOpen&&<div className="fixed inset-0 z-[75]" role="dialog" aria-modal="true" aria-label="Account options">
      <button aria-label="Close account drawer" onClick={()=>setAccountDrawerOpen(false)} className="absolute inset-0 h-full w-full bg-black/60 backdrop-blur-[2px]"/>
      <aside className={"absolute inset-x-0 bottom-0 top-0 flex h-[100dvh] w-full flex-col border-t shadow-2xl sm:inset-y-0 sm:left-auto sm:right-0 sm:bottom-auto sm:top-0 sm:h-full sm:w-[min(88vw,360px)] sm:border-l sm:border-t-0 "+(darkTheme?"border-white/10 bg-[#202629] text-white":"border-slate-200 bg-white text-slate-900")} style={{animation:'dailybet-account-mobile-up 300ms cubic-bezier(0.22,1,0.36,1) both'}}>
        <style>{'@keyframes dailybet-account-mobile-up { from { transform: translateY(100%); } to { transform: translateY(0); } } @media (min-width: 640px) { @keyframes dailybet-account-mobile-up { from { transform: translateX(100%); } to { transform: translateX(0); } } }'}</style>
        <div className={"flex shrink-0 items-center justify-between border-b px-5 py-5 pt-[max(20px,env(safe-area-inset-top))] "+(darkTheme?"border-white/10 bg-[#171c1e]":"border-slate-200 bg-slate-50")}><div className="flex items-center gap-3"><span className={"grid h-10 w-10 place-items-center rounded-full "+(darkTheme?"bg-[#1769e0]/20 text-[#79adff]":"bg-blue-50 text-[#1769e0]")}><UserRound size={20}/></span><div><h2 className="text-sm font-extrabold">Account</h2><p className={"mt-0.5 text-[10px] "+(darkTheme?"text-white/55":"text-slate-500")}>Welcome to DailyBet</p></div></div><button onClick={()=>setAccountDrawerOpen(false)} aria-label="Close drawer" className={"rounded-full p-2 transition "+(darkTheme?"bg-white/10 text-white/70 hover:bg-white/20":"bg-slate-200 text-slate-600 hover:bg-slate-300")}><X size={18}/></button></div>
        <div className="flex-1 space-y-2 p-4">
          <button onClick={()=>{setAccountDrawerOpen(false);setNotice('Deposits will be available when the secure wallet and payment provider are connected.')}} className={"flex w-full items-center gap-3 rounded-xl border px-4 py-3.5 text-left transition "+(darkTheme?"border-white/10 bg-[#2a3235] hover:bg-[#343e42]":"border-slate-200 bg-slate-50 text-slate-800 hover:bg-slate-100")}><Wallet size={19} className={darkTheme?"text-[#79adff]":"text-[#1769e0]"}/><span className="flex-1 text-xs font-bold">Deposit</span><ChevronDown size={15} className={darkTheme?"-rotate-90 text-white/40":"-rotate-90 text-slate-400"}/></button>
          <div className={"flex items-center justify-between rounded-xl border px-4 py-3.5 "+(darkTheme?"border-white/10 bg-[#2a3235]":"border-slate-200 bg-slate-50")}><div className="flex items-center gap-3">{darkTheme?<Moon size={19} className="text-[#79adff]"/>:<Sun size={19} className="text-amber-500"/>}<div><p className="text-xs font-bold">Dark theme</p><p className={"mt-0.5 text-[10px] "+(darkTheme?"text-white/50":"text-slate-500")}>{darkTheme?'Dark appearance enabled':'Switch to a darker appearance'}</p></div></div><button role="switch" aria-checked={darkTheme} aria-label="Toggle dark theme" onClick={()=>setDarkTheme(v=>!v)} className={"relative h-6 w-11 rounded-full transition "+(darkTheme?"bg-[#1769e0]":"bg-slate-300")}><span className={"absolute top-1 h-4 w-4 rounded-full bg-white shadow transition-all "+(darkTheme?"left-6":"left-1")}/></button></div>
          <button onClick={()=>{setAccountDrawerOpen(false);setNotice('Help and support information will be available soon.')}} className={"flex w-full items-center gap-3 rounded-xl border px-4 py-3.5 text-left transition "+(darkTheme?"border-white/10 bg-[#2a3235] hover:bg-[#343e42]":"border-slate-200 bg-slate-50 text-slate-800 hover:bg-slate-100")}><CircleHelp size={19} className={darkTheme?"text-[#79adff]":"text-[#1769e0]"}/><span className="flex-1 text-xs font-bold">Help & support</span><ChevronDown size={15} className={darkTheme?"-rotate-90 text-white/40":"-rotate-90 text-slate-400"}/></button>
        </div>
        <div className={"shrink-0 space-y-2 border-t p-4 pb-[max(16px,env(safe-area-inset-bottom))] "+(darkTheme?"border-white/10":"border-slate-200")}><button onClick={()=>{setAccountDrawerOpen(false);setAuthMode('join')}} className="w-full rounded-xl bg-[#1769e0] px-4 py-3.5 text-xs font-extrabold text-white shadow-lg shadow-blue-900/20">Join Now</button><button onClick={()=>{setAccountDrawerOpen(false);setAuthMode('login')}} className={"w-full rounded-xl border px-4 py-3.5 text-xs font-extrabold transition "+(darkTheme?"border-white/25 bg-white/[.06] text-white hover:bg-white/10":"border-slate-300 bg-white text-slate-700 hover:bg-slate-50")}>Log In</button></div>
      </aside>
    </div>}
    {mobileMenu && <div className="fixed inset-0 z-[70] lg:hidden" role="dialog" aria-modal="true" aria-label="Sports menu"><button aria-label="Close menu" onClick={()=>setMobileMenu(false)} className="absolute inset-0 h-full w-full bg-[#04112f]/65 backdrop-blur-[2px]"/><aside className="absolute inset-y-0 left-0 flex w-[min(88vw,360px)] flex-col overflow-hidden rounded-r-2xl border-r border-white/20 bg-[#f7f9fd] shadow-2xl"><div className="flex items-center justify-between bg-[#071b49] px-4 py-4 text-white"><div className="flex items-center gap-3"><img src="/images/dailybet-icon.svg" alt="" className="h-9 w-9 rounded-lg"/><div><p className="text-sm font-black">Sports menu</p><p className="mt-0.5 text-[10px] text-blue-100/70">Find your next match</p></div></div><button aria-label="Close menu" onClick={()=>setMobileMenu(false)} className="rounded-full bg-white/10 p-2 text-white transition hover:bg-white/20"><X size={19}/></button></div><div className="flex-1 overflow-y-auto p-3 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"><label className="mb-3 flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-3"><Search size={16} className="text-slate-400"/><input value={query} onChange={e=>setQuery(e.target.value)} placeholder="Search teams or leagues…" className="min-w-0 flex-1 bg-transparent py-3 text-sm text-slate-800 outline-none placeholder:text-slate-400"/></label><div className="mb-4 grid grid-cols-2 gap-2">{[{name:"Football",icon:"⚽"},{name:"Basketball",icon:"🏀"},{name:"eFootball",icon:"🎮"},{name:"Tennis",icon:"🎾"}].map(item=><button key={item.name} onClick={()=>chooseSport(item.name)} className={"flex min-h-[66px] flex-col items-center justify-center gap-1.5 rounded-xl border px-2 py-2 text-[11px] font-extrabold transition "+(sport===item.name?"border-[#1769e0] bg-blue-50 text-[#1769e0] shadow-sm":"border-slate-200 bg-white text-slate-600 hover:border-blue-200")}><span className="text-xl leading-none">{item.icon}</span>{item.name}</button>)}</div>{[{key:"leagues",title:"LEAGUES",icon:<Trophy size={14}/>,items:sportCatalog.leagues,type:"league"},{key:"popular",title:"POPULAR COUNTRIES",icon:<Flame size={14}/>,items:sportCatalog.popular,type:"country"},{key:"other",title:"OTHER COUNTRIES",icon:<Globe size={14}/>,items:sportCatalog.other,type:"country"}].map(section=><section key={section.key} className="mb-3 overflow-hidden rounded-xl border border-slate-200 bg-white"><button onClick={()=>setOpenSections(old=>({...old,[section.key]:!old[section.key as keyof typeof old]}))} aria-expanded={openSections[section.key as keyof typeof openSections]} className="flex w-full items-center justify-between bg-slate-50 px-3 py-3 text-left"><span className="flex items-center gap-2 text-[10px] font-black tracking-[1.2px] text-slate-600"><span className="text-[#1769e0]">{section.icon}</span>{section.title}</span><ChevronDown size={15} className={"text-slate-400 transition-transform "+(openSections[section.key as keyof typeof openSections]?"":"-rotate-90")}/></button>{openSections[section.key as keyof typeof openSections]&&<div className="space-y-0.5 p-1.5">{section.items.map((item:any)=>{const count=section.type==="league"?leagueCount(item.name):countryCount(item.region);const active=section.type==="league"?selectedLeague===item.name:selectedCountry===item.region;return <button key={item.name} onClick={()=>section.type==="league"?chooseLeague(item.name):chooseCountry(item.region)} className={"group flex w-full items-center gap-2 rounded-lg px-2 py-2 text-left transition "+(active?"bg-blue-50 text-[#1769e0]":"text-slate-600 hover:bg-slate-50")}><span className="grid h-8 w-8 shrink-0 place-items-center rounded-full border border-slate-100 bg-white text-base shadow-sm"><FlagBadge flag={item.flag||item.icon} icon={item.icon}/></span><span className="min-w-0 flex-1 truncate text-[11px] font-semibold">{item.name}</span><span className="min-w-[21px] rounded-full bg-slate-100 px-1.5 py-1 text-center text-[9px] font-extrabold tabular-nums text-slate-500">{count}</span><ChevronDown size={13} className="-rotate-90 text-slate-300 transition group-hover:text-[#1769e0]"/></button>})}</div>}</section>)}{(selectedLeague||selectedCountry)&&<button onClick={()=>{setSelectedLeague("");setSelectedCountry("");setSport("Football");setFilter("all");setMobileMenu(false)}} className="mb-3 w-full rounded-xl border border-blue-100 bg-blue-50 px-3 py-2.5 text-[11px] font-extrabold text-[#1769e0]">Clear selection</button>}<div className="rounded-xl border border-emerald-100 bg-emerald-50 p-3"><p className="text-[10px] font-extrabold text-emerald-800">Play responsibly</p><p className="mt-1 text-[10px] leading-4 text-emerald-800/70">Only bet what you can afford to lose.</p></div></div><div className="border-t border-slate-200 bg-white p-3"><button onClick={()=>{setMobileMenu(false);setNotice("Account and wallet features are not connected yet.")}} className="w-full rounded-xl bg-[#071b49] px-4 py-3 text-xs font-extrabold text-white">Account & wallet <span className="float-right">→</span></button></div></aside></div>}

    <div className="mx-auto grid max-w-[1480px] grid-cols-1 items-start gap-4 px-2.5 py-4 sm:px-4 lg:grid-cols-[205px_minmax(0,1fr)_300px] lg:gap-4 xl:grid-cols-[220px_minmax(0,1fr)_320px]">
      <aside className="hidden max-h-[calc(100vh-140px)] overflow-y-auto overscroll-contain touch-pan-y [scrollbar-width:thin] [&::-webkit-scrollbar]:w-1.5 [&::-webkit-scrollbar-thumb]:rounded-full [&::-webkit-scrollbar-thumb]:bg-slate-300 [&::-webkit-scrollbar-track]:bg-transparent rounded-2xl border border-slate-200/80 bg-white p-3 shadow-[0_8px_28px_rgba(7,27,73,.06)] lg:block">
        <div className="mb-4 grid grid-cols-2 gap-2">
          {[{name:'Football',icon:'⚽'},{name:'Basketball',icon:'🏀'},{name:'eFootball',icon:'🎮'},{name:'Tennis',icon:'🎾'}].map(item=><button key={item.name} onClick={()=>chooseSport(item.name)} className={'flex min-h-[66px] flex-col items-center justify-center gap-1.5 rounded-xl border px-2 py-2 text-[11px] font-extrabold transition '+(sport===item.name?'border-[#1769e0] bg-blue-50 text-[#1769e0] shadow-sm':'border-slate-100 bg-slate-50/80 text-slate-600 hover:border-blue-200 hover:bg-blue-50/60')}><span className="text-xl leading-none">{item.icon}</span>{item.name}</button>)}
        </div>
        {[
          {key:'leagues',title:'LEAGUES',icon:<Trophy size={14}/>,items:sportCatalog.leagues,type:'league'},
          {key:'popular',title:'POPULAR COUNTRIES',icon:<Flame size={14}/>,items:sportCatalog.popular,type:'country'},
          {key:'other',title:'OTHER COUNTRIES',icon:<Globe size={14}/>,items:sportCatalog.other,type:'country'}
        ].map(section=><section key={section.key} className="mb-3 overflow-hidden rounded-xl border border-slate-200/80 bg-white">
          <button onClick={()=>setOpenSections(old=>({...old,[section.key]:!old[section.key as keyof typeof old]}))} aria-expanded={openSections[section.key as keyof typeof openSections]} className="flex w-full items-center justify-between bg-slate-50/80 px-3 py-3 text-left"><span className="flex items-center gap-2 text-[10px] font-black tracking-[1.2px] text-slate-600"><span className="text-[#1769e0]">{section.icon}</span>{section.title}</span><ChevronDown size={15} className={'text-slate-400 transition-transform '+(openSections[section.key as keyof typeof openSections]?'':'-rotate-90')}/></button>
          {openSections[section.key as keyof typeof openSections]&&<div className="space-y-0.5 p-1.5">{section.items.map((item:any)=>{const count=section.type==='league'?leagueCount(item.name):countryCount(item.region);const active=section.type==='league'?selectedLeague===item.name:selectedCountry===item.region;return <button key={item.name} onClick={()=>section.type==='league'?chooseLeague(item.name):chooseCountry(item.region)} className={'group flex w-full items-center gap-2 rounded-lg px-2 py-2 text-left transition '+(active?'bg-blue-50 text-[#1769e0]':'text-slate-600 hover:bg-slate-50')}><span className="grid h-8 w-8 shrink-0 place-items-center rounded-full border border-slate-100 bg-white text-base shadow-sm"><FlagBadge flag={item.flag||item.icon} icon={item.icon}/></span><span className="min-w-0 flex-1 truncate text-[11px] font-semibold">{item.name}</span><span className="min-w-[21px] rounded-full bg-slate-100 px-1.5 py-1 text-center text-[9px] font-extrabold tabular-nums text-slate-500">{count}</span><ChevronDown size={13} className="-rotate-90 text-slate-300 transition group-hover:text-[#1769e0]"/></button>})}</div>}
        </section>)}
        {(selectedLeague||selectedCountry)&&<button onClick={()=>{setSelectedLeague('');setSelectedCountry('');setSport('Football');setFilter('all')}} className="mb-3 w-full rounded-xl border border-blue-100 bg-blue-50 px-3 py-2.5 text-[11px] font-extrabold text-[#1769e0] transition hover:bg-blue-100">Clear selection</button>}
        <div className="rounded-xl border border-emerald-100 bg-emerald-50/70 p-3"><p className="text-[10px] font-extrabold text-emerald-800">Play responsibly</p><p className="mt-1 text-[10px] leading-4 text-emerald-800/70">Only bet what you can afford to lose.</p></div>
      </aside>

      <main ref={mainRef} className="min-w-0 lg:max-h-[calc(100vh-140px)] lg:overflow-y-auto lg:overscroll-y-contain touch-pan-y [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
        {authMode ? <section className="mx-auto my-6 w-full max-w-[560px] overflow-hidden rounded-2xl border border-slate-200 bg-white text-slate-900 shadow-xl sm:my-10">
          <div className="flex items-center justify-between border-b border-slate-200 px-4 py-3">
            <div className="flex gap-2">
              <button onClick={()=>setAuthMode('login')} className={'rounded-full px-4 py-2 text-xs font-bold '+(authMode==='login'?'bg-blue-100 text-blue-800':'text-slate-500')}>Log In</button>
              <button onClick={()=>setAuthMode('join')} className={'rounded-full px-4 py-2 text-xs font-bold '+(authMode==='join'?'bg-blue-100 text-blue-800':'text-slate-500')}>Join Now</button>
            </div>
            <button onClick={()=>setAuthMode(null)} aria-label="Back to sportsbook" className="rounded p-1 text-slate-500 hover:bg-slate-100"><X size={19}/></button>
          </div>
          <form onSubmit={e=>{e.preventDefault();setAuthMode(null);setNotice(authMode==='login'?'Login service is not connected yet.':'Registration service is not connected yet.')}} className="space-y-3 p-4 sm:p-6">
            <h2 className="mb-1 text-lg font-extrabold">{authMode==='login'?'Log In to DailyBet':'Join DailyBet'}</h2>
            <p className="mb-4 text-xs text-slate-500">{authMode==='login'?'Welcome back. Enter your details to continue.':'Create your account to get started.'}</p>
            <label className="block text-xs font-semibold text-slate-700">Mobile Number<div className="mt-1 flex overflow-hidden rounded-lg border border-slate-300"><span className="flex items-center border-r border-slate-200 bg-slate-50 px-3 text-xs">🇺🇬　+256</span><input required inputMode="numeric" pattern="[0-9]{9}" placeholder="123456789" className="min-w-0 flex-1 bg-white px-3 py-2.5 text-sm text-slate-900 outline-none"/></div></label>
            <label className="block text-xs font-semibold text-slate-700">Password<input required minLength={4} type="password" placeholder="Password" className="mt-1 w-full rounded-lg border border-slate-300 bg-white px-3 py-2.5 text-sm text-slate-900 outline-none"/></label>
            {authMode==='login'?<><label className="flex items-center gap-2 text-xs text-slate-600"><input type="checkbox"/>Keep me logged in on this device</label><button type="button" onClick={()=>setNotice('Password recovery will be available when account services are connected.')} className="w-full text-center text-xs font-bold text-blue-700 underline">Forgot Password?</button></>:<>
              <label className="block text-xs font-semibold text-slate-700">First Name<input required className="mt-1 w-full rounded-lg border border-slate-300 bg-white px-3 py-2.5 text-sm text-slate-900 outline-none"/></label>
              <label className="block text-xs font-semibold text-slate-700">Last Name<input required className="mt-1 w-full rounded-lg border border-slate-300 bg-white px-3 py-2.5 text-sm text-slate-900 outline-none"/></label>
              <label className="block text-xs font-semibold text-slate-700">Location<select required defaultValue="" className="mt-1 w-full rounded-lg border border-slate-300 bg-white px-3 py-2.5 text-sm text-slate-900"><option value="" disabled>Select district</option>{['Kampala','Wakiso','Mukono','Jinja','Mbarara','Gulu','Lira','Mbale','Masaka','Arua','Fort Portal','Hoima','Other'].map(x=><option key={x}>{x}</option>)}</select></label>
              <label className="block text-xs font-semibold text-slate-700">Nationality<select className="mt-1 w-full rounded-lg border border-slate-300 bg-white px-3 py-2.5 text-sm text-slate-900"><option>Ugandan</option><option>Other</option></select></label>
              <label className="block text-xs font-semibold text-slate-700">National Identification Number<input className="mt-1 w-full rounded-lg border border-slate-300 bg-white px-3 py-2.5 text-sm text-slate-900 outline-none"/></label>
              <p className="text-[10px] leading-4 text-slate-500">Don’t know your NIN? Dial *216# with your Application ID to check, or contact NIRA for help.</p>
            </>}
            <button type="submit" className="w-full rounded-lg bg-[#1769e0] px-4 py-3 text-xs font-extrabold text-white">{authMode==='login'?'Log In':'Join Now'}</button>
            <div className="flex items-center gap-3 py-1 text-[10px] text-slate-400"><span className="h-px flex-1 bg-slate-200"/>or<span className="h-px flex-1 bg-slate-200"/></div>
            <p className="text-center text-xs text-slate-600">{authMode==='login'?'Don’t have an account?':'Already have an account?'} <button type="button" onClick={()=>setAuthMode(authMode==='login'?'join':'login')} className="font-bold text-blue-700 underline">{authMode==='login'?'Join Now':'Log In'}</button></p>
            {authMode==='join'&&<p className="text-center text-[10px] text-slate-500">By creating an account you accept the <u>Terms and Conditions</u>.</p>}
          </form>
        </section> : <>
        {pageMode==='outrights' ? <div className="dailybet-outrights space-y-3 pb-5">
          <section className="outrights-heading overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm">
            <div className="flex flex-wrap items-center justify-between gap-3 bg-gradient-to-r from-[#f4f8ff] via-white to-[#edf4ff] px-4 py-4 sm:px-5">
              <div className="flex items-center gap-3"><span className="grid h-11 w-11 place-items-center rounded-xl bg-blue-600 text-white shadow-md"><Award size={22}/></span><div><p className="text-[9px] font-black tracking-[1.8px] text-blue-600">DAILYBET SPORTSBOOK</p><h1 className="text-xl font-black text-slate-900 sm:text-2xl">Outright markets</h1><p className="mt-0.5 text-[10px] text-slate-500">Pick who will win the competition, not just the next match.</p></div></div>
              <span className="rounded-lg border border-blue-100 bg-blue-50 px-3 py-2 text-[10px] font-extrabold text-blue-800">SEASON WINNER MARKETS</span>
            </div>
            <div className="flex flex-wrap items-center gap-2 border-t border-slate-100 px-3 py-3 sm:px-4">
              {['Football','Basketball','Tennis','All sports'].map(item=><button key={item} onClick={()=>setOutrightSport(item)} className={'rounded-lg px-3 py-2 text-[10px] font-extrabold transition '+(outrightSport===item?'bg-[#1769e0] text-white':'bg-slate-100 text-slate-600 hover:bg-blue-50')}>{item}</button>)}
              <div className="ml-auto flex min-w-[180px] flex-1 items-center gap-2 rounded-lg border border-slate-200 bg-slate-50 px-3 py-2 sm:max-w-[260px]"><Search size={14} className="text-slate-400"/><input value={outrightSearch} onChange={e=>setOutrightSearch(e.target.value)} placeholder="Search competitions…" className="w-full bg-transparent text-[10px] text-slate-800 outline-none"/></div>
            </div>
          </section>
          <div className="grid grid-cols-1 gap-3 xl:grid-cols-[minmax(0,1fr)_270px]">
            <div className="space-y-3">
              {[
                {name:'UEFA Europa League',sport:'Football',region:'EUROPE',icon:'🏆'},
                {name:'UEFA Conference League',sport:'Football',region:'EUROPE',icon:'🏆'},
                {name:'English Premier League',sport:'Football',region:'ENGLAND',icon:'🏴'},
                {name:'Spanish La Liga',sport:'Football',region:'SPAIN',icon:'🇪🇸'},
                {name:'Italian Serie A',sport:'Football',region:'ITALY',icon:'🇮🇹'},
                {name:'Basketball competitions',sport:'Basketball',region:'INTERNATIONAL',icon:'🏀'},
                {name:'Tennis tournaments',sport:'Tennis',region:'INTERNATIONAL',icon:'🎾'}
              ].filter(league=>(outrightSport==='All sports'||league.sport===outrightSport)&&league.name.toLowerCase().includes(outrightSearch.toLowerCase())).map(league=><section key={league.name} className="outright-league overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm">
                <button onClick={()=>setOutrightExpanded(outrightExpanded===league.name?'':league.name)} className="flex w-full items-center justify-between gap-3 border-b border-slate-100 px-4 py-3 text-left hover:bg-slate-50"><span className="flex min-w-0 items-center gap-3"><span className="grid h-9 w-9 shrink-0 place-items-center rounded-lg bg-blue-50 text-lg">{league.icon}</span><span className="min-w-0"><span className="block truncate text-xs font-black text-slate-900">{league.name}</span><span className="mt-0.5 block text-[9px] font-bold uppercase tracking-wide text-slate-400">{league.region} · {league.sport}</span></span></span><span className="flex items-center gap-2 text-[10px] font-bold text-slate-500">To Win Outright <ChevronDown size={15} className={outrightExpanded===league.name?'rotate-180 transition-transform':'transition-transform'}/></span></button>
                {outrightExpanded===league.name&&<div className="p-3 sm:p-4"><div className="mb-2 flex items-center justify-between"><h2 className="text-[11px] font-black text-slate-800">To Win Outright</h2><span className="rounded-full bg-slate-100 px-2 py-1 text-[8px] font-black tracking-wide text-slate-500">ODDS VIA API</span></div>
                  <div className="grid grid-cols-[minmax(0,1fr)_76px] gap-2 rounded-lg bg-slate-50 px-3 py-2 text-[9px] font-bold uppercase tracking-wide text-slate-500"><span>Participant</span><span className="text-center">Odds</span></div>
                  {Array.from({length:4},(_,i)=><div key={i} className="grid grid-cols-[minmax(0,1fr)_76px] items-center gap-2 border-b border-slate-100 px-3 py-3 last:border-0"><span className="flex items-center gap-2"><span className="h-7 w-7 rounded-full bg-slate-100"/><span className="h-2 w-32 max-w-[65%] rounded bg-slate-100"/></span><span className="rounded-md border border-slate-200 bg-slate-50 px-2 py-2 text-center text-[10px] font-black text-slate-400">—</span></div>)}
                  <p className="mt-2 text-[9px] text-slate-400">Participants and prices will appear when the sportsbook outright feed is connected.</p>
                </div>}
              </section>)}
              {['Football','Basketball','Tennis','All sports'].includes(outrightSport)&&![{name:'UEFA Europa League',sport:'Football'},{name:'UEFA Conference League',sport:'Football'},{name:'English Premier League',sport:'Football'},{name:'Spanish La Liga',sport:'Football'},{name:'Italian Serie A',sport:'Football'},{name:'Basketball competitions',sport:'Basketball'},{name:'Tennis tournaments',sport:'Tennis'}].some(x=>(outrightSport==='All sports'||x.sport===outrightSport)&&x.name.toLowerCase().includes(outrightSearch.toLowerCase()))&&<div className="rounded-xl border border-dashed border-slate-300 bg-white px-4 py-10 text-center text-xs text-slate-500">No competitions match this search.</div>}
            </div>
            <aside className="outright-info h-fit rounded-xl border border-slate-200 bg-white p-4"><div className="flex items-center gap-2"><Trophy size={17} className="text-blue-600"/><h2 className="text-xs font-black text-slate-900">How outrights work</h2></div><p className="mt-2 text-[10px] leading-5 text-slate-500">An outright bet is a prediction about the final winner of a competition or tournament. Your selection stays open until the market is settled.</p><div className="mt-3 rounded-lg bg-blue-50 p-3 text-[9px] leading-4 text-blue-800"><b>Coming with the API</b><br/>Competition list, participants, market availability, prices and settlement status.</div><p className="mt-3 text-[9px] leading-4 text-slate-400">Odds shown here are intentionally blank until a verified sportsbook feed is connected. 18+ only. Play responsibly.</p></aside>
          </div>
        </div> : pageMode==='virtuals' ? <div className="dailybet-virtuals space-y-3 pb-5">
          <section className="virtuals-heading overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm">
            <div className="virtuals-heading__top flex flex-wrap items-center justify-between gap-3 px-4 py-4 sm:px-5">
              <div className="flex items-center gap-3"><span className="grid h-11 w-11 place-items-center rounded-xl bg-blue-600 text-white shadow-md"><Gamepad2 size={22}/></span><div><p className="text-[9px] font-black tracking-[2px] text-blue-600">DAILYBET VIRTUAL SPORTS</p><h1 className="text-xl font-black text-slate-900 sm:text-2xl">Virtuals</h1><p className="mt-0.5 text-[10px] text-slate-500">Fast-paced simulated sports. New rounds throughout the day.</p></div></div>
              <div className="flex items-center gap-2 rounded-lg border border-blue-100 bg-blue-50 px-3 py-2"><span className="relative flex h-2 w-2"><span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-60"/><span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-500"/></span><div><p className="text-[9px] font-black tracking-wide text-blue-900">NEXT MATCHDAY</p><p className="text-[11px] font-extrabold text-blue-700">Round schedule loading</p></div></div>
            </div>
            <div className="virtuals-statusbar grid grid-cols-3 border-t border-slate-200">
              <button onClick={()=>setVirtualTab('upcoming')} className={'px-2 py-3 text-center transition '+(virtualTab==='upcoming'?'virtuals-statusbar__active':'')}><span className="block text-[9px] font-black tracking-wider">UPCOMING</span><span className="mt-1 block text-[11px] font-bold opacity-75">Next rounds</span></button>
              <button onClick={()=>setVirtualTab('live')} className={'px-2 py-3 text-center transition '+(virtualTab==='live'?'virtuals-statusbar__active':'')}><span className="inline-flex items-center justify-center gap-1.5 text-[9px] font-black tracking-wider"><span className="h-1.5 w-1.5 rounded-full bg-rose-500"/> LIVE</span><span className="mt-1 block text-[11px] font-bold opacity-75">In progress</span></button>
              <button onClick={()=>setVirtualTab('results')} className={'px-2 py-3 text-center transition '+(virtualTab==='results'?'virtuals-statusbar__active':'')}><span className="block text-[9px] font-black tracking-wider">RESULTS</span><span className="mt-1 block text-[11px] font-bold opacity-75">Past rounds</span></button>
            </div>
          </section>

          <section className="virtuals-markets flex gap-1.5 overflow-x-auto rounded-xl border border-slate-200 bg-white p-2 shadow-sm [scrollbar-width:none]">
            {['1X2','O/U','BTTS','DC','HT/FT'].map(m=><button key={m} onClick={()=>setVirtualMarket(m)} className={'min-w-[66px] flex-1 rounded-lg px-3 py-2.5 text-[10px] font-black transition '+(virtualMarket===m?'bg-[#1769e0] text-white shadow-sm':'text-slate-600 hover:bg-slate-100')}>{m}</button>)}
          </section>

          <section className="rounded-xl border border-slate-200 bg-white p-3 shadow-sm sm:p-4">
            <div className="mb-3 flex items-center justify-between gap-2"><div><h2 className="text-sm font-black text-slate-900">Virtual football leagues</h2><p className="mt-0.5 text-[10px] text-slate-500">Choose a competition to view its fixtures</p></div><span className="rounded-full bg-blue-50 px-2.5 py-1 text-[9px] font-black text-blue-700">7 LEAGUES</span></div>
            <div className="flex gap-2 overflow-x-auto pb-1 [scrollbar-width:none]">
              {['All Leagues','English League','Spanish League','Italian League','German League','French League','Dutch League','Portuguese League'].map((league,i)=><button key={league} onClick={()=>setVirtualLeague(league)} className={'flex shrink-0 items-center gap-2 rounded-lg border px-3 py-2.5 text-[10px] font-extrabold transition '+(virtualLeague===league?'border-blue-600 bg-blue-600 text-white':'border-slate-200 bg-slate-50 text-slate-700 hover:border-blue-300 hover:bg-blue-50')}><span>{['🌐','🏴','🇪🇸','🇮🇹','🇩🇪','🇫🇷','🇳🇱','🇵🇹'][i]}</span>{league}</button>)}
            </div>
          </section>

          <section className="virtuals-round rounded-xl border border-slate-200 bg-white shadow-sm">
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-200 px-3 py-3 sm:px-4"><div><p className="text-[9px] font-black tracking-[1.7px] text-blue-600">{virtualTab==='upcoming'?'UPCOMING VIRTUAL FIXTURES':virtualTab==='live'?'LIVE VIRTUAL FIXTURES':'RECENT VIRTUAL RESULTS'}</p><h2 className="mt-0.5 text-sm font-black text-slate-900">{virtualLeague==='All Leagues'?'All Leagues':virtualLeague}</h2></div><div className="flex items-center gap-2"><span className="rounded-md bg-slate-100 px-2 py-1.5 text-[9px] font-bold text-slate-500">ROUND DATA</span><span className="text-[10px] font-extrabold text-slate-500">API PENDING</span></div></div>
            <div className="virtuals-round__sub flex items-center justify-between gap-2 px-3 py-2.5 sm:px-4"><span className="text-[10px] font-black text-slate-700">{virtualTab==='upcoming'?'NEXT MATCHDAY':virtualTab==='live'?'CURRENT MATCHDAY':'PREVIOUS MATCHDAYS'}</span><span className="text-[9px] font-semibold text-slate-500">{virtualTab==='upcoming'?'Fixtures will appear when the next round is published':virtualTab==='live'?'Live scores will update from the provider':'Final scores will be listed here'}</span></div>
            <div className="divide-y divide-slate-100">
              {(virtualLeague==='All Leagues'?['English League','Spanish League','Italian League','German League','French League','Dutch League','Portuguese League']:[virtualLeague]).map((league,i)=><div key={league} className="virtuals-league-group">
                <div className="flex items-center gap-2 bg-slate-50 px-3 py-2.5 sm:px-4"><span className="text-sm">{['🏴','🇪🇸','🇮🇹','🇩🇪','🇫🇷','🇳🇱','🇵🇹'][['English League','Spanish League','Italian League','German League','French League','Dutch League','Portuguese League'].indexOf(league)]}</span><span className="text-[10px] font-black text-slate-800">{league}</span><span className="ml-auto text-[9px] font-semibold text-slate-400">Fixtures loading</span></div>
                <div className="grid grid-cols-1 gap-2 p-3 sm:grid-cols-2 sm:p-4">
                  {[0,1].map(n=><article key={n} className="virtuals-fixture-placeholder rounded-lg border border-dashed border-slate-300 bg-slate-50/70 p-3">
                    <div className="flex items-center justify-between"><span className="rounded-full bg-white px-2 py-1 text-[8px] font-black tracking-wide text-slate-500">{virtualTab==='live'?'LIVE FEED PENDING':virtualTab==='results'?'RESULT PENDING':'UPCOMING ROUND'}</span><span className="text-[9px] font-bold text-slate-400">— : —</span></div>
                    <div className="my-3 flex items-center justify-center gap-3"><span className="min-w-0 flex-1 text-right text-[11px] font-extrabold text-slate-600">Home team</span><span className="rounded-md bg-white px-2 py-1 text-[9px] font-black text-slate-400">VS</span><span className="min-w-0 flex-1 text-[11px] font-extrabold text-slate-600">Away team</span></div>
                    <div className="grid grid-cols-3 gap-1.5">{(virtualMarket==='1X2'?['1','X','2']:virtualMarket==='O/U'?['OVER','UNDER','2.5']:virtualMarket==='BTTS'?['YES','NO','BTTS']:virtualMarket==='DC'?['1X','12','X2']:['1/1','X/1','2/2']).map(k=><div key={k} className="rounded-md border border-slate-200 bg-white px-1.5 py-2 text-center"><span className="block text-[8px] font-black text-slate-500">{k}</span><span className="mt-0.5 block text-[10px] font-extrabold text-slate-300">—</span></div>)}</div>
                  </article>)}
                </div>
              </div>)}
            </div>
            <div className="border-t border-slate-200 px-3 py-3 text-center text-[10px] font-semibold text-slate-400">Virtual fixtures, round countdowns, scores and odds will populate from the sportsbook API.</div>
          </section>
          <div className="flex items-start gap-2 rounded-lg border border-blue-100 bg-blue-50/70 p-3 text-[10px] leading-4 text-slate-500"><ShieldCheck size={15} className="mt-0.5 shrink-0 text-blue-600"/><p><b className="text-slate-700">Virtual sports preview.</b> League navigation, markets, matchday tabs and fixture layouts are in place. Teams, schedules, live status, results and prices are intentionally empty until the virtual sportsbook feed is connected. 18+ only. Play responsibly.</p></div>
        </div> : pageMode==='casino' ? <div className="dailybet-casino space-y-4 pb-5">
          <section className="casino-hero relative isolate min-h-[250px] overflow-hidden rounded-2xl px-5 py-7 text-white shadow-xl sm:min-h-[290px] sm:px-8 sm:py-9">
            <div className="casino-hero__orb casino-hero__orb--one"/>
            <div className="casino-hero__orb casino-hero__orb--two"/>
            <div className="casino-hero__spark casino-hero__spark--one">✦</div>
            <div className="casino-hero__spark casino-hero__spark--two">✧</div>
            <div className="relative z-10 max-w-[560px]">
              <span className="inline-flex items-center gap-2 rounded-full border border-amber-200/30 bg-black/20 px-3 py-1.5 text-[9px] font-black tracking-[2px] text-amber-100"><Sparkles size={12}/> DAILYBET CASINO</span>
              <h1 className="mt-4 text-3xl font-black leading-[1.05] tracking-[-1.2px] sm:text-5xl">A little thrill.<br/><span className="text-amber-300">A lot of play.</span></h1>
              <p className="mt-3 max-w-md text-xs leading-5 text-white/80 sm:text-sm">Discover slots, crash games, live tables and instant-win favourites — all in one place.</p>
              <div className="mt-5 flex flex-wrap gap-2">
                <button onClick={()=>setCasinoCategory('Popular')} className="rounded-lg bg-amber-300 px-4 py-2.5 text-xs font-black text-[#2a1641] shadow-lg transition hover:bg-amber-200">Explore popular games <ArrowDown size={14} className="ml-1 inline -rotate-90"/></button>
                <button onClick={()=>setCasinoCategory('All games')} className="rounded-lg border border-white/25 bg-white/10 px-4 py-2.5 text-xs font-extrabold text-white backdrop-blur-sm transition hover:bg-white/20">Browse categories</button>
              </div>
            </div>
            <div className="casino-hero__showcase" aria-hidden="true">
              <div className="casino-hero__coin casino-hero__coin--back">DB</div>
              <div className="casino-hero__coin casino-hero__coin--front">✦</div>
              <div className="casino-hero__card"><span>DAILYBET</span><strong>JACKPOT</strong><i>★　★　★</i></div>
            </div>
            <div className="absolute bottom-4 right-5 z-10 hidden text-right text-[9px] font-bold tracking-[1.5px] text-white/45 sm:block">YOUR NEXT FAVOURITE STARTS HERE</div>
          </section>

          <nav aria-label="Casino categories" className="casino-category-nav flex gap-2 overflow-x-auto rounded-xl border border-slate-200 bg-white p-2 shadow-sm [scrollbar-width:none]">
            {[
              {name:'All games',icon:<Gamepad2 size={15}/>},{name:'Popular',icon:<Flame size={15}/>},{name:'Originals',icon:<Sparkles size={15}/>},{name:'Hot',icon:<Zap size={15}/>},{name:'New',icon:<Award size={15}/>},{name:'Slots',icon:<Dices size={15}/>},{name:'Crash',icon:<Activity size={15}/>},{name:'Spinners',icon:<Globe size={15}/>},{name:'Wheel',icon:<CircleHelp size={15}/>},{name:'Jackpot',icon:<Trophy size={15}/>},{name:'Instant win',icon:<Zap size={15}/>},{name:'Live casino',icon:<UserRound size={15}/>},{name:'Table & cards',icon:<Ticket size={15}/>}
            ].map(item=><button key={item.name} onClick={()=>setCasinoCategory(item.name)} className={'flex shrink-0 items-center gap-2 rounded-lg px-3 py-2.5 text-[10px] font-extrabold transition '+(casinoCategory===item.name?'bg-[#1769e0] text-white shadow-sm':'text-slate-600 hover:bg-slate-100')}><span className={casinoCategory===item.name?'text-white':'text-[#1769e0]'}>{item.icon}</span>{item.name}</button>)}
          </nav>

          <section className="casino-featured rounded-xl border border-slate-200 bg-white p-3 shadow-sm sm:p-4">
            <div className="mb-3 flex items-center justify-between gap-3"><div><p className="text-[9px] font-black tracking-[1.8px] text-[#1769e0]">CURATED FOR YOU</p><h2 className="mt-1 text-base font-black text-slate-900">Most popular in Uganda</h2><p className="mt-1 text-[10px] text-slate-500">Your casino lobby, ready for the game catalogue.</p></div><span className="rounded-full bg-amber-50 px-2.5 py-1 text-[9px] font-black text-amber-700">FEATURED</span></div>
            <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
              {['Featured pick','Player favourite','New discovery','DailyBet exclusive'].map((label,i)=><article key={label} className={'casino-game-placeholder casino-game-placeholder--'+i+' relative flex min-h-[132px] flex-col justify-between overflow-hidden rounded-xl p-3 text-white sm:min-h-[155px]'}><span className="relative z-10 self-start rounded-full bg-black/25 px-2 py-1 text-[8px] font-black uppercase tracking-wide">{i===2?'NEW':i===3?'EXCLUSIVE':'COMING SOON'}</span><div className="casino-placeholder-art" aria-hidden="true">{['✦','♛','✧','★'][i]}</div><div className="relative z-10"><p className="text-[11px] font-black">{label}</p><p className="mt-0.5 text-[9px] text-white/70">Game catalogue loading</p></div></article>)}
            </div>
          </section>

          {[
            {title:'DailyBet Originals',category:'Originals',desc:'Unique games and exclusive experiences.',icon:'✦'},
            {title:'Hot games',category:'Hot',desc:'Trending picks from the casino lobby.',icon:'🔥'},
            {title:'Slots',category:'Slots',desc:'Classic reels, modern slots and big themes.',icon:'🎰'},
            {title:'Crash games',category:'Crash',desc:'Fast rounds and multiplier-style games.',icon:'🚀'},
            {title:'Spinners & wheels',category:'Spinners',desc:'Spin-based games and wheel favourites.',icon:'🌀'},
            {title:'Instant win',category:'Instant win',desc:'Quick-play games with simple rounds.',icon:'⚡'},
            {title:'Live casino',category:'Live casino',desc:'Live-hosted tables and real-time play.',icon:'🎲'},
            {title:'Table & card games',category:'Table & cards',desc:'Explore familiar casino table formats.',icon:'♠'}
          ].filter(section=>casinoCategory==='All games'||casinoCategory==='Popular'||section.category===casinoCategory||(casinoCategory==='Wheel'&&section.category==='Spinners')||(casinoCategory==='Jackpot'&&['Slots','Originals'].includes(section.category))||(casinoCategory==='New'&&['Originals','Hot'].includes(section.category))).map((section,index)=><section key={section.category} className="rounded-xl border border-slate-200 bg-white p-3 shadow-sm sm:p-4">
            <div className="mb-3 flex items-center justify-between gap-3"><div className="flex items-center gap-2.5"><span className="grid h-9 w-9 place-items-center rounded-xl bg-blue-50 text-lg">{section.icon}</span><div><h2 className="text-sm font-black text-slate-900">{section.title}</h2><p className="mt-0.5 text-[10px] text-slate-500">{section.desc}</p></div></div><button onClick={()=>setCasinoCategory(section.category)} className="shrink-0 text-[10px] font-black text-[#1769e0]">View all <span aria-hidden="true">→</span></button></div>
            <div className="grid grid-cols-2 gap-2 sm:grid-cols-3 xl:grid-cols-5">
              {Array.from({length:5},(_,i)=><article key={i} className="casino-api-tile group overflow-hidden rounded-xl border border-slate-200 bg-slate-50">
                <div className={'casino-api-tile__art casino-api-tile__art--'+((index+i)%5)}><span className="text-3xl opacity-80">{['✦','♛','⚡','🎲','★'][(index+i)%5]}</span><span className="absolute bottom-2 left-2 rounded-full bg-black/25 px-2 py-1 text-[8px] font-black tracking-wide text-white">API GAMES</span></div>
                <div className="p-2.5"><p className="text-[10px] font-extrabold text-slate-800">Game slot {i+1}</p><p className="mt-1 text-[9px] text-slate-500">Waiting for provider feed</p></div>
              </article>)}
            </div>
          </section>)}

          <div className="flex items-start gap-2 rounded-lg border border-blue-100 bg-blue-50/70 p-3 text-[10px] leading-4 text-slate-500"><ShieldCheck size={15} className="mt-0.5 shrink-0 text-[#1769e0]"/><p><b className="text-slate-700">Casino catalogue preview.</b> Game cards and categories are design placeholders. Real games, artwork, availability and launch links will be supplied by the approved casino sportsbook APIs. 18+ only. Play responsibly.</p></div>
        </div> : pageMode==='home' ? <div className="dailybet-home space-y-4 pb-4">
          <details open className="group relative isolate overflow-hidden rounded-xl border-0 bg-[#1769e0] text-white shadow-[0_8px_22px_rgba(23,105,224,.22)]">
            <summary className="relative flex min-h-[112px] cursor-pointer list-none items-center justify-between gap-3 overflow-hidden px-4 py-4 [&::-webkit-details-marker]:hidden">
              <svg aria-hidden="true" viewBox="0 0 420 150" preserveAspectRatio="none" className="pointer-events-none absolute inset-0 -z-10 h-full w-full">
                <path d="M-20 104C48 44 91 130 159 70S274 18 440 54L440 150H-20Z" fill="#0c4fb5" opacity=".58"/>
                <path d="M-20 126C52 70 112 144 194 91S320 54 440 83" fill="none" stroke="#8bbaff" strokeWidth="17" strokeLinecap="round" opacity=".22"/>
                <path d="M-10 20C65 57 102 4 170 35S288 76 430 20" fill="none" stroke="#fff" strokeWidth="10" strokeLinecap="round" opacity=".12"/>
                <path d="M200 150C246 102 296 138 350 96S408 86 440 72" fill="none" stroke="#fff" strokeWidth="22" strokeLinecap="round" opacity=".10"/>
              </svg>
              <span className="relative min-w-0">
                <span className="block text-[9px] font-black uppercase tracking-[2px] text-blue-100">DailyBet promotions</span>
                <span className="mt-1 block text-[17px] font-black leading-tight tracking-tight">Join Africa's Betting Giant</span>
                <span className="mt-1 block text-[10px] font-semibold text-blue-100">Big offers. More ways to play.</span>
              </span>
              <span className="relative grid h-8 w-8 shrink-0 place-items-center rounded-full border border-white/30 bg-white/15"><ChevronDown size={17} className="transition-transform group-open:rotate-180"/></span>
            </summary>
            <div className="relative grid grid-cols-1 gap-0 border-t border-white/15 bg-[#0c4fb5]/35 px-3 sm:grid-cols-3">
              {[
                {title:'15% Casino Cashback',detail:'Explore the DailyBet casino cashback offer. Eligibility, qualifying games and terms will be published with the approved promotion.'},
                {title:'1250% Win Bonus',detail:'Discover the DailyBet welcome bonus. Bonus eligibility, qualifying deposits, wagering requirements and terms will be published with the approved promotion.'},
                {title:'Biggest Aviator Max Win',detail:'Explore Aviator and its maximum-win feature. Game availability and provider terms will be shown when the approved game provider is connected.'}
              ].map((promo,i)=><div key={promo.title} className="flex min-h-[42px] items-center justify-between gap-2 border-b border-white/15 py-2.5 last:border-0 sm:border-b-0 sm:border-r sm:px-2 sm:last:border-0">
                <span className="text-[10px] font-bold text-white">{promo.title}</span>
                <button onClick={()=>setNotice(promo.detail)} className="shrink-0 text-[9px] font-black text-blue-100 underline underline-offset-2">Read More</button>
              </div>)}
            </div>
          </details>

          <section className="-mx-2.5 overflow-hidden md:mx-0">
            <div className="mb-2 flex items-center justify-between px-2.5 md:px-0"><h2 className="text-[13px] font-black text-slate-900">Popular leagues</h2><button onClick={()=>chooseSport('Football')} className="text-[9px] font-extrabold text-[#1769e0]">See all</button></div>
            <div className="flex snap-x snap-mandatory gap-2 overflow-x-auto px-2.5 pb-1 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden md:px-0">
              {[
                {name:'Premier League',flag:'🏴',sport:'Football',count:'17'},
                {name:'Serie A',flag:'🇮🇹',sport:'Football',count:'20'},
                {name:'LaLiga',flag:'🇪🇸',sport:'Football',count:'20'},
                {name:'Ligue 1',flag:'🇫🇷',sport:'Football',count:'18'},
                {name:'Bundesliga',flag:'🇩🇪',sport:'Football',count:'18'},
                {name:'UEFA Champions League',flag:'🏆',sport:'Football',count:'18'},
                {name:'UEFA Europa League',flag:'🏆',sport:'Football',count:'7'},
                {name:'NBA',flag:'🏀',sport:'Basketball',count:'12'},
                {name:'ATP Singles',flag:'🎾',sport:'Tennis',count:'8'}
              ].map(league=><button key={league.name} onClick={()=>{setPageMode('football');setSport(league.sport);setSelectedLeague(league.name);setSelectedCountry('');setFilter('all');setQuery('');}} className="flex w-[108px] shrink-0 snap-start flex-col items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-2 py-2.5 text-center shadow-[0_2px_8px_rgba(7,27,73,.05)] transition hover:border-blue-300 hover:bg-blue-50">
                <span className="grid h-9 w-9 place-items-center rounded-full bg-slate-50 text-[21px]">{league.flag}</span>
                <span className="line-clamp-2 min-h-[25px] w-full text-[9px] font-extrabold leading-3 text-slate-800">{league.name}</span>
                <span className="text-[8px] font-bold text-slate-400">{league.count}</span>
              </button>)}
            </div>
          </section>

          <section className="-mx-2.5 overflow-hidden md:mx-0">
            <div className="mb-2 flex items-center justify-between px-2.5 md:px-0"><div><h2 className="text-[13px] font-black text-slate-900">Popular Match Combos</h2><p className="mt-0.5 text-[9px] text-slate-500">Popular selections combined into one bet</p></div><button onClick={()=>setNotice('More popular combinations will be available when the sportsbook feed is connected.')} className="text-[9px] font-extrabold text-[#1769e0]">See all</button></div>
            <div className="flex snap-x snap-mandatory gap-2.5 overflow-x-auto px-2.5 pb-2 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden md:px-0">
              {[
                {name:'Weekend Favourites',legs:[{id:'m1',pick:'1',label:'Arsenal to win',odd:2.15},{id:'m2',pick:'1',label:'Real Madrid to win',odd:2.05},{id:'m3',pick:'1',label:'Inter Milan to win',odd:1.95}]},
                {name:'Big Match Picks',legs:[{id:'m1',pick:'X',label:'Arsenal vs Man City — Draw',odd:3.40},{id:'m2',pick:'2',label:'Barcelona to win',odd:3.20},{id:'m5',pick:'2',label:'PSG to win',odd:2.75}]},
                {name:'Underdog Watch',legs:[{id:'m3',pick:'2',label:'Juventus to win',odd:3.85},{id:'m4',pick:'2',label:'Kampala City to win',odd:4.10},{id:'m5',pick:'1',label:'Bayern Munich to win',odd:2.30}]}
              ].map(combo=><article key={combo.name} className="flex w-[min(88vw,330px)] shrink-0 snap-start flex-col overflow-hidden rounded-lg border border-slate-200 bg-white shadow-[0_3px_12px_rgba(7,27,73,.07)]">
                <div className="flex items-center justify-between gap-2 border-b border-slate-100 px-3 py-2.5"><div><p className="text-[8px] font-black uppercase tracking-wide text-[#1769e0]">Popular combo</p><h3 className="mt-0.5 text-[11px] font-black text-slate-900">{combo.name}</h3></div><span className="rounded bg-blue-50 px-2 py-1 text-[8px] font-black text-[#1769e0]">{combo.legs.length} selections</span></div>
                <div className="flex-1 divide-y divide-slate-100 px-3">{combo.legs.map(leg=>{const match=matches.find(m=>m.id===leg.id)!;return <div key={leg.id} className="flex items-center justify-between gap-2 py-2"><div className="min-w-0"><p className="truncate text-[10px] font-extrabold text-slate-800">{match.home} - {match.away}</p><p className="mt-0.5 truncate text-[9px] text-slate-500">{leg.label} <span className="text-slate-300">|</span> 1X2 Full Time</p></div><span className="shrink-0 rounded border border-blue-100 bg-blue-50 px-2 py-1.5 text-[10px] font-black tabular-nums text-[#1769e0]">{leg.odd.toFixed(2)}</span></div>})}</div>
                <div className="flex items-center justify-between gap-2 border-t border-slate-100 bg-slate-50 px-3 py-2.5"><div><p className="text-[8px] font-bold uppercase tracking-wide text-slate-400">Total odds</p><p className="text-[16px] font-black tabular-nums text-slate-900">{combo.legs.reduce((total,leg)=>total*leg.odd,1).toFixed(2)}</p></div><button onClick={()=>{const legs=combo.legs.map(leg=>{const match=matches.find(m=>m.id===leg.id)!;return {key:match.id+'-'+leg.pick,matchId:match.id,selection:leg.pick,price:leg.odd,home:match.home,away:match.away,league:match.region+' · '+match.league,market:'1X2 | Full Time'} as Pick});setPicks(old=>[...old.filter(p=>!legs.some(leg=>leg.matchId===p.matchId)),...legs]);setNotice(combo.name+' added to your betslip. Review the selections before placing a bet.')}} className="rounded-md bg-[#1769e0] px-3 py-2 text-[9px] font-black text-white shadow-sm transition hover:bg-[#0d54bd]">Bet combo</button></div>
              </article>)}
            </div>
            <p className="px-2.5 text-[8px] leading-4 text-slate-400 md:px-0">Illustrative demo selections and odds, not live bookmaker prices.</p>
          </section>

          <section className="overflow-hidden rounded-lg border border-slate-200 bg-white shadow-sm">
            <button onClick={()=>setOpenSections(v=>({...v,football:!(v as any).football}))} className="flex w-full items-center justify-between border-b border-slate-100 px-3 py-3 text-left sm:px-4"><span className="flex items-center gap-2.5"><span className="grid h-8 w-8 place-items-center rounded-full bg-blue-50 text-lg">⚽</span><span><span className="block text-[13px] font-black text-slate-900">Football <span className="ml-1 text-[10px] font-bold text-slate-400">615</span></span><span className="mt-0.5 block text-[9px] text-slate-500">Top football matches</span></span></span><ChevronDown size={17} className={'text-slate-500 transition '+((openSections as any).football?'rotate-180':'')}/></button>
            {(openSections as any).football!==false&&<><div className="flex items-center justify-between gap-2 border-b border-slate-100 bg-slate-50 px-3 py-2"><button onClick={()=>setShowEarlyPayout(v=>!v)} className="flex items-center gap-2 text-[9px] font-extrabold text-slate-700"><span className={'relative h-[17px] w-8 rounded-full transition '+(showEarlyPayout?'bg-[#1769e0]':'bg-slate-300')}><span className={'absolute top-[3px] h-[11px] w-[11px] rounded-full bg-white shadow transition '+(showEarlyPayout?'left-[19px]':'left-[3px]')}/></span>Show 1UP &amp; 2UP</button><div className="flex items-center gap-1"><button onClick={()=>{setHomeTab('upcoming');setFilter('upcoming')}} className="rounded bg-white px-2.5 py-1.5 text-[9px] font-extrabold text-[#1769e0] shadow-sm">Upcoming</button><button onClick={()=>{setHomeTab('live');setFilter('live')}} className="rounded px-2.5 py-1.5 text-[9px] font-bold text-slate-500">Live</button></div></div>
            {(matches.filter(m=>m.sport==='Football'&&!m.live)).slice(0,4).map(m=><article key={m.id} className="border-b border-slate-100 px-3 py-2.5 last:border-0 sm:px-4"><div className="mb-1.5 flex items-center justify-between gap-2"><span className="text-[9px] font-bold text-slate-500">{m.league} <span className="text-slate-300">/</span> {m.region}</span><span className="text-[9px] font-bold text-slate-400">{m.start}</span></div><div className="grid grid-cols-[minmax(0,1fr)_minmax(150px,.9fr)] items-center gap-2"><div className="min-w-0 space-y-1"><p className="truncate text-[10px] font-extrabold text-slate-800">{m.home}</p><p className="truncate text-[10px] font-extrabold text-slate-800">{m.away}</p></div><div className="grid grid-cols-3 gap-1">{m.odds.map((odd,i)=>{const label=['1','X','2'][i];const active=picks.some(p=>p.key===m.id+'-'+label);return <button key={label} disabled={odd==='—'} onClick={()=>togglePick(m,label,odd)} className={'rounded border px-1 py-2 text-center text-[9px] font-black '+(active?'border-[#1769e0] bg-[#1769e0] text-white':'border-slate-200 bg-slate-50 text-slate-700 hover:border-blue-300')}>{label}<span className="mt-0.5 block text-[10px]">{odd}</span></button>})}</div></div>{showEarlyPayout&&<div className="mt-2 grid grid-cols-2 gap-1.5"><div className="rounded bg-slate-50 px-2 py-1.5 text-[9px] text-slate-500">1UP <b className="float-right text-slate-500">Awaiting feed</b></div><div className="rounded bg-slate-50 px-2 py-1.5 text-[9px] text-slate-500">2UP <b className="float-right text-slate-500">Awaiting feed</b></div></div>}</article>)}<button onClick={()=>{chooseSport('Football');setFilter('upcoming')}} className="flex w-full items-center justify-center gap-1.5 border-t border-slate-100 bg-white px-3 py-3 text-[10px] font-extrabold text-[#1769e0]">View All Football (615) <ChevronDown size={13} className="-rotate-90"/></button></>}
          </section>
          <section className="overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm">
            <button onClick={()=>setOpenSections(v=>({...v,live:!(v as any).live}))} className="flex w-full items-center justify-between border-b border-slate-100 px-3 py-3.5 text-left sm:px-4"><span className="flex items-center gap-2.5"><span className="relative grid h-7 w-7 place-items-center rounded-full bg-rose-50 text-rose-600"><Activity size={16}/></span><span className="text-sm font-black text-slate-900">Live <span className="ml-1 text-[10px] font-bold text-slate-400">10</span></span></span><ChevronDown size={17} className={'text-slate-500 transition '+((openSections as any).live?'rotate-180':'')}/></button>
            {(openSections as any).live!==false&&<>{matches.filter(m=>m.live).slice(0,3).map(m=><article key={m.id} className="flex items-center justify-between gap-3 border-b border-slate-100 px-3 py-3 sm:px-4"><div className="min-w-0"><p className="truncate text-[10px] font-extrabold text-slate-800">{m.home} <span className="text-slate-400">vs</span> {m.away}</p><p className="mt-1 text-[9px] text-slate-500">{m.sport} · {m.region} / {m.league}</p></div><span className="shrink-0 rounded bg-rose-50 px-2 py-1 text-[9px] font-black text-rose-600">● LIVE</span></article>)}<button onClick={()=>{chooseSport('Live');setFilter('live')}} className="flex w-full items-center justify-center gap-1.5 px-3 py-3 text-[10px] font-extrabold text-[#1769e0]">View All Live (10) <ChevronDown size={13} className="-rotate-90"/></button></>}
          </section>

          <section className="overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm">
            <button onClick={()=>setPageMode('casino')} className="flex w-full items-center justify-between border-b border-slate-100 px-3 py-3.5 text-left sm:px-4"><span className="flex items-center gap-2.5"><span className="grid h-7 w-7 place-items-center rounded-full bg-amber-50 text-amber-600"><Gamepad2 size={16}/></span><span className="text-sm font-black text-slate-900">Games <span className="ml-1 text-[10px] font-bold text-slate-400">2,953</span></span></span><ChevronDown size={17} className="text-slate-500"/></button>
            <div className="flex gap-2 overflow-x-auto p-3 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">{[{name:'Air Ace Max',tag:'NEW',icon:'✈️'},{name:'Wheel Of Luck 2',tag:'',icon:'🎡'},{name:'Casino Island',tag:'',icon:'🏝️'},{name:'JetX',tag:'',icon:'🚀'},{name:'Aviator',tag:'',icon:'✈️'},{name:'3x3 Slot',tag:'',icon:'🎰'}].map(game=><button key={game.name} onClick={()=>setPageMode('casino')} className="relative flex w-[112px] shrink-0 flex-col items-center gap-2 rounded-lg border border-slate-200 bg-[#f7f8fc] p-3 text-center"><span className="text-2xl">{game.icon}</span><span className="text-[9px] font-extrabold text-slate-800">{game.name}</span>{game.tag&&<span className="absolute right-1 top-1 rounded bg-rose-500 px-1 py-0.5 text-[7px] font-black text-white">{game.tag}</span>}</button>)}</div>
          </section>

          {(['eFootball','Basketball','Tennis'] as const).map((category,idx)=>{const items=matches.filter(m=>m.sport===category);return <section key={category} className="overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm"><button onClick={()=>setOpenSections(v=>({...v,[category]:!((v as any)[category])}))} className="flex w-full items-center justify-between border-b border-slate-100 px-3 py-3.5 text-left sm:px-4"><span className="flex items-center gap-2.5"><span className="grid h-7 w-7 place-items-center rounded-full bg-[#eaf1ff] text-base">{category==='eFootball'?'🎮':category==='Basketball'?'🏀':'🎾'}</span><span className="text-sm font-black text-slate-900">{category} <span className="ml-1 text-[10px] font-bold text-slate-400">{category==='eFootball'?'46':category==='Basketball'?'124':'12'}</span></span></span><ChevronDown size={17} className={'text-slate-500 transition '+((openSections as any)[category]?'rotate-180':'')}/></button>{(openSections as any)[category]!==false&&<>{items.slice(0,2).map(m=><article key={m.id} className="border-b border-slate-100 px-3 py-3 sm:px-4"><div className="mb-2 flex items-center justify-between gap-2"><span className="text-[9px] font-bold text-slate-500">{m.league} · {m.region}</span><span className="text-[9px] text-slate-400">{m.live?'● LIVE':m.start}</span></div><p className="mb-2 text-[10px] font-extrabold text-slate-800">{m.home} <span className="text-slate-400">vs</span> {m.away}</p><div className="grid grid-cols-3 gap-1.5">{m.odds.map((odd,i)=><button key={i} disabled={odd==='—'} onClick={()=>togglePick(m,['1','X','2'][i],odd)} className="rounded-md border border-slate-200 bg-[#f5f7fb] px-2 py-2 text-[9px] font-black text-slate-700">{['1','X','2'][i]} <span className="ml-1">{odd}</span></button>)}</div></article>)}<button onClick={()=>chooseSport(category)} className="w-full px-3 py-3 text-[10px] font-extrabold text-[#1769e0]">View All {category} <ChevronDown size={12} className="-rotate-90 inline"/></button></>}</section>})}
          <p className="rounded-lg border border-blue-100 bg-blue-50/70 p-3 text-[10px] leading-4 text-slate-500"><b className="text-slate-700">Preview environment.</b> Fixtures and combo prices are illustrative sample data, not live odds. Betting and game-provider services are not connected yet. 18+ only. Play responsibly.</p>
        </div> : <>
        <nav className="mb-3 flex gap-1.5 overflow-x-auto rounded-xl border border-slate-200 bg-white p-1.5 shadow-sm">{sports.map(s=><button key={s.name} onClick={()=>chooseSport(s.name)} className={'shrink-0 rounded-lg px-3 py-2.5 text-xs font-extrabold transition sm:flex-1 sm:px-2 '+((sport===s.name||(s.name==='Live'&&filter==='live'))?'bg-[#1769e0] text-white':'text-slate-500 hover:bg-slate-100')}><span className="mr-1.5">{s.icon}</span>{s.name}</button>)}</nav>
        <section className="relative mb-3 overflow-hidden rounded-xl bg-gradient-to-r from-[#071b49] via-[#103e8d] to-[#1769e0] px-4 py-5 text-white sm:px-6 sm:py-6"><div className="absolute -right-6 -top-20 h-56 w-56 rounded-full border-[24px] border-white/[.06]"/><div className="relative z-10 flex items-center justify-between gap-3"><div><p className="text-[9px] font-black tracking-[2px] text-blue-200 sm:text-[10px]">WELCOME TO DAILYBET</p><h1 className="mt-2 text-[21px] font-black tracking-tight sm:text-[27px]">Every match. Every moment.</h1><p className="mt-1.5 max-w-sm text-[11px] leading-5 text-blue-100 sm:text-xs">Follow the action, explore markets and build your bet slip.</p></div><div className="hidden rounded-lg border border-white/20 bg-white/10 px-3 py-2 text-[11px] font-extrabold sm:block"><ShieldCheck className="mr-1.5 inline" size={15}/>DAILYBET</div></div></section>
        <section className="overflow-hidden rounded-xl border border-slate-200 bg-white shadow-[0_4px_18px_rgba(7,27,73,.04)]">
          <div className="flex items-center justify-between gap-3 border-b border-slate-100 px-3 py-4 sm:px-4"><div><h2 className="text-sm font-black text-slate-900 sm:text-[15px]">{filter==='live'?'Live now':filter==='upcoming'?'Upcoming fixtures':sport==='All'?'All sports':sport==='Live'?'Live events':sport==='Football'?'Popular football':sport+' events'}</h2><p className="mt-1 text-[10px] text-slate-500">{shown.length} featured events <span className="text-slate-300">·</span> sample data for UI preview</p></div><button onClick={()=>setFilter(v=>v==='all'?'upcoming':v==='upcoming'?'live':'all')} className="flex shrink-0 items-center gap-1 rounded-md border border-slate-200 px-2.5 py-2 text-[10px] font-bold text-slate-600">{filter==='all'?'Top matches':filter==='upcoming'?'Upcoming':'Live'} <ChevronDown size={13}/></button></div>
          {shown.length===0 ? <div className="p-10 text-center text-sm text-slate-500">No events found. Try another sport or search.</div> : shown.map((m,index)=><div key={m.id}>
            {(index===0||shown[index-1].region!==m.region||shown[index-1].league!==m.league)&&<div className="flex items-center gap-2 border-b border-slate-100 bg-[#f8f9fc] px-3 py-2.5 text-[10px] font-black tracking-wide text-slate-600 sm:px-4"><span className="grid h-5 w-5 place-items-center rounded-full bg-blue-100 text-[10px] text-blue-700">★</span>{m.region} <span className="text-slate-300">/</span> {m.league}<span className="ml-auto text-[9px] font-bold tracking-normal text-slate-400">{m.sport}</span></div>}
            <article className="border-b border-slate-100 px-3 py-3.5 last:border-b-0 sm:px-4"><div className="mb-3 flex items-center justify-between gap-2 text-[10px]"><span className="font-bold text-slate-500">{m.live&&<span className="mr-1.5 inline-flex items-center gap-1 font-black text-rose-500"><span className="h-1.5 w-1.5 rounded-full bg-rose-500"/>LIVE</span>}{m.start}</span><span className="text-slate-400">Match winner</span></div>
              <div className="grid grid-cols-1 gap-3 sm:grid-cols-[minmax(130px,1fr)_minmax(190px,1.15fr)] sm:items-center sm:gap-3"><div className="space-y-2"><div className="flex items-center gap-2 text-xs font-bold text-slate-800"><span className="grid h-6 w-6 place-items-center rounded-full bg-slate-100 text-[10px] font-black text-slate-500">{m.home.charAt(0)}</span>{m.home}</div><div className="flex items-center gap-2 text-xs font-bold text-slate-800"><span className="grid h-6 w-6 place-items-center rounded-full bg-slate-100 text-[10px] font-black text-slate-500">{m.away.charAt(0)}</span>{m.away}</div></div><div><div className="grid grid-cols-3 gap-1.5">{m.odds.map((value,i)=>{const label=['1','X','2'][i];const active=picks.some(p=>p.key===m.id+'-'+label);return <button key={label} disabled={value==='—'} onClick={()=>togglePick(m,label,value)} className={'flex min-h-[47px] flex-col items-center justify-center gap-1 rounded-md border px-1 py-2 transition '+(active?'border-[#1769e0] bg-[#1769e0] text-white':'border-slate-200 bg-[#f5f7fb] text-slate-800 hover:border-blue-300 hover:bg-blue-50 disabled:cursor-not-allowed disabled:opacity-40')}><span className={'text-[9px] '+(active?'text-blue-100':'text-slate-500')}>{label}</span><strong className="text-xs font-black">{value}</strong></button>})}</div><button onClick={()=>setNotice('Additional markets will appear when a live sportsbook feed is integrated.')} className="mt-2 flex w-full items-center justify-end gap-1 text-[10px] font-extrabold text-[#1769e0] hover:underline">More markets <ArrowDown size={12}/></button></div></div>
            </article>
          </div>)}
        </section>
        <div className="mt-3 flex items-start gap-2 rounded-lg border border-blue-100 bg-blue-50/70 p-3 text-[10px] leading-4 text-slate-500"><CircleHelp size={15} className="mt-0.5 shrink-0 text-[#1769e0]"/><p><b className="text-slate-700">Preview environment.</b> Fixtures and prices are illustrative, not live. Real-time odds and bet placement are disabled until approved sportsbook infrastructure is connected.</p></div>
        </>}
        </>}
      </main>

      <aside className="hidden max-h-[calc(100vh-140px)] space-y-3 overflow-y-auto overscroll-y-contain touch-pan-y [scrollbar-width:none] [&::-webkit-scrollbar]:hidden lg:block">        {picks.length===0&&<section className="rounded-xl border border-slate-200 bg-white p-3 shadow-sm">
          <label htmlFor="booking-code" className="mb-2 flex items-center gap-2 text-[10px] font-black tracking-wide text-slate-600"><Search size={14}/>BOOKING CODE SEARCH</label>
          <div className="flex flex-col gap-2">
            <input id="booking-code" value={bookingCode} onChange={e=>setBookingCode(e.target.value)} onKeyDown={e=>{if(e.key==='Enter')loadBetslip()}} placeholder="Enter booking code" className="w-full rounded-lg border border-slate-200 bg-white px-3 py-2.5 text-xs outline-none focus:border-blue-400 focus:outline-none focus:ring-0"/>
            <button onClick={loadBetslip} className="w-full rounded-lg bg-[#1769e0] px-3 py-2.5 text-[11px] font-extrabold text-white transition hover:bg-[#0d54bd]">Load Betslip</button>
          </div>
        </section>}
{slip}</aside>
    </div>

    <footer className="mx-auto flex max-w-[1480px] flex-col gap-2 px-4 pb-8 pt-2 text-[10px] leading-5 text-slate-400 sm:flex-row sm:items-center sm:justify-between"><span>© 2026 DailyBet · UI preview</span><span>Help · Terms · Privacy · Responsible play</span><span className="font-bold">18+ only · Play responsibly</span></footer>

    <div className="fixed inset-x-0 bottom-0 z-40 lg:hidden">
      <section aria-live="polite" className="border-t border-blue-300/20 bg-[#0b2458] px-3 pb-2 pt-2 text-white shadow-[0_-6px_24px_rgba(7,27,73,.25)]">
        <div className="flex items-center justify-between gap-3">
          {picks.length===0 ? <p className="text-[11px] font-extrabold leading-4">Add legs for up to a 125% Win Bonus</p> : <div className="grid min-w-0 flex-1 grid-cols-2 gap-3 text-[10px] leading-4"><p className="min-w-0"><span className="block text-blue-100/75">Odds:</span><strong className="text-[12px] font-black tabular-nums">{combined.toFixed(2)}</strong></p><p className="min-w-0"><span className="block text-blue-100/75">Win Bonus:</span><strong className="text-[12px] font-black tabular-nums">UGX {winBonusAmount.toLocaleString("en-US",{minimumFractionDigits:2,maximumFractionDigits:2})}</strong></p></div>}
        </div>
      </section>
      <nav aria-label="Mobile navigation" className="flex justify-around border-t border-white/10 bg-[#071b49]/95 px-1 pb-[max(10px,env(safe-area-inset-bottom))] pt-2.5 shadow-[0_-8px_28px_rgba(7,27,73,.32)] backdrop-blur-xl">
        {[{label:"Menu",icon:<Menu size={19}/>,click:()=>setMobileMenu(true)},{label:"Live",icon:<Activity size={19}/>,click:()=>{setSport("All");setFilter("live");setMobileMenu(false)}},{label:"Sports",icon:<Flame size={19}/>,click:()=>{chooseSport("Football");setFilter("all")}},{label:"Bet slip",icon:<Ticket size={19}/>,click:()=>setSlipOpen(true)},{label:"Account",icon:<Wallet size={19}/>,click:()=>{setMobileMenu(false);setAccountDrawerOpen(true)}}].map((item,i)=><button key={item.label} onClick={item.click} className={"relative flex min-w-[54px] flex-col items-center gap-1 rounded-xl px-3 py-1.5 text-[9px] font-extrabold transition "+((i===0&&mobileMenu)||(i===3&&slipOpen)?"bg-white/10 text-white":"text-blue-100/75 hover:bg-white/[.07] hover:text-white")}><span className="relative">{item.icon}{i===3&&picks.length>0&&<span className="absolute -right-2 -top-2 grid h-4 min-w-4 place-items-center rounded-full bg-[#1769e0] px-1 text-[9px] text-white">{picks.length}</span>}</span>{item.label}</button>)}
      </nav>
    </div>

    {showBackToTop && <button onClick={()=>{mainRef.current?.scrollTo({top:0,behavior:"smooth"});window.scrollTo({top:0,behavior:"smooth"});}} className="fixed bottom-24 left-1/2 z-30 inline-flex -translate-x-1/2 items-center gap-2 rounded-full border border-[#173a78] bg-[#071b49] px-4 py-3 text-xs font-extrabold text-white shadow-[0_8px_24px_rgba(7,27,73,.3)] transition hover:border-[#2d7df0] hover:bg-[#103e8d] lg:bottom-6" aria-label="Back to top"><ArrowDown size={14} className="rotate-180"/>Back to top</button>}
    {slipOpen&&<div className="fixed inset-0 z-[90] lg:hidden" role="dialog" aria-modal="true" aria-label="Betslip">
      <button aria-label="Close betslip" onClick={()=>setSlipOpen(false)} className="absolute inset-0 h-full w-full bg-[#071b49]/65 backdrop-blur-[2px]"/>
      <section className="absolute inset-0 flex h-[100dvh] w-full flex-col overflow-hidden bg-slate-50 text-slate-900 shadow-2xl" style={{animation:'dailybet-slide-in 280ms cubic-bezier(0.22,1,0.36,1) both'}}>
        <style>{'@keyframes dailybet-slide-in { from { transform: translateX(100%); } to { transform: translateX(0); } }'}</style>
        <header className="flex shrink-0 items-center justify-between border-b border-slate-200 bg-[#071b49] px-4 py-3.5 text-white">
          <div className="flex items-center gap-2.5"><Ticket size={19}/><div><h2 className="text-sm font-black">Betslip</h2><p className="text-[10px] text-blue-100/70">{picks.length} {picks.length===1?'selection':'selections'}</p></div></div>
          <button onClick={()=>setSlipOpen(false)} aria-label="Close betslip" className="rounded-full bg-white/10 p-2 text-white transition hover:bg-white/20"><X size={20}/></button>
        </header>
        <div className="flex-1 space-y-3 overflow-y-auto overscroll-contain p-3 pb-[max(18px,env(safe-area-inset-bottom))]">
          {picks.length===0&&<section className="rounded-xl border border-slate-200 bg-white p-3 shadow-sm">
            <label htmlFor="mobile-booking-code" className="mb-2 flex items-center gap-2 text-[10px] font-black tracking-wide text-slate-600"><Search size={14}/>BOOKING CODE SEARCH</label>
            <div className="flex flex-col gap-2 sm:flex-row">
              <input id="mobile-booking-code" value={bookingCode} onChange={e=>setBookingCode(e.target.value)} onKeyDown={e=>{if(e.key==='Enter')loadBetslip()}} placeholder="Enter booking code" className="min-w-0 flex-1 rounded-lg border border-slate-200 bg-white px-3 py-3 text-xs text-slate-900 outline-none focus:border-blue-400"/>
              <button onClick={loadBetslip} className="rounded-lg bg-[#1769e0] px-4 py-3 text-[11px] font-extrabold text-white transition hover:bg-[#0d54bd] sm:min-w-[120px]">Load Betslip</button>
            </div>
          </section>}
          {slip}
        </div>
      </section>
    </div>}
    {shareModalOpen&&<div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/65 px-4 py-6" onClick={e=>{if(e.target===e.currentTarget)setShareModalOpen(false)}}>
      <section role="dialog" aria-modal="true" aria-labelledby="share-betslip-title" className="share-booking-modal relative w-full max-w-[420px] rounded-2xl border border-slate-200 bg-white px-5 pb-6 pt-4 text-slate-900 shadow-2xl">
        <div className="flex items-center justify-between">
          <h2 id="share-betslip-title" className="text-base font-extrabold">Share Your Betslip</h2>
          <button onClick={()=>setShareModalOpen(false)} aria-label="Close share dialog" className="share-modal-close grid h-8 w-8 place-items-center rounded-full bg-slate-100 text-slate-600 hover:bg-slate-200"><X size={19}/></button>
        </div>
        <div className="mt-4 flex items-center justify-center gap-3">
          <a href={`https://wa.me/?text=${encodeURIComponent('DailyBet booking code: '+slipBookingCode)}`} target="_blank" rel="noreferrer" aria-label="Share on WhatsApp" className="grid h-10 w-10 place-items-center rounded-lg border border-slate-300 text-slate-700 transition hover:bg-slate-100"><svg viewBox="0 0 32 32" width="25" height="25" aria-hidden="true" xmlns="http://www.w3.org/2000/svg"><circle cx="16" cy="16" r="15" fill="#25D366"/><path fill="#fff" d="M23.45 8.55A10.47 10.47 0 0 0 6.96 21.18L5.5 26.5l5.45-1.43a10.48 10.48 0 0 0 5.02 1.28h.01A10.49 10.49 0 0 0 23.45 8.55Zm-7.47 16.02a8.7 8.7 0 0 1-4.43-1.21l-.32-.19-3.23.85.86-3.15-.21-.33a8.69 8.69 0 1 1 7.33 4.03Zm4.77-6.51c-.26-.13-1.52-.75-1.76-.84-.24-.09-.41-.13-.58.13-.17.26-.67.84-.82 1.01-.15.17-.3.19-.56.06-.26-.13-1.09-.4-2.08-1.28-.77-.69-1.29-1.54-1.44-1.8-.15-.26-.02-.4.11-.53.12-.12.26-.3.39-.45.13-.15.17-.26.26-.43.09-.17.04-.32-.02-.45-.06-.13-.58-1.39-.8-1.9-.21-.5-.42-.43-.58-.44h-.49c-.17 0-.45.06-.69.32-.24.26-.9.88-.9 2.14s.92 2.48 1.05 2.65c.13.17 1.81 2.76 4.39 3.87.61.26 1.09.42 1.46.54.61.19 1.17.16 1.61.1.49-.07 1.52-.62 1.74-1.22.21-.6.21-1.11.15-1.22-.06-.11-.24-.17-.5-.3Z"/></svg></a>
          <button onClick={copyBookingCode} aria-label="Copy booking code" className="grid h-10 w-10 place-items-center rounded-lg border border-slate-300 text-slate-700 transition hover:bg-slate-100"><Link2 size={22}/></button>
          <a href={`https://twitter.com/intent/tweet?text=${encodeURIComponent('DailyBet booking code: '+slipBookingCode)}`} target="_blank" rel="noreferrer" aria-label="Share on X" className="grid h-10 w-10 place-items-center rounded-lg border border-slate-300 text-[25px] leading-none text-slate-700 transition hover:bg-slate-100">𝕏</a>
          <a href={`https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(window.location.href)}&quote=${encodeURIComponent('DailyBet booking code: '+slipBookingCode)}`} target="_blank" rel="noreferrer" aria-label="Share on Facebook" className="grid h-10 w-10 place-items-center rounded-lg border border-slate-300 text-slate-700 transition hover:bg-slate-100"><Facebook size={22}/></a>
        </div>
        <div className="mt-4 text-center">
          <p className="text-xs font-extrabold">Booking Code:</p>
          <button onClick={copyBookingCode} className="mt-2 inline-flex items-center gap-2 text-sm font-extrabold text-slate-700 underline decoration-slate-400 underline-offset-2">
            {bookingCodeCopied?<Check size={19}/>:<Copy size={19}/>}
            <span>{slipBookingCode}</span>
          </button>
          {bookingCodeCopied&&<p className="mt-1 text-[10px] font-semibold text-[#9bd900]">Copied!</p>}
        </div>
      </section>
    </div>}
    {notice&&<div role="status" className="fixed bottom-20 left-1/2 z-[60] flex w-[calc(100%-24px)] max-w-lg -translate-x-1/2 items-start gap-3 rounded-xl bg-[#071b49] px-4 py-3.5 text-xs leading-5 text-white shadow-xl lg:bottom-6"><Smartphone size={17} className="mt-0.5 shrink-0 text-blue-300"/><p className="flex-1">{notice}</p><button aria-label="Dismiss" onClick={()=>setNotice('')} className="shrink-0 text-white/70 hover:text-white"><X size={17}/></button></div>}
  </div>;
}
