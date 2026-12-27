import React, { useState, useEffect, useRef } from 'react';
import FloatingDock from './components/FloatingDook';
import ProfileCard from './components/ProfileCard';
import NowPlayingCard from './components/NowPlayingCard';
import PlatformsCard from './components/PlatformsCard';
import AchievementsCard from './components/AchievementsCard';
import SecretModal from './components/SecretModal';
import SettingsDrawer from './components/SettingsDrawer';
import lizzyAvatar from './assets/Img/1_2.webp';

const defaultTheme = {
  accent: '#FF2A85',
  backdrop: 'dark',
  bgImage: '',
  widgets: {
    stats: true,
    featured: true,
    platforms: true,
    achievements: true,
  },
};

const defaultProfile = {
  name: 'LIZZY',
  handle: 'exams/dead',
  status: 'Online',
  bio: 'Gaming, late nights, and surviving exams.',
  psId: 'LIZZY_PS',
  mobileId: 'Mobile',
  avatar: lizzyAvatar,
};

const defaultFeaturedGame = {
  title: 'Genshin Impact',
  platform: 'PS5 / Mobile',
  progress: 68,
  milestone: 'comfort game :D • Archon Quest & Spiral',
  cover:
    'https://images.unsplash.com/photo-1661347999669-e935ec73f76b?q=80&w=870&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D',
};

const defaultPlatformStats = {
  psCompleted: 14,
  psTotal: 22,
  psHours: 310,
  mobileCompleted: 8,
  mobileTotal: 8,
  mobileHours: 671,
  mobileGames: [
    { id: 'persona-4-golden', title: 'Persona 4 Golden', mode: 'JRPG / Story', hours: 95, progress: 88 },
    { id: 'osu', title: 'osu!', mode: 'Rhythm / Standard', hours: 74, progress: 72 },
    { id: 'genshin-impact', title: 'Genshin Impact', mode: 'Comfort Game & Spiral', hours: 190, progress: 92 },
    { id: 'roblox', title: 'Roblox', mode: 'Co-op & Minigames', hours: 68, progress: 80 },
    { id: 'needy-streamer-overload', title: 'Needy Streamer Overload', mode: 'Visual Novel / Sim', hours: 48, progress: 79 },
    { id: 'minecraft', title: 'Minecraft', mode: 'Survival & Creative', hours: 112, progress: 85 },
    { id: 'among-us', title: 'Among Us', mode: 'Social Deduction', hours: 34, progress: 64 },
    { id: 'geometry-dash', title: 'Geometry Dash', mode: 'Platformer & Demons', hours: 90, progress: 76 },
  ],
};

const defaultAchievements = [
  { id: 'a1', title: 'Spiral Abyss Clear', game: 'Genshin Impact', rarity: 'Epic', unlocked: true },
  { id: 'a2', title: 'S-Rank Rhythm', game: 'osu!', rarity: 'Rare', unlocked: true },
  { id: 'a3', title: 'Demon Slayer', game: 'Geometry Dash', rarity: 'Legendary', unlocked: true },
  { id: 'a4', title: 'True Ending Route', game: 'Persona 4 Golden', rarity: 'Epic', unlocked: false },
];

export default function App() {
  const [activeTab, setActiveTab] = useState('overview');
  const [isUnlocked, setIsUnlocked] = useState(false);
  const [isEditMode, setIsEditMode] = useState(false);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isSettingsOpen, setIsSettingsOpen] = useState(false);

  const [secretPin, setSecretPin] = useState(() => localStorage.getItem('lizzy_pin') || '2026');

  const [theme, setTheme] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem('lizzy_theme') || 'null') || defaultTheme;
    } catch {
      return defaultTheme;
    }
  });

  const [profile, setProfile] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem('lizzy_profile') || 'null') || defaultProfile;
    } catch {
      return defaultProfile;
    }
  });

  const [featuredGame, setFeaturedGame] = useState(() => {
    try {
      return (
        JSON.parse(localStorage.getItem('lizzy_featured_game') || 'null') ||
        defaultFeaturedGame
      );
    } catch {
      return defaultFeaturedGame;
    }
  });

  const [platformStats, setPlatformStats] = useState(() => {
    try {
      return (
        JSON.parse(localStorage.getItem('lizzy_platform_stats_v2') || 'null') ||
        defaultPlatformStats
      );
    } catch {
      return defaultPlatformStats;
    }
  });

  const [achievements, setAchievements] = useState(() => {
    try {
      return (
        JSON.parse(localStorage.getItem('lizzy_achievements') || 'null') ||
        defaultAchievements
      );
    } catch {
      return defaultAchievements;
    }
  });

  const tapCountRef = useRef(0);
  const tapTimerRef = useRef(null);

  useEffect(() => {
    document.documentElement.style.setProperty('--accent', theme.accent || '#FF2A85');
    localStorage.setItem('lizzy_theme', JSON.stringify(theme));
  }, [theme]);

  useEffect(() => {
    localStorage.setItem('lizzy_profile', JSON.stringify(profile));
  }, [profile]);

  useEffect(() => {
    localStorage.setItem('lizzy_featured_game', JSON.stringify(featuredGame));
  }, [featuredGame]);

  useEffect(() => {
    localStorage.setItem('lizzy_platform_stats_v2', JSON.stringify(platformStats));
  }, [platformStats]);

  useEffect(() => {
    localStorage.setItem('lizzy_achievements', JSON.stringify(achievements));
  }, [achievements]);

  useEffect(() => {
    localStorage.setItem('lizzy_pin', secretPin);
  }, [secretPin]);

  useEffect(() => {
    const onKeyDown = (e) => {
      const isCombo =
        (e.ctrlKey || e.metaKey) &&
        e.shiftKey &&
        (e.code === 'KeyL' || e.key?.toLowerCase() === 'l');

      if (!isCombo) return;

      e.preventDefault();
      e.stopPropagation();

      if (!isUnlocked) {
        setIsModalOpen(true);
      } else {
        setIsEditMode((prev) => !prev);
      }
    };

    window.addEventListener('keydown', onKeyDown, true);
    return () => window.removeEventListener('keydown', onKeyDown, true);
  }, [isUnlocked]);

  const handleSecretTap = () => {
    if (isUnlocked) return;
    tapCountRef.current += 1;
    clearTimeout(tapTimerRef.current);
    if (tapCountRef.current >= 3) {
      tapCountRef.current = 0;
      setIsModalOpen(true);
    } else {
      tapTimerRef.current = setTimeout(() => {
        tapCountRef.current = 0;
      }, 1500);
    }
  };

  const handleLock = () => {
    setIsEditMode(false);
    setIsSettingsOpen(false);
    setIsUnlocked(false);
  };

  const handleResetAll = () => {
    localStorage.clear();
    window.location.reload();
  };

  const showProfile = true;
  const showNowPlaying = activeTab === 'overview' || activeTab === 'ps';
  const showPlatforms = activeTab === 'overview' || activeTab === 'ps' || activeTab === 'mobile';
  const showAchievements = activeTab === 'overview' || activeTab === 'trophies';

  return (
    <div className="min-h-screen bg-[#0B0810] text-white p-6 pb-28">
      <div className="max-w-[1350px] mx-auto space-y-6">
        <div className="flex items-center justify-between text-xs font-mono text-white/40">
          <button
            type="button"
            onClick={handleSecretTap}
            className="hover:text-white transition-colors cursor-pointer select-none"
          >
            SYS // ID-01
          </button>
          <span style={{ color: theme.accent }}>{activeTab.toUpperCase()}</span>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 items-start">
          {/* العمود الأيسر */}
          <div className={`${activeTab === 'mobile' || activeTab === 'trophies' ? 'lg:col-span-4' : 'lg:col-span-5'} space-y-4`}>
            {showProfile && (
              <ProfileCard
                profile={profile}
                setProfile={setProfile}
                isEditMode={isEditMode}
                accentColor={theme.accent}
                onSecretTap={handleSecretTap}
              />
            )}
            {showNowPlaying && (
              <NowPlayingCard
                featuredGame={featuredGame}
                setFeaturedGame={setFeaturedGame}
                isEditMode={isEditMode}
                accentColor={theme.accent}
              />
            )}
          </div>

          {/* العمود الأيمن */}
          <div className={`${activeTab === 'mobile' || activeTab === 'trophies' ? 'lg:col-span-8' : 'lg:col-span-7'} space-y-4`}>
            {showPlatforms && (
              <PlatformsCard
                platformStats={platformStats}
                setPlatformStats={setPlatformStats}
                isEditMode={isEditMode}
                accentColor={theme.accent}
              />
            )}
            {showAchievements && (
              <AchievementsCard
                achievements={achievements}
                setAchievements={setAchievements}
                isEditMode={isEditMode}
                accentColor={theme.accent}
              />
            )}
          </div>
        </div>
      </div>

      <FloatingDock
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        isEditMode={isEditMode}
        onLock={handleLock}
        onOpenSettings={() => setIsSettingsOpen(true)}
        accentColor={theme.accent}
      />

      <SecretModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        onUnlock={() => {
          setIsUnlocked(true);
          setIsEditMode(true);
          setIsModalOpen(false);
        }}
        secretPin={secretPin}
        accentColor={theme.accent}
      />

      <SettingsDrawer
        isOpen={isSettingsOpen}
        onClose={() => setIsSettingsOpen(false)}
        theme={theme}
        setTheme={setTheme}
        secretPin={secretPin}
        setSecretPin={setSecretPin}
        onResetAll={handleResetAll}
      />
    </div>
  );
}
