import React, { useState } from 'react';
import {
  CalendarDays,
  CheckSquare,
  Clock,
  Droplets,
  Dumbbell,
  Flame,
  Heart,
  Menu,
  Palette,
  PiggyBank,
  ShoppingBag,
  X,
} from 'lucide-react';
import { useLocalStorage } from './hooks/useLocalStorage';
import {
  INITIAL_AFFIRMATIONS,
  INITIAL_BUSINESS_ORDERS,
  INITIAL_CALENDAR_EVENTS,
  INITIAL_CALENDAR_STICKERS,
  INITIAL_DAILY_GOALS,
  INITIAL_DAILY_TASKS,
  INITIAL_EXERCISE_RECORDS,
  INITIAL_EXPENSES,
  INITIAL_HABITS,
  INITIAL_HOBBIES,
  INITIAL_MOODS,
  INITIAL_SAVINGS_GOALS,
  INITIAL_WATER_HISTORY,
  INITIAL_WEEKLY_REELS,
  INITIAL_WEEKLY_SNAPSHOTS,
  INITIAL_WORKOUT_PLAN,
} from './data/initialData';
import {
  BusinessOrder,
  CalendarEvent,
  DailyGoal,
  DailyTask,
  ExerciseRecord,
  ExpenseItem,
  HabitItem,
  HobbyItem,
  MoodEntry,
  SavingsGoal,
  StickerId,
  TabId,
  WeeklyReel,
  WorkoutPlanDay,
} from './types/planner';
import { CozySticker } from './components/Stickers';
import { DailyPlannerTab } from './components/tabs/DailyPlannerTab';
import { HobbiesTab } from './components/tabs/HobbiesTab';
import { HabitsTab } from './components/tabs/HabitsTab';
import { CalendarTab } from './components/tabs/CalendarTab';
import { ExerciseTab } from './components/tabs/ExerciseTab';
import { SmallBusinessTab } from './components/tabs/SmallBusinessTab';
import { MoodTab } from './components/tabs/MoodTab';
import { BudgetTab } from './components/tabs/BudgetTab';
import { WaterTab } from './components/tabs/WaterTab';
import { StudyTimerTab } from './components/tabs/StudyTimerTab';

interface NavItem {
  id: TabId;
  label: string;
  icon: React.ReactNode;
}

const NAV_GROUPS: { heading: string; items: NavItem[] }[] = [
  {
    heading: 'Daily Rhythm',
    items: [
      { id: 'daily', label: 'Daily Planner', icon: <CheckSquare className="w-4 h-4" /> },
      { id: 'habits', label: 'Habit Tracker', icon: <Flame className="w-4 h-4" /> },
      { id: 'calendar', label: 'Calendar', icon: <CalendarDays className="w-4 h-4" /> },
      { id: 'mood', label: 'Mood & Affirmations', icon: <Heart className="w-4 h-4" /> },
      { id: 'water', label: 'Water & Plant', icon: <Droplets className="w-4 h-4" /> },
    ],
  },
  {
    heading: 'Creative & Care',
    items: [
      { id: 'hobbies', label: 'Hobbies', icon: <Palette className="w-4 h-4" /> },
      { id: 'exercise', label: 'Exercise', icon: <Dumbbell className="w-4 h-4" /> },
      { id: 'study', label: 'Study & Lofi', icon: <Clock className="w-4 h-4" /> },
    ],
  },
  {
    heading: 'Studio & Money',
    items: [
      { id: 'business', label: 'Small Business', icon: <ShoppingBag className="w-4 h-4" /> },
      { id: 'budget', label: 'Budget Planner', icon: <PiggyBank className="w-4 h-4" /> },
    ],
  },
];

const TAB_TITLES: Record<TabId, string> = {
  daily: 'Daily Planner',
  hobbies: 'Hobbies & Milestones',
  habits: 'Habit Tracker',
  calendar: 'Monthly Calendar',
  exercise: 'Exercise Plan & Log',
  business: 'Small Business Studio',
  mood: 'Mood & Affirmations',
  budget: 'Budget & Savings Jars',
  water: 'Water & Plant Growth',
  study: 'Study Timer & Lofi',
};

export default function App() {
  const [activeTab, setActiveTab] = useLocalStorage<TabId>('cc_active_tab', 'daily');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  // Persisted Workspace State
  const [dailyGoals, setDailyGoals] = useLocalStorage<DailyGoal[]>(
    'cc_daily_goals',
    INITIAL_DAILY_GOALS
  );
  const [dailyTasks, setDailyTasks] = useLocalStorage<DailyTask[]>(
    'cc_daily_tasks',
    INITIAL_DAILY_TASKS
  );
  const [dailyNote, setDailyNote] = useLocalStorage<string>(
    'cc_daily_note',
    'Protect 25 quiet minutes for gouache or robotics after packing afternoon orders.'
  );
  const [dailySticker, setDailySticker] = useLocalStorage<StickerId>(
    'cc_daily_sticker',
    'matcha'
  );

  const [habits, setHabits] = useLocalStorage<HabitItem[]>('cc_habits', INITIAL_HABITS);
  const [hobbies, setHobbies] = useLocalStorage<HobbyItem[]>('cc_hobbies', INITIAL_HOBBIES);
  const [calendarEvents, setCalendarEvents] = useLocalStorage<CalendarEvent[]>(
    'cc_calendar_events',
    INITIAL_CALENDAR_EVENTS
  );
  const [dayStickers, setDayStickers] = useLocalStorage<Record<string, string>>(
    'cc_calendar_stickers',
    INITIAL_CALENDAR_STICKERS
  );

  const [workoutPlan, setWorkoutPlan] = useLocalStorage<WorkoutPlanDay[]>(
    'cc_workout_plan',
    INITIAL_WORKOUT_PLAN
  );
  const [exerciseRecords, setExerciseRecords] = useLocalStorage<ExerciseRecord[]>(
    'cc_exercise_records',
    INITIAL_EXERCISE_RECORDS
  );

  const [orders, setOrders] = useLocalStorage<BusinessOrder[]>(
    'cc_business_orders',
    INITIAL_BUSINESS_ORDERS
  );
  const [reels, setReels] = useLocalStorage<WeeklyReel[]>(
    'cc_weekly_reels',
    INITIAL_WEEKLY_REELS
  );

  const [moods, setMoods] = useLocalStorage<MoodEntry[]>('cc_moods', INITIAL_MOODS);
  const [affirmations, setAffirmations] = useLocalStorage<string[]>(
    'cc_affirmations',
    INITIAL_AFFIRMATIONS
  );

  const [monthlyIncome, setMonthlyIncome] = useLocalStorage<number>('cc_monthly_income', 2400);
  const [savingsGoals, setSavingsGoals] = useLocalStorage<SavingsGoal[]>(
    'cc_savings_goals',
    INITIAL_SAVINGS_GOALS
  );
  const [expenses, setExpenses] = useLocalStorage<ExpenseItem[]>(
    'cc_expenses',
    INITIAL_EXPENSES
  );

  const [cupsToday, setCupsToday] = useLocalStorage<number>('cc_water_cups', 5);
  const [waterGoal, setWaterGoal] = useLocalStorage<number>('cc_water_goal', 8);
  const [studySessions, setStudySessions] = useLocalStorage<number>('cc_study_sessions', 2);

  const selectTab = (tab: TabId) => {
    setActiveTab(tab);
    setMobileMenuOpen(false);
  };

  const renderSidebarContent = () => (
    <div className="flex flex-col h-full justify-between p-5">
      <div className="space-y-6">
        {/* Brand Wordmark */}
        <div className="flex items-center gap-3 px-1">
          <CozySticker id="tulip" size={38} />
          <span className="font-display text-xl font-semibold tracking-tight text-[#2D2622] whitespace-nowrap">
            Clover &amp; Clay
          </span>
        </div>

        {/* Navigation Groups */}
        <nav className="space-y-5" aria-label="Workspace sections">
          {NAV_GROUPS.map((group) => (
            <div key={group.heading} className="space-y-1">
              <div className="px-3 text-xs font-medium text-[#8D7F75]">
                {group.heading}
              </div>
              <div className="space-y-0.5">
                {group.items.map((item) => {
                  const active = activeTab === item.id;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => selectTab(item.id)}
                      className={`w-full flex items-center gap-2.5 px-3 py-2.5 rounded-xl text-sm font-medium transition-colors whitespace-nowrap cursor-pointer ${
                        active
                          ? 'bg-[#FDF0F3] text-[#9F314F] font-semibold'
                          : 'text-[#5A4E47] hover:bg-[#F5EFE6] hover:text-[#2D2622]'
                      }`}
                    >
                      <span className={active ? 'text-[#D95375]' : 'text-[#8D7F75]'}>
                        {item.icon}
                      </span>
                      <span className="truncate">{item.label}</span>
                    </button>
                  );
                })}
              </div>
            </div>
          ))}
        </nav>
      </div>

      {/* Cozy Footer Note */}
      <div className="pt-4 border-t border-[#ECE4D8] px-2 text-xs text-[#8D7F75] leading-relaxed">
        December 2026 Monthly Goals · Saved automatically in your browser
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-cozy-dots flex flex-col lg:flex-row">
      {/* Desktop Sidebar */}
      <aside className="hidden lg:block w-64 shrink-0 bg-[#FFFDF9] border-r border-[#E8DFD3] sticky top-0 h-screen overflow-y-auto">
        {renderSidebarContent()}
      </aside>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="fixed inset-0 z-50 lg:hidden flex">
          <div
            className="fixed inset-0 bg-[#2D2622]/40 backdrop-blur-xs"
            onClick={() => setMobileMenuOpen(false)}
          />
          <aside className="relative w-72 max-w-[85vw] bg-[#FFFDF9] h-full overflow-y-auto border-r border-[#E8DFD3] z-10">
            <button
              type="button"
              onClick={() => setMobileMenuOpen(false)}
              aria-label="Close navigation menu"
              className="absolute top-4 right-4 p-2 rounded-xl text-[#73665E] hover:bg-[#F5EFE6] cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>
            {renderSidebarContent()}
          </aside>
        </div>
      )}

      {/* Main Content Shell */}
      <div className="flex-1 min-w-0 flex flex-col">
        {/* Clean Top Header Bar */}
        <header className="sticky top-0 z-30 bg-[#FAF7F2]/90 backdrop-blur-md border-b border-[#E8DFD3] px-4 sm:px-8 py-3.5 flex items-center justify-between gap-4">
          <div className="flex items-center gap-3 min-w-0">
            <button
              type="button"
              onClick={() => setMobileMenuOpen(true)}
              aria-label="Open navigation menu"
              className="lg:hidden p-2 rounded-xl bg-white border border-[#E8DFD3] text-[#2D2622] cursor-pointer"
            >
              <Menu className="w-5 h-5" />
            </button>
            <div className="flex items-center gap-2 text-sm min-w-0">
              <span className="text-[#8D7F75] hidden sm:inline whitespace-nowrap">
                December 2026
              </span>
              <span className="text-[#C7B9A8] hidden sm:inline" aria-hidden="true">
                /
              </span>
              <h1 className="font-display text-lg sm:text-xl font-semibold text-[#2D2622] truncate">
                {TAB_TITLES[activeTab]}
              </h1>
            </div>
          </div>

          <button
            type="button"
            onClick={() => setCupsToday((c) => c + 1)}
            className="inline-flex items-center gap-2 px-3.5 py-2 text-xs font-semibold rounded-xl bg-white border border-[#E2D8C9] text-[#2D2622] hover:bg-[#EFF5FA] hover:border-[#B6D2E8] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            <Droplets className="w-3.5 h-3.5 text-[#4E80A8]" />
            <span>Sip Water</span>
            <span className="font-mono tabular-nums text-[#4E80A8]">
              {cupsToday}/{waterGoal}
            </span>
          </button>
        </header>

        {/* Active Tab Viewport */}
        <main className="flex-1 p-4 sm:p-6 lg:p-8 max-w-7xl w-full mx-auto">
          {activeTab === 'daily' && (
            <DailyPlannerTab
              goals={dailyGoals}
              setGoals={setDailyGoals}
              tasks={dailyTasks}
              setTasks={setDailyTasks}
              weeklySnapshots={INITIAL_WEEKLY_SNAPSHOTS}
              dailyNote={dailyNote}
              setDailyNote={setDailyNote}
              dailySticker={dailySticker}
              setDailySticker={setDailySticker}
            />
          )}

          {activeTab === 'hobbies' && (
            <HobbiesTab hobbies={hobbies} setHobbies={setHobbies} />
          )}

          {activeTab === 'habits' && (
            <HabitsTab habits={habits} setHabits={setHabits} />
          )}

          {activeTab === 'calendar' && (
            <CalendarTab
              events={calendarEvents}
              setEvents={setCalendarEvents}
              dayStickers={dayStickers}
              setDayStickers={setDayStickers}
            />
          )}

          {activeTab === 'exercise' && (
            <ExerciseTab
              plan={workoutPlan}
              setPlan={setWorkoutPlan}
              records={exerciseRecords}
              setRecords={setExerciseRecords}
            />
          )}

          {activeTab === 'business' && (
            <SmallBusinessTab
              orders={orders}
              setOrders={setOrders}
              reels={reels}
              setReels={setReels}
            />
          )}

          {activeTab === 'mood' && (
            <MoodTab
              moods={moods}
              setMoods={setMoods}
              affirmations={affirmations}
              setAffirmations={setAffirmations}
            />
          )}

          {activeTab === 'budget' && (
            <BudgetTab
              monthlyIncome={monthlyIncome}
              setMonthlyIncome={setMonthlyIncome}
              savingsGoals={savingsGoals}
              setSavingsGoals={setSavingsGoals}
              expenses={expenses}
              setExpenses={setExpenses}
            />
          )}

          {activeTab === 'water' && (
            <WaterTab
              cupsToday={cupsToday}
              setCupsToday={setCupsToday}
              dailyGoal={waterGoal}
              setDailyGoal={setWaterGoal}
              history={INITIAL_WATER_HISTORY}
            />
          )}

          {activeTab === 'study' && (
            <StudyTimerTab
              completedSessions={studySessions}
              setCompletedSessions={setStudySessions}
            />
          )}
        </main>
      </div>
    </div>
  );
}
