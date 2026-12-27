import React, { useState, useEffect, useRef } from 'react';
import {
  FaPlaystation,
  FaMobileAlt,
  FaEdit,
  FaCheck,
  FaCamera,
  FaUpload,
} from 'react-icons/fa';

export default function ProfileCard({
  profile,
  setProfile,
  isEditMode = false,
  accentColor = '#FF2A85',
  onSecretTap,
}) {
  const [editing, setEditing] = useState(false);
  const [draft, setDraft] = useState(profile || {});
  const fileInputRef = useRef(null);

  useEffect(() => {
    setDraft(profile || {});
  }, [profile]);

  const handleAvatarUpload = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    if (!file.type.startsWith('image/')) return;

    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        setDraft((prev) => ({ ...prev, avatar: reader.result }));
      }
    };
    reader.readAsDataURL(file);
  };

  const handleSave = () => {
    setProfile?.({
      ...profile,
      ...draft,
      name: draft?.name?.trim() || 'LIZZY',
      handle: draft?.handle?.trim() || 'exams/dead',
      avatar: draft?.avatar ?? profile?.avatar,
    });
    setEditing(false);
  };

  const displayedAvatar = editing ? draft?.avatar : profile?.avatar;

  return (
    <section className="h-full bg-[#161122] border border-white/10 rounded-3xl p-6 flex flex-col justify-between shadow-xl">
      <div className="space-y-5">
        <div className="flex items-center justify-between">
          <span className="inline-flex items-center gap-2 text-[11px] font-mono uppercase tracking-wider text-white/60">
            <span
              className="w-2 h-2 rounded-full"
              style={{
                backgroundColor: accentColor,
                boxShadow: `0 0 10px ${accentColor}`,
              }}
            />
            {profile?.status || 'Online'}
          </span>

          {isEditMode && !editing && (
            <button
              type="button"
              onClick={() => setEditing(true)}
              className="text-white/50 hover:text-white transition-colors cursor-pointer"
              title="Edit Profile"
            >
              <FaEdit className="text-xs" />
            </button>
          )}
        </div>

        <div className="flex items-center gap-4">
          <div className="relative shrink-0">
            <button
              type="button"
              onClick={() => {
                if (isEditMode && editing) {
                  fileInputRef.current?.click();
                } else {
                  onSecretTap?.();
                }
              }}
              aria-label="Profile avatar"
              className="w-16 h-16 rounded-2xl bg-[#0B0810] border border-white/15 flex items-center justify-center text-2xl font-bold overflow-hidden cursor-pointer select-none active:scale-95 transition-transform"
              style={{ boxShadow: `0 0 24px ${accentColor}33` }}
            >
              {displayedAvatar ? (
                <img
                  src={displayedAvatar}
                  alt={draft?.name || profile?.name || 'LIZZY'}
                  className="w-full h-full object-cover pointer-events-none"
                />
              ) : (
                <span style={{ color: accentColor }}>
                  {(draft?.name || profile?.name || 'L')[0].toUpperCase()}
                </span>
              )}
            </button>

            {isEditMode && editing && (
              <button
                type="button"
                onClick={() => fileInputRef.current?.click()}
                className="absolute -bottom-1.5 -right-1.5 w-6 h-6 rounded-full flex items-center justify-center text-white shadow-lg border border-[#161122] cursor-pointer"
                style={{ backgroundColor: accentColor }}
                title="Change Avatar"
              >
                <FaCamera className="text-[10px]" />
              </button>
            )}

            <input
              ref={fileInputRef}
              type="file"
              accept="image/*"
              onChange={handleAvatarUpload}
              className="hidden"
            />
          </div>

          <div className="min-w-0 flex-1">
            {isEditMode && editing ? (
              <div className="space-y-1.5">
                <input
                  type="text"
                  value={draft?.name || ''}
                  onChange={(e) => setDraft({ ...draft, name: e.target.value })}
                  placeholder="Name"
                  className="w-full bg-[#0B0810] border border-white/15 rounded-lg px-2.5 py-1 text-sm text-white focus:outline-none"
                />
                <input
                  type="text"
                  value={draft?.handle || ''}
                  onChange={(e) => setDraft({ ...draft, handle: e.target.value })}
                  placeholder="Handle"
                  className="w-full bg-[#0B0810] border border-white/15 rounded-lg px-2.5 py-1 text-xs font-mono text-white/70 focus:outline-none"
                />
              </div>
            ) : (
              <>
                <h2 className="text-2xl font-bold text-white tracking-tight truncate">
                  {profile?.name || 'LIZZY'}
                </h2>
                <p className="text-xs font-mono text-white/50 truncate">
                  {profile?.handle || 'exams/dead'}
                </p>
              </>
            )}
          </div>
        </div>

        {isEditMode && editing ? (
          <div className="space-y-2">
            <div className="flex gap-2">
              <input
                type="text"
                value={draft?.avatar || ''}
                onChange={(e) => setDraft({ ...draft, avatar: e.target.value })}
                placeholder="رابط صورة الأفاتار (URL)..."
                className="flex-1 bg-[#0B0810] border border-white/15 rounded-xl px-2.5 py-1.5 text-xs text-white/80 focus:outline-none"
              />
              <button
                type="button"
                onClick={() => fileInputRef.current?.click()}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs bg-white/10 hover:bg-white/15 text-white cursor-pointer shrink-0"
                title="Upload image"
              >
                <FaUpload className="text-[10px]" />
                <span>Upload</span>
              </button>
            </div>

            <textarea
              rows={2}
              value={draft?.bio || ''}
              onChange={(e) => setDraft({ ...draft, bio: e.target.value })}
              placeholder="Short bio..."
              className="w-full bg-[#0B0810] border border-white/15 rounded-xl p-2.5 text-xs text-white/80 focus:outline-none resize-none"
            />
          </div>
        ) : (
          <p className="text-xs leading-relaxed text-white/65">
            {profile?.bio || 'Gaming, late nights, and surviving exams.'}
          </p>
        )}
      </div>

      <div className="space-y-4 pt-5 mt-5 border-t border-white/10">
        {isEditMode && editing ? (
          <div className="space-y-2.5">
            <input
              type="text"
              value={draft?.status || ''}
              onChange={(e) => setDraft({ ...draft, status: e.target.value })}
              placeholder="Status (e.g. Studying / Gaming)"
              className="w-full bg-[#0B0810] border border-white/15 rounded-lg px-2.5 py-1.5 text-xs text-white focus:outline-none"
            />
            <div className="flex justify-end gap-2">
              <button
                type="button"
                onClick={() => {
                  setDraft(profile || {});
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
          <div className="flex items-center justify-between text-xs font-mono text-white/60">
            <span className="inline-flex items-center gap-1.5">
              <FaPlaystation style={{ color: accentColor }} />
              <span>{profile?.psId || 'LIZZY_PS'}</span>
            </span>
            <span className="inline-flex items-center gap-1.5">
              <FaMobileAlt className="text-purple-400" />
              <span>{profile?.mobileId || 'Mobile'}</span>
            </span>
          </div>
        )}
      </div>
    </section>
  );
}
