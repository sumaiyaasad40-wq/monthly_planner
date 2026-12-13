import React, { useMemo, useState } from 'react';
import { Check, Plus, Trash2 } from 'lucide-react';
import { ExerciseRecord, WorkoutPlanDay } from '../../types/planner';
import { CozySticker } from '../Stickers';
import { TODAY_ISO } from '../../data/initialData';

interface ExerciseTabProps {
  plan: WorkoutPlanDay[];
  setPlan: React.Dispatch<React.SetStateAction<WorkoutPlanDay[]>>;
  records: ExerciseRecord[];
  setRecords: React.Dispatch<React.SetStateAction<ExerciseRecord[]>>;
}

export const ExerciseTab: React.FC<ExerciseTabProps> = ({
  plan,
  setPlan,
  records,
  setRecords,
}) => {
  const [activity, setActivity] = useState('');
  const [durationMin, setDurationMin] = useState(30);
  const [intensity, setIntensity] = useState<ExerciseRecord['intensity']>('Moderate');
  const [note, setNote] = useState('');
  const [date, setDate] = useState(TODAY_ISO);

  const summary = useMemo(() => {
    const totalMinutes = records.reduce((sum, r) => sum + r.durationMin, 0);
    const totalSessions = records.length;
    const planDone = plan.filter((d) => d.completed).length;
    return { totalMinutes, totalSessions, planDone };
  }, [records, plan]);

  const maxBarMin = useMemo(() => {
    return Math.max(45, ...plan.map((p) => p.minutes));
  }, [plan]);

  const togglePlanDay = (day: string) => {
    setPlan((prev) =>
      prev.map((d) => (d.day === day ? { ...d, completed: !d.completed } : d))
    );
  };

  const updatePlanFocus = (day: string, focus: string) => {
    setPlan((prev) => prev.map((d) => (d.day === day ? { ...d, focus } : d)));
  };

  const handleAddRecord = (e: React.FormEvent) => {
    e.preventDefault();
    if (!activity.trim()) return;
    setRecords((prev) => [
      {
        id: `ex-${Date.now()}`,
        date,
        activity: activity.trim(),
        durationMin: Math.max(5, Number(durationMin) || 20),
        intensity,
        note: note.trim() || 'Moved gently and felt good.',
      },
      ...prev,
    ]);
    setActivity('');
    setNote('');
  };

  const deleteRecord = (id: string) => {
    setRecords((prev) => prev.filter((r) => r.id !== id));
  };

  return (
    <div className="space-y-6">
      {/* Top Overview + Graphical Weekly Movement Chart */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
        <div className="lg:col-span-5 bg-white rounded-2xl border border-[#E8DFD3] p-5 sm:p-6 flex flex-col justify-between gap-4">
          <div className="flex items-start justify-between gap-3">
            <div>
              <div className="text-xs font-medium text-[#73665E]">
                Movement &amp; Gentle Strength
              </div>
              <h2 className="font-display text-2xl font-semibold text-[#2D2622] mt-1">
                Exercise Plan &amp; Record
              </h2>
              <p className="text-xs text-[#73665E] mt-1 leading-relaxed">
                Track workouts that energize your body without pressure.
              </p>
            </div>
            <CozySticker id="sneaker" size={48} />
          </div>

          <div className="grid grid-cols-3 gap-3 pt-2 border-t border-[#EFE8DC]">
            <div>
              <div className="text-xs text-[#73665E]">Sessions</div>
              <div className="font-mono text-xl font-semibold text-[#2D2622] tabular-nums mt-0.5">
                {summary.totalSessions}
              </div>
            </div>
            <div>
              <div className="text-xs text-[#73665E]">Active Mins</div>
              <div className="font-mono text-xl font-semibold text-[#518763] tabular-nums mt-0.5">
                {summary.totalMinutes}m
              </div>
            </div>
            <div>
              <div className="text-xs text-[#73665E]">Weekly Plan</div>
              <div className="font-mono text-xl font-semibold text-[#D95375] tabular-nums mt-0.5">
                {summary.planDone}/7
              </div>
            </div>
          </div>
        </div>

        {/* Graphical Weekly Bar Chart */}
        <div className="lg:col-span-7 bg-white rounded-2xl border border-[#E8DFD3] p-5 sm:p-6 flex flex-col justify-between gap-4">
          <div className="flex items-center justify-between gap-2">
            <div>
              <h3 className="font-display text-lg font-semibold text-[#2D2622]">
                Weekly Movement Minutes
              </h3>
              <p className="text-xs text-[#73665E]">
                Filled sage bars show completed plan days; soft oat bars are upcoming.
              </p>
            </div>
            <span className="text-xs font-mono tabular-nums text-[#73665E]">
              Target {plan.reduce((s, d) => s + d.minutes, 0)}m / wk
            </span>
          </div>

          <div className="grid grid-cols-7 gap-3 items-end h-36 pt-4">
            {plan.map((item) => {
              const heightPct = Math.max(18, Math.round((item.minutes / maxBarMin) * 100));
              return (
                <div key={item.day} className="flex flex-col items-center gap-1.5 h-full justify-end">
                  <span className="text-[11px] font-mono tabular-nums text-[#73665E]">
                    {item.minutes}m
                  </span>
                  <div className="w-full max-w-[38px] flex-1 flex items-end">
                    <div
                      className={`w-full rounded-t-xl transition-all duration-300 ${
                        item.completed ? 'bg-[#518763]' : 'bg-[#EAE1D3]'
                      }`}
                      style={{ height: `${heightPct}%` }}
                    />
                  </div>
                  <span className="text-xs font-medium text-[#2D2622]">{item.day}</span>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* Main Split: Weekly Plan Checklist + Log & History */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        <section className="lg:col-span-5 bg-white rounded-2xl border border-[#E8DFD3] p-5 sm:p-6 space-y-4">
          <div>
            <h3 className="font-display text-lg font-semibold text-[#2D2622]">
              This Week&apos;s Movement Plan
            </h3>
            <p className="text-xs text-[#73665E]">
              Check off a day when done or edit the planned activity inline.
            </p>
          </div>

          <ul className="divide-y divide-[#F3EDE3]">
            {plan.map((item) => (
              <li key={item.day} className="py-2.5 flex items-center gap-3">
                <button
                  type="button"
                  onClick={() => togglePlanDay(item.day)}
                  aria-label={`Toggle ${item.day} workout`}
                  className={`w-6 h-6 rounded-lg border flex items-center justify-center shrink-0 transition-colors cursor-pointer ${
                    item.completed
                      ? 'bg-[#518763] border-transparent text-white'
                      : 'bg-[#FAF7F2] border-[#D3C7B8]'
                  }`}
                >
                  {item.completed && <Check className="w-3.5 h-3.5" />}
                </button>
                <span className="w-9 text-xs font-mono font-semibold text-[#73665E] shrink-0">
                  {item.day}
                </span>
                <input
                  type="text"
                  value={item.focus}
                  onChange={(e) => updatePlanFocus(item.day, e.target.value)}
                  className={`flex-1 min-w-0 text-sm bg-transparent border-b border-transparent focus:border-[#D95375] focus:outline-none py-0.5 ${
                    item.completed ? 'line-through text-[#94877D]' : 'text-[#2D2622]'
                  }`}
                />
                <span className="text-xs font-mono tabular-nums text-[#73665E] shrink-0">
                  {item.minutes}m
                </span>
              </li>
            ))}
          </ul>
        </section>

        <section className="lg:col-span-7 bg-white rounded-2xl border border-[#E8DFD3] p-5 sm:p-6 space-y-5">
          <div>
            <h3 className="font-display text-lg font-semibold text-[#2D2622]">
              Workout Record Log
            </h3>
            <p className="text-xs text-[#73665E]">
              Record completed walks, pilates, yoga, or strength sessions.
            </p>
          </div>

          <form
            onSubmit={handleAddRecord}
            className="p-4 rounded-xl bg-[#FAF7F2] border border-[#E8DFD3] grid grid-cols-1 sm:grid-cols-12 gap-2.5 items-end"
          >
            <div className="sm:col-span-5">
              <label className="block text-xs font-medium text-[#73665E] mb-1">Activity</label>
              <input
                type="text"
                value={activity}
                onChange={(e) => setActivity(e.target.value)}
                placeholder="e.g., Sunset Walk or Pilates"
                className="w-full px-3 py-2 text-sm bg-white border border-[#DED4C6] rounded-xl focus:outline-none focus:border-[#D95375]"
              />
            </div>
            <div className="sm:col-span-2">
              <label className="block text-xs font-medium text-[#73665E] mb-1">Mins</label>
              <input
                type="number"
                min={5}
                step={5}
                value={durationMin}
                onChange={(e) => setDurationMin(Number(e.target.value))}
                className="w-full px-2.5 py-2 text-sm bg-white border border-[#DED4C6] rounded-xl tabular-nums"
              />
            </div>
            <div className="sm:col-span-3">
              <label className="block text-xs font-medium text-[#73665E] mb-1">Intensity</label>
              <select
                value={intensity}
                onChange={(e) => setIntensity(e.target.value as ExerciseRecord['intensity'])}
                className="w-full px-2.5 py-2 text-xs bg-white border border-[#DED4C6] rounded-xl"
              >
                <option value="Gentle">Gentle</option>
                <option value="Moderate">Moderate</option>
                <option value="Energized">Energized</option>
              </select>
            </div>
            <div className="sm:col-span-2">
              <button
                type="submit"
                className="w-full inline-flex items-center justify-center gap-1 px-3 py-2 text-xs font-semibold rounded-xl bg-[#518763] text-white hover:bg-[#437253] transition-colors cursor-pointer"
              >
                <Plus className="w-3.5 h-3.5" />
                Log
              </button>
            </div>
            <div className="sm:col-span-4">
              <input
                type="date"
                value={date}
                onChange={(e) => setDate(e.target.value)}
                className="w-full px-3 py-1.5 text-xs bg-white border border-[#DED4C6] rounded-lg"
              />
            </div>
            <div className="sm:col-span-8">
              <input
                type="text"
                value={note}
                onChange={(e) => setNote(e.target.value)}
                placeholder="How did your body feel? (optional)"
                className="w-full px-3 py-1.5 text-xs bg-white border border-[#DED4C6] rounded-lg"
              />
            </div>
          </form>

          <ul className="divide-y divide-[#F3EDE3]">
            {records.map((rec) => (
              <li
                key={rec.id}
                className="py-3 flex items-start justify-between gap-3"
              >
                <div className="min-w-0">
                  <div className="text-sm font-semibold text-[#2D2622]">{rec.activity}</div>
                  <div className="text-xs text-[#73665E] mt-0.5">
                    <span className="font-mono tabular-nums">{rec.date}</span> ·{' '}
                    <span className="font-mono tabular-nums">{rec.durationMin}m</span> ·{' '}
                    {rec.intensity}
                  </div>
                  <p className="text-xs text-[#5E524B] mt-1">{rec.note}</p>
                </div>
                <button
                  type="button"
                  onClick={() => deleteRecord(rec.id)}
                  aria-label="Delete workout record"
                  className="p-1.5 rounded-lg text-[#9C8E83] hover:text-[#C44465] cursor-pointer"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </li>
            ))}
          </ul>
        </section>
      </div>
    </div>
  );
};
