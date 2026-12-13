import React, { useMemo, useState } from 'react';
import { Check, Film, Package, Plus, Trash2 } from 'lucide-react';
import { BusinessOrder, WeeklyReel } from '../../types/planner';
import { CozySticker } from '../Stickers';
import { TODAY_ISO } from '../../data/initialData';

interface SmallBusinessTabProps {
  orders: BusinessOrder[];
  setOrders: React.Dispatch<React.SetStateAction<BusinessOrder[]>>;
  reels: WeeklyReel[];
  setReels: React.Dispatch<React.SetStateAction<WeeklyReel[]>>;
}

export const SmallBusinessTab: React.FC<SmallBusinessTabProps> = ({
  orders,
  setOrders,
  reels,
  setReels,
}) => {
  const [bannerError, setBannerError] = useState(false);

  // New Order Form
  const [customer, setCustomer] = useState('');
  const [item, setItem] = useState('');
  const [saleAmount, setSaleAmount] = useState(25);
  const [costAmount, setCostAmount] = useState(7);

  // New Reel Form
  const [reelTitle, setReelTitle] = useState('');
  const [reelHook, setReelHook] = useState('');
  const [reelDay, setReelDay] = useState('Sat');

  const metrics = useMemo(() => {
    const revenue = orders.reduce((s, o) => s + o.saleAmount, 0);
    const costs = orders.reduce((s, o) => s + o.costAmount, 0);
    const netProfit = revenue - costs;
    const margin = revenue > 0 ? Math.round((netProfit / revenue) * 100) : 0;
    const postedReels = reels.filter((r) => r.posted).length;
    const totalViews = reels.reduce((s, r) => s + r.views, 0);
    return { revenue, costs, netProfit, margin, postedReels, totalViews };
  }, [orders, reels]);

  const handleAddOrder = (e: React.FormEvent) => {
    e.preventDefault();
    if (!customer.trim() || !item.trim()) return;
    setOrders((prev) => [
      {
        id: `ord-${Date.now()}`,
        date: TODAY_ISO,
        customer: customer.trim(),
        item: item.trim(),
        saleAmount: Math.max(0, Number(saleAmount) || 0),
        costAmount: Math.max(0, Number(costAmount) || 0),
        status: 'Packing',
      },
      ...prev,
    ]);
    setCustomer('');
    setItem('');
  };

  const cycleOrderStatus = (id: string) => {
    const flow: BusinessOrder['status'][] = ['Packing', 'Shipped', 'Delivered'];
    setOrders((prev) =>
      prev.map((o) =>
        o.id === id
          ? { ...o, status: flow[(flow.indexOf(o.status) + 1) % flow.length] }
          : o
      )
    );
  };

  const deleteOrder = (id: string) => {
    setOrders((prev) => prev.filter((o) => o.id !== id));
  };

  const handleAddReel = (e: React.FormEvent) => {
    e.preventDefault();
    if (!reelTitle.trim()) return;
    setReels((prev) => [
      ...prev,
      {
        id: `rl-${Date.now()}`,
        title: reelTitle.trim(),
        hook: reelHook.trim() || 'Cozy behind-the-scenes studio moment',
        dayLabel: reelDay.trim() || 'Sun',
        filmed: false,
        edited: false,
        posted: false,
        views: 0,
      },
    ]);
    setReelTitle('');
    setReelHook('');
  };

  const toggleReelStage = (id: string, field: 'filmed' | 'edited' | 'posted') => {
    setReels((prev) =>
      prev.map((r) => {
        if (r.id !== id) return r;
        const nextVal = !r[field];
        return {
          ...r,
          [field]: nextVal,
          views: field === 'posted' && nextVal && r.views === 0 ? 450 : r.views,
        };
      })
    );
  };

  const deleteReel = (id: string) => {
    setReels((prev) => prev.filter((r) => r.id !== id));
  };

  const reelTarget = Math.max(5, reels.length);
  const reelPct = Math.min(100, Math.round((metrics.postedReels / reelTarget) * 100));

  return (
    <div className="bg-pink-studio rounded-3xl border border-[#F3D5DF] p-5 sm:p-7 space-y-6">
      {/* Aesthetic Pinkish Studio Hero + Profit Summary */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
        <div className="lg:col-span-7 relative rounded-2xl overflow-hidden border border-[#F2CFD9] bg-[#FCE7EE] min-h-[220px] flex flex-col justify-end">
          {!bannerError ? (
            <img
              src="/src/assets/images/pink_studio_banner_1797153834944.jpg"
              alt="Cozy blush pink small business packing table with mailers, washi tape, ribbon, and thank-you cards"
              referrerPolicy="no-referrer"
              onError={() => setBannerError(true)}
              className="absolute inset-0 w-full h-full object-cover"
            />
          ) : (
            <div className="absolute inset-0 bg-gradient-to-br from-[#FFE0EA] via-[#FCD5CE] to-[#F7D6E8]" />
          )}
          <div className="absolute inset-0 bg-gradient-to-t from-[#4D1E2E]/85 via-[#4D1E2E]/35 to-transparent" />
          <div className="relative p-6 text-white">
            <div className="text-xs font-medium text-[#FFD9E5]">
              Pink Studio Ledger · {orders.length} orders · {metrics.postedReels} reels posted this week
            </div>
            <h2 className="font-display text-2xl sm:text-3xl font-semibold mt-1 leading-tight">
              Small Business Orders, Profit &amp; Reels
            </h2>
            <p className="text-xs sm:text-sm text-[#FFEBF1]/90 mt-1.5 max-w-lg">
              Celebrate every handmade package shipped, track real net profit after supplies, and
              stay consistent with cozy weekly Reels.
            </p>
          </div>
        </div>

        {/* Colorful Pinkish KPI Cards */}
        <div className="lg:col-span-5 grid grid-cols-2 gap-3.5">
          <div className="rounded-2xl bg-white border border-[#F3D5DF] p-4 flex flex-col justify-between">
            <div className="flex items-center justify-between">
              <span className="text-xs font-medium text-[#8C4D60]">Total Earned</span>
              <CozySticker id="strawberry_milk" size={30} />
            </div>
            <div className="font-mono text-2xl font-semibold text-[#2D2622] tabular-nums mt-2">
              ${metrics.revenue.toFixed(2)}
            </div>
            <div className="text-xs text-[#8C4D60] mt-1">Gross order sales</div>
          </div>

          <div className="rounded-2xl bg-[#FFF0F5] border border-[#F2C6D6] p-4 flex flex-col justify-between">
            <div className="flex items-center justify-between">
              <span className="text-xs font-medium text-[#9F314F]">Net Profit</span>
              <CozySticker id="heart" size={30} />
            </div>
            <div className="font-mono text-2xl font-semibold text-[#B32D54] tabular-nums mt-2">
              ${metrics.netProfit.toFixed(2)}
            </div>
            <div className="text-xs text-[#9F314F] tabular-nums mt-1">
              {metrics.margin}% profit margin
            </div>
          </div>

          <div className="rounded-2xl bg-[#FFF6EE] border border-[#F4DAC4] p-4 flex flex-col justify-between">
            <span className="text-xs font-medium text-[#8E5734]">Supplies &amp; Shipping</span>
            <div className="font-mono text-xl font-semibold text-[#2D2622] tabular-nums mt-2">
              ${metrics.costs.toFixed(2)}
            </div>
            <div className="text-xs text-[#8E5734] mt-1">Deducted from sales</div>
          </div>

          <div className="rounded-2xl bg-[#F6F0FC] border border-[#E3D3F4] p-4 flex flex-col justify-between">
            <span className="text-xs font-medium text-[#684691]">Weekly Reels</span>
            <div className="font-mono text-xl font-semibold text-[#2D2622] tabular-nums mt-2">
              {metrics.postedReels} / {reelTarget}
            </div>
            <div className="h-1.5 rounded-full bg-[#E8DCF5] overflow-hidden mt-2">
              <div
                className="h-full rounded-full bg-[#B45CA8] transition-all duration-300"
                style={{ width: `${reelPct}%` }}
              />
            </div>
          </div>
        </div>
      </div>

      {/* Main Split: Orders & Profit Ledger + Weekly Reels Tracker */}
      <div className="grid grid-cols-1 xl:grid-cols-12 gap-6 items-start">
        {/* Orders Table & Form */}
        <section className="xl:col-span-7 bg-white rounded-2xl border border-[#F3D5DF] p-5 sm:p-6 space-y-5">
          <div className="flex items-center justify-between gap-2">
            <div className="flex items-center gap-2">
              <Package className="w-4 h-4 text-[#D95375]" />
              <h3 className="font-display text-lg font-semibold text-[#2D2622]">
                Customer Orders &amp; Profit Ledger
              </h3>
            </div>
            <span className="text-xs text-[#8C4D60]">Click status to advance</span>
          </div>

          <form
            onSubmit={handleAddOrder}
            className="p-3.5 rounded-xl bg-[#FFF7F9] border border-[#F3D5DF] grid grid-cols-1 sm:grid-cols-12 gap-2.5 items-end"
          >
            <div className="sm:col-span-3">
              <label className="block text-xs font-medium text-[#8C4D60] mb-1">Customer</label>
              <input
                type="text"
                value={customer}
                onChange={(e) => setCustomer(e.target.value)}
                placeholder="Name"
                className="w-full px-3 py-2 text-sm bg-white border border-[#ECCAD5] rounded-xl focus:outline-none focus:border-[#D95375]"
              />
            </div>
            <div className="sm:col-span-4">
              <label className="block text-xs font-medium text-[#8C4D60] mb-1">Order Item</label>
              <input
                type="text"
                value={item}
                onChange={(e) => setItem(e.target.value)}
                placeholder="e.g., Cozy Sticker Pack"
                className="w-full px-3 py-2 text-sm bg-white border border-[#ECCAD5] rounded-xl focus:outline-none focus:border-[#D95375]"
              />
            </div>
            <div className="sm:col-span-2">
              <label className="block text-xs font-medium text-[#8C4D60] mb-1">Sale ($)</label>
              <input
                type="number"
                step="0.5"
                min="0"
                value={saleAmount}
                onChange={(e) => setSaleAmount(Number(e.target.value))}
                className="w-full px-2.5 py-2 text-sm bg-white border border-[#ECCAD5] rounded-xl tabular-nums"
              />
            </div>
            <div className="sm:col-span-2">
              <label className="block text-xs font-medium text-[#8C4D60] mb-1">Cost ($)</label>
              <input
                type="number"
                step="0.5"
                min="0"
                value={costAmount}
                onChange={(e) => setCostAmount(Number(e.target.value))}
                className="w-full px-2.5 py-2 text-sm bg-white border border-[#ECCAD5] rounded-xl tabular-nums"
              />
            </div>
            <div className="sm:col-span-1">
              <button
                type="submit"
                aria-label="Add order"
                className="w-full h-[38px] inline-flex items-center justify-center rounded-xl bg-[#D95375] text-white hover:bg-[#C44465] transition-colors cursor-pointer"
              >
                <Plus className="w-4 h-4" />
              </button>
            </div>
          </form>

          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="border-b border-[#F3DCE3] text-xs font-medium text-[#8C4D60]">
                  <th className="py-2 pr-3">Order</th>
                  <th className="py-2 px-2 text-right">Sale</th>
                  <th className="py-2 px-2 text-right">Profit</th>
                  <th className="py-2 px-2">Status</th>
                  <th className="py-2 pl-2 text-right"></th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#FAF0F3] text-sm">
                {orders.map((ord) => {
                  const profit = ord.saleAmount - ord.costAmount;
                  return (
                    <tr key={ord.id} className="hover:bg-[#FFF9FB]">
                      <td className="py-2.5 pr-3">
                        <div className="font-semibold text-[#2D2622]">{ord.item}</div>
                        <div className="text-xs text-[#8C4D60]">
                          {ord.customer} · <span className="font-mono tabular-nums">{ord.date}</span>
                        </div>
                      </td>
                      <td className="py-2.5 px-2 text-right font-mono tabular-nums text-[#2D2622]">
                        ${ord.saleAmount.toFixed(2)}
                      </td>
                      <td className="py-2.5 px-2 text-right font-mono tabular-nums font-semibold text-[#315C40]">
                        +${profit.toFixed(2)}
                      </td>
                      <td className="py-2.5 px-2">
                        <button
                          type="button"
                          onClick={() => cycleOrderStatus(ord.id)}
                          className={`px-2.5 py-1 text-xs font-medium rounded-lg border transition-colors whitespace-nowrap cursor-pointer ${
                            ord.status === 'Delivered'
                              ? 'bg-[#EFF6F1] border-[#CFE3D5] text-[#315C40]'
                              : ord.status === 'Shipped'
                              ? 'bg-[#F6F0FC] border-[#DFD2F0] text-[#5F3E86]'
                              : 'bg-[#FFF0F5] border-[#F2C6D6] text-[#9F314F]'
                          }`}
                        >
                          {ord.status}
                        </button>
                      </td>
                      <td className="py-2.5 pl-2 text-right">
                        <button
                          type="button"
                          onClick={() => deleteOrder(ord.id)}
                          aria-label="Delete order"
                          className="p-1.5 text-[#B4909C] hover:text-[#C44465] cursor-pointer"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </section>

        {/* Weekly Reels Posted Tracker */}
        <section className="xl:col-span-5 bg-white rounded-2xl border border-[#F3D5DF] p-5 sm:p-6 space-y-4">
          <div className="flex items-center justify-between gap-2">
            <div className="flex items-center gap-2">
              <Film className="w-4 h-4 text-[#B45CA8]" />
              <h3 className="font-display text-lg font-semibold text-[#2D2622]">
                Weekly Reels Planner
              </h3>
            </div>
            <span className="text-xs font-mono tabular-nums text-[#8C4D60]">
              {metrics.totalViews.toLocaleString()} views
            </span>
          </div>

          <form
            onSubmit={handleAddReel}
            className="p-3.5 rounded-xl bg-[#FFF7F9] border border-[#F3D5DF] space-y-2"
          >
            <input
              type="text"
              value={reelTitle}
              onChange={(e) => setReelTitle(e.target.value)}
              placeholder="Reel idea (e.g., Pastel sticker restock tour)"
              className="w-full px-3 py-2 text-sm bg-white border border-[#ECCAD5] rounded-xl focus:outline-none focus:border-[#B45CA8]"
            />
            <div className="flex gap-2">
              <input
                type="text"
                value={reelHook}
                onChange={(e) => setReelHook(e.target.value)}
                placeholder="Opening hook..."
                className="flex-1 min-w-0 px-3 py-1.5 text-xs bg-white border border-[#ECCAD5] rounded-xl"
              />
              <input
                type="text"
                value={reelDay}
                onChange={(e) => setReelDay(e.target.value)}
                placeholder="Day"
                className="w-16 px-2.5 py-1.5 text-xs bg-white border border-[#ECCAD5] rounded-xl text-center"
              />
              <button
                type="submit"
                className="px-3 py-1.5 text-xs font-semibold rounded-xl bg-[#B45CA8] text-white hover:bg-[#9D4A92] cursor-pointer whitespace-nowrap"
              >
                Add Reel
              </button>
            </div>
          </form>

          <ul className="space-y-3">
            {reels.map((reel) => (
              <li
                key={reel.id}
                className={`p-3.5 rounded-xl border transition-colors space-y-2.5 ${
                  reel.posted
                    ? 'bg-[#FFF5FA] border-[#F0C8DA]'
                    : 'bg-[#FFFDFD] border-[#F3DCE3]'
                }`}
              >
                <div className="flex items-start justify-between gap-2">
                  <div className="min-w-0">
                    <div className="text-sm font-semibold text-[#2D2622]">{reel.title}</div>
                    <div className="text-xs text-[#8C4D60] mt-0.5">
                      {reel.dayLabel} · &ldquo;{reel.hook}&rdquo;
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => deleteReel(reel.id)}
                    aria-label="Delete reel"
                    className="p-1 text-[#B4909C] hover:text-[#C44465] cursor-pointer"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                </div>

                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="flex items-center gap-1.5">
                    {(['filmed', 'edited', 'posted'] as const).map((stage) => (
                      <button
                        key={stage}
                        type="button"
                        onClick={() => toggleReelStage(reel.id, stage)}
                        className={`inline-flex items-center gap-1 px-2.5 py-1 text-xs font-medium rounded-lg capitalize border transition-colors cursor-pointer ${
                          reel[stage]
                            ? 'bg-[#D95375] border-transparent text-white'
                            : 'bg-white border-[#ECCAD5] text-[#8C4D60]'
                        }`}
                      >
                        {reel[stage] && <Check className="w-3 h-3" />}
                        {stage}
                      </button>
                    ))}
                  </div>
                  {reel.posted && (
                    <span className="text-xs font-mono tabular-nums text-[#8C4D60]">
                      {reel.views.toLocaleString()} views
                    </span>
                  )}
                </div>
              </li>
            ))}
          </ul>
        </section>
      </div>
    </div>
  );
};
