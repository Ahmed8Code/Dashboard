import React, { useState, useEffect } from 'react';
import { FaTimes, FaPalette, FaKey, FaTrashAlt, FaCheck } from 'react-icons/fa';

const PRESET_ACCENTS = ['#FF2A85', '#601CFC', '#00E5FF', '#22C55E', '#F59E0B'];

export default function SettingsDrawer({
  isOpen,
  onClose,
  theme,
  setTheme,
  secretPin,
  setSecretPin,
  onResetAll,
}) {
  const [pinDraft, setPinDraft] = useState(secretPin || '2026');
  const [savedNotice, setSavedNotice] = useState('');

  useEffect(() => {
    setPinDraft(secretPin || '2026');
  }, [secretPin, isOpen]);

  if (!isOpen) return null;

  const handleSavePin = (e) => {
    e.preventDefault();
    const cleaned = pinDraft.trim();
    if (!cleaned) return;
    setSecretPin?.(cleaned);
    setSavedNotice('PIN updated');
    setTimeout(() => setSavedNotice(''), 2000);
  };

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end bg-black/70 backdrop-blur-sm"
      onClick={onClose}
    >
      <aside
        className="w-full max-w-sm h-full bg-[#161122] border-l border-white/15 p-6 flex flex-col justify-between shadow-2xl overflow-y-auto"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="space-y-6">
          <div className="flex items-center justify-between border-b border-white/10 pb-4">
            <div>
              <h3 className="text-base font-bold text-white">Dashboard Settings</h3>
              <p className="text-[11px] font-mono text-white/45">Theme & Security</p>
            </div>
            <button
              type="button"
              onClick={onClose}
              className="text-white/50 hover:text-white transition-colors cursor-pointer"
              aria-label="Close settings"
            >
              <FaTimes />
            </button>
          </div>

          <div className="space-y-3">
            <label className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-white/70">
              <FaPalette style={{ color: theme?.accent || '#FF2A85' }} />
              <span>Accent Color</span>
            </label>

            <div className="flex items-center gap-2.5 flex-wrap">
              {PRESET_ACCENTS.map((color) => {
                const active = (theme?.accent || '#FF2A85').toLowerCase() === color.toLowerCase();
                return (
                  <button
                    key={color}
                    type="button"
                    onClick={() => setTheme?.((prev) => ({ ...prev, accent: color }))}
                    className={`w-9 h-9 rounded-full cursor-pointer transition-transform ${
                      active ? 'scale-110 ring-2 ring-white' : 'opacity-80 hover:opacity-100'
                    }`}
                    style={{ backgroundColor: color }}
                    aria-label={`Color ${color}`}
                  />
                );
              })}

              <input
                type="color"
                value={theme?.accent || '#FF2A85'}
                onChange={(e) => setTheme?.((prev) => ({ ...prev, accent: e.target.value }))}
                className="w-9 h-9 rounded-full bg-transparent border border-white/20 cursor-pointer"
                title="Custom color"
              />
            </div>
          </div>

          <form onSubmit={handleSavePin} className="space-y-2.5">
            <label className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-white/70">
              <FaKey style={{ color: theme?.accent || '#FF2A85' }} />
              <span>Secret PIN</span>
            </label>

            <div className="flex gap-2">
              <input
                type="text"
                inputMode="numeric"
                value={pinDraft}
                onChange={(e) => setPinDraft(e.target.value)}
                className="flex-1 bg-[#0B0810] border border-white/15 rounded-xl px-3 py-2 text-sm font-mono text-white focus:outline-none"
              />
              <button
                type="submit"
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs font-semibold text-white cursor-pointer"
                style={{ backgroundColor: theme?.accent || '#FF2A85' }}
              >
                <FaCheck />
                <span>Save</span>
              </button>
            </div>

            {savedNotice && (
              <p className="text-xs font-mono text-emerald-400">{savedNotice}</p>
            )}
          </form>
        </div>

        <div className="pt-6 border-t border-white/10">
          <button
            type="button"
            onClick={onResetAll}
            className="w-full inline-flex items-center justify-center gap-2 py-2.5 rounded-2xl text-xs font-semibold bg-rose-500/15 text-rose-300 border border-rose-500/30 hover:bg-rose-500/25 transition-colors cursor-pointer"
          >
            <FaTrashAlt />
            <span>Reset All Saved Data</span>
          </button>
        </div>
      </aside>
    </div>
  );
}
