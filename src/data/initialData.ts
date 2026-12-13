import {
  DailyTask,
  DailyGoal,
  DailySnapshot,
  HabitItem,
  CalendarEvent,
  ExerciseRecord,
  WorkoutPlanDay,
  HobbyItem,
  BusinessOrder,
  WeeklyReel,
  MoodEntry,
  SavingsGoal,
  ExpenseItem,
  WaterHistoryEntry,
} from '../types/planner';

export const TODAY_ISO = '2026-12-13';

export const INITIAL_DAILY_GOALS: DailyGoal[] = [
  {
    id: 'g1',
    title: 'Finish botanical fern gouache postcard',
    targetLabel: '30 min studio time',
    progress: 100,
    done: true,
    sticker: 'palette',
  },
  {
    id: 'g2',
    title: 'Pack & label 3 holiday sticker mailers',
    targetLabel: 'Small business orders',
    progress: 65,
    done: false,
    sticker: 'heart',
  },
  {
    id: 'g3',
    title: 'Wire ultrasonic sensor on desk mini-bot',
    targetLabel: '1 robotics milestone',
    progress: 40,
    done: false,
    sticker: 'robot',
  },
];

export const INITIAL_DAILY_TASKS: DailyTask[] = [
  {
    id: 't1',
    title: 'Brew matcha & write 3 morning gratitude lines',
    block: 'Morning Ritual',
    category: 'Wellness',
    minutes: 15,
    done: true,
  },
  {
    id: 't2',
    title: '20-minute morning sun & mobility stretch',
    block: 'Morning Ritual',
    category: 'Wellness',
    minutes: 20,
    done: true,
  },
  {
    id: 't3',
    title: 'Print thank-you cards and seal pink mailers',
    block: 'Focus Block',
    category: 'Focus',
    minutes: 40,
    done: false,
  },
  {
    id: 't4',
    title: 'Sketch 3 cozy teacup thumbnails in pocket book',
    block: 'Focus Block',
    category: 'Creative',
    minutes: 25,
    done: true,
  },
  {
    id: 't5',
    title: 'Pick up pastel cardstock & stamps',
    block: 'Focus Block',
    category: 'Errands',
    minutes: 20,
    done: false,
  },
  {
    id: 't6',
    title: 'Film golden-hour desk packing B-roll for Reel',
    block: 'Evening Wind-down',
    category: 'Creative',
    minutes: 20,
    done: false,
  },
  {
    id: 't7',
    title: 'Read 15 pages with chamomile tea',
    block: 'Evening Wind-down',
    category: 'Wellness',
    minutes: 20,
    done: false,
  },
];

export const INITIAL_WEEKLY_SNAPSHOTS: DailySnapshot[] = [
  { dayLabel: 'Mon', date: '2026-12-07', completionRate: 85, tasksCompleted: 6 },
  { dayLabel: 'Tue', date: '2026-12-08', completionRate: 70, tasksCompleted: 5 },
  { dayLabel: 'Wed', date: '2026-12-09', completionRate: 90, tasksCompleted: 7 },
  { dayLabel: 'Thu', date: '2026-12-10', completionRate: 60, tasksCompleted: 4 },
  { dayLabel: 'Fri', date: '2026-12-11', completionRate: 95, tasksCompleted: 8 },
  { dayLabel: 'Sat', date: '2026-12-12', completionRate: 75, tasksCompleted: 6 },
  { dayLabel: 'Sun', date: '2026-12-13', completionRate: 43, tasksCompleted: 3 },
];

export const INITIAL_HABITS: HabitItem[] = [
  {
    id: 'h1',
    name: 'Morning Warm Water & Stretch',
    sticker: 'sun',
    reminderTime: '07:45 AM',
    cue: 'Before opening phone',
    color: 'amber',
    days: {
      '2026-12-01': 'done',
      '2026-12-02': 'done',
      '2026-12-03': 'done',
      '2026-12-04': 'skipped',
      '2026-12-05': 'done',
      '2026-12-06': 'done',
      '2026-12-07': 'done',
      '2026-12-08': 'done',
      '2026-12-09': 'done',
      '2026-12-10': 'done',
      '2026-12-11': 'done',
      '2026-12-12': 'done',
      '2026-12-13': 'done',
    },
  },
  {
    id: 'h2',
    name: '15-Min Creative Sketch or Paint',
    sticker: 'palette',
    reminderTime: '04:30 PM',
    cue: 'With afternoon tea',
    color: 'rose',
    days: {
      '2026-12-01': 'done',
      '2026-12-02': 'done',
      '2026-12-03': 'skipped',
      '2026-12-04': 'done',
      '2026-12-05': 'done',
      '2026-12-06': 'done',
      '2026-12-07': 'done',
      '2026-12-08': 'done',
      '2026-12-09': 'done',
      '2026-12-10': 'skipped',
      '2026-12-11': 'done',
      '2026-12-12': 'skipped',
    },
  },
  {
    id: 'h3',
    name: 'Evening Gratitude Journal',
    sticker: 'journal',
    reminderTime: '09:30 PM',
    cue: 'Desk lamp on, lights dimmed',
    color: 'lavender',
    days: {
      '2026-12-01': 'done',
      '2026-12-02': 'done',
      '2026-12-03': 'done',
      '2026-12-04': 'done',
      '2026-12-05': 'done',
      '2026-12-06': 'skipped',
      '2026-12-07': 'done',
      '2026-12-08': 'done',
      '2026-12-09': 'done',
      '2026-12-10': 'done',
      '2026-12-11': 'done',
      '2026-12-12': 'done',
    },
  },
  {
    id: 'h4',
    name: 'No Screens 30m Before Sleep',
    sticker: 'moon',
    reminderTime: '10:15 PM',
    cue: 'Phone on bookshelf charger',
    color: 'sky',
    days: {
      '2026-12-02': 'done',
      '2026-12-03': 'done',
      '2026-12-05': 'done',
      '2026-12-06': 'done',
      '2026-12-08': 'done',
      '2026-12-09': 'done',
      '2026-12-10': 'done',
      '2026-12-11': 'skipped',
      '2026-12-12': 'done',
    },
  },
];

export const INITIAL_HOBBIES: HobbyItem[] = [
  {
    id: 'hb-sketching',
    name: 'Sketching',
    sticker: 'cat',
    color: 'amber',
    priority: 'High',
    energy: 'Relaxed',
    weeklyTargetMin: 90,
    minutesThisWeek: 55,
    projects: [
      {
        id: 'p-sk-1',
        title: 'Pocket Café & Cozy Corner Sketchbook',
        description: 'Fill 12 tiny ink-and-pencil thumbnails of mugs, pastries, and rainy windows.',
        milestones: [
          { id: 'm-sk-1', title: 'Draw 3 loose teacup contour studies', estimatedMin: 15, done: true },
          { id: 'm-sk-2', title: 'Add cross-hatching shadows to 2 bakery sketches', estimatedMin: 20, done: true },
          { id: 'm-sk-3', title: 'Sketch sleeping cat silhouette from reference', estimatedMin: 15, done: false },
          { id: 'm-sk-4', title: 'Ink final cozy window spread with fineliner', estimatedMin: 30, done: false },
        ],
      },
    ],
  },
  {
    id: 'hb-painting',
    name: 'Painting',
    sticker: 'palette',
    color: 'rose',
    priority: 'High',
    energy: 'Playful',
    weeklyTargetMin: 120,
    minutesThisWeek: 75,
    projects: [
      {
        id: 'p-pa-1',
        title: 'Winter Botanical Gouache Postcards',
        description: 'Paint a mini 4-card set of ferns, berries, and warm lanterns for friends.',
        milestones: [
          { id: 'm-pa-1', title: 'Tape watercolor paper & mix sage-olive palette', estimatedMin: 15, done: true },
          { id: 'm-pa-2', title: 'Paint eucalyptus & fern study card', estimatedMin: 30, done: true },
          { id: 'm-pa-3', title: 'Layer berry highlights with opaque white gouache', estimatedMin: 20, done: false },
          { id: 'm-pa-4', title: 'Paint glowing cottage dusk postcard', estimatedMin: 45, done: false },
        ],
      },
    ],
  },
  {
    id: 'hb-journaling',
    name: 'Journaling',
    sticker: 'journal',
    color: 'lavender',
    priority: 'Medium',
    energy: 'Relaxed',
    weeklyTargetMin: 60,
    minutesThisWeek: 45,
    projects: [
      {
        id: 'p-jo-1',
        title: 'December Memory & Washi Scrapbook',
        description: 'Capture tiny favorite moments, ticket stubs, and gentle reflections.',
        milestones: [
          { id: 'm-jo-1', title: 'Create cozy December cover page with washi tape', estimatedMin: 20, done: true },
          { id: 'm-jo-2', title: 'Write "Things That Brought Me Warmth" list', estimatedMin: 15, done: true },
          { id: 'm-jo-3', title: 'Glue polaroid/receipt mementos from weekend walk', estimatedMin: 15, done: false },
        ],
      },
    ],
  },
  {
    id: 'hb-coding',
    name: 'Coding',
    sticker: 'code',
    color: 'sky',
    priority: 'Medium',
    energy: 'Deep Focus',
    weeklyTargetMin: 120,
    minutesThisWeek: 40,
    projects: [
      {
        id: 'p-co-1',
        title: 'Generative Pastel Pixel Garden',
        description: 'Build an interactive HTML canvas garden that sprouts procedural flowers.',
        milestones: [
          { id: 'm-co-1', title: 'Set up canvas grid and warm pastel color tokens', estimatedMin: 20, done: true },
          { id: 'm-co-2', title: 'Write stem & petal growth animation loop', estimatedMin: 30, done: false },
          { id: 'm-co-3', title: 'Add click-to-plant sound chime with Web Audio', estimatedMin: 25, done: false },
        ],
      },
    ],
  },
  {
    id: 'hb-robotics',
    name: 'Learning Robotics',
    sticker: 'robot',
    color: 'sage',
    priority: 'High',
    energy: 'Deep Focus',
    weeklyTargetMin: 100,
    minutesThisWeek: 25,
    projects: [
      {
        id: 'p-ro-1',
        title: 'Tiny Desk Line-Following Buddy Bot',
        description: 'Assemble an Arduino/ESP32 mini rover with cute cardboard ears and IR sensors.',
        milestones: [
          { id: 'm-ro-1', title: 'Test breadboard LED blink & verify USB serial', estimatedMin: 15, done: true },
          { id: 'm-ro-2', title: 'Wire ultrasonic distance sensor & print cm readings', estimatedMin: 25, done: false },
          { id: 'm-ro-3', title: 'Calibrate dual DC motors with L298N driver', estimatedMin: 35, done: false },
          { id: 'm-ro-4', title: 'Craft painted cardboard bunny shell for rover', estimatedMin: 30, done: false },
        ],
      },
    ],
  },
];

export const INITIAL_CALENDAR_EVENTS: CalendarEvent[] = [
  { id: 'e1', date: '2026-12-05', title: 'Postcard Print Run Pickup', time: '11:00 AM', category: 'Business', notes: 'Check glossy vs matte sticker stock' },
  { id: 'e2', date: '2026-12-09', title: 'Botanical Watercolor Night', time: '07:00 PM', category: 'Hobby', notes: 'Warm tea + gouache study' },
  { id: 'e3', date: '2026-12-13', title: 'Pack Weekend Sticker Orders', time: '02:00 PM', category: 'Business', notes: 'Include handwritten thank-you cards' },
  { id: 'e4', date: '2026-12-13', title: 'Sunday Evening Pilates & Stretch', time: '06:00 PM', category: 'Wellness' },
  { id: 'e5', date: '2026-12-16', title: 'Film "Studio Restock" Reel', time: '03:30 PM', category: 'Business' },
  { id: 'e6', date: '2026-12-19', title: 'Robotics Sensor Workshop', time: '10:30 AM', category: 'Hobby' },
  { id: 'e7', date: '2026-12-22', title: 'Monthly Budget & Savings Review', time: '05:00 PM', category: 'Goals' },
  { id: 'e8', date: '2026-12-26', title: 'Cozy Year-End Journaling', time: '04:00 PM', category: 'Cozy' },
];

export const INITIAL_CALENDAR_STICKERS: Record<string, string> = {
  '2026-12-05': 'strawberry_milk',
  '2026-12-09': 'palette',
  '2026-12-12': 'cat',
  '2026-12-13': 'tulip',
  '2026-12-19': 'robot',
  '2026-12-26': 'journal',
};

export const INITIAL_WORKOUT_PLAN: WorkoutPlanDay[] = [
  { day: 'Mon', focus: 'Morning Pilates Flow', minutes: 30, completed: true },
  { day: 'Tue', focus: 'Brisk Neighborhood Walk', minutes: 35, completed: true },
  { day: 'Wed', focus: 'Upper Body & Posture', minutes: 25, completed: true },
  { day: 'Thu', focus: 'Cozy Yoga & Mobility', minutes: 20, completed: false },
  { day: 'Fri', focus: 'Dance Cardio Mix', minutes: 30, completed: true },
  { day: 'Sat', focus: 'Park Trail Walk', minutes: 45, completed: true },
  { day: 'Sun', focus: 'Gentle Rest & Stretch', minutes: 20, completed: false },
];

export const INITIAL_EXERCISE_RECORDS: ExerciseRecord[] = [
  { id: 'ex1', date: '2026-12-12', activity: 'Park Trail Walk', durationMin: 45, intensity: 'Moderate', note: 'Crisp winter air & podcast' },
  { id: 'ex2', date: '2026-12-11', activity: 'Dance Cardio Mix', durationMin: 30, intensity: 'Energized', note: 'Felt super joyful afterwards' },
  { id: 'ex3', date: '2026-12-09', activity: 'Upper Body & Posture', durationMin: 25, intensity: 'Moderate', note: 'Light dumbbells + shoulder openers' },
  { id: 'ex4', date: '2026-12-08', activity: 'Brisk Neighborhood Walk', durationMin: 35, intensity: 'Gentle', note: 'Coffee walk at sunset' },
  { id: 'ex5', date: '2026-12-07', activity: 'Morning Pilates Flow', durationMin: 30, intensity: 'Moderate', note: 'Core felt steady and warm' },
];

export const INITIAL_BUSINESS_ORDERS: BusinessOrder[] = [
  { id: 'ord1', date: '2026-12-13', customer: 'Maya L.', item: 'Cozy Cat Sticker Sheet + Washi', saleAmount: 24, costAmount: 6.5, status: 'Packing' },
  { id: 'ord2', date: '2026-12-12', customer: 'Hannah K.', item: 'Botanical Art Print Bundle', saleAmount: 42, costAmount: 11, status: 'Packing' },
  { id: 'ord3', date: '2026-12-11', customer: 'Chloe R.', item: 'Strawberry Milk Notepad Set', saleAmount: 18, costAmount: 5, status: 'Shipped' },
  { id: 'ord4', date: '2026-12-09', customer: 'Sofia M.', item: 'Holiday Gift Box (3 Prints)', saleAmount: 56, costAmount: 16, status: 'Delivered' },
  { id: 'ord5', date: '2026-12-08', customer: 'Nadia T.', item: 'Tulip Enamel Pin + Sticker Pack', saleAmount: 29, costAmount: 8.5, status: 'Delivered' },
];

export const INITIAL_WEEKLY_REELS: WeeklyReel[] = [
  { id: 'rl1', title: 'Pack an order with me (pink mailers!)', hook: 'POV: Packing your cozy stationery order', dayLabel: 'Mon', filmed: true, edited: true, posted: true, views: 1840 },
  { id: 'rl2', title: '3 ways I use botanical washi tape', hook: 'Make your journal feel like a storybook', dayLabel: 'Wed', filmed: true, edited: true, posted: true, views: 2490 },
  { id: 'rl3', title: 'Behind the scenes: cutting sticker sheets', hook: 'Satisfying die-cut sound ASMR', dayLabel: 'Fri', filmed: true, edited: true, posted: true, views: 3120 },
  { id: 'rl4', title: 'December shop restock sneak peek', hook: 'New strawberry milk memos drop Sunday!', dayLabel: 'Sun', filmed: true, edited: false, posted: false, views: 0 },
  { id: 'rl5', title: 'Day in the life of a tiny art studio', hook: 'Coffee, orders & gouache swatches', dayLabel: 'Next Tue', filmed: false, edited: false, posted: false, views: 0 },
];

export const INITIAL_MOODS: MoodEntry[] = [
  { date: '2026-12-13', moodId: 'cozy', sticker: 'matcha', note: 'Wrapped in a knit sweater with warm tea and quiet focus.' },
  { date: '2026-12-12', moodId: 'creative', sticker: 'palette', note: 'Loved painting eucalyptus leaves after my park walk.' },
  { date: '2026-12-11', moodId: 'proud', sticker: 'strawberry_milk', note: 'Hit 3k views on my sticker cutting Reel!' },
  { date: '2026-12-10', moodId: 'sleepy', sticker: 'moon', note: 'Needed an early bedtime and soft rain sounds.' },
  { date: '2026-12-09', moodId: 'sunny', sticker: 'sun', note: 'Bright crisp morning energy.' },
];

export const INITIAL_AFFIRMATIONS: string[] = [
  'Small, gentle steps still carry me toward the life I am crafting.',
  'My creativity does not need perfection to be worthy of joy.',
  'Resting is part of the rhythm—even flowers bloom in seasons.',
  'Every tiny milestone in my hobbies adds color to my week.',
  'My small business grows with warmth, care, and steady patience.',
  'I give myself permission to learn slowly, curiously, and playfully.',
];

export const INITIAL_SAVINGS_GOALS: SavingsGoal[] = [
  { id: 'sg1', name: 'Robotics Sensor & Servo Kit', targetAmount: 180, savedAmount: 135, sticker: 'robot', color: 'sage' },
  { id: 'sg2', name: 'Spring Kyoto Sketching Trip', targetAmount: 1200, savedAmount: 680, sticker: 'tulip', color: 'rose' },
  { id: 'sg3', name: 'Artist Gouache & Brush Set', targetAmount: 95, savedAmount: 80, sticker: 'palette', color: 'amber' },
  { id: 'sg4', name: 'Cozy Emergency Cushion', targetAmount: 800, savedAmount: 540, sticker: 'cat', color: 'lavender' },
];

export const INITIAL_EXPENSES: ExpenseItem[] = [
  { id: 'ex-1', date: '2026-12-13', title: 'Pastel pink bubble mailers (50ct)', category: 'Supplies', amount: 24.5 },
  { id: 'ex-2', date: '2026-12-12', title: 'Matcha oat latte & almond croissant', category: 'Coffee & Treats', amount: 9.75 },
  { id: 'ex-3', date: '2026-12-11', title: 'Fresh produce, soup & sourdough', category: 'Groceries', amount: 52.4 },
  { id: 'ex-4', date: '2026-12-09', title: 'Pilates studio drop-in pass', category: 'Wellness', amount: 22.0 },
  { id: 'ex-5', date: '2026-12-08', title: 'Watercolor cotton postcard pad', category: 'Supplies', amount: 18.0 },
  { id: 'ex-6', date: '2026-12-06', title: 'Cloud backup & design software', category: 'Subscriptions', amount: 14.0 },
];

export const INITIAL_WATER_HISTORY: WaterHistoryEntry[] = [
  { date: '2026-12-07', label: 'Mon', cups: 7 },
  { date: '2026-12-08', label: 'Tue', cups: 8 },
  { date: '2026-12-09', label: 'Wed', cups: 6 },
  { date: '2026-12-10', label: 'Thu', cups: 8 },
  { date: '2026-12-11', label: 'Fri', cups: 9 },
  { date: '2026-12-12', label: 'Sat', cups: 7 },
  { date: '2026-12-13', label: 'Sun', cups: 5 },
];
