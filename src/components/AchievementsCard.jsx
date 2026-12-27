import React, { useState, useEffect } from 'react';
import {
  FaTrophy,
  FaLock,
  FaEdit,
  FaCheck,
  FaPlus,
  FaTrash,
} from 'react-icons/fa';

export default function AchievementsCard({
  achievements,
  setAchievements,
  isEditMode = false,
  accentColor = '#FF2A85',
}) {
  const [editing, setEditing] = useState(false);
  const [draft, setDraft] = useState(achievements || []);

  useEffect(() => {
    setDraft(achievements || []);
  }, [achievements]);

  const list = Array.isArray(achievements) ? achievements : [];
  const unlockedCount = list.filter((a) => a.unlocked).length;

  const updateDraft = (id, key, value) => {
    setDraft((prev) =>
      prev.map((item) => (item.id === id ? { ...item, [key]: value } : item))
    );
  };

  const addDraft = () => {
    setDraft((prev) => [
      ...prev,
      {
        id: `ach-${Date.now()}`,
        title: 'New Badge',
        game: 'Genshin Impact',
        rarity: 'Rare',
        unlocked: true,
      },
    ]);
  };

  const removeDraft = (id) => {
    setDraft((prev) => prev.filter((item) => item.id !== id));
  };

  const handleSave = () => {
    const cleaned = draft.map((item) => ({
      ...item,
      title: item.title?.trim() || 'Achievement',
      game: item.game?.trim() || 'General',
      rarity: item.rarity?.trim() || 'Common',
      unlocked: Boolean(item.unlocked),
    }));
    setAchievements?.(cleaned);
    setEditing(false);
  };

  return (
    <section className="bg-[#161122] border border-white/10 rounded-3xl p-6 shadow-xl space-y-4">
      <div className="flex items-center justify-between">
        <div>
          <span className="text-xs font-mono uppercase tracking-wider text-white/60">
            Achievements & Badges
          </span>
          <p className="text-[11px] font-mono text-white/40 mt-0.5">
            {unlockedCount}/{list.length} unlocked
          </p>
        </div>

        {isEditMode && !editing && (
          <button
            type="button"
            onClick={() => setEditing(true)}
            className="text-white/50 hover:text-white transition-colors cursor-pointer"
            title="Edit Achievements"
          >
            <FaEdit className="text-xs" />
          </button>
        )}
      </div>

      {isEditMode && editing ? (
        <div className="space-y-3">
          <div className="space-y-2 max-h-60 overflow-y-auto pr-1">
            {draft.map((item) => (
              <div
                key={item.id}
                className="bg-[#0B0810] border border-white/10 rounded-2xl p-3 space-y-2"
              >
                <div className="flex items-center gap-2">
                  <input
                    type="text"
                    value={item.title}
                    onChange={(e) => updateDraft(item.id, 'title', e.target.value)}
                    className="flex-1 bg-[#161122] border border-white/10 rounded-lg px-2.5 py-1 text-xs text-white focus:outline-none"
                  />
                  <button
                    type="button"
                    onClick={() => removeDraft(item.id)}
                    className="text-rose-400 hover:text-rose-300 p-1 cursor-pointer"
                    title="Remove"
                  >
                    <FaTrash className="text-xs" />
                  </button>
                </div>

                <div className="grid grid-cols-3 gap-2 items-center">
                  <input
                    type="text"
                    value={item.game}
                    onChange={(e) => updateDraft(item.id, 'game', e.target.value)}
                    placeholder="Game"
                    className="bg-[#161122] border border-white/10 rounded-lg px-2 py-1 text-[11px] text-white focus:outline-none"
                  />
                  <input
                    type="text"
                    value={item.rarity}
                    onChange={(e) => updateDraft(item.id, 'rarity', e.target.value)}
                    placeholder="Rarity"
                    className="bg-[#161122] border border-white/10 rounded-lg px-2 py-1 text-[11px] text-white focus:outline-none"
                  />
                  <label className="inline-flex items-center gap-1.5 text-[11px] text-white/75 cursor-pointer select-none">
                    <input
                      type="checkbox"
                      checked={Boolean(item.unlocked)}
                      onChange={(e) => updateDraft(item.id, 'unlocked', e.target.checked)}
                    />
                    <span>Unlocked</span>
                  </label>
                </div>
              </div>
            ))}
          </div>

          <div className="flex items-center justify-between">
            <button
              type="button"
              onClick={addDraft}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs bg-white/10 hover:bg-white/15 text-white cursor-pointer"
            >
              <FaPlus className="text-[10px]" />
              <span>Add</span>
            </button>

            <div className="flex gap-2">
              <button
                type="button"
                onClick={() => {
                  setDraft(list);
                  setEditing(false);
                }}
                className="px-3 py-1.5 rounded-xl text-xs text-white/60 hover:text-white cursor-pointer"
              >
                Cancel
              </button>
              <button
                type="button"
                onClick={handleSave}
                className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl text-xs font-semibold text-white cursor-pointer"
                style={{ backgroundColor: accentColor }}
              >
                <FaCheck />
                <span>Save</span>
              </button>
            </div>
          </div>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          {list.map((item) => (
            <div
              key={item.id}
              className={`rounded-2xl p-3.5 border flex items-center gap-3 ${
                item.unlocked
                  ? 'bg-[#0B0810] border-white/10'
                  : 'bg-[#0B0810]/50 border-white/5 opacity-60'
              }`}
            >
              <div
                className="w-10 h-10 rounded-xl flex items-center justify-center shrink-0 bg-[#161122]"
                style={item.unlocked ? { color: accentColor } : undefined}
              >
                {item.unlocked ? <FaTrophy /> : <FaLock className="text-white/40" />}
              </div>
              <div className="min-w-0">
                <p className="text-sm font-semibold text-white truncate">{item.title}</p>
                <p className="text-[11px] font-mono text-white/45 truncate">
                  {item.game} • {item.rarity}
                </p>
              </div>
            </div>
          ))}
        </div>
      )}
    </section>
  );
}
