import React from 'react';
import { pokoAudio } from '../game/audio';
import { GamePhase, OutcomeKind, RunSnapshot } from '../game/types';
import { useTranslation } from '../i18n/LanguageContext';
import { LanguageToggle } from './LanguageToggle';

interface StatusModalProps {
  phase: GamePhase;
  snapshot: RunSnapshot | null;
  currentLevel: number;
  onResume: () => void;
  onRestart: () => void;
  onNextLevel: () => void;
  onOpenShop: () => void;
  onBackToTitle: () => void;
}

export const StatusModal: React.FC<StatusModalProps> = ({
  phase,
  snapshot,
  currentLevel,
  onResume,
  onRestart,
  onNextLevel,
  onOpenShop,
  onBackToTitle,
}) => {
  const { t, fmt, translateDistrict } = useTranslation();

  if (phase !== GamePhase.Paused && phase !== GamePhase.GameOver) {
    return null;
  }

  const isPaused = phase === GamePhase.Paused;
  const isVictory = snapshot?.outcome === OutcomeKind.Victory;
  const isBreakdown = snapshot?.outcome === OutcomeKind.Breakdown;
  const starsEarned = snapshot?.starsEarned ?? 0;
  const displayDistrict = translateDistrict(
    snapshot?.districtName ?? t.status.defaultDistrict,
  );

  return (
    <div
      className="fixed inset-0 z-30 flex items-center justify-center p-4 bg-black/45"
      role="dialog"
      aria-modal="true"
      aria-labelledby="modal-heading"
    >
      <div className="pointer-events-auto arcade-panel rounded-3xl p-5 sm:p-6 w-full max-w-md flex flex-col gap-4">
        {isPaused ? (
          <>
            <div className="arcade-pill-brown rounded-2xl px-4 py-3 flex items-start justify-between gap-2">
              <div className="flex-1 text-center pl-2">
                <div className="text-xs font-extrabold text-[#ffee1f] tracking-wide">
                  {fmt(t.status.stagePaused, { n: currentLevel })}
                </div>
                <h2
                  id="modal-heading"
                  className="arcade-stroke text-white text-2xl sm:text-3xl mt-0.5 leading-tight"
                >
                  {t.status.pausedHeading}
                </h2>
              </div>
              <LanguageToggle variant="modal" align="right" />
            </div>

            <div className="bg-[#fffdf5] border-[2.5px] border-[#1d1205] rounded-2xl p-3.5 text-xs font-semibold text-slate-800 flex flex-col gap-2">
              <div>
                <strong className="font-display text-sm text-[#2b1b08]">
                  {t.status.pauseRule1Title}
                </strong>{' '}
                {t.status.pauseRule1Body}
              </div>
              <div>
                <strong className="font-display text-sm text-[#784812]">
                  {t.status.pauseRule2Title}
                </strong>{' '}
                {t.status.pauseRule2Body}
              </div>
              <div>
                <strong className="font-display text-sm text-[#146c1c]">
                  {t.status.pauseRule3Title}
                </strong>{' '}
                {t.status.pauseRule3Body}
              </div>
            </div>

            <div className="flex flex-col gap-2.5">
              <button
                type="button"
                onClick={() => {
                  pokoAudio.playUiClick();
                  onResume();
                }}
                className="arcade-btn-gold w-full py-3 px-5 rounded-2xl cursor-pointer whitespace-nowrap"
              >
                <span className="arcade-stroke text-white text-lg sm:text-xl">
                  {t.status.resumeRoute}
                </span>
              </button>
              <div className="grid grid-cols-2 gap-2.5">
                <button
                  type="button"
                  onClick={() => {
                    pokoAudio.playUiClick();
                    onOpenShop();
                  }}
                  className="arcade-btn-green py-2.5 px-4 rounded-2xl cursor-pointer whitespace-nowrap"
                >
                  <span className="arcade-stroke-sm text-white text-sm sm:text-base">
                    {t.status.garageShop}
                  </span>
                </button>
                <button
                  type="button"
                  onClick={() => {
                    pokoAudio.playUiClick();
                    onRestart();
                  }}
                  className="arcade-btn-cream py-2.5 px-4 rounded-2xl cursor-pointer whitespace-nowrap"
                >
                  <span className="arcade-stroke-sm text-white text-sm sm:text-base">
                    {t.status.restartStage}
                  </span>
                </button>
              </div>
              <button
                type="button"
                onClick={() => {
                  pokoAudio.playUiClick();
                  onBackToTitle();
                }}
                className="arcade-btn-cream w-full py-2.5 px-5 rounded-2xl cursor-pointer whitespace-nowrap"
              >
                <span className="arcade-stroke-sm text-white text-base sm:text-lg">
                  {t.status.welcomeScreen}
                </span>
              </button>
            </div>
          </>
        ) : (
          <>
            <div className="arcade-pill-brown rounded-2xl px-4 py-3 text-center relative">
              <div className="absolute right-2.5 top-2.5">
                <LanguageToggle variant="modal" align="right" />
              </div>
              <div className="text-xs font-extrabold text-[#ffee1f] tracking-wide pr-16 sm:pr-0">
                {t.common.stage} {snapshot?.level ?? currentLevel} ·{' '}
                {displayDistrict}
              </div>
              <h2
                id="modal-heading"
                className="arcade-stroke text-white text-2xl sm:text-3xl mt-0.5 leading-tight"
              >
                {isVictory
                  ? t.status.victoryHeading
                  : isBreakdown
                    ? t.status.breakdownHeading
                    : t.status.timeUpHeading}
              </h2>
              {/* 3 Golden Mastery Stars */}
              <div
                className="flex items-center justify-center gap-2 mt-2"
                aria-label={`${starsEarned}/3`}
              >
                {[1, 2, 3].map((st) => (
                  <svg
                    key={st}
                    viewBox="0 0 36 36"
                    className="w-8 h-8 drop-shadow-sm"
                    aria-hidden="true"
                  >
                    <path
                      d="M18 3l4.6 8.9 9.8 1.6-7 7.1 1.6 9.8L18 25.9 9 30.4l1.6-9.8-7-7.1 9.8-1.6L18 3z"
                      fill={st <= starsEarned ? '#ffe524' : '#2b1b08'}
                      stroke="#140c04"
                      strokeWidth="2.6"
                      strokeLinejoin="round"
                    />
                  </svg>
                ))}
              </div>
            </div>

            {/* 3 Reference-1 Espresso Mastery / Progress Stat Tiles */}
            <div className="grid grid-cols-3 gap-2.5 text-center">
              <div className="arcade-pill-brown rounded-2xl p-2.5">
                <div className="text-[11px] font-extrabold text-[#ffee1f]">
                  {isVictory ? t.status.timeLeft : t.status.deliveries}
                </div>
                <div className="arcade-stroke-sm text-white text-xl mt-0.5">
                  {isVictory
                    ? `${snapshot?.timeRemainingSec ?? 0}s`
                    : `${snapshot?.deliveredCount ?? 0}/${snapshot?.totalStops ?? 0}`}
                </div>
              </div>

              <div className="arcade-pill-brown rounded-2xl p-2.5">
                <div className="text-[11px] font-extrabold text-[#ffee1f]">
                  {t.status.score}
                </div>
                <div className="arcade-stroke-sm text-[#ffe524] text-xl mt-0.5">
                  {(snapshot?.score ?? 0).toLocaleString()}
                </div>
              </div>

              <div className="arcade-pill-brown rounded-2xl p-2.5">
                <div className="text-[11px] font-extrabold text-[#6bf25c]">
                  {t.status.coinsWon}
                </div>
                <div className="arcade-stroke-sm text-[#ffe524] text-xl mt-0.5">
                  +{snapshot?.coinsEarned ?? 0}
                </div>
              </div>
            </div>

            <div className="text-center text-xs font-extrabold text-[#382307] -mt-1">
              {t.status.trafficRecord}{' '}
              {(snapshot?.ticketsCount ?? 0) === 0 ? (
                <span className="text-[#146c1c]">{t.status.cleanDriving}</span>
              ) : (
                <span className="text-[#d90429]">
                  {snapshot?.ticketsCount === 1
                    ? t.status.ticketSingular
                    : fmt(t.status.ticketPlural, {
                        n: snapshot?.ticketsCount ?? 0,
                      })}
                </span>
              )}
              {snapshot?.earnedSpinToken ? (
                <span className="text-[#7c3aed]">
                  {' '}
                  · {t.status.plusSpinToken}
                </span>
              ) : null}
            </div>

            <div className="flex flex-col gap-2.5">
              {isVictory ? (
                <>
                  <button
                    type="button"
                    data-start="true"
                    onClick={() => {
                      pokoAudio.playUiClick();
                      onNextLevel();
                    }}
                    className="arcade-btn-gold w-full py-3.5 px-5 rounded-2xl cursor-pointer whitespace-nowrap"
                  >
                    <span className="arcade-stroke text-white text-lg sm:text-xl">
                      {fmt(t.status.nextStage, {
                        n: (snapshot?.level ?? currentLevel) + 1,
                      })}
                    </span>
                  </button>
                  <div className="grid grid-cols-2 gap-2.5">
                    <button
                      type="button"
                      onClick={() => {
                        pokoAudio.playUiClick();
                        onOpenShop();
                      }}
                      className="arcade-btn-green py-2.5 px-4 rounded-2xl cursor-pointer whitespace-nowrap"
                    >
                      <span className="arcade-stroke-sm text-white text-sm sm:text-base">
                        {t.status.garageAndSpin}
                      </span>
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        pokoAudio.playUiClick();
                        onBackToTitle();
                      }}
                      className="arcade-btn-cream py-2.5 px-4 rounded-2xl cursor-pointer whitespace-nowrap"
                    >
                      <span className="arcade-stroke-sm text-white text-sm sm:text-base">
                        {t.status.welcomeScreen}
                      </span>
                    </button>
                  </div>
                </>
              ) : (
                <>
                  <button
                    type="button"
                    data-start="true"
                    onClick={() => {
                      pokoAudio.playUiClick();
                      onRestart();
                    }}
                    className="arcade-btn-gold w-full py-3.5 px-5 rounded-2xl cursor-pointer whitespace-nowrap"
                  >
                    <span className="arcade-stroke text-white text-lg sm:text-xl">
                      {t.status.tryAgain}
                    </span>
                  </button>
                  <div className="grid grid-cols-2 gap-2.5">
                    <button
                      type="button"
                      onClick={() => {
                        pokoAudio.playUiClick();
                        onOpenShop();
                      }}
                      className="arcade-btn-green py-2.5 px-4 rounded-2xl cursor-pointer whitespace-nowrap"
                    >
                      <span className="arcade-stroke-sm text-white text-sm sm:text-base">
                        {t.status.garageShop}
                      </span>
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        pokoAudio.playUiClick();
                        onBackToTitle();
                      }}
                      className="arcade-btn-cream py-2.5 px-4 rounded-2xl cursor-pointer whitespace-nowrap"
                    >
                      <span className="arcade-stroke-sm text-white text-sm sm:text-base">
                        {t.status.welcomeScreen}
                      </span>
                    </button>
                  </div>
                </>
              )}
            </div>
          </>
        )}
      </div>
    </div>
  );
};
