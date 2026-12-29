"use client";

import { useEffect, useMemo, useRef, useState } from 'react';
import { Activity, ArrowDown, Award, ChevronDown, CircleHelp, Globe, Clock3, Dices, Flame, Gamepad2, Home, Menu, Search, ShieldCheck, Smartphone, Share2, Sparkles, MessageCircle, Link2, Facebook, Copy, Check, Ticket, Trophy, Wallet, X, Zap, UserRound, Moon, Sun } from 'lucide-react';

type Sport = 'Football' | 'Basketball' | 'eFootball' | 'Tennis';
type Match = { id: string; sport: Sport; league: string; region: string; start: string; live: boolean; home: string; away: string; odds: [string, string, string] };
type Pick = { key: string; matchId: string; selection: string; price: number; home: string; away: string; league: string };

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
  const [sport, setSport] = useState<string>('Football');
  const [selectedLeague, setSelectedLeague] = useState('');
  const [selectedCountry, setSelectedCountry] = useState('');
  const [openSections, setOpenSections] = useState({leagues:true,popular:true,other:true});
  const mainRef = useRef<HTMLElement | null>(null);
  const [filter, setFilter] = useState<'all'|'live'|'upcoming'>('all');
  const [query, setQuery] = useState('');
  const [picks, setPicks] = useState<Pick[]>([]);
  const [stake, setStake] = useState('1000');
  const [slipOpen, setSlipOpen] = useState(false);
  const [notice, setNotice] = useState('');
  const [mobileMenu, setMobileMenu] = useState(false);
  const [bookingCode, setBookingCode] = useState('');
  const [authMode, setAuthMode] = useState<'login'|'join'|null>(null);
  const [shareModalOpen, setShareModalOpen] = useState(false);
  const [bookingCodeCopied, setBookingCodeCopied] = useState(false);
  const [showBackToTop, setShowBackToTop] = useState(false);
  const [accountDrawerOpen, setAccountDrawerOpen] = useState(false);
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
    if (savedTheme === 'dark') setDarkTheme(true);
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
    setPicks(old => old.some(p=>p.key===key) ? old.filter(p=>p.key!==key) : [...old.filter(p=>p.matchId!==match.id), {key,matchId:match.id,selection:label,price:Number(value),home:match.home,away:match.away,league:match.region+' · '+match.league}]);
  }
  function chooseSport(name: string) {
    setSport(name); setFilter('all'); setSelectedLeague(''); setSelectedCountry(''); setMobileMenu(false);
  }
  function chooseLeague(name: string) {
    setSelectedLeague(name); setSelectedCountry(''); setSport('All'); setFilter('all'); setMobileMenu(false);
  }
  function chooseCountry(region: string) {
    setSelectedCountry(region); setSelectedLeague(''); setSport('All'); setFilter('all'); setMobileMenu(false);
  }

  const slip = <section className="overflow-hidden rounded-xl border border-slate-700 bg-[#202629] text-white shadow-lg">
    <div className="flex items-center justify-between border-b border-white/10 px-3 py-3">
      <div className="flex items-center gap-2"><Ticket size={15}/><h2 className="text-xs font-extrabold">Betslip</h2></div>
      {picks.length>0&&<button onClick={()=>setPicks([])} className="text-[10px] font-bold underline text-white/70">Clear Betslip</button>}
      {slipOpen&&<button aria-label="Close bet slip" onClick={()=>setSlipOpen(false)} className="rounded-md p-1 text-white/70"><X size={18}/></button>}
    </div>
    {picks.length===0?<div className="flex flex-col items-center px-5 py-9 text-center"><div className="mb-3 grid h-14 w-14 place-items-center rounded-full border border-[#1769e0]/30 bg-[#1769e0]/15 text-[#79adff]"><Ticket size={27} strokeWidth={1.8}/></div><p className="text-sm font-extrabold">Betslip is empty</p><p className="mt-1.5 max-w-[210px] text-[10px] leading-4 text-white/55">Select odds from a match to add your first pick.</p><div className="mt-4 flex w-full flex-col gap-2"><button onClick={()=>setNotice('How to bet: 1. Choose a sport and match. 2. Tap an odd to add it to your betslip. 3. Enter your stake to view potential winnings.')} className="w-full rounded-lg bg-[#1769e0] px-3 py-2.5 text-[10px] font-extrabold text-white transition hover:bg-[#2d7df0]">Learn How to Bet</button><button onClick={()=>{setSport('All');setSelectedLeague('');setSelectedCountry('');setFilter('all');setSlipOpen(false);mainRef.current?.scrollTo({top:0,behavior:'smooth'});window.scrollTo({top:0,behavior:'smooth'});}} className="w-full rounded-lg border border-white/20 bg-white/[.06] px-3 py-2.5 text-[10px] font-extrabold text-white transition hover:bg-white/10">Discover More Sports</button></div></div>:
    <div className="p-2.5">
      <div className="mb-2 flex items-center justify-between rounded-md bg-[#171c1e] px-2.5 py-2"><div><p className="text-[9px] font-bold text-white/55">BOOKING CODE</p><p className="text-sm font-black tracking-wider">{slipBookingCode}</p></div><button onClick={shareSlipBookingCode} className="rounded-md bg-[#1769e0] px-2.5 py-1.5 text-[10px] font-extrabold"><Share2 size={12} className="mr-1 inline"/>Share</button></div>
      <div className="space-y-1.5">{picks.map(p=><div key={p.key} className="relative rounded-md border border-white/10 bg-[#252c2f] px-2.5 py-2 pr-8"><button aria-label="Remove pick" onClick={()=>setPicks(old=>old.filter(x=>x.key!==p.key))} className="absolute right-2 top-2 text-white/45 hover:text-white"><X size={14}/></button><p className="text-[10px] font-bold leading-4">{p.home} - {p.away}</p><p className="mt-1 text-[9px] text-white/55">{p.selection} · {p.league}</p><p className="mt-1 text-[11px] font-black text-[#9bd900]">{p.price.toFixed(2)}</p></div>)}</div>
      <label htmlFor="betslip-stake" className="mt-3 block text-[10px] font-bold">Stake (UGX)</label><input id="betslip-stake" type="number" min="1" step="1" value={stake} onChange={e=>setStake(e.target.value)} className="mt-1 w-full rounded-md border border-white/20 bg-[#171c1e] px-3 py-2 text-xs text-white outline-none focus:border-[#1769e0]"/>
      <p className="mt-1 text-[9px] text-white/50">Min Stake is UGX 1.00</p>
      <div className="mt-3 space-y-1 text-[10px]"><div className="flex justify-between"><span>Odds:</span><b>{combined.toFixed(2)}</b></div><div className="flex justify-between"><span>Potential Winnings:</span><b>UGX {potentialWinnings.toLocaleString('en-UG',{minimumFractionDigits:2,maximumFractionDigits:2})}</b></div><div className="flex justify-between"><span>Win Bonus:</span><b>UGX {winBonus.toFixed(2)}</b></div><div className="flex justify-between text-xs font-black"><span>Payout:</span><b>UGX {(payout+winBonus).toLocaleString('en-UG',{minimumFractionDigits:2,maximumFractionDigits:2})}</b></div></div>
      <div className="mt-3 rounded-md bg-[#126b7c] px-3 py-2 text-[10px] leading-4">Build your betslip by adding more selections. <b className="underline">Read more</b></div>
      <button onClick={()=>setAuthMode('login')} className="mt-3 w-full rounded-md bg-[#1769e0] px-3 py-3 text-xs font-extrabold text-white">Log In to Place Bet</button>
      <p className="mt-2 text-center text-[9px] text-white/50">Don’t have an account? <button onClick={()=>setAuthMode('join')} className="font-bold underline text-white">Join Now</button></p>
    </div>}
  </section>;

  return <div className="min-h-screen pb-40 md:pb-0">
    <header className="sticky top-0 z-30 bg-[#071b49] text-white shadow-md">
      <div className="mx-auto flex h-[62px] max-w-[1480px] items-center gap-4 px-3 sm:px-5 lg:gap-7">
        <button aria-label="Open menu" onClick={()=>setMobileMenu(v=>!v)} className="rounded-md p-1.5 text-white/80 hover:bg-white/10 lg:hidden"><Menu size={22}/></button>
        <Brand/>
        <div className="hidden max-w-[520px] flex-1 items-center rounded-full border border-white/15 bg-white/[.08] px-3 md:flex"><Search size={17} className="shrink-0 text-blue-100/70"/><input value={query} onChange={e=>setQuery(e.target.value)} placeholder="Search teams, leagues or matches…" className="w-full rounded-full bg-transparent px-3 py-2.5 text-sm text-white outline-none ring-0 focus:rounded-full focus:outline-none focus:ring-0 placeholder:text-blue-100/60"/></div>
        <div className="ml-auto flex shrink-0 items-center gap-1.5 sm:gap-2"><button onClick={()=>setAuthMode('login')} className="rounded-full border border-white/25 bg-white/[.06] px-3 py-2 text-[11px] font-extrabold tracking-wide text-white shadow-sm transition hover:border-white/50 hover:bg-white/10 sm:px-4 sm:text-sm">Log in</button><button onClick={()=>setAuthMode('join')} className="rounded-full bg-gradient-to-r from-[#2d7df0] to-[#1769e0] px-3.5 py-2 text-[11px] font-black tracking-wide text-white shadow-[0_4px_12px_rgba(23,105,224,.35)] ring-1 ring-white/10 transition hover:brightness-110 sm:px-5 sm:text-sm">Join now <span className="ml-0.5 hidden xs:inline">↗</span></button><button onClick={()=>setAccountDrawerOpen(true)} aria-label="Open account options" title="Account" className="grid h-9 w-9 shrink-0 place-items-center rounded-full border border-white/30 bg-white/10 text-white transition hover:bg-white/20"><UserRound size={18}/></button></div>
      </div>
      <nav aria-label="Main navigation" className="flex h-12 items-center gap-1 overflow-x-auto border-t border-white/10 bg-[#091f50] px-3 text-xs font-bold sm:gap-2 sm:px-6">
        <button aria-label="Home" title="Home" onClick={()=>{chooseSport('Football');setFilter('all')}} className="flex h-9 w-10 shrink-0 items-center justify-center rounded-xl text-white transition hover:bg-white/10"><Home size={18}/></button>
        {[
          {label:'Sports',icon:<Trophy size={15}/>,count:'24',click:()=>chooseSport('Football')},
          {label:'Live',icon:<Activity size={15}/>,count:'8',click:()=>{setSport('All');setSelectedLeague('');setSelectedCountry('');setFilter('live');setMobileMenu(false)}},
          {label:'Casino',icon:<Dices size={15}/>,count:'12',click:()=>setNotice('Casino games will be available when an approved casino provider is connected.')},
          {label:'Virtuals',icon:<Gamepad2 size={15}/>,count:'6',click:()=>setNotice('Virtual games will be available when an approved virtual sports provider is connected.')},
          {label:'Popular',icon:<Flame size={15}/>,count:'10',click:()=>{chooseSport('Football');setFilter('all')}},
          {label:'Outrights',icon:<Award size={15}/>,count:'4',click:()=>setNotice('Outright markets will appear when a live sportsbook feed is integrated.')}
        ].map(item=><button key={item.label} onClick={item.click} className="flex shrink-0 items-center gap-1.5 rounded-xl px-2.5 py-2 text-blue-50 transition hover:bg-white/10 sm:px-3"><span className="text-blue-200">{item.icon}</span><span>{item.label}</span><span className="rounded-full bg-white/10 px-1.5 py-0.5 text-[9px] font-extrabold leading-none text-blue-100">{item.count}</span></button>)}
      </nav>
    </header>

    {accountDrawerOpen&&<div className="fixed inset-0 z-[75]" role="dialog" aria-modal="true" aria-label="Account options">
      <button aria-label="Close account drawer" onClick={()=>setAccountDrawerOpen(false)} className="absolute inset-0 h-full w-full bg-black/60 backdrop-blur-[2px]"/>
      <aside className="absolute inset-y-0 right-0 flex w-[min(88vw,360px)] flex-col border-l border-white/10 bg-[#202629] text-white shadow-2xl">
        <div className="flex items-center justify-between border-b border-white/10 bg-[#171c1e] px-5 py-5"><div className="flex items-center gap-3"><span className="grid h-10 w-10 place-items-center rounded-full bg-[#1769e0]/20 text-[#79adff]"><UserRound size={20}/></span><div><h2 className="text-sm font-extrabold">Account</h2><p className="mt-0.5 text-[10px] text-white/55">Welcome to DailyBet</p></div></div><button onClick={()=>setAccountDrawerOpen(false)} aria-label="Close drawer" className="rounded-full bg-white/10 p-2 text-white/70 hover:bg-white/20"><X size={18}/></button></div>
        <div className="flex-1 space-y-2 p-4">
          <button onClick={()=>{setAccountDrawerOpen(false);setNotice('Deposits will be available when the secure wallet and payment provider are connected.')}} className="flex w-full items-center gap-3 rounded-xl border border-white/10 bg-[#2a3235] px-4 py-3.5 text-left transition hover:bg-[#343e42]"><Wallet size={19} className="text-[#79adff]"/><span className="flex-1 text-xs font-bold">Deposit</span><ChevronDown size={15} className="-rotate-90 text-white/40"/></button>
          <div className="flex items-center justify-between rounded-xl border border-white/10 bg-[#2a3235] px-4 py-3.5"><div className="flex items-center gap-3">{darkTheme?<Moon size={19} className="text-[#79adff]"/>:<Sun size={19} className="text-amber-300"/>}<div><p className="text-xs font-bold">Dark theme</p><p className="mt-0.5 text-[10px] text-white/50">{darkTheme?'Dark appearance enabled':'Switch to a darker appearance'}</p></div></div><button role="switch" aria-checked={darkTheme} aria-label="Toggle dark theme" onClick={()=>setDarkTheme(v=>!v)} className={"relative h-6 w-11 rounded-full transition "+(darkTheme?"bg-[#1769e0]":"bg-white/20")}><span className={"absolute top-1 h-4 w-4 rounded-full bg-white shadow transition-all "+(darkTheme?"left-6":"left-1")}/></button></div>
          <button onClick={()=>{setAccountDrawerOpen(false);setNotice('Help and support information will be available soon.')}} className="flex w-full items-center gap-3 rounded-xl border border-white/10 bg-[#2a3235] px-4 py-3.5 text-left transition hover:bg-[#343e42]"><CircleHelp size={19} className="text-[#79adff]"/><span className="flex-1 text-xs font-bold">Help & support</span><ChevronDown size={15} className="-rotate-90 text-white/40"/></button>
        </div>
        <div className="space-y-2 border-t border-white/10 p-4"><button onClick={()=>{setAccountDrawerOpen(false);setAuthMode('join')}} className="w-full rounded-xl bg-[#1769e0] px-4 py-3.5 text-xs font-extrabold text-white shadow-lg shadow-blue-900/20">Join Now</button><button onClick={()=>{setAccountDrawerOpen(false);setAuthMode('login')}} className="w-full rounded-xl border border-white/25 bg-white/[.06] px-4 py-3.5 text-xs font-extrabold text-white hover:bg-white/10">Log In</button></div>
      </aside>
    </div>}
    {mobileMenu && <div className="fixed inset-0 z-[70] lg:hidden" role="dialog" aria-modal="true" aria-label="Sports menu"><button aria-label="Close menu" onClick={()=>setMobileMenu(false)} className="absolute inset-0 h-full w-full bg-[#04112f]/65 backdrop-blur-[2px]"/><aside className="absolute inset-y-0 left-0 flex w-[min(88vw,360px)] flex-col overflow-hidden rounded-r-2xl border-r border-white/20 bg-[#f7f9fd] shadow-2xl"><div className="flex items-center justify-between bg-[#071b49] px-4 py-4 text-white"><div className="flex items-center gap-3"><img src="/images/dailybet-icon.svg" alt="" className="h-9 w-9 rounded-lg"/><div><p className="text-sm font-black">Sports menu</p><p className="mt-0.5 text-[10px] text-blue-100/70">Find your next match</p></div></div><button aria-label="Close menu" onClick={()=>setMobileMenu(false)} className="rounded-full bg-white/10 p-2 text-white transition hover:bg-white/20"><X size={19}/></button></div><div className="flex-1 overflow-y-auto p-3 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"><label className="mb-3 flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-3"><Search size={16} className="text-slate-400"/><input value={query} onChange={e=>setQuery(e.target.value)} placeholder="Search teams or leagues…" className="min-w-0 flex-1 bg-transparent py-3 text-sm text-slate-800 outline-none placeholder:text-slate-400"/></label><div className="mb-4 grid grid-cols-2 gap-2">{[{name:"Football",icon:"⚽"},{name:"Basketball",icon:"🏀"},{name:"eFootball",icon:"🎮"},{name:"Tennis",icon:"🎾"}].map(item=><button key={item.name} onClick={()=>chooseSport(item.name)} className={"flex min-h-[66px] flex-col items-center justify-center gap-1.5 rounded-xl border px-2 py-2 text-[11px] font-extrabold transition "+(sport===item.name?"border-[#1769e0] bg-blue-50 text-[#1769e0] shadow-sm":"border-slate-200 bg-white text-slate-600 hover:border-blue-200")}><span className="text-xl leading-none">{item.icon}</span>{item.name}</button>)}</div>{[{key:"leagues",title:"LEAGUES",icon:<Trophy size={14}/>,items:sportCatalog.leagues,type:"league"},{key:"popular",title:"POPULAR COUNTRIES",icon:<Flame size={14}/>,items:sportCatalog.popular,type:"country"},{key:"other",title:"OTHER COUNTRIES",icon:<Globe size={14}/>,items:sportCatalog.other,type:"country"}].map(section=><section key={section.key} className="mb-3 overflow-hidden rounded-xl border border-slate-200 bg-white"><button onClick={()=>setOpenSections(old=>({...old,[section.key]:!old[section.key as keyof typeof old]}))} aria-expanded={openSections[section.key as keyof typeof openSections]} className="flex w-full items-center justify-between bg-slate-50 px-3 py-3 text-left"><span className="flex items-center gap-2 text-[10px] font-black tracking-[1.2px] text-slate-600"><span className="text-[#1769e0]">{section.icon}</span>{section.title}</span><ChevronDown size={15} className={"text-slate-400 transition-transform "+(openSections[section.key as keyof typeof openSections]?"":"-rotate-90")}/></button>{openSections[section.key as keyof typeof openSections]&&<div className="space-y-0.5 p-1.5">{section.items.map((item:any)=>{const count=section.type==="league"?leagueCount(item.name):countryCount(item.region);const active=section.type==="league"?selectedLeague===item.name:selectedCountry===item.region;return <button key={item.name} onClick={()=>section.type==="league"?chooseLeague(item.name):chooseCountry(item.region)} className={"group flex w-full items-center gap-2 rounded-lg px-2 py-2 text-left transition "+(active?"bg-blue-50 text-[#1769e0]":"text-slate-600 hover:bg-slate-50")}><span className="grid h-8 w-8 shrink-0 place-items-center rounded-full border border-slate-100 bg-white text-base shadow-sm"><FlagBadge flag={item.flag||item.icon} icon={item.icon}/></span><span className="min-w-0 flex-1 truncate text-[11px] font-semibold">{item.name}</span><span className="min-w-[21px] rounded-full bg-slate-100 px-1.5 py-1 text-center text-[9px] font-extrabold tabular-nums text-slate-500">{count}</span><ChevronDown size={13} className="-rotate-90 text-slate-300 transition group-hover:text-[#1769e0]"/></button>})}</div>}</section>)}{(selectedLeague||selectedCountry)&&<button onClick={()=>{setSelectedLeague("");setSelectedCountry("");setSport("Football");setFilter("all");setMobileMenu(false)}} className="mb-3 w-full rounded-xl border border-blue-100 bg-blue-50 px-3 py-2.5 text-[11px] font-extrabold text-[#1769e0]">Clear selection</button>}<div className="rounded-xl border border-emerald-100 bg-emerald-50 p-3"><p className="text-[10px] font-extrabold text-emerald-800">Play responsibly</p><p className="mt-1 text-[10px] leading-4 text-emerald-800/70">Only bet what you can afford to lose.</p></div></div><div className="border-t border-slate-200 bg-white p-3"><button onClick={()=>{setMobileMenu(false);setNotice("Account and wallet features are not connected yet.")}} className="w-full rounded-xl bg-[#071b49] px-4 py-3 text-xs font-extrabold text-white">Account & wallet <span className="float-right">→</span></button></div></aside></div>}

    <div className="mx-auto grid max-w-[1480px] grid-cols-1 items-start gap-4 px-2.5 py-4 sm:px-4 lg:grid-cols-[205px_minmax(0,1fr)_300px] lg:gap-4 xl:grid-cols-[220px_minmax(0,1fr)_320px]">
      <aside className="hidden max-h-[calc(100vh-140px)] overflow-y-hidden overscroll-contain [scrollbar-width:none] [&::-webkit-scrollbar]:hidden rounded-2xl border border-slate-200/80 bg-white p-3 shadow-[0_8px_28px_rgba(7,27,73,.06)] hover:overflow-y-auto lg:block">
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
      </main>

      <aside className="hidden max-h-[calc(100vh-140px)] space-y-3 overflow-y-auto overscroll-y-contain touch-pan-y [scrollbar-width:none] [&::-webkit-scrollbar]:hidden lg:block">        <section className="rounded-xl border border-slate-200 bg-white p-3 shadow-sm">
          <label htmlFor="booking-code" className="mb-2 flex items-center gap-2 text-[10px] font-black tracking-wide text-slate-600"><Search size={14}/>BOOKING CODE SEARCH</label>
          <div className="flex flex-col gap-2">
            <input id="booking-code" value={bookingCode} onChange={e=>setBookingCode(e.target.value)} onKeyDown={e=>{if(e.key==='Enter')loadBetslip()}} placeholder="Enter booking code" className="w-full rounded-lg border border-slate-200 bg-white px-3 py-2.5 text-xs outline-none focus:border-blue-400 focus:outline-none focus:ring-0"/>
            <button onClick={loadBetslip} className="w-full rounded-lg bg-[#1769e0] px-3 py-2.5 text-[11px] font-extrabold text-white transition hover:bg-[#0d54bd]">Load Betslip</button>
          </div>
        </section>
{slip}<section className="rounded-xl border border-slate-200 bg-white p-4 shadow-sm"><div className="flex items-center gap-2 text-sm font-extrabold"><Sparkles size={17} className="text-[#1769e0]"/>New to DailyBet?</div><p className="mt-2 text-[11px] leading-5 text-slate-500">A clear, mobile-friendly home for the sports and markets you follow. Account and payment features are being prepared.</p><button onClick={()=>setAuthMode('join')} className="mt-3 text-xs font-extrabold text-[#1769e0]">Create an account →</button></section><section className="rounded-xl bg-[#071b49] p-4 text-white"><div className="flex items-center gap-2 text-xs font-extrabold"><Zap size={15} className="text-blue-300"/>DailyBet promise</div><p className="mt-2 text-[11px] leading-5 text-blue-100/75">A simple experience, transparent selections and responsible play at every step.</p></section></aside>
    </div>

    <footer className="mx-auto flex max-w-[1480px] flex-col gap-2 px-4 pb-8 pt-2 text-[10px] leading-5 text-slate-400 sm:flex-row sm:items-center sm:justify-between"><span>© 2026 DailyBet · UI preview</span><span>Help · Terms · Privacy · Responsible play</span><span className="font-bold">18+ only · Play responsibly</span></footer>

    <div className="fixed inset-x-0 bottom-0 z-40 lg:hidden">
      <section aria-live="polite" className="border-t border-blue-300/20 bg-[#0b2458] px-3 pb-2 pt-2 text-white shadow-[0_-6px_24px_rgba(7,27,73,.25)]">
        <div className="mb-1 flex items-center justify-between gap-2">
          <p className="text-[11px] font-extrabold leading-4">{picks.length===0 ? 'Add legs for up to a 125% Win Bonus' : `Combined odds: ${combined.toFixed(2)} · Win bonus: ${winBonus}%`}</p>
          {picks.length>0 && <button onClick={()=>setSlipOpen(true)} className="shrink-0 rounded-full bg-white/10 px-2.5 py-1 text-[10px] font-extrabold text-blue-100">View slip ({picks.length})</button>}
        </div>
        {picks.length>0 && <div className="max-h-14 overflow-y-auto text-[10px] leading-4 text-blue-100/80">{bonusPicks.join('  •  ')}</div>}
      </section>
      <nav aria-label="Mobile navigation" className="flex justify-around border-t border-white/10 bg-[#071b49]/95 px-1 pb-[max(10px,env(safe-area-inset-bottom))] pt-2.5 shadow-[0_-8px_28px_rgba(7,27,73,.32)] backdrop-blur-xl">
        {[{label:"Menu",icon:<Menu size={19}/>,click:()=>setMobileMenu(true)},{label:"Live",icon:<Activity size={19}/>,click:()=>{setSport("All");setFilter("live");setMobileMenu(false)}},{label:"Sports",icon:<Flame size={19}/>,click:()=>{chooseSport("Football");setFilter("all")}},{label:"Bet slip",icon:<Ticket size={19}/>,click:()=>setSlipOpen(true)},{label:"Account",icon:<Wallet size={19}/>,click:()=>setNotice("Account and wallet features are not connected yet.")}].map((item,i)=><button key={item.label} onClick={item.click} className={"relative flex min-w-[54px] flex-col items-center gap-1 rounded-xl px-3 py-1.5 text-[9px] font-extrabold transition "+((i===0&&mobileMenu)||(i===3&&slipOpen)?"bg-white/10 text-white":"text-blue-100/75 hover:bg-white/[.07] hover:text-white")}><span className="relative">{item.icon}{i===3&&picks.length>0&&<span className="absolute -right-2 -top-2 grid h-4 min-w-4 place-items-center rounded-full bg-[#1769e0] px-1 text-[9px] text-white">{picks.length}</span>}</span>{item.label}</button>)}
      </nav>
    </div>

    {showBackToTop && <button onClick={()=>{mainRef.current?.scrollTo({top:0,behavior:"smooth"});window.scrollTo({top:0,behavior:"smooth"});}} className="fixed bottom-24 left-1/2 z-30 inline-flex -translate-x-1/2 items-center gap-2 rounded-full border border-[#173a78] bg-[#071b49] px-4 py-3 text-xs font-extrabold text-white shadow-[0_8px_24px_rgba(7,27,73,.3)] transition hover:border-[#2d7df0] hover:bg-[#103e8d] lg:bottom-6" aria-label="Back to top"><ArrowDown size={14} className="rotate-180"/>Back to top</button>}
    {slipOpen&&<div className="fixed inset-0 z-50 flex items-end justify-center bg-[#071b49]/55 sm:items-center lg:hidden" onClick={e=>{if(e.target===e.currentTarget)setSlipOpen(false)}}><div className="max-h-[88vh] w-full overflow-y-auto rounded-t-2xl bg-white p-3 pb-[max(16px,env(safe-area-inset-bottom))] shadow-2xl sm:max-w-md sm:rounded-2xl">{slip}</div></div>}
    {shareModalOpen&&<div className="fixed inset-0 z-[80] flex items-center justify-center bg-black/65 px-4 py-6" onClick={e=>{if(e.target===e.currentTarget)setShareModalOpen(false)}}>
      <section role="dialog" aria-modal="true" aria-labelledby="share-betslip-title" className="relative w-full max-w-[420px] rounded-2xl border border-white/10 bg-[#242a2d] px-5 pb-6 pt-4 text-white shadow-2xl">
        <div className="flex items-center justify-between">
          <h2 id="share-betslip-title" className="text-base font-extrabold">Share Your Betslip</h2>
          <button onClick={()=>setShareModalOpen(false)} aria-label="Close share dialog" className="grid h-8 w-8 place-items-center rounded-full bg-[#30383b] text-white/75 hover:bg-[#3b4448]"><X size={19}/></button>
        </div>
        <div className="mt-4 flex items-center justify-center gap-3">
          <a href={`https://wa.me/?text=${encodeURIComponent('DailyBet booking code: '+slipBookingCode)}`} target="_blank" rel="noreferrer" aria-label="Share on WhatsApp" className="grid h-10 w-10 place-items-center rounded-lg border border-white/80 text-white transition hover:bg-white/10"><MessageCircle size={23}/></a>
          <button onClick={copyBookingCode} aria-label="Copy booking code" className="grid h-10 w-10 place-items-center rounded-lg border border-white/80 text-white transition hover:bg-white/10"><Link2 size={22}/></button>
          <a href={`https://twitter.com/intent/tweet?text=${encodeURIComponent('DailyBet booking code: '+slipBookingCode)}`} target="_blank" rel="noreferrer" aria-label="Share on X" className="grid h-10 w-10 place-items-center rounded-lg border border-white/80 text-[25px] leading-none text-white transition hover:bg-white/10">𝕏</a>
          <a href={`https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(window.location.href)}&quote=${encodeURIComponent('DailyBet booking code: '+slipBookingCode)}`} target="_blank" rel="noreferrer" aria-label="Share on Facebook" className="grid h-10 w-10 place-items-center rounded-lg border border-white/80 text-white transition hover:bg-white/10"><Facebook size={22}/></a>
        </div>
        <div className="mt-4 text-center">
          <p className="text-xs font-extrabold">Booking Code:</p>
          <button onClick={copyBookingCode} className="mt-2 inline-flex items-center gap-2 text-sm font-extrabold underline decoration-white/70 underline-offset-2">
            {bookingCodeCopied?<Check size={19}/>:<Copy size={19}/>}
            <span>{slipBookingCode}</span>
          </button>
          {bookingCodeCopied&&<p className="mt-1 text-[10px] font-semibold text-[#9bd900]">Copied!</p>}
        </div>
      </section>
    </div>}
    {authMode&&<div className="fixed inset-0 z-[70] flex items-start justify-center overflow-y-auto bg-black/65 px-3 py-6 sm:items-center"><section role="dialog" aria-modal="true" aria-labelledby="auth-title" className="my-auto w-full max-w-[560px] overflow-hidden rounded-2xl border border-white/10 bg-[#242a2d] text-white shadow-2xl">
      <div className="flex items-center justify-between border-b border-white/10 px-4 py-3"><div className="flex gap-2"><button onClick={()=>setAuthMode('login')} className={'rounded-full px-4 py-2 text-xs font-bold '+(authMode==='login'?'bg-[#454d50]':'text-white/65')}>Log In</button><button onClick={()=>setAuthMode('join')} className={'rounded-full px-4 py-2 text-xs font-bold '+(authMode==='join'?'bg-[#454d50]':'text-white/65')}>Join Now</button></div><button onClick={()=>setAuthMode(null)} aria-label="Close" className="rounded p-1 text-white/65"><X size={19}/></button></div>
      <form onSubmit={e=>{e.preventDefault();setAuthMode(null);setNotice(authMode==='login'?'Login service is not connected yet.':'Registration service is not connected yet.')}} className="space-y-3 p-4">
        <h2 id="auth-title" className="mb-1 text-base font-extrabold">{authMode==='login'?'Log In':'Join DailyBet'}</h2>
        <label className="block text-xs font-semibold">Mobile Number<div className="mt-1 flex overflow-hidden rounded-lg border border-white/35"><span className="flex items-center border-r border-white/20 bg-[#1b2022] px-3 text-xs">🇺🇬　+256</span><input required inputMode="numeric" pattern="[0-9]{9}" placeholder="123456789" className="min-w-0 flex-1 bg-transparent px-3 py-2.5 text-sm outline-none"/></div></label>
        <label className="block text-xs font-semibold">Password<input required minLength={4} type="password" placeholder="Password" className="mt-1 w-full rounded-lg border border-white/35 bg-transparent px-3 py-2.5 text-sm outline-none"/></label>
        {authMode==='login'?<><label className="flex items-center gap-2 text-xs text-white/80"><input type="checkbox"/>Keep me logged in on this device</label><button type="button" onClick={()=>setNotice('Password recovery will be available when account services are connected.')} className="w-full text-center text-xs font-bold underline">Forgot Password?</button></>:<>
          <label className="block text-xs font-semibold">First Name<input required className="mt-1 w-full rounded-lg border border-white/35 bg-transparent px-3 py-2.5 text-sm outline-none"/></label>
          <label className="block text-xs font-semibold">Last Name<input required className="mt-1 w-full rounded-lg border border-white/35 bg-transparent px-3 py-2.5 text-sm outline-none"/></label>
          <label className="block text-xs font-semibold">Location<select required defaultValue="" className="mt-1 w-full rounded-lg border border-white/35 bg-[#242a2d] px-3 py-2.5 text-sm"><option value="" disabled>Select district</option>{['Kampala','Wakiso','Mukono','Jinja','Mbarara','Gulu','Lira','Mbale','Masaka','Arua','Fort Portal','Hoima','Other'].map(x=><option key={x}>{x}</option>)}</select></label>
          <label className="block text-xs font-semibold">Nationality<select className="mt-1 w-full rounded-lg border border-white/35 bg-[#242a2d] px-3 py-2.5 text-sm"><option>Ugandan</option><option>Other</option></select></label>
          <label className="block text-xs font-semibold">National Identification Number<input className="mt-1 w-full rounded-lg border border-white/35 bg-transparent px-3 py-2.5 text-sm outline-none"/></label>
          <p className="text-[10px] leading-4 text-white/60">Don’t know your NIN? Dial *216# with your Application ID to check, or contact NIRA for help.</p>
        </>}
        <button type="submit" className="w-full rounded-lg bg-[#1769e0] px-4 py-3 text-xs font-extrabold">{authMode==='login'?'Log In':'Join Now'}</button>
        <div className="flex items-center gap-3 py-1 text-[10px] text-white/55"><span className="h-px flex-1 bg-white/25"/>or<span className="h-px flex-1 bg-white/25"/></div>
        <p className="text-center text-xs">{authMode==='login'?'Don’t have an account?':'Already have an account?'} <button type="button" onClick={()=>setAuthMode(authMode==='login'?'join':'login')} className="font-bold underline">{authMode==='login'?'Join Now':'Log In'}</button></p>
        {authMode==='join'&&<p className="text-center text-[10px] text-white/55">By creating an account you accept the <u>Terms and Conditions</u>.</p>}
      </form>
    </section></div>}
    {notice&&<div role="status" className="fixed bottom-20 left-1/2 z-[60] flex w-[calc(100%-24px)] max-w-lg -translate-x-1/2 items-start gap-3 rounded-xl bg-[#071b49] px-4 py-3.5 text-xs leading-5 text-white shadow-xl lg:bottom-6"><Smartphone size={17} className="mt-0.5 shrink-0 text-blue-300"/><p className="flex-1">{notice}</p><button aria-label="Dismiss" onClick={()=>setNotice('')} className="shrink-0 text-white/70 hover:text-white"><X size={17}/></button></div>}
  </div>;
}
