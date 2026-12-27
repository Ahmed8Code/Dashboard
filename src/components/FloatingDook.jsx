import React from 'react';
import {
  FaThLarge,
  FaPlaystation,
  FaMobileAlt,
  FaTrophy,
  FaSlidersH,
  FaLock,
} from 'react-icons/fa';

const ITEMS = [
  { id: 'overview', icon: FaThLarge, label: 'Overview' },
  { id: 'ps', icon: FaPlaystation, label: 'PlayStation' },
  { id: 'mobile', icon: FaMobileAlt, label: 'Mobile' },
  { id: 'trophies', icon: FaTrophy, label: 'Trophies' },
];

export default function FloatingDock({
  activeTab = 'overview',
  setActiveTab,
  isEditMode = false,
  onOpenSettings,
  onLock,
  accentColor = '#FF2A85',
}) {
  return (
    <div className="fixed bottom-5 inset-x-0 z-40 flex justify-center px-4 pointer-events-none">
      <nav
        aria-label="Dock"
        className="pointer-events-auto flex items-center gap-2 px-3 py-2 rounded-full bg-[#161122]/75 backdrop-blur-xl border border-white/15 shadow-[0_12px_40px_rgba(0,0,0,0.65)]"
      >
        {ITEMS.map(({ id, icon: Icon, label }) => {
          const active = activeTab === id;
          return (
            <button
              key={id}
              type="button"
              onClick={() => setActiveTab?.(id)}
              aria-label={label}
              title={label}
              className={`w-10 h-10 rounded-full flex items-center justify-center transition-all cursor-pointer ${
                active ? 'text-white' : 'text-white/60 hover:text-white hover:bg-white/10'
              }`}
              style={
                active
                  ? {
                      backgroundColor: accentColor,
                      boxShadow: `0 0 20px ${accentColor}66`,
                    }
                  : undefined
              }
            >
              <Icon className="text-base" />
            </button>
          );
        })}

        {isEditMode && (
          <>
            <span className="w-px h-5 bg-white/15 mx-0.5" />
            <button
              type="button"
              onClick={onOpenSettings}
              aria-label="Settings"
              title="Settings"
              className="w-10 h-10 rounded-full flex items-center justify-center text-white/75 hover:text-white hover:bg-white/10 transition-colors cursor-pointer"
            >
              <FaSlidersH className="text-sm" />
            </button>
            <button
              type="button"
              onClick={onLock}
              aria-label="Lock"
              title="Lock"
              className="w-10 h-10 rounded-full flex items-center justify-center text-rose-300 hover:text-rose-200 hover:bg-rose-500/15 transition-colors cursor-pointer"
            >
              <FaLock className="text-sm" />
            </button>
          </>
        )}
      </nav>
    </div>
  );
}
