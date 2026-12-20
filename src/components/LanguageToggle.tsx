import React, { useEffect, useRef, useState } from 'react';
import { Check, ChevronDown, Globe } from 'lucide-react';
import { pokoAudio } from '../game/audio';
import { useTranslation } from '../i18n/LanguageContext';

interface LanguageToggleProps {
  variant?: 'title' | 'hud' | 'modal';
  align?: 'left' | 'right';
}

export const LanguageToggle: React.FC<LanguageToggleProps> = ({
  variant = 'title',
  align = variant === 'title' ? 'left' : 'right',
}) => {
  const { language, languageMeta, languages, setLanguage, t } = useTranslation();
  const [open, setOpen] = useState(false);
  const containerRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (!open) return;

    const handlePointerDown = (e: PointerEvent) => {
      if (
        containerRef.current &&
        !containerRef.current.contains(e.target as Node)
      ) {
        setOpen(false);
      }
    };
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.code === 'Escape') {
        e.stopPropagation();
        setOpen(false);
      }
    };

    window.addEventListener('pointerdown', handlePointerDown);
    window.addEventListener('keydown', handleKeyDown, true);
    return () => {
      window.removeEventListener('pointerdown', handlePointerDown);
      window.removeEventListener('keydown', handleKeyDown, true);
    };
  }, [open]);

  const toggleOpen = (e: React.MouseEvent<HTMLButtonElement>) => {
    e.stopPropagation();
    e.currentTarget.blur();
    pokoAudio.playUiClick();
    setOpen((prev) => !prev);
  };

  const handleSelect = (code: typeof language) => {
    pokoAudio.playUiClick();
    setLanguage(code);
    setOpen(false);
  };

  const triggerClass =
    variant === 'title'
      ? 'pointer-events-auto h-12 sm:h-13 px-3 sm:px-3.5 rounded-[18px] bg-gradient-to-b from-[#F5803D] via-[#E45A25] to-[#CA4216] border-[3px] border-[#8B2A0E] shadow-[0_4px_0_rgba(62,21,6,0.45),inset_0_2px_0_rgba(255,190,145,0.5)] text-[#FFF8E3] flex items-center gap-1.5 sm:gap-2 cursor-pointer transition-transform duration-150 ease-out hover:-translate-y-0.5 active:translate-y-0.5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FFF3B0]'
      : variant === 'hud'
        ? 'pointer-events-auto arcade-pill-brown h-8 md:h-9 px-2 md:px-2.5 rounded-full flex items-center gap-1 md:gap-1.5 cursor-pointer hover:brightness-110 active:translate-y-0.5 transition-all'
        : 'pointer-events-auto bg-[#2b1b08] border-2 border-[#140c04] h-8 px-2.5 rounded-full flex items-center gap-1.5 cursor-pointer hover:bg-[#3d280d] transition-colors';

  const dropdownAlignClass = align === 'left' ? 'left-0' : 'right-0';

  return (
    <div
      ref={containerRef}
      className="relative z-40 pointer-events-auto"
      onPointerDown={(e) => e.stopPropagation()}
    >
      <button
        type="button"
        tabIndex={variant === 'hud' ? -1 : 0}
        onClick={toggleOpen}
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-label={`${t.common.selectLanguage}: ${languageMeta.nativeName}`}
        title={`${t.common.language}: ${languageMeta.nativeName}`}
        data-testid="language-toggle-btn"
        className={triggerClass}
      >
        <Globe
          className={
            variant === 'title'
              ? 'w-4 h-4 sm:w-5 sm:h-5 text-[#FFF8E3] drop-shadow-[0_1.5px_0_#7A240B] shrink-0'
              : 'w-3.5 h-3.5 md:w-4 md:h-4 text-[#ffee1f] shrink-0'
          }
          strokeWidth={2.5}
          aria-hidden="true"
        />
        <span className="text-sm leading-none shrink-0" aria-hidden="true">
          {languageMeta.flag}
        </span>
        <span
          className={
            variant === 'title'
              ? 'font-display text-sm sm:text-base tracking-wide text-[#FFF8E3] drop-shadow-[0_1.5px_0_#7A240B] leading-none'
              : 'arcade-stroke-sm text-white text-xs leading-none'
          }
        >
          {languageMeta.shortCode}
        </span>
        <ChevronDown
          className={`w-3.5 h-3.5 shrink-0 transition-transform duration-150 ${
            open ? 'rotate-180' : ''
          } ${variant === 'title' ? 'text-[#FFF8E3]' : 'text-[#ffee1f]'}`}
          strokeWidth={2.8}
          aria-hidden="true"
        />
      </button>

      {open && (
        <div
          role="listbox"
          aria-label={t.common.selectLanguage}
          data-testid="language-toggle-menu"
          className={`absolute ${dropdownAlignClass} top-full mt-2 w-[258px] sm:w-[290px] rounded-2xl border-[3px] border-[#140c04] bg-[#493214] shadow-[0_10px_24px_rgba(20,12,4,0.5),inset_0_2px_0_rgba(255,230,130,0.2)] p-2 z-50`}
        >
          <div className="px-2 pb-1.5 mb-1 border-b-2 border-[#2b1b08] flex items-center justify-between">
            <span className="text-[11px] font-extrabold uppercase tracking-wider text-[#ffee1f]">
              {t.common.selectLanguage}
            </span>
            <span className="text-[10px] font-bold text-[#ffe8a3]/80">
              {languages.length}
            </span>
          </div>

          <div className="grid grid-cols-2 gap-1.5 max-h-[260px] overflow-y-auto">
            {languages.map((lang) => {
              const selected = lang.code === language;
              return (
                <button
                  key={lang.code}
                  type="button"
                  role="option"
                  aria-selected={selected}
                  data-lang-option={lang.code}
                  onClick={() => handleSelect(lang.code)}
                  className={`flex items-center gap-1.5 px-2.5 py-2 rounded-xl border-2 text-left cursor-pointer transition-all ${
                    selected
                      ? 'bg-[#ffdf24] border-[#140c04] text-[#2b1b08] shadow-[inset_0_-2px_0_#d98207]'
                      : 'bg-[#2b1b08] border-[#1d1205] text-[#fff8e3] hover:bg-[#3d260c]'
                  }`}
                >
                  <span className="text-base leading-none shrink-0" aria-hidden="true">
                    {lang.flag}
                  </span>
                  <div className="min-w-0 flex-1">
                    <div className="text-xs font-extrabold leading-tight truncate">
                      {lang.nativeName}
                    </div>
                  </div>
                  {selected && (
                    <Check
                      className="w-3.5 h-3.5 text-[#2b1b08] shrink-0"
                      strokeWidth={3.2}
                      aria-hidden="true"
                    />
                  )}
                </button>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
};
