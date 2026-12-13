import React, { useMemo, useState } from 'react';
import { Bell, Check, Flame, HeartHandshake, Plus, SkipForward, Trash2 } from 'lucide-react';
import { HabitDayState, HabitItem, StickerId } from '../../types/planner';
import { CozySticker, STICKER_LIST } from '../Stickers';
import { TODAY_ISO } from '../../data/initialData';

interface HabitsTabProps {
  habits: HabitItem[];
  setHabits: React.Dispatch<React.SetStateAction<HabitItem[]>>;
}

const COLOR_STYLES: Record<
  HabitItem['color'],
  { dot: string; activeCell: string; softBg: string }
> = {
  rose: { dot: 'bg-[#DF5C7E]', activeCell: 'bg-[#DF5C7E] text-white', softBg: 'bg-[#FDF0F3]' },
  sage: { dot: 'bg-[#518763]', activeCell: 'bg-[#518763] text-white', softBg: 'bg-[#EFF6F1]' },
  amber: { dot: 'bg-[#D9932B]', activeCell: 'bg-[#D9932B] text-white', softBg: 'bg-[#FDF5E7]' },
  lavender: { dot: 'bg-[#7F6BB2]', activeCell: 'bg-[#7F6BB2] text-white', softBg: 'bg-[#F4F1FA]' },
  sky: { dot: 'bg-[#4E80A8]', activeCell: 'bg-[#4E80A8] text-white', softBg: 'bg-[#EFF5FA]' },
};

const MOTIVATING_MESSAGES = [
  'A gentle pause is never a failure—even two quiet minutes today keeps your cozy rhythm glowing.',
  'Plants do not bloom in a single afternoon. Pick back up softly today—you already have a great foundation!',
  'Skipping one day just means you rested. Ready for a tiny, low-pressure check-in today?',
  'Consistency loves kindness. Start small today and let your streak grow at its own cozy pace.',
];

function computeStreak(days: Record<string, HabitDayState>): { current: number; best: number } {
  let current = 0;
  // Walk backwards from TODAY_ISO (2026-12-13) down to Dec 1
  for (let d = 13; d >= 1; d -= 1) {
    const key = `2026-12-${String(d).padStart(2, '0')}`;
    const state = days[key];
    if (state === 'done') {
      current += 1;
    } else if (d === 13 && !state) {
      // Today hasn't been logged yet; keep checking yesterday
      continue;
    } else {
      break;
    }
  }

  let best = 0;
  let run = 0;
  for (let d = 1; d <= 31; d += 1) {
    const key = `2026-12-${String(d).padStart(2, '0')}`;
    if (days[key] === 'done') {
      run += 1;
      if (run > best) best = run;
    } else {
      run = 0;
    }
  }
  return { current, best };
}

export const HabitsTab: React.FC<HabitsTabProps> = ({ habits, setHabits }) => {
  const [newName, setNewName] = useState('');
  const [newReminder, setNewReminder] = useState('08:30 AM');
  const [newCue, setNewCue] = useState('');
  const [newSticker, setNewSticker] = useState<StickerId>('tulip');
  const [newColor, setNewColor] = useState<HabitItem['color']>('sage');
  const [showAdd, setShowAdd] = useState(false);

  const daysInDec = Array.from({ length: 31 }, (_, i) => i + 1);

  const toggleDay = (habitId: string, dayNum: number) => {
    const dateKey = `2026-12-${String(dayNum).padStart(2, '0')}`;
    setHabits((prev) =>
      prev.map((h) => {
        if (h.id !== habitId) return h;
        const curr = h.days[dateKey] || 'none';
        const next: HabitDayState =
          curr === 'none' ? 'done' : curr === 'done' ? 'skipped' : 'none';
        return {
          ...h,
          days: { ...h.days, [dateKey]: next },
        };
      })
    );
  };

  const markDoneToday = (habitId: string) => {
    setHabits((prev) =>
      prev.map((h) =>
        h.id === habitId ? { ...h, days: { ...h.days, [TODAY_ISO]: 'done' } } : h
      )
    );
  };

  const addHabit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newName.trim()) return;
    setHabits((prev) => [
      ...prev,
      {
        id: `h-${Date.now()}`,
        name: newName.trim(),
        sticker: newSticker,
        reminderTime: newReminder.trim() || '09:00 AM',
        cue: newCue.trim() || 'Gentle daily check-in',
        color: newColor,
        days: {},
      },
    ]);
    setNewName('');
    setNewCue('');
    setShowAdd(false);
  };

  const deleteHabit = (id: string) => {
    setHabits((prev) => prev.filter((h) => h.id !== id));
  };

  // Detect any habits that were skipped yesterday (Dec 12) or have skipped days and are not done today
  const gentleReminders = useMemo(() => {
    return habits
      .map((h, idx) => {
        const yesterdaySkipped = h.days['2026-12-12'] === 'skipped' || !h.days['2026-12-12'];
        const todaySkipped = h.days[TODAY_ISO] === 'skipped';
        const todayDone = h.days[TODAY_ISO] === 'done';
        if ((yesterdaySkipped || todaySkipped) && !todayDone) {
          return {
            habit: h,
            message: MOTIVATING_MESSAGES[idx % MOTIVATING_MESSAGES.length],
            reason: todaySkipped ? 'Marked rest day today' : 'Skipped yesterday (Dec 12)',
          };
        }
        return null;
      })
      .filter(Boolean) as { habit: HabitItem; message: string; reason: string }[];
  }, [habits]);

  return (
    <div className="bg-habit-doodles rounded-3xl border border-[#E8DFD3] p-5 sm:p-7 space-y-6">
      {/* Header */}
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <div className="text-xs font-medium text-[#73665E]">
            December 2026 · Click any day once for Done, twice for Rest/Skip
          </div>
          <h2 className="font-display text-2xl sm:text-3xl font-semibold text-[#2D2622] mt-1">
            Cozy Monthly Habit Doodles
          </h2>
        </div>

        <button
          type="button"
          onClick={() => setShowAdd((v) => !v)}
          className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-semibold rounded-xl bg-[#D95375] text-white hover:bg-[#C44465] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
        >
          <Plus className="w-3.5 h-3.5" />
          Add Habit
        </button>
      </div>

      {/* Gentle Skip-Day Motivation & Reminder Banner */}
      {gentleReminders.length > 0 && (
        <section className="bg-white/95 rounded-2xl border border-[#EBD6DC] p-4 sm:p-5 space-y-3">
          <div className="flex items-center gap-2 text-sm font-semibold text-[#9F314F]">
            <HeartHandshake className="w-4 h-4 shrink-0" />
            <span>Gentle Nudge &amp; Skip-Day Encouragement</span>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            {gentleReminders.map(({ habit, message, reason }) => (
              <div
                key={habit.id}
                className="p-3.5 rounded-xl bg-[#FFF8FA] border border-[#F3DCE3] flex items-start justify-between gap-3"
              >
                <div className="flex items-start gap-3 min-w-0">
                  <CozySticker id={habit.sticker} size={36} />
                  <div className="min-w-0">
                    <div className="text-sm font-semibold text-[#2D2622]">
                      {habit.name}
                    </div>
                    <div className="text-xs text-[#9F314F] mt-0.5">
                      {reason} · Reminder {habit.reminderTime}
                    </div>
                    <p className="text-xs text-[#5E524B] mt-1.5 leading-relaxed">
                      {message}
                    </p>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => markDoneToday(habit.id)}
                  className="px-3 py-1.5 text-xs font-semibold rounded-lg bg-[#518763] text-white hover:bg-[#437253] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                >
                  Check Today
                </button>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Add Habit Form */}
      {showAdd && (
        <form
          onSubmit={addHabit}
          className="bg-white rounded-2xl border border-[#E8DFD3] p-4 sm:p-5 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-6 gap-3 items-end"
        >
          <div className="lg:col-span-2">
            <label className="block text-xs font-medium text-[#73665E] mb-1">Habit Name</label>
            <input
              type="text"
              value={newName}
              onChange={(e) => setNewName(e.target.value)}
              placeholder="e.g., 10-min watercolor warm-up"
              className="w-full px-3 py-2 text-sm bg-[#FAF7F2] border border-[#DED4C6] rounded-xl focus:outline-none focus:border-[#D95375]"
            />
          </div>
          <div>
            <label className="block text-xs font-medium text-[#73665E] mb-1">Reminder Time</label>
            <input
              type="text"
              value={newReminder}
              onChange={(e) => setNewReminder(e.target.value)}
              placeholder="08:30 AM"
              className="w-full px-3 py-2 text-sm bg-[#FAF7F2] border border-[#DED4C6] rounded-xl"
            />
          </div>
          <div>
            <label className="block text-xs font-medium text-[#73665E] mb-1">Cozy Cue</label>
            <input
              type="text"
              value={newCue}
              onChange={(e) => setNewCue(e.target.value)}
              placeholder="After morning tea"
              className="w-full px-3 py-2 text-sm bg-[#FAF7F2] border border-[#DED4C6] rounded-xl"
            />
          </div>
          <div className="flex gap-1.5">
            <div className="w-1/2">
              <label className="block text-xs font-medium text-[#73665E] mb-1">Sticker</label>
              <select
                value={newSticker}
                onChange={(e) => setNewSticker(e.target.value as StickerId)}
                className="w-full px-2 py-2 text-xs bg-[#FAF7F2] border border-[#DED4C6] rounded-xl"
              >
                {STICKER_LIST.map((s) => (
                  <option key={s.id} value={s.id}>
                    {s.label}
                  </option>
                ))}
              </select>
            </div>
            <div className="w-1/2">
              <label className="block text-xs font-medium text-[#73665E] mb-1">Color</label>
              <select
                value={newColor}
                onChange={(e) => setNewColor(e.target.value as HabitItem['color'])}
                className="w-full px-2 py-2 text-xs bg-[#FAF7F2] border border-[#DED4C6] rounded-xl"
              >
                <option value="sage">Sage</option>
                <option value="rose">Rose</option>
                <option value="amber">Honey</option>
                <option value="lavender">Lavender</option>
                <option value="sky">Sky</option>
              </select>
            </div>
          </div>
          <button
            type="submit"
            className="px-4 py-2 text-xs font-semibold rounded-xl bg-[#2D2622] text-white hover:bg-[#433933] transition-colors cursor-pointer whitespace-nowrap"
          >
            Save Habit
          </button>
        </form>
      )}

      {/* Habit Cards with Monthly 1-31 Tracker Grid */}
      <div className="space-y-4">
        {habits.map((habit) => {
          const style = COLOR_STYLES[habit.color];
          const { current, best } = computeStreak(habit.days);
          const doneCount = Object.values(habit.days).filter((v) => v === 'done').length;

          return (
            <div
              key={habit.id}
              className="bg-white/95 rounded-2xl border border-[#E8DFD3] p-5 space-y-4"
            >
              <div className="flex flex-wrap items-center justify-between gap-4">
                <div className="flex items-center gap-3.5 min-w-0">
                  <CozySticker id={habit.sticker} size={44} />
                  <div className="min-w-0">
                    <h3 className="font-display text-lg font-semibold text-[#2D2622] truncate">
                      {habit.name}
                    </h3>
                    <div className="text-xs text-[#73665E] flex flex-wrap items-center gap-2 mt-0.5">
                      <span className="inline-flex items-center gap-1">
                        <Bell className="w-3 h-3" />
                        {habit.reminderTime}
                      </span>
                      <span aria-hidden="true">·</span>
                      <span>{habit.cue}</span>
                    </div>
                  </div>
                </div>

                <div className="flex items-center gap-4 shrink-0">
                  <div className="flex items-center gap-3 text-xs">
                    <div className="flex items-center gap-1 font-medium text-[#875512]">
                      <Flame className="w-3.5 h-3.5 text-[#D9932B]" />
                      <span className="font-mono tabular-nums">{current}d</span>
                      <span className="text-[#73665E]">streak</span>
                    </div>
                    <span className="text-[#D8CEC0]" aria-hidden="true">
                      |
                    </span>
                    <div className="text-[#73665E]">
                      Best <span className="font-mono tabular-nums text-[#2D2622]">{best}d</span>
                    </div>
                    <span className="text-[#D8CEC0]" aria-hidden="true">
                      |
                    </span>
                    <div className="text-[#73665E]">
                      Month{' '}
                      <span className="font-mono tabular-nums text-[#2D2622]">
                        {doneCount}/31
                      </span>
                    </div>
                  </div>

                  <button
                    type="button"
                    onClick={() => deleteHabit(habit.id)}
                    aria-label={`Delete ${habit.name}`}
                    className="p-2 rounded-lg text-[#9C8E83] hover:text-[#C44465] hover:bg-[#FDF0F3] transition-colors cursor-pointer"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>

              {/* 31-day December Tracker Strip */}
              <div className="grid grid-cols-7 sm:grid-cols-11 lg:grid-cols-[repeat(16,minmax(0,1fr))] xl:grid-cols-[repeat(31,minmax(0,1fr))] gap-1.5">
                {daysInDec.map((d) => {
                  const key = `2026-12-${String(d).padStart(2, '0')}`;
                  const state = habit.days[key] || 'none';
                  const isToday = key === TODAY_ISO;

                  return (
                    <button
                      key={d}
                      type="button"
                      onClick={() => toggleDay(habit.id, d)}
                      title={`Dec ${d}: ${state}`}
                      className={`h-9 rounded-lg text-[11px] font-mono tabular-nums flex flex-col items-center justify-center transition-all cursor-pointer border ${
                        state === 'done'
                          ? `${style.activeCell} border-transparent`
                          : state === 'skipped'
                          ? 'bg-[#FFF5E8] border-[#E8D2AF] text-[#9B6E24]'
                          : 'bg-[#FAF7F2] border-[#ECE4D8] text-[#73665E] hover:border-[#CBBDAE]'
                      } ${isToday ? 'ring-2 ring-[#2D2622]/30 ring-offset-1' : ''}`}
                    >
                      <span className="leading-none">{d}</span>
                      {state === 'done' && <Check className="w-2.5 h-2.5 mt-0.5" />}
                      {state === 'skipped' && <SkipForward className="w-2.5 h-2.5 mt-0.5" />}
                    </button>
                  );
                })}
              </div>
            </div>
          );
        })}

        {habits.length === 0 && (
          <div className="bg-white rounded-2xl border border-[#E8DFD3] p-8 text-center text-sm text-[#73665E]">
            No habits tracked yet. Click &ldquo;Add Habit&rdquo; to plant your first cozy daily ritual.
          </div>
        )}
      </div>
    </div>
  );
};
