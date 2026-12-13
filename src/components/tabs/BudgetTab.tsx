import React, { useMemo, useState } from 'react';
import { PiggyBank, Plus, Trash2 } from 'lucide-react';
import { ExpenseItem, SavingsGoal, StickerId } from '../../types/planner';
import { CozySticker, STICKER_LIST } from '../Stickers';
import { TODAY_ISO } from '../../data/initialData';

interface BudgetTabProps {
  monthlyIncome: number;
  setMonthlyIncome: React.Dispatch<React.SetStateAction<number>>;
  savingsGoals: SavingsGoal[];
  setSavingsGoals: React.Dispatch<React.SetStateAction<SavingsGoal[]>>;
  expenses: ExpenseItem[];
  setExpenses: React.Dispatch<React.SetStateAction<ExpenseItem[]>>;
}

const JAR_FILLS: Record<SavingsGoal['color'], string> = {
  rose: 'bg-[#EE7C97]',
  sage: 'bg-[#6DA57E]',
  amber: 'bg-[#E6AB4C]',
  lavender: 'bg-[#9985C9]',
};

const CAT_BARS: Record<ExpenseItem['category'], string> = {
  Supplies: 'bg-[#D95375]',
  Groceries: 'bg-[#518763]',
  'Coffee & Treats': 'bg-[#D9932B]',
  Subscriptions: 'bg-[#7F6BB2]',
  Wellness: 'bg-[#4E80A8]',
};

export const BudgetTab: React.FC<BudgetTabProps> = ({
  monthlyIncome,
  setMonthlyIncome,
  savingsGoals,
  setSavingsGoals,
  expenses,
  setExpenses,
}) => {
  const [expTitle, setExpTitle] = useState('');
  const [expAmount, setExpAmount] = useState(12);
  const [expCategory, setExpCategory] = useState<ExpenseItem['category']>('Supplies');

  const [showNewGoal, setShowNewGoal] = useState(false);
  const [goalName, setGoalName] = useState('');
  const [goalTarget, setGoalTarget] = useState(200);
  const [goalSticker, setGoalSticker] = useState<StickerId>('tulip');
  const [goalColor, setGoalColor] = useState<SavingsGoal['color']>('sage');

  const summary = useMemo(() => {
    const totalSpent = expenses.reduce((s, e) => s + e.amount, 0);
    const totalSaved = savingsGoals.reduce((s, g) => s + g.savedAmount, 0);
    const remaining = monthlyIncome - totalSpent;

    const byCat: Record<ExpenseItem['category'], number> = {
      Supplies: 0,
      Groceries: 0,
      'Coffee & Treats': 0,
      Subscriptions: 0,
      Wellness: 0,
    };
    for (const ex of expenses) {
      byCat[ex.category] += ex.amount;
    }

    return { totalSpent, totalSaved, remaining, byCat };
  }, [monthlyIncome, expenses, savingsGoals]);

  const addDeposit = (goalId: string, amount: number) => {
    setSavingsGoals((prev) =>
      prev.map((g) =>
        g.id === goalId
          ? { ...g, savedAmount: Math.min(g.targetAmount, g.savedAmount + amount) }
          : g
      )
    );
  };

  const handleAddGoal = (e: React.FormEvent) => {
    e.preventDefault();
    if (!goalName.trim()) return;
    setSavingsGoals((prev) => [
      ...prev,
      {
        id: `sg-${Date.now()}`,
        name: goalName.trim(),
        targetAmount: Math.max(10, Number(goalTarget) || 100),
        savedAmount: 0,
        sticker: goalSticker,
        color: goalColor,
      },
    ]);
    setGoalName('');
    setShowNewGoal(false);
  };

  const deleteGoal = (id: string) => {
    setSavingsGoals((prev) => prev.filter((g) => g.id !== id));
  };

  const handleAddExpense = (e: React.FormEvent) => {
    e.preventDefault();
    if (!expTitle.trim()) return;
    setExpenses((prev) => [
      {
        id: `ex-${Date.now()}`,
        date: TODAY_ISO,
        title: expTitle.trim(),
        category: expCategory,
        amount: Math.max(0.5, Number(expAmount) || 5),
      },
      ...prev,
    ]);
    setExpTitle('');
  };

  const deleteExpense = (id: string) => {
    setExpenses((prev) => prev.filter((e) => e.id !== id));
  };

  return (
    <div className="space-y-6">
      {/* Monthly Overview Strip */}
      <div className="bg-white rounded-2xl border border-[#E8DFD3] p-5 sm:p-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 items-center">
        <div>
          <label htmlFor="monthly-income" className="block text-xs font-medium text-[#73665E]">
            Monthly Income ($)
          </label>
          <input
            id="monthly-income"
            type="number"
            min={0}
            step={50}
            value={monthlyIncome}
            onChange={(e) => setMonthlyIncome(Math.max(0, Number(e.target.value)))}
            className="mt-1 w-40 px-3 py-1.5 font-mono text-xl font-semibold text-[#2D2622] bg-[#FAF7F2] border border-[#DED4C6] rounded-xl tabular-nums focus:outline-none focus:border-[#D95375]"
          />
        </div>
        <div>
          <div className="text-xs text-[#73665E]">Monthly Expenses</div>
          <div className="font-mono text-2xl font-semibold text-[#C44465] tabular-nums mt-1">
            ${summary.totalSpent.toFixed(2)}
          </div>
        </div>
        <div>
          <div className="text-xs text-[#73665E]">Remaining Budget</div>
          <div className="font-mono text-2xl font-semibold text-[#315C40] tabular-nums mt-1">
            ${summary.remaining.toFixed(2)}
          </div>
        </div>
        <div>
          <div className="text-xs text-[#73665E]">Total in Savings Jars</div>
          <div className="font-mono text-2xl font-semibold text-[#2D2622] tabular-nums mt-1">
            ${summary.totalSaved.toFixed(2)}
          </div>
        </div>
      </div>

      {/* Savings Goal Jars */}
      <section className="bg-white rounded-2xl border border-[#E8DFD3] p-5 sm:p-6 space-y-5">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2">
            <PiggyBank className="w-5 h-5 text-[#D95375]" />
            <div>
              <h2 className="font-display text-xl font-semibold text-[#2D2622]">
                Cozy Savings Jars
              </h2>
              <p className="text-xs text-[#73665E]">
                Drop little deposits into your dream jars and watch them fill up.
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={() => setShowNewGoal((v) => !v)}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold rounded-xl bg-[#D95375] text-white hover:bg-[#C44465] cursor-pointer whitespace-nowrap"
          >
            <Plus className="w-3.5 h-3.5" />
            New Savings Jar
          </button>
        </div>

        {showNewGoal && (
          <form
            onSubmit={handleAddGoal}
            className="p-4 rounded-xl bg-[#FAF7F2] border border-[#E8DFD3] grid grid-cols-1 sm:grid-cols-5 gap-3 items-end"
          >
            <div className="sm:col-span-2">
              <label className="block text-xs font-medium text-[#73665E] mb-1">Jar Name</label>
              <input
                type="text"
                value={goalName}
                onChange={(e) => setGoalName(e.target.value)}
                placeholder="e.g., Cozy Desk Lamp"
                className="w-full px-3 py-2 text-sm bg-white border border-[#DED4C6] rounded-xl"
              />
            </div>
            <div>
              <label className="block text-xs font-medium text-[#73665E] mb-1">Target ($)</label>
              <input
                type="number"
                min={10}
                value={goalTarget}
                onChange={(e) => setGoalTarget(Number(e.target.value))}
                className="w-full px-3 py-2 text-sm bg-white border border-[#DED4C6] rounded-xl tabular-nums"
              />
            </div>
            <div className="flex gap-1.5">
              <select
                value={goalSticker}
                onChange={(e) => setGoalSticker(e.target.value as StickerId)}
                className="w-1/2 px-2 py-2 text-xs bg-white border border-[#DED4C6] rounded-xl"
              >
                {STICKER_LIST.map((s) => (
                  <option key={s.id} value={s.id}>
                    {s.label}
                  </option>
                ))}
              </select>
              <select
                value={goalColor}
                onChange={(e) => setGoalColor(e.target.value as SavingsGoal['color'])}
                className="w-1/2 px-2 py-2 text-xs bg-white border border-[#DED4C6] rounded-xl"
              >
                <option value="sage">Sage</option>
                <option value="rose">Rose</option>
                <option value="amber">Honey</option>
                <option value="lavender">Lavender</option>
              </select>
            </div>
            <button
              type="submit"
              className="px-4 py-2 text-xs font-semibold rounded-xl bg-[#2D2622] text-white hover:bg-[#433933] cursor-pointer"
            >
              Create Jar
            </button>
          </form>
        )}

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {savingsGoals.map((goal) => {
            const pct = Math.min(
              100,
              Math.round((goal.savedAmount / Math.max(1, goal.targetAmount)) * 100)
            );
            return (
              <div
                key={goal.id}
                className="p-4 rounded-2xl bg-[#FAF7F2] border border-[#ECE4D8] flex flex-col justify-between gap-4"
              >
                <div className="flex items-start justify-between gap-2">
                  <div className="min-w-0">
                    <div className="text-sm font-semibold text-[#2D2622] leading-snug">
                      {goal.name}
                    </div>
                    <div className="text-xs font-mono tabular-nums text-[#73665E] mt-0.5">
                      ${goal.savedAmount} / ${goal.targetAmount} ({pct}%)
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => deleteGoal(goal.id)}
                    aria-label="Delete savings jar"
                    className="p-1 text-[#9C8E83] hover:text-[#C44465] cursor-pointer"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                </div>

                {/* Cute Glass Jar Visual */}
                <div className="flex items-center gap-4">
                  <div className="relative w-20 h-24 rounded-b-2xl rounded-t-lg border-2 border-[#D4C7B5] bg-white overflow-hidden shrink-0 flex items-end">
                    <div
                      className={`w-full transition-all duration-500 ${JAR_FILLS[goal.color]}`}
                      style={{ height: `${pct}%`, opacity: 0.85 }}
                    />
                    <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                      <CozySticker id={goal.sticker} size={34} />
                    </div>
                  </div>
                  <div className="flex flex-col gap-1.5 flex-1">
                    <button
                      type="button"
                      onClick={() => addDeposit(goal.id, 10)}
                      className="px-2.5 py-1.5 text-xs font-semibold rounded-lg bg-white border border-[#DED4C6] text-[#2D2622] hover:bg-[#F0E8DC] cursor-pointer tabular-nums"
                    >
                      +$10
                    </button>
                    <button
                      type="button"
                      onClick={() => addDeposit(goal.id, 25)}
                      className="px-2.5 py-1.5 text-xs font-semibold rounded-lg bg-white border border-[#DED4C6] text-[#2D2622] hover:bg-[#F0E8DC] cursor-pointer tabular-nums"
                    >
                      +$25
                    </button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* Expenses + Category Breakdown */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        <section className="lg:col-span-7 bg-white rounded-2xl border border-[#E8DFD3] p-5 sm:p-6 space-y-4">
          <h3 className="font-display text-lg font-semibold text-[#2D2622]">
            Monthly Expenses
          </h3>

          <form
            onSubmit={handleAddExpense}
            className="p-3.5 rounded-xl bg-[#FAF7F2] border border-[#E8DFD3] grid grid-cols-1 sm:grid-cols-12 gap-2.5 items-end"
          >
            <div className="sm:col-span-5">
              <label className="block text-xs font-medium text-[#73665E] mb-1">Description</label>
              <input
                type="text"
                value={expTitle}
                onChange={(e) => setExpTitle(e.target.value)}
                placeholder="e.g., Sketchbook refill"
                className="w-full px-3 py-2 text-sm bg-white border border-[#DED4C6] rounded-xl"
              />
            </div>
            <div className="sm:col-span-3">
              <label className="block text-xs font-medium text-[#73665E] mb-1">Category</label>
              <select
                value={expCategory}
                onChange={(e) => setExpCategory(e.target.value as ExpenseItem['category'])}
                className="w-full px-2.5 py-2 text-xs bg-white border border-[#DED4C6] rounded-xl"
              >
                <option value="Supplies">Supplies</option>
                <option value="Groceries">Groceries</option>
                <option value="Coffee & Treats">Coffee &amp; Treats</option>
                <option value="Wellness">Wellness</option>
                <option value="Subscriptions">Subscriptions</option>
              </select>
            </div>
            <div className="sm:col-span-2">
              <label className="block text-xs font-medium text-[#73665E] mb-1">Amount ($)</label>
              <input
                type="number"
                step="0.5"
                min="0.5"
                value={expAmount}
                onChange={(e) => setExpAmount(Number(e.target.value))}
                className="w-full px-2.5 py-2 text-sm bg-white border border-[#DED4C6] rounded-xl tabular-nums"
              />
            </div>
            <div className="sm:col-span-2">
              <button
                type="submit"
                className="w-full py-2 text-xs font-semibold rounded-xl bg-[#D95375] text-white hover:bg-[#C44465] cursor-pointer"
              >
                Add
              </button>
            </div>
          </form>

          <ul className="divide-y divide-[#F3EDE3]">
            {expenses.map((exp) => (
              <li key={exp.id} className="py-2.5 flex items-center justify-between gap-3">
                <div className="min-w-0">
                  <div className="text-sm font-medium text-[#2D2622] truncate">{exp.title}</div>
                  <div className="text-xs text-[#73665E]">
                    {exp.category} · <span className="font-mono tabular-nums">{exp.date}</span>
                  </div>
                </div>
                <div className="flex items-center gap-3 shrink-0">
                  <span className="font-mono text-sm font-semibold tabular-nums text-[#2D2622]">
                    ${exp.amount.toFixed(2)}
                  </span>
                  <button
                    type="button"
                    onClick={() => deleteExpense(exp.id)}
                    aria-label="Delete expense"
                    className="p-1 text-[#9C8E83] hover:text-[#C44465] cursor-pointer"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                </div>
              </li>
            ))}
          </ul>
        </section>

        <section className="lg:col-span-5 bg-white rounded-2xl border border-[#E8DFD3] p-5 sm:p-6 space-y-4">
          <h3 className="font-display text-lg font-semibold text-[#2D2622]">
            Spending by Category
          </h3>
          <div className="space-y-3.5">
            {(Object.keys(summary.byCat) as ExpenseItem['category'][]).map((cat) => {
              const val = summary.byCat[cat];
              const pct =
                summary.totalSpent > 0 ? Math.round((val / summary.totalSpent) * 100) : 0;
              return (
                <div key={cat} className="space-y-1.5">
                  <div className="flex justify-between text-xs">
                    <span className="font-medium text-[#2D2622]">{cat}</span>
                    <span className="font-mono tabular-nums text-[#73665E]">
                      ${val.toFixed(2)} ({pct}%)
                    </span>
                  </div>
                  <div className="h-2 rounded-full bg-[#EFE8DC] overflow-hidden">
                    <div
                      className={`h-full rounded-full transition-all duration-300 ${CAT_BARS[cat]}`}
                      style={{ width: `${pct}%` }}
                    />
                  </div>
                </div>
              );
            })}
          </div>
        </section>
      </div>
    </div>
  );
};
