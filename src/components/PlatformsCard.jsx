import React, { useState, useEffect } from 'react';
import {
  FaPlaystation,
  FaMobileAlt,
  FaEdit,
  FaCheck,
  FaPlus,
  FaTrash,
} from 'react-icons/fa';

export default function PlatformsCard({
  platformStats,
  setPlatformStats,
  isEditMode = false,
  accentColor = '#FF2A85',
}) {
  const [editing, setEditing] = useState(false);
  const [draft, setDraft] = useState(platformStats);

  useEffect(() => {
    setDraft(platformStats);
  }, [platformStats]);

  const psHours = Number(platformStats?.psHours) || 0;
  const mobileHours = Number(platformStats?.mobileHours) || 0;
  const totalHours = Math.max(1, psHours + mobileHours);
  const psShare = Math.round((psHours / totalHours) * 100);
  const mobileShare = 100 - psShare;

  const mobileGames = Array.isArray(platformStats?.mobileGames)
    ? platformStats.mobileGames
    : [];

  const updateDraftGame = (id, key, value) => {
    setDraft((prev) => ({
      ...prev,
      mobileGames: (prev?.mobileGames || []).map((game) =>
        game.id === id ? { ...game, [key]: value } : game
      ),
    }));
  };

  const addDraftGame = () => {
    setDraft((prev) => ({
      ...prev,
      mobileGames: [
        ...(prev?.mobileGames || []),
        {
          id: `mobile-${Date.now()}`,
          title: 'New Mobile Game',
          mode: 'Ranked',
          hours: 10,
          progress: 50,
        },
      ],
    }));
  };

  const removeDraftGame = (id) => {
    setDraft((prev) => ({
      ...prev,
      mobileGames: (prev?.mobileGames || []).filter((game) => game.id !== id),
    }));
  };

  const handleSave = () => {
    const cleanedGames = (draft?.mobileGames || []).map((g) => ({
      ...g,
      title: g.title?.trim() || 'Untitled Game',
      mode: g.mode?.trim() || 'Casual',
      hours: Math.max(0, Number(g.hours) || 0),
      progress: Math.min(100, Math.max(0, Number(g.progress) || 0)),
    }));

    const computedMobileHours = cleanedGames.reduce((sum, g) => sum + g.hours, 0);

    setPlatformStats?.({
      ...platformStats,
      ...draft,
      psCompleted: Math.max(0, Number(draft?.psCompleted) || 0),
      psTotal: Math.max(0, Number(draft?.psTotal) || 0),
      psHours: Math.max(0, Number(draft?.psHours) || 0),
      mobileCompleted: cleanedGames.length,
      mobileTotal: Math.max(cleanedGames.length, Number(draft?.mobileTotal) || cleanedGames.length),
      mobileHours:
        draft?.syncHoursFromGames === false
          ? Math.max(0, Number(draft?.mobileHours) || 0)
          : computedMobileHours,
      mobileGames: cleanedGames,
    });
    setEditing(false);
  };

  return (
    <section className="bg-[#161122] border border-white/10 rounded-3xl p-6 flex flex-col justify-between shadow-xl space-y-5">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <span className="text-xs font-mono uppercase tracking-wider text-white/60">
            Platforms & Mobile Roster
          </span>
          <p className="text-[11px] font-mono text-white/40 mt-0.5">
            {psHours + mobileHours}h total playtime
          </p>
        </div>

        {isEditMode && !editing && (
          <button
            type="button"
            onClick={() => setEditing(true)}
            className="text-white/50 hover:text-white transition-colors cursor-pointer"
            title="Edit Platforms"
          >
            <FaEdit className="text-xs" />
          </button>
        )}
      </div>

      {/* Summary Boxes */}
      <div className="grid grid-cols-2 gap-3">
        <div className="bg-[#0B0810] border border-white/5 rounded-2xl p-3.5">
          <div className="flex items-center justify-between text-xs text-white/70">
            <span className="inline-flex items-center gap-1.5">
              <FaPlaystation style={{ color: accentColor }} />
              <span>PS5</span>
            </span>
            <span className="font-mono text-[11px] text-white/45">{psShare}%</span>
          </div>
          <p className="text-xl font-bold text-white mt-1.5">
            {platformStats?.psCompleted ?? 0}
            <span className="text-xs font-normal text-white/40">
              /{platformStats?.psTotal ?? 0}
            </span>
          </p>
          <p className="text-[11px] font-mono text-white/45">{psHours}h logged</p>
        </div>

        <div className="bg-[#0B0810] border border-white/5 rounded-2xl p-3.5">
          <div className="flex items-center justify-between text-xs text-white/70">
            <span className="inline-flex items-center gap-1.5">
              <FaMobileAlt className="text-purple-400" />
              <span>Mobile</span>
            </span>
            <span className="font-mono text-[11px] text-white/45">{mobileShare}%</span>
          </div>
          <p className="text-xl font-bold text-white mt-1.5">
            {mobileGames.length}
            <span className="text-xs font-normal text-white/40"> titles</span>
          </p>
          <p className="text-[11px] font-mono text-white/45">{mobileHours}h logged</p>
        </div>
      </div>

      {/* Split Ratio Bar */}
      <div className="w-full h-2 bg-[#0B0810] rounded-full overflow-hidden flex">
        <div style={{ width: `${psShare}%`, backgroundColor: accentColor }} />
        <div className="bg-[#601CFC]" style={{ width: `${mobileShare}%` }} />
      </div>

      {/* Mobile Heavy Games List / Edit Mode */}
      {isEditMode && editing ? (
        <div className="space-y-3">
          <div className="grid grid-cols-3 gap-2">
            <input
              type="number"
              min="0"
              value={draft?.psHours ?? 0}
              onChange={(e) => setDraft({ ...draft, psHours: e.target.value })}
              placeholder="PS5 Hours"
              className="bg-[#0B0810] border border-white/15 rounded-xl px-2.5 py-1.5 text-xs text-white focus:outline-none"
            />
            <input
              type="number"
              min="0"
              value={draft?.psCompleted ?? 0}
              onChange={(e) => setDraft({ ...draft, psCompleted: e.target.value })}
              placeholder="PS5 Done"
              className="bg-[#0B0810] border border-white/15 rounded-xl px-2.5 py-1.5 text-xs text-white focus:outline-none"
            />
            <input
              type="number"
              min="0"
              value={draft?.psTotal ?? 0}
              onChange={(e) => setDraft({ ...draft, psTotal: e.target.value })}
              placeholder="PS5 Total"
              className="bg-[#0B0810] border border-white/15 rounded-xl px-2.5 py-1.5 text-xs text-white focus:outline-none"
            />
          </div>

          <div className="space-y-2 max-h-64 overflow-y-auto pr-1">
            {(draft?.mobileGames || []).map((game) => (
              <div
                key={game.id}
                className="bg-[#0B0810] border border-white/10 rounded-2xl p-3 space-y-2"
              >
                <div className="flex items-center gap-2">
                  <input
                    type="text"
                    value={game.title}
                    onChange={(e) => updateDraftGame(game.id, 'title', e.target.value)}
                    className="flex-1 bg-[#161122] border border-white/10 rounded-lg px-2.5 py-1 text-xs text-white focus:outline-none"
                  />
                  <button
                    type="button"
                    onClick={() => removeDraftGame(game.id)}
                    className="text-rose-400 hover:text-rose-300 p-1 cursor-pointer"
                    title="Remove"
                  >
                    <FaTrash className="text-xs" />
                  </button>
                </div>
                <div className="grid grid-cols-3 gap-2">
                  <input
                    type="text"
                    value={game.mode}
                    onChange={(e) => updateDraftGame(game.id, 'mode', e.target.value)}
                    placeholder="Mode"
                    className="bg-[#161122] border border-white/10 rounded-lg px-2 py-1 text-[11px] text-white focus:outline-none"
                  />
                  <input
                    type="number"
                    min="0"
                    value={game.hours}
                    onChange={(e) => updateDraftGame(game.id, 'hours', e.target.value)}
                    placeholder="Hours"
                    className="bg-[#161122] border border-white/10 rounded-lg px-2 py-1 text-[11px] text-white focus:outline-none"
                  />
                  <input
                    type="number"
                    min="0"
                    max="100"
                    value={game.progress}
                    onChange={(e) => updateDraftGame(game.id, 'progress', e.target.value)}
                    placeholder="%"
                    className="bg-[#161122] border border-white/10 rounded-lg px-2 py-1 text-[11px] text-white focus:outline-none"
                  />
                </div>
              </div>
            ))}
          </div>

          <div className="flex items-center justify-between pt-1">
            <button
              type="button"
              onClick={addDraftGame}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs bg-white/10 hover:bg-white/15 text-white cursor-pointer"
            >
              <FaPlus className="text-[10px]" />
              <span>Add Game</span>
            </button>

            <div className="flex gap-2">
              <button
                type="button"
                onClick={() => {
                  setDraft(platformStats);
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
        <div className="space-y-2.5">
          {mobileGames.map((game) => (
            <div
              key={game.id}
              className="bg-[#0B0810] border border-white/5 rounded-2xl p-3.5 space-y-2"
            >
              <div className="flex items-center justify-between gap-2">
                <div className="min-w-0">
                  <p className="text-sm font-semibold text-white truncate">{game.title}</p>
                  <p className="text-[11px] font-mono text-white/45 truncate">
                    {game.mode} • {game.hours}h
                  </p>
                </div>
                <span
                  className="text-xs font-mono font-semibold shrink-0"
                  style={{ color: accentColor }}
                >
                  {game.progress}%
                </span>
              </div>
              <div className="w-full h-1.5 bg-[#161122] rounded-full overflow-hidden">
                <div
                  className="h-full rounded-full transition-all duration-500"
                  style={{
                    width: `${Math.min(100, Math.max(0, game.progress))}%`,
                    backgroundColor: accentColor,
                  }}
                />
              </div>
            </div>
          ))}
        </div>
      )}
    </section>
  );
}
