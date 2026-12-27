import React, { useState, useEffect, useRef } from 'react';
import { FaLock, FaTimes, FaUnlock } from 'react-icons/fa';

export default function SecretModal({
  isOpen,
  onClose,
  onUnlock,
  secretPin = '2026',
  accentColor = '#FF2A85',
}) {
  const [pin, setPin] = useState('');
  const [error, setError] = useState('');
  const inputRef = useRef(null);

  useEffect(() => {
    if (isOpen) {
      setPin('');
      setError('');
      setTimeout(() => inputRef.current?.focus(), 50);
    }
  }, [isOpen]);

  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (e) => {
      if (e.key === 'Escape') onClose?.();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const handleSubmit = (e) => {
    e.preventDefault();
    if (pin.trim() === String(secretPin)) {
      setError('');
      onUnlock?.();
    } else {
      setError('Wrong PIN, try again.');
      setPin('');
      inputRef.current?.focus();
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-md"
      onClick={onClose}
    >
      <div
        className="w-full max-w-sm bg-[#161122] border border-white/15 rounded-3xl p-6 shadow-[0_20px_60px_rgba(0,0,0,0.8)] space-y-5"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <div
              className="w-9 h-9 rounded-xl flex items-center justify-center bg-[#0B0810] border border-white/10"
              style={{ color: accentColor }}
            >
              <FaLock className="text-sm" />
            </div>
            <div>
              <h3 className="text-sm font-bold text-white">SYS // ID-01</h3>
              <p className="text-[11px] font-mono text-white/45">Enter PIN to unlock Edit Mode</p>
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            className="text-white/40 hover:text-white transition-colors cursor-pointer"
            aria-label="Close"
          >
            <FaTimes />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-3">
          <input
            ref={inputRef}
            type="password"
            inputMode="numeric"
            value={pin}
            onChange={(e) => {
              setPin(e.target.value);
              if (error) setError('');
            }}
            placeholder="••••"
            className="w-full bg-[#0B0810] border border-white/15 rounded-2xl px-4 py-3 text-center text-lg font-mono tracking-[0.4em] text-white focus:outline-none"
          />

          {error && (
            <p className="text-xs font-mono text-rose-400 text-center">{error}</p>
          )}

          <button
            type="submit"
            className="w-full inline-flex items-center justify-center gap-2 py-2.5 rounded-2xl text-sm font-semibold text-white cursor-pointer transition-opacity hover:opacity-90"
            style={{ backgroundColor: accentColor }}
          >
            <FaUnlock className="text-xs" />
            <span>Unlock</span>
          </button>
        </form>
      </div>
    </div>
  );
}
