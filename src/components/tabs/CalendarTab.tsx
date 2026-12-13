import React, { useMemo, useState } from 'react';
import { ChevronLeft, ChevronRight, Plus, Trash2 } from 'lucide-react';
import { CalendarEvent, StickerId } from '../../types/planner';
import { CozySticker, STICKER_LIST } from '../Stickers';
import { TODAY_ISO } from '../../data/initialData';

interface CalendarTabProps {
  events: CalendarEvent[];
  setEvents: React.Dispatch<React.SetStateAction<CalendarEvent[]>>;
  dayStickers: Record<string, string>;
  setDayStickers: React.Dispatch<React.SetStateAction<Record<string, string>>>;
}

const CATEGORY_DOTS: Record<CalendarEvent['category'], string> = {
  Goals: 'bg-[#518763]',
  Hobby: 'bg-[#D9932B]',
  Business: 'bg-[#DF5C7E]',
  Wellness: 'bg-[#4E80A8]',
  Cozy: 'bg-[#7F6BB2]',
};

const MONTH_NAMES = [
  'January',
  'February',
  'March',
  'April',
  'May',
  'June',
  'July',
  'August',
  'September',
  'October',
  'November',
  'December',
];

export const CalendarTab: React.FC<CalendarTabProps> = ({
  events,
  setEvents,
  dayStickers,
  setDayStickers,
}) => {
  const [year, setYear] = useState(2026);
  const [monthIdx, setMonthIdx] = useState(11); // December = 11
  const [selectedDate, setSelectedDate] = useState(TODAY_ISO);

  const [newTitle, setNewTitle] = useState('');
  const [newTime, setNewTime] = useState('03:00 PM');
  const [newCategory, setNewCategory] = useState<CalendarEvent['category']>('Cozy');
  const [newNotes, setNewNotes] = useState('');

  const calendarCells = useMemo(() => {
    const firstDay = new Date(year, monthIdx, 1).getDay();
    const totalDays = new Date(year, monthIdx + 1, 0).getDate();
    const cells: (string | null)[] = [];
    for (let i = 0; i < firstDay; i += 1) cells.push(null);
    for (let d = 1; d <= totalDays; d += 1) {
      cells.push(
        `${year}-${String(monthIdx + 1).padStart(2, '0')}-${String(d).padStart(2, '0')}`
      );
    }
    return cells;
  }, [year, monthIdx]);

  const selectedEvents = useMemo(
    () => events.filter((e) => e.date === selectedDate),
    [events, selectedDate]
  );

  const prevMonth = () => {
    if (monthIdx === 0) {
      setMonthIdx(11);
      setYear((y) => y - 1);
    } else {
      setMonthIdx((m) => m - 1);
    }
  };

  const nextMonth = () => {
    if (monthIdx === 11) {
      setMonthIdx(0);
      setYear((y) => y + 1);
    } else {
      setMonthIdx((m) => m + 1);
    }
  };

  const handleAddEvent = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newTitle.trim()) return;
    setEvents((prev) => [
      ...prev,
      {
        id: `ev-${Date.now()}`,
        date: selectedDate,
        title: newTitle.trim(),
        time: newTime.trim() || 'All Day',
        category: newCategory,
        notes: newNotes.trim() || undefined,
      },
    ]);
    setNewTitle('');
    setNewNotes('');
  };

  const deleteEvent = (id: string) => {
    setEvents((prev) => prev.filter((e) => e.id !== id));
  };

  const setStickerForSelected = (stickerId: StickerId | '') => {
    setDayStickers((prev) => {
      const next = { ...prev };
      if (!stickerId) {
        delete next[selectedDate];
      } else {
        next[selectedDate] = stickerId;
      }
      return next;
    });
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
      {/* Main Monthly Grid */}
      <section className="lg:col-span-8 bg-white rounded-2xl border border-[#E8DFD3] p-5 sm:p-6 space-y-5">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <div className="text-xs text-[#73665E]">
              Tap any day to stamp a sticker or schedule a cozy plan
            </div>
            <h2 className="font-display text-2xl font-semibold text-[#2D2622] mt-0.5">
              {MONTH_NAMES[monthIdx]} {year}
            </h2>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={prevMonth}
              aria-label="Previous month"
              className="p-2 rounded-xl bg-[#FAF7F2] border border-[#E2D8C9] hover:bg-[#F0E8DC] transition-colors cursor-pointer"
            >
              <ChevronLeft className="w-4 h-4 text-[#2D2622]" />
            </button>
            <button
              type="button"
              onClick={() => {
                setYear(2026);
                setMonthIdx(11);
                setSelectedDate(TODAY_ISO);
              }}
              className="px-3 py-2 text-xs font-semibold rounded-xl bg-[#FAF7F2] border border-[#E2D8C9] text-[#2D2622] hover:bg-[#F0E8DC] transition-colors cursor-pointer"
            >
              Today
            </button>
            <button
              type="button"
              onClick={nextMonth}
              aria-label="Next month"
              className="p-2 rounded-xl bg-[#FAF7F2] border border-[#E2D8C9] hover:bg-[#F0E8DC] transition-colors cursor-pointer"
            >
              <ChevronRight className="w-4 h-4 text-[#2D2622]" />
            </button>
          </div>
        </div>

        {/* Weekday Header */}
        <div className="grid grid-cols-7 gap-2 text-center text-xs font-medium text-[#73665E]">
          {['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].map((d) => (
            <div key={d} className="py-1">
              {d}
            </div>
          ))}
        </div>

        {/* Calendar Grid */}
        <div className="grid grid-cols-7 gap-2">
          {calendarCells.map((iso, idx) => {
            if (!iso) {
              return <div key={`empty-${idx}`} className="min-h-[82px] rounded-xl bg-[#FAF7F2]/50" />;
            }
            const dayNum = Number(iso.split('-')[2]);
            const dayEvents = events.filter((e) => e.date === iso);
            const sticker = dayStickers[iso] as StickerId | undefined;
            const isSelected = iso === selectedDate;
            const isToday = iso === TODAY_ISO;

            return (
              <button
                key={iso}
                type="button"
                onClick={() => setSelectedDate(iso)}
                className={`min-h-[82px] p-2 rounded-xl border text-left flex flex-col justify-between transition-all cursor-pointer ${
                  isSelected
                    ? 'bg-[#FFF5F7] border-[#D95375] ring-1 ring-[#D95375]'
                    : 'bg-[#FAF7F2] border-[#ECE4D8] hover:border-[#D4C7B5]'
                }`}
              >
                <div className="flex items-start justify-between w-full">
                  <span
                    className={`text-xs font-mono tabular-nums font-semibold px-1.5 py-0.5 rounded-md ${
                      isToday ? 'bg-[#D95375] text-white' : 'text-[#2D2622]'
                    }`}
                  >
                    {dayNum}
                  </span>
                  {sticker && <CozySticker id={sticker} size={22} />}
                </div>

                <div className="space-y-1 w-full">
                  {dayEvents.slice(0, 2).map((ev) => (
                    <div
                      key={ev.id}
                      className="flex items-center gap-1 text-[11px] text-[#2D2622] truncate"
                    >
                      <span
                        className={`w-1.5 h-1.5 rounded-full shrink-0 ${CATEGORY_DOTS[ev.category]}`}
                      />
                      <span className="truncate">{ev.title}</span>
                    </div>
                  ))}
                  {dayEvents.length > 2 && (
                    <div className="text-[10px] text-[#73665E]">
                      +{dayEvents.length - 2} more
                    </div>
                  )}
                </div>
              </button>
            );
          })}
        </div>
      </section>

      {/* Right Sidebar: Selected Day Agenda + Sticker Stamp */}
      <aside className="lg:col-span-4 space-y-5">
        <div className="bg-white rounded-2xl border border-[#E8DFD3] p-5 space-y-4">
          <div className="flex items-center justify-between gap-2">
            <div>
              <div className="text-xs text-[#73665E]">Selected Date</div>
              <h3 className="font-display text-lg font-semibold text-[#2D2622] font-mono tabular-nums">
                {selectedDate}
              </h3>
            </div>
            {dayStickers[selectedDate] && (
              <CozySticker id={dayStickers[selectedDate] as StickerId} size={40} />
            )}
          </div>

          {/* Sticker Stamp Picker */}
          <div>
            <div className="flex items-center justify-between text-xs text-[#73665E] mb-2">
              <span>Stamp a sticker on this day</span>
              {dayStickers[selectedDate] && (
                <button
                  type="button"
                  onClick={() => setStickerForSelected('')}
                  className="text-[#C44465] hover:underline cursor-pointer"
                >
                  Clear
                </button>
              )}
            </div>
            <div className="grid grid-cols-6 gap-1.5 p-2 rounded-xl bg-[#FAF7F2] border border-[#ECE4D8]">
              {STICKER_LIST.map((s) => (
                <button
                  key={s.id}
                  type="button"
                  onClick={() => setStickerForSelected(s.id)}
                  title={s.label}
                  className={`p-1 rounded-lg flex items-center justify-center cursor-pointer transition-transform hover:scale-105 ${
                    dayStickers[selectedDate] === s.id
                      ? 'bg-[#FDF0F3] ring-1 ring-[#D95375]'
                      : ''
                  }`}
                >
                  <CozySticker id={s.id} size={26} />
                </button>
              ))}
            </div>
          </div>

          {/* Events List */}
          <div className="space-y-2.5">
            <div className="text-xs font-semibold text-[#2D2622]">
              Scheduled Plans ({selectedEvents.length})
            </div>
            {selectedEvents.length === 0 ? (
              <div className="p-3 rounded-xl bg-[#FAF7F2] text-xs text-[#73665E]">
                A quiet open day—add an event or creative session below.
              </div>
            ) : (
              <ul className="space-y-2">
                {selectedEvents.map((ev) => (
                  <li
                    key={ev.id}
                    className="p-3 rounded-xl bg-[#FAF7F2] border border-[#ECE4D8] flex items-start justify-between gap-2"
                  >
                    <div className="min-w-0">
                      <div className="flex items-center gap-1.5">
                        <span
                          className={`w-2 h-2 rounded-full shrink-0 ${CATEGORY_DOTS[ev.category]}`}
                        />
                        <span className="text-sm font-semibold text-[#2D2622] truncate">
                          {ev.title}
                        </span>
                      </div>
                      <div className="text-xs text-[#73665E] mt-0.5">
                        {ev.time} · {ev.category}
                      </div>
                      {ev.notes && (
                        <p className="text-xs text-[#5E524B] mt-1 leading-relaxed">{ev.notes}</p>
                      )}
                    </div>
                    <button
                      type="button"
                      onClick={() => deleteEvent(ev.id)}
                      aria-label="Delete event"
                      className="p-1 text-[#9C8E83] hover:text-[#C44465] cursor-pointer"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </li>
                ))}
              </ul>
            )}
          </div>

          {/* Add Event Form */}
          <form onSubmit={handleAddEvent} className="pt-2 border-t border-[#EFE8DC] space-y-2.5">
            <div className="text-xs font-semibold text-[#2D2622]">Add Cozy Plan</div>
            <input
              type="text"
              value={newTitle}
              onChange={(e) => setNewTitle(e.target.value)}
              placeholder="Event title (e.g., Watercolor café afternoon)"
              className="w-full px-3 py-2 text-sm bg-[#FAF7F2] border border-[#DED4C6] rounded-xl focus:outline-none focus:border-[#D95375]"
            />
            <div className="flex gap-2">
              <input
                type="text"
                value={newTime}
                onChange={(e) => setNewTime(e.target.value)}
                placeholder="03:00 PM"
                className="w-1/2 px-3 py-1.5 text-xs bg-[#FAF7F2] border border-[#DED4C6] rounded-xl"
              />
              <select
                value={newCategory}
                onChange={(e) => setNewCategory(e.target.value as CalendarEvent['category'])}
                className="w-1/2 px-2.5 py-1.5 text-xs bg-[#FAF7F2] border border-[#DED4C6] rounded-xl"
              >
                <option value="Cozy">Cozy</option>
                <option value="Hobby">Hobby</option>
                <option value="Business">Business</option>
                <option value="Goals">Goals</option>
                <option value="Wellness">Wellness</option>
              </select>
            </div>
            <input
              type="text"
              value={newNotes}
              onChange={(e) => setNewNotes(e.target.value)}
              placeholder="Optional note..."
              className="w-full px-3 py-1.5 text-xs bg-[#FAF7F2] border border-[#DED4C6] rounded-xl"
            />
            <button
              type="submit"
              className="w-full inline-flex items-center justify-center gap-1.5 px-4 py-2 text-xs font-semibold rounded-xl bg-[#D95375] text-white hover:bg-[#C44465] transition-colors cursor-pointer"
            >
              <Plus className="w-3.5 h-3.5" />
              Add to Calendar
            </button>
          </form>
        </div>
      </aside>
    </div>
  );
};
