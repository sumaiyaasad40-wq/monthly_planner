import React, { useMemo, useState } from 'react';
import { motion } from 'motion/react';
import {
  Check,
  Clock,
  Plus,
  Sparkles,
  Trash2,
  ArrowUpDown,
  FolderPlus,
  Compass,
} from 'lucide-react';
import {
  HobbyEnergy,
  HobbyItem,
  HobbyPriority,
  StickerId,
} from '../../types/planner';
import { CozySticker, STICKER_LIST } from '../Stickers';

interface HobbiesTabProps {
  hobbies: HobbyItem[];
  setHobbies: React.Dispatch<React.SetStateAction<HobbyItem[]>>;
}

const COLOR_MAP: Record<
  HobbyItem['color'],
  { soft: string; border: string; bar: string; text: string }
> = {
  rose: {
    soft: 'bg-[#FDF0F3]',
    border: 'border-[#F3D1DA]',
    bar: 'bg-[#DF5C7E]',
    text: 'text-[#9F314F]',
  },
  sage: {
    soft: 'bg-[#EFF6F1]',
    border: 'border-[#CFE3D5]',
    bar: 'bg-[#518763]',
    text: 'text-[#315C40]',
  },
  amber: {
    soft: 'bg-[#FDF5E7]',
    border: 'border-[#EFE0BE]',
    bar: 'bg-[#D9932B]',
    text: 'text-[#875512]',
  },
  lavender: {
    soft: 'bg-[#F4F1FA]',
    border: 'border-[#DFD7F0]',
    bar: 'bg-[#7F6BB2]',
    text: 'text-[#4F3F7A]',
  },
  sky: {
    soft: 'bg-[#EFF5FA]',
    border: 'border-[#CFE0EF]',
    bar: 'bg-[#4E80A8]',
    text: 'text-[#2D5373]',
  },
};

const PRIORITY_WEIGHT: Record<HobbyPriority, number> = {
  High: 3,
  Medium: 2,
  Low: 1,
};

export const HobbiesTab: React.FC<HobbiesTabProps> = ({ hobbies, setHobbies }) => {
  const [timeAvailable, setTimeAvailable] = useState<number | 'any'>(20);
  const [selectedEnergy, setSelectedEnergy] = useState<HobbyEnergy | 'Any'>('Any');
  const [activeFilter, setActiveFilter] = useState<string>('all');
  const [bannerImgError, setBannerImgError] = useState(false);

  // Add hobby state
  const [showAddHobby, setShowAddHobby] = useState(false);
  const [newHobbyName, setNewHobbyName] = useState('');
  const [newHobbyPriority, setNewHobbyPriority] = useState<HobbyPriority>('Medium');
  const [newHobbyEnergy, setNewHobbyEnergy] = useState<HobbyEnergy>('Playful');
  const [newHobbyTarget, setNewHobbyTarget] = useState(60);
  const [newHobbySticker, setNewHobbySticker] = useState<StickerId>('palette');
  const [newHobbyColor, setNewHobbyColor] = useState<HobbyItem['color']>('rose');

  // Inline add milestone / project inputs keyed by project/hobby id
  const [milestoneDrafts, setMilestoneDrafts] = useState<Record<string, { title: string; mins: number }>>({});
  const [projectDraftHobbyId, setProjectDraftHobbyId] = useState<string | null>(null);
  const [newProjectTitle, setNewProjectTitle] = useState('');
  const [newProjectDesc, setNewProjectDesc] = useState('');

  // Smart recommendation: finds the highest-value next uncompleted milestone fitting user's time & energy
  const recommendedPick = useMemo(() => {
    const candidates: {
      hobby: HobbyItem;
      projectId: string;
      projectTitle: string;
      milestone: { id: string; title: string; estimatedMin: number };
      score: number;
    }[] = [];

    for (const hobby of hobbies) {
      if (selectedEnergy !== 'Any' && hobby.energy !== selectedEnergy) continue;
      const ratio = hobby.weeklyTargetMin > 0 ? hobby.minutesThisWeek / hobby.weeklyTargetMin : 1;
      const neglectedBonus = Math.max(0, 1.5 - ratio);

      for (const project of hobby.projects) {
        const nextMilestone = project.milestones.find((m) => !m.done);
        if (!nextMilestone) continue;
        if (timeAvailable !== 'any' && nextMilestone.estimatedMin > timeAvailable) continue;

        const score = PRIORITY_WEIGHT[hobby.priority] * 2 + neglectedBonus;
        candidates.push({
          hobby,
          projectId: project.id,
          projectTitle: project.title,
          milestone: nextMilestone,
          score,
        });
      }
    }

    // Fallback if strict filter yields no fit: relax time/energy
    if (candidates.length === 0) {
      for (const hobby of hobbies) {
        for (const project of hobby.projects) {
          const nextMilestone = project.milestones.find((m) => !m.done);
          if (nextMilestone) {
            candidates.push({
              hobby,
              projectId: project.id,
              projectTitle: project.title,
              milestone: nextMilestone,
              score: PRIORITY_WEIGHT[hobby.priority],
            });
          }
        }
      }
    }

    candidates.sort((a, b) => b.score - a.score);
    return candidates[0] ?? null;
  }, [hobbies, selectedEnergy, timeAvailable]);

  const totalMilestones = useMemo(() => {
    let done = 0;
    let total = 0;
    for (const h of hobbies) {
      for (const p of h.projects) {
        for (const m of p.milestones) {
          total += 1;
          if (m.done) done += 1;
        }
      }
    }
    return { done, total };
  }, [hobbies]);

  const toggleMilestone = (hobbyId: string, projectId: string, milestoneId: string) => {
    setHobbies((prev) =>
      prev.map((h) => {
        if (h.id !== hobbyId) return h;
        let minutesDelta = 0;
        const projects = h.projects.map((p) => {
          if (p.id !== projectId) return p;
          return {
            ...p,
            milestones: p.milestones.map((m) => {
              if (m.id !== milestoneId) return m;
              const nextDone = !m.done;
              minutesDelta = nextDone ? m.estimatedMin : -m.estimatedMin;
              return { ...m, done: nextDone };
            }),
          };
        });
        return {
          ...h,
          minutesThisWeek: Math.max(0, h.minutesThisWeek + minutesDelta),
          projects,
        };
      })
    );
  };

  const logQuickMinutes = (hobbyId: string, mins: number) => {
    setHobbies((prev) =>
      prev.map((h) =>
        h.id === hobbyId ? { ...h, minutesThisWeek: h.minutesThisWeek + mins } : h
      )
    );
  };

  const cyclePriority = (hobbyId: string) => {
    const order: HobbyPriority[] = ['High', 'Medium', 'Low'];
    setHobbies((prev) =>
      prev.map((h) => {
        if (h.id !== hobbyId) return h;
        const next = order[(order.indexOf(h.priority) + 1) % order.length];
        return { ...h, priority: next };
      })
    );
  };

  const handleAddHobby = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newHobbyName.trim()) return;
    const newId = `hb-${Date.now()}`;
    const created: HobbyItem = {
      id: newId,
      name: newHobbyName.trim(),
      sticker: newHobbySticker,
      color: newHobbyColor,
      priority: newHobbyPriority,
      energy: newHobbyEnergy,
      weeklyTargetMin: Math.max(15, Number(newHobbyTarget) || 60),
      minutesThisWeek: 0,
      projects: [
        {
          id: `p-${Date.now()}`,
          title: `Starter ${newHobbyName.trim()} Mini-Project`,
          description: 'Break your first cozy session into small, enjoyable steps.',
          milestones: [
            {
              id: `m-${Date.now()}`,
              title: 'Set up supplies & spend 15 playful minutes experimenting',
              estimatedMin: 15,
              done: false,
            },
          ],
        },
      ],
    };
    setHobbies((prev) => [created, ...prev]);
    setNewHobbyName('');
    setShowAddHobby(false);
  };

  const handleDeleteHobby = (hobbyId: string) => {
    setHobbies((prev) => prev.filter((h) => h.id !== hobbyId));
    if (activeFilter === hobbyId) setActiveFilter('all');
  };

  const handleAddMilestone = (hobbyId: string, projectId: string, e: React.FormEvent) => {
    e.preventDefault();
    const draft = milestoneDrafts[projectId];
    if (!draft || !draft.title.trim()) return;
    setHobbies((prev) =>
      prev.map((h) => {
        if (h.id !== hobbyId) return h;
        return {
          ...h,
          projects: h.projects.map((p) =>
            p.id !== projectId
              ? p
              : {
                  ...p,
                  milestones: [
                    ...p.milestones,
                    {
                      id: `m-${Date.now()}`,
                      title: draft.title.trim(),
                      estimatedMin: Math.max(5, Number(draft.mins) || 15),
                      done: false,
                    },
                  ],
                }
          ),
        };
      })
    );
    setMilestoneDrafts((prev) => ({ ...prev, [projectId]: { title: '', mins: 15 } }));
  };

  const handleDeleteMilestone = (hobbyId: string, projectId: string, milestoneId: string) => {
    setHobbies((prev) =>
      prev.map((h) => {
        if (h.id !== hobbyId) return h;
        return {
          ...h,
          projects: h.projects.map((p) =>
            p.id !== projectId
              ? p
              : { ...p, milestones: p.milestones.filter((m) => m.id !== milestoneId) }
          ),
        };
      })
    );
  };

  const handleAddProject = (hobbyId: string, e: React.FormEvent) => {
    e.preventDefault();
    if (!newProjectTitle.trim()) return;
    setHobbies((prev) =>
      prev.map((h) => {
        if (h.id !== hobbyId) return h;
        return {
          ...h,
          projects: [
            ...h.projects,
            {
              id: `p-${Date.now()}`,
              title: newProjectTitle.trim(),
              description: newProjectDesc.trim() || 'A cozy step-by-step creative project.',
              milestones: [
                {
                  id: `m-${Date.now()}`,
                  title: 'Sketch out plan or gather tools',
                  estimatedMin: 15,
                  done: false,
                },
              ],
            },
          ],
        };
      })
    );
    setProjectDraftHobbyId(null);
    setNewProjectTitle('');
    setNewProjectDesc('');
  };

  const filteredHobbies = useMemo(() => {
    const sorted = [...hobbies].sort(
      (a, b) => PRIORITY_WEIGHT[b.priority] - PRIORITY_WEIGHT[a.priority]
    );
    if (activeFilter === 'all') return sorted;
    if (activeFilter === 'high') return sorted.filter((h) => h.priority === 'High');
    return sorted.filter((h) => h.id === activeFilter);
  }, [hobbies, activeFilter]);

  return (
    <div className="space-y-6">
      {/* Banner + Smart Time Prioritizer Split */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
        <div className="lg:col-span-7 relative rounded-2xl overflow-hidden border border-[#E8DFD3] bg-[#F3EBE0] min-h-[240px] flex flex-col justify-end">
          {!bannerImgError ? (
            <img
              src="/src/assets/images/cozy_hobbies_banner_1797153833738.jpg"
              alt="Cozy creative desk with botanical sketchbook, watercolor pans, journal, robotics circuit board, and warm tea"
              referrerPolicy="no-referrer"
              onError={() => setBannerImgError(true)}
              className="absolute inset-0 w-full h-full object-cover"
            />
          ) : (
            <div className="absolute inset-0 bg-gradient-to-br from-[#F7E8D8] via-[#F2DFD3] to-[#E6EFE4]" />
          )}
          <div className="absolute inset-0 bg-gradient-to-t from-[#241D18]/85 via-[#241D18]/40 to-transparent" />
          <div className="relative p-6 sm:p-7 text-[#FFFDF9]">
            <div className="text-xs font-medium text-[#F5DFD0] tracking-wide mb-1.5">
              Creative Studio · {hobbies.length} hobbies ·{' '}
              <span className="tabular-nums">
                {totalMilestones.done}/{totalMilestones.total}
              </span>{' '}
              milestones complete
            </div>
            <h2 className="font-display text-2xl sm:text-3xl font-semibold leading-tight max-w-xl">
              Tiny milestones make big creative dreams gentle.
            </h2>
            <p className="text-sm text-[#F3EAE2]/90 mt-2 max-w-lg leading-relaxed">
              Short on time? Pick how many minutes you have and let your studio suggest the next
              bite-sized step across sketching, painting, journaling, coding, or robotics.
            </p>
          </div>
        </div>

        {/* Smart Hobby Prioritizer Card */}
        <div className="lg:col-span-5 bg-white rounded-2xl border border-[#E8DFD3] p-5 sm:p-6 flex flex-col justify-between gap-4">
          <div className="space-y-3">
            <div className="flex items-center justify-between gap-3">
              <div className="flex items-center gap-2">
                <Compass className="w-4 h-4 text-[#D95375]" />
                <h3 className="font-display text-lg font-semibold text-[#2D2622]">
                  What should I do right now?
                </h3>
              </div>
              <span className="text-xs text-[#73665E] font-medium">Priority picker</span>
            </div>

            {/* Time Available Selector */}
            <div>
              <div className="text-xs font-medium text-[#73665E] mb-1.5">Time I have</div>
              <div className="flex flex-wrap gap-1.5 p-1 bg-[#F5EFE6] rounded-xl">
                {[
                  { label: '15 min', value: 15 as const },
                  { label: '20 min', value: 20 as const },
                  { label: '30 min', value: 30 as const },
                  { label: 'Any time', value: 'any' as const },
                ].map((opt) => (
                  <button
                    key={String(opt.value)}
                    type="button"
                    onClick={() => setTimeAvailable(opt.value)}
                    className={`flex-1 px-2.5 py-1.5 text-xs font-medium rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                      timeAvailable === opt.value
                        ? 'bg-white text-[#2D2622] shadow-sm'
                        : 'text-[#73665E] hover:text-[#2D2622]'
                    }`}
                  >
                    {opt.label}
                  </button>
                ))}
              </div>
            </div>

            {/* Energy Mood Selector */}
            <div>
              <div className="text-xs font-medium text-[#73665E] mb-1.5">Current energy</div>
              <div className="flex flex-wrap gap-1.5 p-1 bg-[#F5EFE6] rounded-xl">
                {(['Any', 'Relaxed', 'Playful', 'Deep Focus'] as const).map((mood) => (
                  <button
                    key={mood}
                    type="button"
                    onClick={() => setSelectedEnergy(mood)}
                    className={`flex-1 px-2.5 py-1.5 text-xs font-medium rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                      selectedEnergy === mood
                        ? 'bg-white text-[#2D2622] shadow-sm'
                        : 'text-[#73665E] hover:text-[#2D2622]'
                    }`}
                  >
                    {mood}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {recommendedPick ? (
            <div className="rounded-xl bg-[#FAF7F2] border border-[#EAE1D3] p-4 space-y-3">
              <div className="flex items-start gap-3">
                <CozySticker id={recommendedPick.hobby.sticker} size={42} />
                <div className="min-w-0 flex-1">
                  <div className="text-xs text-[#73665E] truncate">
                    {recommendedPick.hobby.name} · {recommendedPick.hobby.priority} priority ·{' '}
                    <span className="tabular-nums">{recommendedPick.milestone.estimatedMin}m</span>
                  </div>
                  <div className="text-sm font-semibold text-[#2D2622] mt-0.5 leading-snug">
                    {recommendedPick.milestone.title}
                  </div>
                  <div className="text-xs text-[#73665E] mt-0.5 truncate">
                    Project: {recommendedPick.projectTitle}
                  </div>
                </div>
              </div>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() =>
                    toggleMilestone(
                      recommendedPick.hobby.id,
                      recommendedPick.projectId,
                      recommendedPick.milestone.id
                    )
                  }
                  className="flex-1 inline-flex items-center justify-center gap-1.5 px-3 py-2 text-xs font-semibold rounded-xl bg-[#518763] text-white hover:bg-[#437253] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                >
                  <Check className="w-3.5 h-3.5" />
                  Complete Milestone
                </button>
                <button
                  type="button"
                  onClick={() => logQuickMinutes(recommendedPick.hobby.id, 15)}
                  className="inline-flex items-center justify-center gap-1 px-3 py-2 text-xs font-medium rounded-xl bg-white border border-[#E2D8C9] text-[#2D2622] hover:bg-[#F5EFE6] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                >
                  <Clock className="w-3.5 h-3.5 text-[#73665E]" />
                  +15m
                </button>
              </div>
            </div>
          ) : (
            <div className="rounded-xl bg-[#EFF6F1] border border-[#CFE3D5] p-4 text-sm text-[#315C40]">
              Every milestone across your hobbies is complete! Add a fresh project below to keep creating.
            </div>
          )}
        </div>
      </div>

      {/* Weekly Hobby Balance Graphic */}
      <section className="bg-white rounded-2xl border border-[#E8DFD3] p-5 sm:p-6">
        <div className="flex flex-wrap items-center justify-between gap-4 mb-4">
          <div>
            <h3 className="font-display text-lg font-semibold text-[#2D2622]">
              Weekly Hobby Balance
            </h3>
            <p className="text-xs text-[#73665E] mt-0.5">
              See which creative corners got love this week so nothing gets left behind.
            </p>
          </div>
          <button
            type="button"
            onClick={() => setShowAddHobby((v) => !v)}
            className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-semibold rounded-xl bg-[#D95375] text-white hover:bg-[#C44465] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            <Plus className="w-3.5 h-3.5" />
            Add Hobby
          </button>
        </div>

        {/* Add Hobby Drawer */}
        {showAddHobby && (
          <form
            onSubmit={handleAddHobby}
            className="mb-5 p-4 rounded-xl bg-[#FAF7F2] border border-[#E8DFD3] grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-6 gap-3 items-end"
          >
            <div className="lg:col-span-2">
              <label className="block text-xs font-medium text-[#73665E] mb-1">Hobby Name</label>
              <input
                type="text"
                value={newHobbyName}
                onChange={(e) => setNewHobbyName(e.target.value)}
                placeholder="e.g., Crochet or Clay Sculpting"
                className="w-full px-3 py-2 text-sm bg-white border border-[#DED4C6] rounded-xl focus:outline-none focus:border-[#D95375]"
              />
            </div>
            <div>
              <label className="block text-xs font-medium text-[#73665E] mb-1">Priority</label>
              <select
                value={newHobbyPriority}
                onChange={(e) => setNewHobbyPriority(e.target.value as HobbyPriority)}
                className="w-full px-3 py-2 text-sm bg-white border border-[#DED4C6] rounded-xl"
              >
                <option value="High">High</option>
                <option value="Medium">Medium</option>
                <option value="Low">Low</option>
              </select>
            </div>
            <div>
              <label className="block text-xs font-medium text-[#73665E] mb-1">Energy</label>
              <select
                value={newHobbyEnergy}
                onChange={(e) => setNewHobbyEnergy(e.target.value as HobbyEnergy)}
                className="w-full px-3 py-2 text-sm bg-white border border-[#DED4C6] rounded-xl"
              >
                <option value="Relaxed">Relaxed</option>
                <option value="Playful">Playful</option>
                <option value="Deep Focus">Deep Focus</option>
              </select>
            </div>
            <div>
              <label className="block text-xs font-medium text-[#73665E] mb-1">Sticker & Color</label>
              <div className="flex gap-1.5">
                <select
                  value={newHobbySticker}
                  onChange={(e) => setNewHobbySticker(e.target.value as StickerId)}
                  className="w-1/2 px-2 py-2 text-xs bg-white border border-[#DED4C6] rounded-xl"
                >
                  {STICKER_LIST.map((s) => (
                    <option key={s.id} value={s.id}>
                      {s.label}
                    </option>
                  ))}
                </select>
                <select
                  value={newHobbyColor}
                  onChange={(e) => setNewHobbyColor(e.target.value as HobbyItem['color'])}
                  className="w-1/2 px-2 py-2 text-xs bg-white border border-[#DED4C6] rounded-xl"
                >
                  <option value="rose">Rose</option>
                  <option value="sage">Sage</option>
                  <option value="amber">Honey</option>
                  <option value="lavender">Lavender</option>
                  <option value="sky">Sky</option>
                </select>
              </div>
            </div>
            <div className="flex gap-2">
              <div className="w-20">
                <label className="block text-xs font-medium text-[#73665E] mb-1">Goal (m)</label>
                <input
                  type="number"
                  min={15}
                  step={15}
                  value={newHobbyTarget}
                  onChange={(e) => setNewHobbyTarget(Number(e.target.value))}
                  className="w-full px-2.5 py-2 text-sm bg-white border border-[#DED4C6] rounded-xl tabular-nums"
                />
              </div>
              <button
                type="submit"
                className="flex-1 px-3 py-2 text-xs font-semibold rounded-xl bg-[#2D2622] text-white hover:bg-[#433933] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                Save
              </button>
            </div>
          </form>
        )}

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
          {hobbies.map((hobby) => {
            const pct = Math.min(
              100,
              Math.round((hobby.minutesThisWeek / Math.max(1, hobby.weeklyTargetMin)) * 100)
            );
            const palette = COLOR_MAP[hobby.color];
            return (
              <div
                key={hobby.id}
                className="p-3.5 rounded-xl bg-[#FAF7F2] border border-[#ECE4D8] flex flex-col justify-between gap-2.5"
              >
                <div className="flex items-center gap-2.5">
                  <CozySticker id={hobby.sticker} size={32} />
                  <div className="min-w-0">
                    <div className="text-sm font-semibold text-[#2D2622] truncate">
                      {hobby.name}
                    </div>
                    <div className="text-xs text-[#73665E] tabular-nums">
                      {hobby.minutesThisWeek} / {hobby.weeklyTargetMin}m
                    </div>
                  </div>
                </div>
                <div className="h-2 rounded-full bg-[#E8DFD3] overflow-hidden">
                  <div
                    className={`h-full rounded-full transition-all duration-300 ${palette.bar}`}
                    style={{ width: `${pct}%` }}
                  />
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* Filter Bar */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap items-center gap-1 p-1 bg-[#EFE8DC] rounded-xl">
          <button
            type="button"
            onClick={() => setActiveFilter('all')}
            className={`px-3 py-1.5 text-xs font-medium rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
              activeFilter === 'all' ? 'bg-white text-[#2D2622] shadow-sm' : 'text-[#73665E]'
            }`}
          >
            All Hobbies
          </button>
          <button
            type="button"
            onClick={() => setActiveFilter('high')}
            className={`px-3 py-1.5 text-xs font-medium rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
              activeFilter === 'high' ? 'bg-white text-[#2D2622] shadow-sm' : 'text-[#73665E]'
            }`}
          >
            High Priority
          </button>
          {hobbies.map((h) => (
            <button
              key={h.id}
              type="button"
              onClick={() => setActiveFilter(h.id)}
              className={`px-3 py-1.5 text-xs font-medium rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                activeFilter === h.id ? 'bg-white text-[#2D2622] shadow-sm' : 'text-[#73665E]'
              }`}
            >
              {h.name}
            </button>
          ))}
        </div>
        <div className="text-xs text-[#73665E]">
          Click a priority label on any hobby card to adjust focus order
        </div>
      </div>

      {/* Hobby Project & Milestone Cards */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {filteredHobbies.map((hobby) => {
          const palette = COLOR_MAP[hobby.color];
          return (
            <motion.div
              key={hobby.id}
              layout
              transition={{ duration: 0.18 }}
              className="bg-white rounded-2xl border border-[#E8DFD3] p-5 sm:p-6 flex flex-col gap-5"
            >
              {/* Hobby Header */}
              <div className="flex items-start justify-between gap-3">
                <div className="flex items-center gap-3.5 min-w-0">
                  <CozySticker id={hobby.sticker} size={46} />
                  <div className="min-w-0">
                    <h3 className="font-display text-xl font-semibold text-[#2D2622] truncate">
                      {hobby.name}
                    </h3>
                    <div className="text-xs text-[#73665E] flex items-center gap-1.5 mt-0.5 flex-wrap">
                      <span>{hobby.energy}</span>
                      <span aria-hidden="true">·</span>
                      <span className="tabular-nums">
                        {hobby.minutesThisWeek}m / {hobby.weeklyTargetMin}m this week
                      </span>
                    </div>
                  </div>
                </div>

                <div className="flex items-center gap-1.5 shrink-0">
                  <button
                    type="button"
                    onClick={() => cyclePriority(hobby.id)}
                    title="Cycle priority"
                    className={`inline-flex items-center gap-1 px-2.5 py-1.5 text-xs font-medium rounded-lg border transition-colors whitespace-nowrap shrink-0 cursor-pointer ${palette.soft} ${palette.border} ${palette.text}`}
                  >
                    <ArrowUpDown className="w-3 h-3" />
                    {hobby.priority}
                  </button>
                  <button
                    type="button"
                    onClick={() => logQuickMinutes(hobby.id, 15)}
                    className="px-2.5 py-1.5 text-xs font-medium rounded-lg bg-[#FAF7F2] border border-[#E2D8C9] text-[#2D2622] hover:bg-[#F0E8DC] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    +15m
                  </button>
                  <button
                    type="button"
                    onClick={() => handleDeleteHobby(hobby.id)}
                    aria-label={`Delete ${hobby.name}`}
                    className="p-1.5 rounded-lg text-[#8D7F75] hover:text-[#C44465] hover:bg-[#FDF0F3] transition-colors cursor-pointer"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>

              {/* Projects List */}
              <div className="space-y-4">
                {hobby.projects.map((project) => {
                  const doneCount = project.milestones.filter((m) => m.done).length;
                  const totalCount = project.milestones.length;
                  const pct =
                    totalCount > 0 ? Math.round((doneCount / totalCount) * 100) : 0;
                  const draft = milestoneDrafts[project.id] || { title: '', mins: 15 };

                  return (
                    <div
                      key={project.id}
                      className="rounded-xl bg-[#FAF7F2] border border-[#ECE4D8] p-4 space-y-3"
                    >
                      <div className="flex items-start justify-between gap-3">
                        <div className="min-w-0">
                          <div className="text-sm font-semibold text-[#2D2622]">
                            {project.title}
                          </div>
                          <p className="text-xs text-[#73665E] mt-0.5 leading-relaxed">
                            {project.description}
                          </p>
                        </div>
                        <div className="text-xs font-mono tabular-nums font-medium text-[#2D2622] shrink-0">
                          {doneCount}/{totalCount} ({pct}%)
                        </div>
                      </div>

                      <div className="h-1.5 rounded-full bg-[#E8DFD3] overflow-hidden">
                        <div
                          className={`h-full rounded-full transition-all duration-300 ${palette.bar}`}
                          style={{ width: `${pct}%` }}
                        />
                      </div>

                      {/* Completable Milestones */}
                      <ul className="divide-y divide-[#ECE4D8]">
                        {project.milestones.map((ms) => (
                          <li
                            key={ms.id}
                            className="py-2 first:pt-1 last:pb-1 flex items-center justify-between gap-3"
                          >
                            <button
                              type="button"
                              onClick={() => toggleMilestone(hobby.id, project.id, ms.id)}
                              className="flex items-center gap-2.5 text-left min-h-[36px] flex-1 min-w-0 cursor-pointer group"
                            >
                              <span
                                className={`w-5 h-5 rounded-md border flex items-center justify-center shrink-0 transition-colors ${
                                  ms.done
                                    ? `${palette.bar} border-transparent text-white`
                                    : 'bg-white border-[#D3C7B8] group-hover:border-[#9E8F82]'
                                }`}
                              >
                                {ms.done && <Check className="w-3.5 h-3.5" />}
                              </span>
                              <span
                                className={`text-sm leading-snug ${
                                  ms.done
                                    ? 'line-through text-[#94877D]'
                                    : 'text-[#2D2622]'
                                }`}
                              >
                                {ms.title}
                              </span>
                            </button>

                            <div className="flex items-center gap-2 shrink-0">
                              <span className="text-xs font-mono tabular-nums text-[#73665E]">
                                {ms.estimatedMin}m
                              </span>
                              <button
                                type="button"
                                onClick={() =>
                                  handleDeleteMilestone(hobby.id, project.id, ms.id)
                                }
                                aria-label="Remove milestone"
                                className="p-1 rounded text-[#9C8E83] hover:text-[#C44465] cursor-pointer"
                              >
                                <Trash2 className="w-3.5 h-3.5" />
                              </button>
                            </div>
                          </li>
                        ))}
                      </ul>

                      {pct === 100 && totalCount > 0 && (
                        <div className="flex items-center gap-2 text-xs font-medium text-[#315C40] bg-[#EFF6F1] rounded-lg px-3 py-2">
                          <Sparkles className="w-3.5 h-3.5 shrink-0" />
                          Project milestones complete! Ready for a celebratory sticker or new mini-project.
                        </div>
                      )}

                      {/* Add Milestone Inline Form */}
                      <form
                        onSubmit={(e) => handleAddMilestone(hobby.id, project.id, e)}
                        className="flex items-center gap-2 pt-1"
                      >
                        <input
                          type="text"
                          value={draft.title}
                          onChange={(e) =>
                            setMilestoneDrafts((prev) => ({
                              ...prev,
                              [project.id]: { ...draft, title: e.target.value },
                            }))
                          }
                          placeholder="Add a bite-sized milestone..."
                          className="flex-1 min-w-0 px-3 py-1.5 text-xs bg-white border border-[#DED4C6] rounded-lg focus:outline-none focus:border-[#D95375]"
                        />
                        <input
                          type="number"
                          min={5}
                          step={5}
                          value={draft.mins}
                          onChange={(e) =>
                            setMilestoneDrafts((prev) => ({
                              ...prev,
                              [project.id]: { ...draft, mins: Number(e.target.value) },
                            }))
                          }
                          className="w-16 px-2 py-1.5 text-xs bg-white border border-[#DED4C6] rounded-lg tabular-nums text-center"
                          title="Estimated minutes"
                        />
                        <button
                          type="submit"
                          className="px-3 py-1.5 text-xs font-semibold rounded-lg bg-[#2D2622] text-white hover:bg-[#443A34] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                        >
                          Add
                        </button>
                      </form>
                    </div>
                  );
                })}
              </div>

              {/* Add Another Project to this Hobby */}
              {projectDraftHobbyId === hobby.id ? (
                <form
                  onSubmit={(e) => handleAddProject(hobby.id, e)}
                  className="p-3.5 rounded-xl bg-[#FAF7F2] border border-[#E8DFD3] space-y-2.5"
                >
                  <input
                    type="text"
                    value={newProjectTitle}
                    onChange={(e) => setNewProjectTitle(e.target.value)}
                    placeholder="New project title (e.g., Watercolor Bookmark Set)"
                    className="w-full px-3 py-1.5 text-sm bg-white border border-[#DED4C6] rounded-lg focus:outline-none focus:border-[#D95375]"
                  />
                  <input
                    type="text"
                    value={newProjectDesc}
                    onChange={(e) => setNewProjectDesc(e.target.value)}
                    placeholder="Short fun description..."
                    className="w-full px-3 py-1.5 text-xs bg-white border border-[#DED4C6] rounded-lg focus:outline-none focus:border-[#D95375]"
                  />
                  <div className="flex justify-end gap-2">
                    <button
                      type="button"
                      onClick={() => setProjectDraftHobbyId(null)}
                      className="px-3 py-1.5 text-xs font-medium text-[#73665E] hover:text-[#2D2622] cursor-pointer"
                    >
                      Cancel
                    </button>
                    <button
                      type="submit"
                      className="px-3 py-1.5 text-xs font-semibold rounded-lg bg-[#D95375] text-white hover:bg-[#C44465] cursor-pointer"
                    >
                      Create Project
                    </button>
                  </div>
                </form>
              ) : (
                <button
                  type="button"
                  onClick={() => setProjectDraftHobbyId(hobby.id)}
                  className="inline-flex items-center justify-center gap-1.5 py-2 text-xs font-medium text-[#73665E] hover:text-[#2D2622] border border-dashed border-[#D8CEC0] rounded-xl hover:bg-[#FAF7F2] transition-colors cursor-pointer"
                >
                  <FolderPlus className="w-3.5 h-3.5" />
                  Add another {hobby.name.toLowerCase()} project
                </button>
              )}
            </motion.div>
          );
        })}
      </div>
    </div>
  );
};
