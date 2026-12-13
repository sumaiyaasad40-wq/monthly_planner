import React, { useMemo, useState } from 'react';
import { Check, Plus, Trash2, Sun, Coffee, Moon } from 'lucide-react';
import {
  DailyGoal,
  DailySnapshot,
  DailyTask,
  StickerId,
  TaskCategory,
  TimeBlock,
} from '../../types/planner';
import { CozySticker, STICKER_LIST } from '../Stickers';

interface DailyPlannerTabProps {
  goals: DailyGoal[];
  setGoals: React.Dispatch<React.SetStateAction<DailyGoal[]>>;
  tasks: DailyTask[];
  setTasks: React.Dispatch<React.SetStateAction<DailyTask[]>>;
  weeklySnapshots: DailySnapshot[];
  dailyNote: string;
  setDailyNote: React.Dispatch<React.SetStateAction<string>>;
  dailySticker: StickerId;
  setDailySticker: React.Dispatch<React.SetStateAction<StickerId>>;
}

const TIME_BLOCKS: { label: TimeBlock; icon: React.ReactNode }[] = [
  { label: 'Morning Ritual', icon: <Sun className="w-4 h-4 text-[#D98A2B]" /> },
  { label: 'Focus Block', icon: <Coffee className="w-4 h-4 text-[#518763]" /> },
  { label: 'Evening Wind-down', icon: <Moon className="w-4 h-4 text-[#7C6BAE]" /> },
];

const CATEGORY_COLORS: Record<TaskCategory, string> = {
  Creative: 'bg-[#DF5C7E]',
  Wellness: 'bg-[#518763]',
  Focus: 'bg-[#4E80A8]',
  Errands: 'bg-[#D9932B]',
};

export const DailyPlannerTab: React.FC<DailyPlannerTabProps> = ({
  goals,
  setGoals,
  tasks,
  setTasks,
  weeklySnapshots,
  dailyNote,
  setDailyNote,
  dailySticker,
  setDailySticker,
}) => {
  const [taskFilter, setTaskFilter] = useState<'all' | 'open' | 'done'>('all');
  const [newTaskTitle, setNewTaskTitle] = useState('');
  const [newTaskBlock, setNewTaskBlock] = useState<TimeBlock>('Focus Block');
  const [newTaskCategory, setNewTaskCategory] = useState<TaskCategory>('Creative');
  const [newTaskMinutes, setNewTaskMinutes] = useState(20);

  const [showAddGoal, setShowAddGoal] = useState(false);
  const [newGoalTitle, setNewGoalTitle] = useState('');
  const [newGoalTarget, setNewGoalTarget] = useState('');
  const [newGoalSticker, setNewGoalSticker] = useState<StickerId>('tulip');

  const [showStickerPicker, setShowStickerPicker] = useState(false);

  // Metrics for graphical tracker
  const stats = useMemo(() => {
    const tasksDone = tasks.filter((t) => t.done).length;
    const totalTasks = tasks.length;
    const goalsDone = goals.filter((g) => g.done).length;
    const totalGoals = goals.length;

    const totalItems = totalTasks + totalGoals;
    const doneItems = tasksDone + goalsDone;
    const overallPct = totalItems > 0 ? Math.round((doneItems / totalItems) * 100) : 0;

    const totalMins = tasks.reduce((acc, t) => acc + t.minutes, 0);
    const doneMins = tasks.filter((t) => t.done).reduce((acc, t) => acc + t.minutes, 0);

    const byCategory: Record<TaskCategory, { planned: number; done: number }> = {
      Creative: { planned: 0, done: 0 },
      Wellness: { planned: 0, done: 0 },
      Focus: { planned: 0, done: 0 },
      Errands: { planned: 0, done: 0 },
    };

    for (const t of tasks) {
      byCategory[t.category].planned += t.minutes;
      if (t.done) byCategory[t.category].done += t.minutes;
    }

    return {
      tasksDone,
      totalTasks,
      goalsDone,
      totalGoals,
      overallPct,
      totalMins,
      doneMins,
      byCategory,
    };
  }, [tasks, goals]);

  // Live-sync Sunday (today) into the 7-day graphical tracker
  const chartDays = useMemo(() => {
    return weeklySnapshots.map((snap, idx) =>
      idx === weeklySnapshots.length - 1
        ? { ...snap, completionRate: stats.overallPct, tasksCompleted: stats.tasksDone }
        : snap
    );
  }, [weeklySnapshots, stats.overallPct, stats.tasksDone]);

  const toggleTask = (id: string) => {
    setTasks((prev) => prev.map((t) => (t.id === id ? { ...t, done: !t.done } : t)));
  };

  const deleteTask = (id: string) => {
    setTasks((prev) => prev.filter((t) => t.id !== id));
  };

  const handleAddTask = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newTaskTitle.trim()) return;
    setTasks((prev) => [
      ...prev,
      {
        id: `t-${Date.now()}`,
        title: newTaskTitle.trim(),
        block: newTaskBlock,
        category: newTaskCategory,
        minutes: Math.max(5, Number(newTaskMinutes) || 15),
        done: false,
      },
    ]);
    setNewTaskTitle('');
  };

  const toggleGoal = (id: string) => {
    setGoals((prev) =>
      prev.map((g) =>
        g.id === id
          ? { ...g, done: !g.done, progress: !g.done ? 100 : Math.min(g.progress, 80) }
          : g
      )
    );
  };

  const updateGoalProgress = (id: string, progress: number) => {
    setGoals((prev) =>
      prev.map((g) =>
        g.id === id ? { ...g, progress, done: progress >= 100 } : g
      )
    );
  };

  const handleAddGoal = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newGoalTitle.trim()) return;
    setGoals((prev) => [
      ...prev,
      {
        id: `g-${Date.now()}`,
        title: newGoalTitle.trim(),
        targetLabel: newGoalTarget.trim() || 'Daily intention',
        progress: 0,
        done: false,
        sticker: newGoalSticker,
      },
    ]);
    setNewGoalTitle('');
    setNewGoalTarget('');
    setShowAddGoal(false);
  };

  const deleteGoal = (id: string) => {
    setGoals((prev) => prev.filter((g) => g.id !== id));
  };

  const ringRadius = 46;
  const ringCircumference = 2 * Math.PI * ringRadius;
  const ringOffset = ringCircumference - (stats.overallPct / 100) * ringCircumference;

  // Sparkline coordinates for 7-day graphical tracker
  const sparkPoints = useMemo(() => {
    const width = 260;
    const height = 72;
    const padX = 16;
    const step = (width - padX * 2) / Math.max(1, chartDays.length - 1);
    return chartDays.map((d, i) => ({
      x: padX + i * step,
      y: height - 10 - (d.completionRate / 100) * (height - 22),
      ...d,
    }));
  }, [chartDays]);

  const sparkPath = useMemo(() => {
    if (sparkPoints.length === 0) return '';
    return sparkPoints
      .map((p, idx) => `${idx === 0 ? 'M' : 'L'} ${p.x.toFixed(1)} ${p.y.toFixed(1)}`)
      .join(' ');
  }, [sparkPoints]);

  const sparkAreaPath = useMemo(() => {
    if (sparkPoints.length === 0) return '';
    const last = sparkPoints[sparkPoints.length - 1];
    const first = sparkPoints[0];
    return `${sparkPath} L ${last.x.toFixed(1)} 68 L ${first.x.toFixed(1)} 68 Z`;
  }, [sparkPath, sparkPoints]);

  return (
    <div className="space-y-6">
      {/* Top Cozy Header + Integrated Graphical Progress Tracker */}
      <div className="grid grid-cols-1 xl:grid-cols-12 gap-6 items-stretch">
        {/* Left: Cozy Day Header & Intention Scratchpad */}
        <div className="xl:col-span-5 bg-white rounded-2xl border border-[#E8DFD3] p-5 sm:p-6 flex flex-col justify-between gap-4">
          <div className="flex items-start justify-between gap-4">
            <div>
              <div className="text-xs font-medium text-[#73665E]">
                Sunday, December 13, 2026 ·{' '}
                <span className="tabular-nums">
                  {stats.doneMins}/{stats.totalMins}m
                </span>{' '}
                completed
              </div>
              <h2 className="font-display text-2xl sm:text-3xl font-semibold text-[#2D2622] mt-1 leading-tight">
                A gentle plan for a bright, unhurried day.
              </h2>
            </div>

            <div className="relative">
              <button
                type="button"
                onClick={() => setShowStickerPicker((v) => !v)}
                className="p-1.5 rounded-2xl bg-[#FAF7F2] border border-[#E8DFD3] hover:border-[#D95375] transition-colors cursor-pointer"
                title="Change today's planner sticker"
              >
                <CozySticker id={dailySticker} size={46} />
              </button>
              {showStickerPicker && (
                <div className="absolute right-0 mt-2 z-20 w-56 p-3 rounded-2xl bg-white border border-[#E8DFD3] shadow-lg grid grid-cols-4 gap-2">
                  {STICKER_LIST.map((s) => (
                    <button
                      key={s.id}
                      type="button"
                      onClick={() => {
                        setDailySticker(s.id);
                        setShowStickerPicker(false);
                      }}
                      title={s.label}
                      className={`p-1 rounded-xl flex items-center justify-center cursor-pointer transition-transform hover:scale-105 ${
                        dailySticker === s.id ? 'bg-[#FDF0F3] ring-1 ring-[#D95375]' : 'hover:bg-[#FAF7F2]'
                      }`}
                    >
                      <CozySticker id={s.id} size={32} />
                    </button>
                  ))}
                </div>
              )}
            </div>
          </div>

          <div>
            <label
              htmlFor="daily-cozy-note"
              className="block text-xs font-medium text-[#73665E] mb-1.5"
            >
              Today&apos;s Cozy Note &amp; Intention
            </label>
            <textarea
              id="daily-cozy-note"
              rows={3}
              value={dailyNote}
              onChange={(e) => setDailyNote(e.target.value)}
              placeholder="Write a warm reminder or main focus for today..."
              className="w-full px-3.5 py-2.5 text-sm bg-[#FAF7F2] border border-[#E5DDD0] rounded-xl text-[#2D2622] leading-relaxed focus:outline-none focus:border-[#D95375] resize-none"
            />
          </div>
        </div>

        {/* Right: Integrated Graphical Tracker */}
        <div className="xl:col-span-7 bg-white rounded-2xl border border-[#E8DFD3] p-5 sm:p-6 flex flex-col justify-between gap-5">
          <div className="flex items-center justify-between gap-2">
            <div>
              <h3 className="font-display text-lg font-semibold text-[#2D2622]">
                Daily Progress &amp; Rhythm Tracker
              </h3>
              <p className="text-xs text-[#73665E]">
                Live completion ring, 7-day consistency curve, and time balance by focus area.
              </p>
            </div>
            <span className="text-xs font-mono tabular-nums text-[#518763] font-semibold">
              {stats.tasksDone}/{stats.totalTasks} tasks · {stats.goalsDone}/{stats.totalGoals} goals
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-5 items-center">
            {/* 1. Completion Ring */}
            <div className="flex items-center gap-4 bg-[#FAF7F2] rounded-xl border border-[#ECE4D8] p-4">
              <div className="relative w-28 h-28 shrink-0">
                <svg viewBox="0 0 112 112" className="w-full h-full -rotate-90">
                  <circle
                    cx="56"
                    cy="56"
                    r={ringRadius}
                    fill="none"
                    stroke="#E8DFD3"
                    strokeWidth="10"
                  />
                  <circle
                    cx="56"
                    cy="56"
                    r={ringRadius}
                    fill="none"
                    stroke="#D95375"
                    strokeWidth="10"
                    strokeLinecap="round"
                    strokeDasharray={ringCircumference}
                    strokeDashoffset={ringOffset}
                    className="transition-all duration-500 ease-out"
                  />
                </svg>
                <div className="absolute inset-0 flex flex-col items-center justify-center">
                  <span className="font-mono text-xl font-semibold text-[#2D2622] tabular-nums">
                    {stats.overallPct}%
                  </span>
                  <span className="text-[11px] text-[#73665E]">today</span>
                </div>
              </div>
              <div className="min-w-0">
                <div className="text-sm font-semibold text-[#2D2622]">Cozy Momentum</div>
                <p className="text-xs text-[#73665E] mt-1 leading-relaxed">
                  {stats.overallPct >= 80
                    ? 'Wonderful pace! You have almost wrapped up today.'
                    : stats.overallPct >= 40
                    ? 'Steady rhythm—one small block at a time.'
                    : 'Fresh page! Start with one gentle 15m task.'}
                </p>
              </div>
            </div>

            {/* 2. 7-Day Rhythm Area Sparkline */}
            <div className="bg-[#FAF7F2] rounded-xl border border-[#ECE4D8] p-4 flex flex-col justify-between h-full">
              <div className="flex items-center justify-between text-xs text-[#73665E] mb-1">
                <span className="font-medium text-[#2D2622]">7-Day Completion</span>
                <span className="tabular-nums">Mon – Sun</span>
              </div>
              <svg viewBox="0 0 260 76" className="w-full h-20 overflow-visible">
                <defs>
                  <linearGradient id="cozyAreaGrad" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#518763" stopOpacity="0.28" />
                    <stop offset="100%" stopColor="#518763" stopOpacity="0.02" />
                  </linearGradient>
                </defs>
                <path d={sparkAreaPath} fill="url(#cozyAreaGrad)" />
                <path
                  d={sparkPath}
                  fill="none"
                  stroke="#518763"
                  strokeWidth="2.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
                {sparkPoints.map((pt, i) => (
                  <g key={pt.date}>
                    <circle
                      cx={pt.x}
                      cy={pt.y}
                      r={i === sparkPoints.length - 1 ? 4.5 : 3}
                      fill={i === sparkPoints.length - 1 ? '#D95375' : '#518763'}
                      stroke="#FFFDF9"
                      strokeWidth="1.5"
                    />
                  </g>
                ))}
              </svg>
              <div className="flex justify-between text-[11px] font-mono text-[#73665E] px-1">
                {chartDays.map((d) => (
                  <span key={d.date}>{d.dayLabel}</span>
                ))}
              </div>
            </div>

            {/* 3. Category Time Breakdown */}
            <div className="bg-[#FAF7F2] rounded-xl border border-[#ECE4D8] p-4 space-y-2.5 h-full flex flex-col justify-center">
              <div className="text-xs font-medium text-[#2D2622]">Focus Balance (mins)</div>
              {(Object.keys(stats.byCategory) as TaskCategory[]).map((cat) => {
                const { planned, done } = stats.byCategory[cat];
                const pct = planned > 0 ? Math.round((done / planned) * 100) : 0;
                return (
                  <div key={cat} className="space-y-1">
                    <div className="flex items-center justify-between text-xs">
                      <span className="text-[#5A4E47]">{cat}</span>
                      <span className="font-mono tabular-nums text-[#73665E]">
                        {done}/{planned}m
                      </span>
                    </div>
                    <div className="h-1.5 rounded-full bg-[#E8DFD3] overflow-hidden">
                      <div
                        className={`h-full rounded-full transition-all duration-300 ${CATEGORY_COLORS[cat]}`}
                        style={{ width: `${pct}%` }}
                      />
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>

      {/* Main Content Split: Daily Goals (Left) + Daily Tasks by Time Block (Right) */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Daily Goals */}
        <section className="lg:col-span-5 bg-white rounded-2xl border border-[#E8DFD3] p-5 sm:p-6 space-y-4">
          <div className="flex items-center justify-between gap-2">
            <div>
              <h3 className="font-display text-lg font-semibold text-[#2D2622]">
                Goals for the Day
              </h3>
              <p className="text-xs text-[#73665E]">
                Your top meaningful intentions—slide or check them off as you go.
              </p>
            </div>
            <button
              type="button"
              onClick={() => setShowAddGoal((v) => !v)}
              className="inline-flex items-center gap-1 px-3 py-1.5 text-xs font-semibold rounded-xl bg-[#FAF7F2] border border-[#DED4C6] text-[#2D2622] hover:bg-[#F0E8DC] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              <Plus className="w-3.5 h-3.5" />
              New Goal
            </button>
          </div>

          {showAddGoal && (
            <form
              onSubmit={handleAddGoal}
              className="p-3.5 rounded-xl bg-[#FAF7F2] border border-[#E8DFD3] space-y-2.5"
            >
              <input
                type="text"
                value={newGoalTitle}
                onChange={(e) => setNewGoalTitle(e.target.value)}
                placeholder="Goal title (e.g., Paint warm sunset card)"
                className="w-full px-3 py-2 text-sm bg-white border border-[#DED4C6] rounded-lg focus:outline-none focus:border-[#D95375]"
              />
              <div className="flex gap-2">
                <input
                  type="text"
                  value={newGoalTarget}
                  onChange={(e) => setNewGoalTarget(e.target.value)}
                  placeholder="Subtitle (e.g., 30 min studio)"
                  className="flex-1 px-3 py-1.5 text-xs bg-white border border-[#DED4C6] rounded-lg focus:outline-none focus:border-[#D95375]"
                />
                <select
                  value={newGoalSticker}
                  onChange={(e) => setNewGoalSticker(e.target.value as StickerId)}
                  className="px-2.5 py-1.5 text-xs bg-white border border-[#DED4C6] rounded-lg"
                >
                  {STICKER_LIST.map((s) => (
                    <option key={s.id} value={s.id}>
                      {s.label}
                    </option>
                  ))}
                </select>
                <button
                  type="submit"
                  className="px-3 py-1.5 text-xs font-semibold rounded-lg bg-[#D95375] text-white hover:bg-[#C44465] cursor-pointer whitespace-nowrap shrink-0"
                >
                  Add
                </button>
              </div>
            </form>
          )}

          <div className="space-y-3">
            {goals.map((goal) => (
              <div
                key={goal.id}
                className={`p-4 rounded-xl border transition-colors space-y-2.5 ${
                  goal.done
                    ? 'bg-[#F3F8F4] border-[#CFE3D5]'
                    : 'bg-[#FAF7F2] border-[#ECE4D8]'
                }`}
              >
                <div className="flex items-start justify-between gap-3">
                  <button
                    type="button"
                    onClick={() => toggleGoal(goal.id)}
                    className="flex items-start gap-3 text-left flex-1 min-w-0 cursor-pointer"
                  >
                    <CozySticker id={goal.sticker} size={36} />
                    <div className="min-w-0">
                      <div
                        className={`text-sm font-semibold leading-snug ${
                          goal.done ? 'line-through text-[#6A7B6E]' : 'text-[#2D2622]'
                        }`}
                      >
                        {goal.title}
                      </div>
                      <div className="text-xs text-[#73665E] mt-0.5">{goal.targetLabel}</div>
                    </div>
                  </button>
                  <button
                    type="button"
                    onClick={() => deleteGoal(goal.id)}
                    aria-label="Delete goal"
                    className="p-1 text-[#9C8E83] hover:text-[#C44465] cursor-pointer"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                </div>

                <div className="flex items-center gap-3">
                  <input
                    type="range"
                    min={0}
                    max={100}
                    step={5}
                    value={goal.progress}
                    onChange={(e) => updateGoalProgress(goal.id, Number(e.target.value))}
                    aria-label={`Progress for ${goal.title}`}
                    className="flex-1 accent-[#518763] cursor-pointer"
                  />
                  <span className="text-xs font-mono tabular-nums font-medium text-[#2D2622] w-10 text-right">
                    {goal.progress}%
                  </span>
                </div>
              </div>
            ))}

            {goals.length === 0 && (
              <div className="p-6 text-center text-xs text-[#73665E] bg-[#FAF7F2] rounded-xl border border-[#ECE4D8]">
                No daily goals yet. Add up to 3 cozy priorities for today.
              </div>
            )}
          </div>
        </section>

        {/* Daily Tasks by Time Block */}
        <section className="lg:col-span-7 bg-white rounded-2xl border border-[#E8DFD3] p-5 sm:p-6 space-y-5">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <h3 className="font-display text-lg font-semibold text-[#2D2622]">
                Daily Task Flow
              </h3>
              <p className="text-xs text-[#73665E]">
                Organized gently into morning, focus, and evening wind-down blocks.
              </p>
            </div>

            <div className="flex items-center gap-1 p-1 bg-[#F5EFE6] rounded-xl">
              {(['all', 'open', 'done'] as const).map((f) => (
                <button
                  key={f}
                  type="button"
                  onClick={() => setTaskFilter(f)}
                  className={`px-3 py-1.5 text-xs font-medium rounded-lg capitalize transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    taskFilter === f ? 'bg-white text-[#2D2622] shadow-sm' : 'text-[#73665E]'
                  }`}
                >
                  {f}
                </button>
              ))}
            </div>
          </div>

          {/* Add Task Form */}
          <form
            onSubmit={handleAddTask}
            className="p-3.5 rounded-xl bg-[#FAF7F2] border border-[#E8DFD3] grid grid-cols-1 sm:grid-cols-12 gap-2.5 items-center"
          >
            <input
              type="text"
              value={newTaskTitle}
              onChange={(e) => setNewTaskTitle(e.target.value)}
              placeholder="Add a cozy task for today..."
              className="sm:col-span-5 px-3 py-2 text-sm bg-white border border-[#DED4C6] rounded-xl focus:outline-none focus:border-[#D95375]"
            />
            <select
              value={newTaskBlock}
              onChange={(e) => setNewTaskBlock(e.target.value as TimeBlock)}
              className="sm:col-span-3 px-2.5 py-2 text-xs bg-white border border-[#DED4C6] rounded-xl"
            >
              <option value="Morning Ritual">Morning Ritual</option>
              <option value="Focus Block">Focus Block</option>
              <option value="Evening Wind-down">Evening Wind-down</option>
            </select>
            <select
              value={newTaskCategory}
              onChange={(e) => setNewTaskCategory(e.target.value as TaskCategory)}
              className="sm:col-span-2 px-2.5 py-2 text-xs bg-white border border-[#DED4C6] rounded-xl"
            >
              <option value="Creative">Creative</option>
              <option value="Wellness">Wellness</option>
              <option value="Focus">Focus</option>
              <option value="Errands">Errands</option>
            </select>
            <div className="sm:col-span-2 flex gap-1.5">
              <input
                type="number"
                min={5}
                step={5}
                value={newTaskMinutes}
                onChange={(e) => setNewTaskMinutes(Number(e.target.value))}
                className="w-14 px-2 py-2 text-xs bg-white border border-[#DED4C6] rounded-xl tabular-nums text-center"
                title="Minutes"
              />
              <button
                type="submit"
                className="flex-1 inline-flex items-center justify-center px-3 py-2 text-xs font-semibold rounded-xl bg-[#D95375] text-white hover:bg-[#C44465] transition-colors cursor-pointer"
                aria-label="Add task"
              >
                <Plus className="w-4 h-4" />
              </button>
            </div>
          </form>

          {/* Task Groups */}
          <div className="space-y-5">
            {TIME_BLOCKS.map(({ label, icon }) => {
              const blockTasks = tasks.filter((t) => {
                if (t.block !== label) return false;
                if (taskFilter === 'open') return !t.done;
                if (taskFilter === 'done') return t.done;
                return true;
              });

              return (
                <div key={label} className="space-y-2">
                  <div className="flex items-center justify-between border-b border-[#EFE8DC] pb-1.5">
                    <div className="flex items-center gap-2 text-sm font-semibold text-[#2D2622]">
                      {icon}
                      <span>{label}</span>
                    </div>
                    <span className="text-xs font-mono tabular-nums text-[#73665E]">
                      {blockTasks.filter((t) => t.done).length}/{blockTasks.length}
                    </span>
                  </div>

                  {blockTasks.length === 0 ? (
                    <div className="py-2 text-xs text-[#9C8E83]">
                      Nothing in this block for the current filter.
                    </div>
                  ) : (
                    <ul className="divide-y divide-[#F3EDE3]">
                      {blockTasks.map((task) => (
                        <li
                          key={task.id}
                          className="py-2 flex items-center justify-between gap-3"
                        >
                          <button
                            type="button"
                            onClick={() => toggleTask(task.id)}
                            className="flex items-center gap-3 text-left flex-1 min-w-0 min-h-[40px] cursor-pointer group"
                          >
                            <span
                              className={`w-5 h-5 rounded-md border flex items-center justify-center shrink-0 transition-colors ${
                                task.done
                                  ? 'bg-[#518763] border-transparent text-white'
                                  : 'bg-white border-[#D3C7B8] group-hover:border-[#9E8F82]'
                              }`}
                            >
                              {task.done && <Check className="w-3.5 h-3.5" />}
                            </span>
                            <div className="min-w-0">
                              <div
                                className={`text-sm leading-snug ${
                                  task.done ? 'line-through text-[#94877D]' : 'text-[#2D2622]'
                                }`}
                              >
                                {task.title}
                              </div>
                              <div className="text-xs text-[#73665E]">
                                {task.category} ·{' '}
                                <span className="tabular-nums">{task.minutes}m</span>
                              </div>
                            </div>
                          </button>

                          <button
                            type="button"
                            onClick={() => deleteTask(task.id)}
                            aria-label={`Delete ${task.title}`}
                            className="p-2 rounded-lg text-[#9C8E83] hover:text-[#C44465] hover:bg-[#FDF0F3] transition-colors cursor-pointer shrink-0"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </li>
                      ))}
                    </ul>
                  )}
                </div>
              );
            })}
          </div>
        </section>
      </div>
    </div>
  );
};
