import React, { useState, useEffect } from 'react';
import { FaGamepad, FaEdit, FaCheck } from 'react-icons/fa';

export default function NowPlayingCard({
  featuredGame,
  setFeaturedGame,
  isEditMode = false,
  accentColor = '#FF2A85',
}) {
  const [editing, setEditing] = useState(false);
  const [draft, setDraft] = useState(featuredGame);

  useEffect(() => {
    setDraft(featuredGame);
  }, [featuredGame]);

  const handleSave = () => {
    setFeaturedGame?.({
      ...featuredGame,
      ...draft,
      title: draft?.title?.trim() || 'Genshin Impact',
      platform: draft?.platform?.trim() || 'PS5 / Mobile',
      progress: Math.min(100, Math.max(0, Number(draft?.progress) || 0)),
      milestone: draft?.milestone?.trim() || '',
    });
    setEditing(false);
  };

  const progress = Math.min(100, Math.max(0, Number(featuredGame?.progress) || 0));

  return (
    <section className="bg-[#161122] border border-white/10 rounded-3xl p-5 flex flex-col justify-between shadow-xl space-y-4">
      {/* Header */}
      <div className="flex items-center justify-between">
        <span className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-white/60">
          <span
            className="w-2 h-2 rounded-full animate-pulse"
            style={{ backgroundColor: accentColor }}
          />
          Now Playing
        </span>

        {isEditMode && !editing && (
          <button
            type="button"
            onClick={() => setEditing(true)}
            className="text-white/50 hover:text-white transition-colors cursor-pointer"
            title="Edit Now Playing"
          >
            <FaEdit className="text-xs" />
          </button>
        )}
      </div>

      {/* Large Game Cover */}
      <div className="relative w-full h-48 rounded-2xl overflow-hidden bg-[#0B0810] border border-white/10">
        {featuredGame?.cover ? (
          <img
            src={featuredGame.cover}
            alt={featuredGame.title || 'Now Playing'}
            className="w-full h-full object-cover"
          />
        ) : (
          <div className="w-full h-full flex flex-col items-center justify-center gap-2 text-white/40">
            <FaGamepad className="text-3xl" style={{ color: accentColor }} />
            <span className="text-xs font-mono">No Cover Image</span>
          </div>
        )}
        <div className="absolute inset-0 bg-gradient-to-t from-[#0B0810] via-[#0B0810]/20 to-transparent" />
        <div className="absolute bottom-3 inset-x-3 flex items-end justify-between gap-2">
          <div className="min-w-0">
            <h3 className="text-lg font-bold text-white truncate">
              {featuredGame?.title || 'Genshin Impact'}
            </h3>
            <p className="text-[11px] font-mono text-white/65 truncate">
              {featuredGame?.platform || 'PS5 / Mobile'}
            </p>
          </div>
          <span
            className="text-xs font-mono font-bold px-2.5 py-1 rounded-full bg-[#0B0810]/80 border border-white/10 shrink-0"
            style={{ color: accentColor }}
          >
            {progress}%
          </span>
        </div>
      </div>

      {/* Edit Form or Progress + Milestone */}
      {isEditMode && editing ? (
        <div className="space-y-2.5">
          <input
            type="text"
            value={draft?.title || ''}
            onChange={(e) => setDraft({ ...draft, title: e.target.value })}
            placeholder="Genshin Impact أو Roblox"
            className="w-full bg-[#0B0810] border border-white/15 rounded-xl px-3 py-2 text-sm text-white focus:outline-none"
          />
          <div className="grid grid-cols-2 gap-2">
            <input
              type="text"
              value={draft?.platform || ''}
              onChange={(e) => setDraft({ ...draft, platform: e.target.value })}
              placeholder="Platform"
              className="w-full bg-[#0B0810] border border-white/15 rounded-xl px-3 py-2 text-xs text-white focus:outline-none"
            />
            <input
              type="number"
              min="0"
              max="100"
              value={draft?.progress ?? 0}
              onChange={(e) => setDraft({ ...draft, progress: e.target.value })}
              className="w-full bg-[#0B0810] border border-white/15 rounded-xl px-3 py-2 text-xs text-white focus:outline-none"
            />
          </div>
          <input
            type="text"
            value={draft?.cover || ''}
            onChange={(e) => setDraft({ ...draft, cover: e.target.value })}
            placeholder="رابط صورة أو مسار من public/"
            className="w-full bg-[#0B0810] border border-white/15 rounded-xl px-3 py-2 text-xs text-white focus:outline-none"
          />
          <input
            type="text"
            value={draft?.milestone || ''}
            onChange={(e) => setDraft({ ...draft, milestone: e.target.value })}
            placeholder="Milestone / Session note"
            className="w-full bg-[#0B0810] border border-white/15 rounded-xl px-3 py-2 text-xs text-white focus:outline-none"
          />
          <div className="flex justify-end gap-2">
            <button
              type="button"
              onClick={() => {
                setDraft(featuredGame);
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
      ) : (
        <div className="space-y-2.5">
          <div className="w-full h-2 bg-[#0B0810] rounded-full overflow-hidden">
            <div
              className="h-full rounded-full transition-all duration-500"
              style={{
                width: `${progress}%`,
                backgroundColor: accentColor,
              }}
            />
          </div>
          <p className="text-xs text-white/60 truncate">
            {featuredGame?.milestone || 'Exploring Teyvat & co-op runs.'}
          </p>
        </div>
      )}
    </section>
  );
}
