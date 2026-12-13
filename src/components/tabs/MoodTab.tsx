import React, { useMemo, useState } from 'react';
import { RefreshCw, Heart, Plus } from 'lucide-react';
import { MoodEntry, StickerId } from '../../types/planner';
import { CozySticker } from '../Stickers';
import { TODAY_ISO } from '../../data/initialData';

interface MoodTabProps {
  moods: MoodEntry[];
  setMoods: React.Dispatch<React.SetStateAction<MoodEntry[]>>;
  affirmations: string[];
  setAffirmations: React.Dispatch<React.SetStateAction<string[]>>;
}

const MOOD_PRESETS: {
  id: MoodEntry['moodId'];
  label: string;
  sticker: StickerId;
  tone: string;
}[] = [
  { id: 'sunny', label: 'Sunny & Bright', sticker: 'sun', tone: 'bg-[#FDF5E7] border-[#EFE0BE]' },
  { id: 'cozy', label: 'Cozy & Calm', sticker: 'matcha', tone: 'bg-[#EFF6F1] border-[#CFE3D5]' },
  { id: 'creative', label: 'Creative Flow', sticker: 'palette', tone: 'bg-[#FDF0F3] border-[#F3D1DA]' },
  { id: 'proud', label: 'Proud & Happy', sticker: 'strawberry_milk', tone: 'bg-[#FFF0F5] border-[#F2C6D6]' },
  { id: 'sleepy', label: 'Sleepy Tea', sticker: 'moon', tone: 'bg-[#F4F1FA] border-[#DFD7F0]' },
  { id: 'overwhelmed', label: 'Need Soft Rest', sticker: 'cat', tone: 'bg-[#EFF5FA] border-[#CFE0EF]' },
];

export const MoodTab: React.FC<MoodTabProps> = ({
  moods,
  setMoods,
  affirmations,
  setAffirmations,
}) => {
  const todayMood = useMemo(
    () => moods.find((m) => m.date === TODAY_ISO) || moods[0],
    [moods]
  );

  const [noteDraft, setNoteDraft] = useState(todayMood?.note || '');
  const [selectedMoodId, setSelectedMoodId] = useState<MoodEntry['moodId']>(
    todayMood?.moodId || 'cozy'
  );
  const [affIndex, setAffIndex] = useState(0);
  const [newAffirmation, setNewAffirmation] = useState('');
  const [stickerImgError, setStickerImgError] = useState(false);

  const saveMoodCheckIn = (e: React.FormEvent) => {
    e.preventDefault();
    const preset = MOOD_PRESETS.find((m) => m.id === selectedMoodId) || MOOD_PRESETS[1];
    setMoods((prev) => {
      const rest = prev.filter((m) => m.date !== TODAY_ISO);
      return [
        {
          date: TODAY_ISO,
          moodId: preset.id,
          sticker: preset.sticker,
          note: noteDraft.trim() || `Feeling ${preset.label.toLowerCase()} today.`,
        },
        ...rest,
      ];
    });
  };

  const shuffleAffirmation = () => {
    setAffIndex((idx) => (idx + 1) % Math.max(1, affirmations.length));
  };

  const addAffirmation = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newAffirmation.trim()) return;
    setAffirmations((prev) => [newAffirmation.trim(), ...prev]);
    setAffIndex(0);
    setNewAffirmation('');
  };

  return (
    <div className="space-y-6">
      {/* Top Split: Daily Mood Sticker Check-in + Daily Affirmation Jar */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
        <section className="lg:col-span-7 bg-white rounded-2xl border border-[#E8DFD3] p-5 sm:p-6 space-y-5">
          <div>
            <div className="text-xs font-medium text-[#73665E]">
              Today&apos;s Emotional Weather · December 13, 2026
            </div>
            <h2 className="font-display text-2xl font-semibold text-[#2D2622] mt-1">
              Pick a cute mood sticker for today
            </h2>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
            {MOOD_PRESETS.map((preset) => {
              const active = selectedMoodId === preset.id;
              return (
                <button
                  key={preset.id}
                  type="button"
                  onClick={() => setSelectedMoodId(preset.id)}
                  className={`p-3.5 rounded-2xl border flex items-center gap-3 text-left transition-all cursor-pointer ${
                    active
                      ? `${preset.tone} ring-2 ring-[#D95375]/40`
                      : 'bg-[#FAF7F2] border-[#ECE4D8] hover:border-[#D4C7B5]'
                  }`}
                >
                  <CozySticker id={preset.sticker} size={38} />
                  <span className="text-xs sm:text-sm font-semibold text-[#2D2622] leading-tight">
                    {preset.label}
                  </span>
                </button>
              );
            })}
          </div>

          <form onSubmit={saveMoodCheckIn} className="space-y-3">
            <label htmlFor="mood-note" className="block text-xs font-medium text-[#73665E]">
              How is your heart feeling today?
            </label>
            <textarea
              id="mood-note"
              rows={2}
              value={noteDraft}
              onChange={(e) => setNoteDraft(e.target.value)}
              placeholder="Write a gentle two-line reflection..."
              className="w-full px-3.5 py-2.5 text-sm bg-[#FAF7F2] border border-[#E5DDD0] rounded-xl focus:outline-none focus:border-[#D95375] resize-none"
            />
            <button
              type="submit"
              className="px-4 py-2 text-xs font-semibold rounded-xl bg-[#D95375] text-white hover:bg-[#C44465] transition-colors cursor-pointer"
            >
              Save Mood Sticker
            </button>
          </form>
        </section>

        {/* Daily Affirmations & Sticker Showcase */}
        <section className="lg:col-span-5 bg-white rounded-2xl border border-[#E8DFD3] p-5 sm:p-6 flex flex-col justify-between gap-5">
          <div className="space-y-4">
            <div className="flex items-center justify-between gap-2">
              <h3 className="font-display text-lg font-semibold text-[#2D2622]">
                Daily Cozy Affirmation
              </h3>
              <button
                type="button"
                onClick={shuffleAffirmation}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium rounded-xl bg-[#FAF7F2] border border-[#E2D8C9] text-[#2D2622] hover:bg-[#F0E8DC] transition-colors cursor-pointer"
              >
                <RefreshCw className="w-3.5 h-3.5" />
                Next Card
              </button>
            </div>

            <div className="p-5 rounded-2xl bg-[#FFF6F8] border border-[#F3DCE3] space-y-3">
              <div className="flex items-center gap-2 text-xs font-medium text-[#9F314F]">
                <Heart className="w-3.5 h-3.5" />
                <span>Affirmation #{affIndex + 1}</span>
              </div>
              <p className="font-display text-lg sm:text-xl text-[#2D2622] leading-snug">
                &ldquo;{affirmations[affIndex] || affirmations[0]}&rdquo;
              </p>
            </div>

            <form onSubmit={addAffirmation} className="flex gap-2">
              <input
                type="text"
                value={newAffirmation}
                onChange={(e) => setNewAffirmation(e.target.value)}
                placeholder="Write a personal affirmation..."
                className="flex-1 min-w-0 px-3 py-2 text-xs bg-[#FAF7F2] border border-[#DED4C6] rounded-xl focus:outline-none focus:border-[#D95375]"
              />
              <button
                type="submit"
                className="inline-flex items-center gap-1 px-3 py-2 text-xs font-semibold rounded-xl bg-[#2D2622] text-white hover:bg-[#433933] cursor-pointer shrink-0"
              >
                <Plus className="w-3.5 h-3.5" />
                Add
              </button>
            </form>
          </div>

          <div className="flex items-center gap-4 p-3.5 rounded-xl bg-[#FAF7F2] border border-[#ECE4D8]">
            {!stickerImgError ? (
              <img
                src="/src/assets/images/cozy_sticker_pack_1797153834801.jpg"
                alt="Hand-drawn pastel sticker sheet with sleepy cat, strawberry milk, tulip, paintbrush, sun, and moon"
                referrerPolicy="no-referrer"
                onError={() => setStickerImgError(true)}
                className="w-20 h-20 rounded-xl object-cover shrink-0 border border-[#E8DFD3]"
              />
            ) : (
              <CozySticker id="cat" size={56} />
            )}
            <div className="min-w-0">
              <div className="text-sm font-semibold text-[#2D2622]">Cozy Sticker Drawer</div>
              <p className="text-xs text-[#73665E] mt-0.5 leading-relaxed">
                Every daily check-in stamps a keepsake sticker onto your monthly mood log.
              </p>
            </div>
          </div>
        </section>
      </div>

      {/* Recent Mood Log */}
      <section className="bg-white rounded-2xl border border-[#E8DFD3] p-5 sm:p-6 space-y-4">
        <h3 className="font-display text-lg font-semibold text-[#2D2622]">
          Recent Mood Keepsakes
        </h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {moods.map((entry) => {
            const preset = MOOD_PRESETS.find((p) => p.id === entry.moodId);
            return (
              <div
                key={entry.date}
                className="p-4 rounded-xl bg-[#FAF7F2] border border-[#ECE4D8] flex items-start gap-3.5"
              >
                <CozySticker id={entry.sticker} size={42} />
                <div className="min-w-0">
                  <div className="text-xs font-mono tabular-nums text-[#73665E]">
                    {entry.date} · {preset?.label || entry.moodId}
                  </div>
                  <p className="text-sm text-[#2D2622] mt-1 leading-relaxed">{entry.note}</p>
                </div>
              </div>
            );
          })}
        </div>
      </section>
    </div>
  );
};
