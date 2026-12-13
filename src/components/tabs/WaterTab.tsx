import React from 'react';
import { motion } from 'motion/react';
import { Droplets, Minus, Plus } from 'lucide-react';
import { WaterHistoryEntry } from '../../types/planner';

interface WaterTabProps {
  cupsToday: number;
  setCupsToday: React.Dispatch<React.SetStateAction<number>>;
  dailyGoal: number;
  setDailyGoal: React.Dispatch<React.SetStateAction<number>>;
  history: WaterHistoryEntry[];
}

export const WaterTab: React.FC<WaterTabProps> = ({
  cupsToday,
  setCupsToday,
  dailyGoal,
  setDailyGoal,
  history,
}) => {
  const ratio = Math.min(1, cupsToday / Math.max(1, dailyGoal));
  const pct = Math.round(ratio * 100);
  const mlToday = cupsToday * 250;
  const mlGoal = dailyGoal * 250;

  // 5 Plant Growth Stages
  const stage =
    ratio === 0
      ? 0
      : ratio < 0.35
      ? 1
      : ratio < 0.65
      ? 2
      : ratio < 1
      ? 3
      : 4;

  const stageLabels = [
    'Sleepy Seed — Take your first sip to wake the soil!',
    'Baby Sprout — Fresh green shoots have appeared!',
    'Leafy Stem — Unfurling happy leaves in the sun.',
    'Flower Bud — Almost at your daily hydration goal!',
    'Full Blooming Tulip — Hydrated, glowing, and thriving!',
  ];

  const syncedHistory = history.map((entry, idx) =>
    idx === history.length - 1 ? { ...entry, cups: cupsToday } : entry
  );

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
      {/* Left: Animated Growing Plant Illustration */}
      <section className="lg:col-span-6 bg-white rounded-2xl border border-[#E8DFD3] p-6 flex flex-col items-center justify-between gap-6">
        <div className="text-center">
          <div className="text-xs font-medium text-[#4E80A8]">
            Plant Hydration Garden · <span className="font-mono tabular-nums">{mlToday} / {mlGoal} ml</span>
          </div>
          <h2 className="font-display text-2xl font-semibold text-[#2D2622] mt-1">
            Sip Water &amp; Grow Your Tulip
          </h2>
        </div>

        {/* Multi-stage Animated SVG Plant */}
        <div className="relative w-64 h-64 rounded-3xl bg-gradient-to-b from-[#EFF6FB] via-[#F7FBF6] to-[#F3EDE2] border border-[#E3EBEE] flex items-center justify-center overflow-hidden">
          <svg viewBox="0 0 220 220" className="w-56 h-56">
            {/* Soft sun in corner */}
            <circle cx="176" cy="40" r="18" fill="#FCE59B" opacity="0.85" />

            {/* Terracotta Pot */}
            <path
              d="M72 152 H148 L139 198 H81 L72 152 Z"
              fill="#D98D6C"
              stroke="#6E4735"
              strokeWidth="2.5"
              strokeLinejoin="round"
            />
            <rect
              x="66"
              y="142"
              width="88"
              height="14"
              rx="4"
              fill="#E5A081"
              stroke="#6E4735"
              strokeWidth="2.5"
            />
            {/* Cute Pot Smile */}
            <circle cx="99" cy="172" r="2.2" fill="#5A392B" />
            <circle cx="121" cy="172" r="2.2" fill="#5A392B" />
            <path d="M106 177 Q110 181 114 177" stroke="#5A392B" strokeWidth="2" fill="none" strokeLinecap="round" />

            {/* Soil mound */}
            <ellipse cx="110" cy="142" rx="34" ry="5" fill="#7A5A46" />

            {/* Stage 0: Tiny Seed */}
            {stage === 0 && (
              <motion.ellipse
                initial={{ scale: 0.8 }}
                animate={{ scale: 1 }}
                cx="110"
                cy="139"
                rx="7"
                ry="5"
                fill="#C49A6C"
                stroke="#5A392B"
                strokeWidth="1.8"
              />
            )}

            {/* Stage 1+: Growing Stem */}
            {stage >= 1 && (
              <motion.path
                initial={{ pathLength: 0, opacity: 0 }}
                animate={{ pathLength: 1, opacity: 1 }}
                transition={{ duration: 0.45 }}
                d={
                  stage === 1
                    ? 'M110 142 Q110 124 110 112'
                    : stage === 2
                    ? 'M110 142 Q107 115 110 88'
                    : 'M110 142 Q106 105 110 64'
                }
                stroke="#4D8B62"
                strokeWidth="5"
                strokeLinecap="round"
                fill="none"
              />
            )}

            {/* Stage 1: Tiny Cotyledons */}
            {stage === 1 && (
              <motion.g
                initial={{ scale: 0.4, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                style={{ originX: '110px', originY: '114px' }}
              >
                <path d="M110 114 C98 110 95 101 99 98 C104 97 109 105 110 114 Z" fill="#7CC48E" stroke="#3D6D4D" strokeWidth="2" />
                <path d="M110 114 C122 110 125 101 121 98 C116 97 111 105 110 114 Z" fill="#7CC48E" stroke="#3D6D4D" strokeWidth="2" />
              </motion.g>
            )}

            {/* Stage 2+: Full Leaves */}
            {stage >= 2 && (
              <motion.g
                initial={{ scale: 0.6, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                style={{ originX: '110px', originY: '126px' }}
              >
                <path d="M109 128 C82 124 72 104 78 96 C88 94 103 110 109 128 Z" fill="#6BB681" stroke="#3D6D4D" strokeWidth="2.2" />
                <path d="M111 124 C138 118 146 98 140 90 C130 88 116 106 111 124 Z" fill="#7CC48E" stroke="#3D6D4D" strokeWidth="2.2" />
              </motion.g>
            )}

            {/* Stage 3: Tight Tulip Bud */}
            {stage === 3 && (
              <motion.g
                initial={{ scale: 0.5, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                style={{ originX: '110px', originY: '66px' }}
              >
                <path
                  d="M99 62 C99 48 104 41 110 41 C116 41 121 48 121 62 C121 69 116 72 110 72 C104 72 99 69 99 62 Z"
                  fill="#F18BA2"
                  stroke="#723747"
                  strokeWidth="2.2"
                />
              </motion.g>
            )}

            {/* Stage 4: Full Blooming Tulip + Sparkles */}
            {stage === 4 && (
              <motion.g
                initial={{ scale: 0.6, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{ type: 'spring', stiffness: 220, damping: 14 }}
                style={{ originX: '110px', originY: '66px' }}
              >
                <path
                  d="M90 54 C90 68 99 75 110 75 C121 75 130 68 130 54 C130 43 123 36 118 42 L110 31 L102 42 C97 36 90 43 90 54 Z"
                  fill="#EB6988"
                  stroke="#723747"
                  strokeWidth="2.3"
                  strokeLinejoin="round"
                />
                {/* Cute sparkles */}
                <path d="M64 56 L66 61 L71 63 L66 65 L64 70 L62 65 L57 63 L62 61 Z" fill="#F2B84B" />
                <path d="M154 74 L156 78 L160 80 L156 82 L154 86 L152 82 L148 80 L152 78 Z" fill="#F2B84B" />
              </motion.g>
            )}
          </svg>
        </div>

        <div className="text-center space-y-1">
          <div className="text-sm font-semibold text-[#2D2622]">
            Stage {stage + 1} of 5 · <span className="font-mono tabular-nums">{pct}%</span> hydrated
          </div>
          <p className="text-xs text-[#73665E] max-w-sm">{stageLabels[stage]}</p>
        </div>
      </section>

      {/* Right: Cup Controls & 7-Day Hydration Chart */}
      <section className="lg:col-span-6 bg-white rounded-2xl border border-[#E8DFD3] p-6 flex flex-col justify-between gap-6">
        <div className="space-y-4">
          <div className="flex items-center justify-between gap-3">
            <h3 className="font-display text-lg font-semibold text-[#2D2622]">
              Today&apos;s Cups ({cupsToday} / {dailyGoal})
            </h3>
            <div className="flex items-center gap-2 text-xs text-[#73665E]">
              <span>Goal:</span>
              <input
                type="number"
                min={4}
                max={16}
                value={dailyGoal}
                onChange={(e) => setDailyGoal(Math.max(4, Number(e.target.value) || 8))}
                className="w-14 px-2 py-1 bg-[#FAF7F2] border border-[#DED4C6] rounded-lg font-mono tabular-nums text-center text-[#2D2622]"
              />
              <span>cups</span>
            </div>
          </div>

          {/* Interactive Cup Grid */}
          <div className="grid grid-cols-4 sm:grid-cols-8 gap-2.5">
            {Array.from({ length: dailyGoal }, (_, i) => {
              const filled = i < cupsToday;
              return (
                <button
                  key={i}
                  type="button"
                  onClick={() => setCupsToday(filled && i === cupsToday - 1 ? i : i + 1)}
                  aria-label={`Set water intake to ${i + 1} cups`}
                  className={`h-14 rounded-xl border flex flex-col items-center justify-center transition-all cursor-pointer ${
                    filled
                      ? 'bg-[#E5F2FA] border-[#96C6E2] text-[#2D5E7E]'
                      : 'bg-[#FAF7F2] border-[#ECE4D8] text-[#A69A90] hover:border-[#C2D8E6]'
                  }`}
                >
                  <Droplets className="w-4 h-4" />
                  <span className="text-[10px] font-mono tabular-nums mt-0.5">{i + 1}</span>
                </button>
              );
            })}
          </div>

          <div className="flex flex-wrap gap-2.5">
            <button
              type="button"
              onClick={() => setCupsToday((c) => c + 1)}
              className="flex-1 inline-flex items-center justify-center gap-1.5 px-4 py-2.5 text-xs font-semibold rounded-xl bg-[#4E80A8] text-white hover:bg-[#3F6D91] transition-colors cursor-pointer"
            >
              <Plus className="w-4 h-4" />
              +1 Glass (250ml)
            </button>
            <button
              type="button"
              onClick={() => setCupsToday((c) => c + 2)}
              className="flex-1 inline-flex items-center justify-center gap-1.5 px-4 py-2.5 text-xs font-semibold rounded-xl bg-[#EFF5FA] border border-[#CFE0EF] text-[#2D5373] hover:bg-[#E1EDF7] transition-colors cursor-pointer"
            >
              <Plus className="w-4 h-4" />
              +1 Bottle (500ml)
            </button>
            <button
              type="button"
              onClick={() => setCupsToday((c) => Math.max(0, c - 1))}
              aria-label="Remove 1 cup"
              className="px-3.5 py-2.5 rounded-xl bg-[#FAF7F2] border border-[#DED4C6] text-[#73665E] hover:text-[#2D2622] cursor-pointer"
            >
              <Minus className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* 7-Day Hydration Chart */}
        <div className="pt-4 border-t border-[#EFE8DC] space-y-3">
          <div className="flex items-center justify-between text-xs">
            <span className="font-semibold text-[#2D2622]">7-Day Hydration History</span>
            <span className="text-[#73665E]">Cups per day</span>
          </div>
          <div className="grid grid-cols-7 gap-2.5 items-end h-32">
            {syncedHistory.map((d) => {
              const hPct = Math.min(100, Math.max(12, Math.round((d.cups / Math.max(1, dailyGoal)) * 100)));
              return (
                <div key={d.date} className="flex flex-col items-center gap-1 h-full justify-end">
                  <span className="text-[11px] font-mono tabular-nums text-[#73665E]">
                    {d.cups}
                  </span>
                  <div className="w-full max-w-[34px] flex-1 flex items-end">
                    <div
                      className={`w-full rounded-t-xl transition-all duration-300 ${
                        d.cups >= dailyGoal ? 'bg-[#4E80A8]' : 'bg-[#BDD9EC]'
                      }`}
                      style={{ height: `${hPct}%` }}
                    />
                  </div>
                  <span className="text-xs text-[#2D2622]">{d.label}</span>
                </div>
              );
            })}
          </div>
        </div>
      </section>
    </div>
  );
};
