
import React, { useEffect, useState } from 'react';
import { createRoot } from 'react-dom/client';
import {
  Home, Target, Trophy, Users, Zap, Gift,
  Flame, ShieldCheck, Coins, Crown, Swords
} from 'lucide-react';
import './style.css';

function WolfMark() {
  return (
    <svg viewBox="0 0 200 200" className="wolf-model">
      <defs>
        <linearGradient id="fur" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#f3d49a" />
          <stop offset="48%" stopColor="#a8793c" />
          <stop offset="100%" stopColor="#38271b" />
        </linearGradient>
        <linearGradient id="eye" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#fff1a8" />
          <stop offset="100%" stopColor="#e49a27" />
        </linearGradient>
      </defs>
      <path d="M43 82 L28 12 L82 48 Q100 37 118 48 L172 12 L157 82 Q181 119 151 157 L100 188 L49 157 Q19 119 43 82Z" fill="url(#fur)" stroke="#f0c477" strokeWidth="3"/>
      <path d="M47 72 L39 28 L76 57Z M153 72 L161 28 L124 57Z" fill="#38251c"/>
      <path d="M48 98 Q69 76 91 99 L82 113 Q62 110 48 98Z" fill="url(#eye)"/>
      <path d="M152 98 Q131 76 109 99 L118 113 Q138 110 152 98Z" fill="url(#eye)"/>
      <path d="M58 96 L82 102 M142 96 L118 102" stroke="#21160f" strokeWidth="5" strokeLinecap="round"/>
      <path d="M70 127 Q100 112 130 127 L117 157 L100 169 L83 157Z" fill="#dbc39b"/>
      <path d="M87 137 Q100 128 113 137 L100 150Z" fill="#211711"/>
      <path d="M100 150 L100 163 M100 163 Q88 172 79 162 M100 163 Q112 172 121 162" fill="none" stroke="#38271b" strokeWidth="3" strokeLinecap="round"/>
    </svg>
  );
}

function App() {
  const [coins, setCoins] = useState(1250);
  const [energy, setEnergy] = useState(500);
  const [tab, setTab] = useState('hunt');
  const [taps, setTaps] = useState(0);
  const [notice, setNotice] = useState('Your hunt starts now.');
  const [floating, setFloating] = useState(false);

  useEffect(() => {
    const tg = window.Telegram?.WebApp;
    tg?.ready();
    tg?.expand();

    if (tg?.initDataUnsafe?.user?.first_name) {
      setNotice(`Welcome, ${tg.initDataUnsafe.user.first_name}.`);
    }
  }, []);

  useEffect(() => {
    const timer = setInterval(() => {
      setEnergy(e => Math.min(500, e + 1));
    }, 1200);
    return () => clearInterval(timer);
  }, []);

  const tap = () => {
    if (energy <= 0) {
      setNotice('Energy depleted. Recharge and return.');
      return;
    }

    setCoins(c => c + 1);
    setEnergy(e => e - 1);
    setTaps(t => t + 1);
    setFloating(true);
    setNotice('The hunt continues.');

    setTimeout(() => setFloating(false), 450);
  };

  const nav = [
    { id: 'hunt', label: 'HUNT', icon: Home },
    { id: 'missions', label: 'MISSIONS', icon: Target },
    { id: 'rank', label: 'RANK', icon: Trophy },
    { id: 'friends', label: 'FRIENDS', icon: Users }
  ];

  return (
    <main className="app-shell">
      <header className="topbar">
        <div className="brand">
          <div className="brand-mark"><WolfMark /></div>
          <div>
            <b>HUNTER</b>
            <small>THE HUNT IS ON</small>
          </div>
        </div>
        <div className="season">
          SEASON 01 <span>LIVE</span>
        </div>
      </header>

      <section className="welcome">
        <div className="eyebrow">
          <Flame size={14}/> WELCOME, HUNTER
        </div>
        <h1>ENTER THE<br/><em>WILD.</em></h1>
        <p>{notice}</p>
      </section>

      <section className="balance-card">
        <div className="balance-label">YOUR HUNTER POINTS</div>
        <div className="balance-value">
          <span className="coin">H</span>
          {coins.toLocaleString()}
        </div>
        <div className="balance-foot">
          <span><Zap size={12}/> {energy} / 500 ENERGY</span>
          <span>{taps} TAPS</span>
        </div>
        <div className="energy-track">
          <div style={{ width: `${energy / 5}%` }} />
        </div>
      </section>

      {tab === 'hunt' && (
        <section className="hunt-area">
          <div className="arena-label">
            <Swords size={14}/> WOLF TERRITORY
          </div>

          <button className="tap-orb" onClick={tap}>
            <span className="orb-ring" />
            <span className="wolf-stage">
              <WolfMark />
            </span>
            {floating && <span className="floating-point">+1</span>}
            <b>TAP TO HUNT</b>
            <small>+1 HUNTER POINT</small>
          </button>

          <p className="tap-hint">Touch the wolf to collect points</p>
        </section>
      )}

      {tab === 'missions' && (
        <section className="panel">
          <h2><Target size={18}/> DAILY MISSIONS</h2>
          <div className="mission">
            <div><b>First Hunt</b><small>Make your first 100 taps</small></div>
            <strong>+100</strong>
          </div>
          <div className="mission">
            <div><b>Daily Hunter</b><small>Open HUNTER today</small></div>
            <strong>+25</strong>
          </div>
          <p className="muted">Mission rewards activate after server connection.</p>
        </section>
      )}

      {tab === 'rank' && (
        <section className="panel">
          <h2><Trophy size={18}/> TOP HUNTERS</h2>
          {[
            ['01', 'ShadowWolf', '24,850'],
            ['02', 'NightHunter', '19,420'],
            ['03', 'AlphaX', '16,100']
          ].map(player => (
            <div className="rank-row" key={player[0]}>
              <span>{player[0]}</span>
              <b>{player[1]}</b>
              <strong>{player[2]}</strong>
            </div>
          ))}
          <p className="muted">Preview leaderboard. Live rankings need the backend.</p>
        </section>
      )}

      {tab === 'friends' && (
        <section className="panel">
          <h2><Users size={18}/> HUNT TOGETHER</h2>
          <p className="muted">
            Invite your friends and build your hunting team.
          </p>
          <div className="invite-box">
            YOUR INVITE LINK
            <b>Available after Telegram connection</b>
          </div>
        </section>
      )}

      <section className="reward-note">
        <ShieldCheck size={16}/>
        <span>Points are in-game points, not USDT. Official reward rules will be published before payouts.</span>
      </section>

      <nav className="bottom-nav">
        {nav.map(item => {
          const Icon = item.icon;
          return (
            <button
              key={item.id}
              className={tab === item.id ? 'active' : ''}
              onClick={() => setTab(item.id)}
            >
              <Icon size={19}/>
              <span>{item.label}</span>
            </button>
          );
        })}
      </nav>
    </main>
  );
}

createRoot(document.getElementById('root')).render(<App />);
