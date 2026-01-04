import { useState, useEffect } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { formatDate, parseDate } from '../lib/cycleUtils';

interface CalendarProps {
  currentMonth: Date;
  onMonthChange: (month: Date) => void;
  onDateSelect: (date: Date) => void;
  selectedDate: Date | null;
  lastPeriodStart: Date | null;
  periodLength: number;
  cycleLength: number;
  dailyLogs: Map<string, any>;
  allCycles: any[];
}

export default function Calendar({
  currentMonth,
  onMonthChange,
  onDateSelect,
  selectedDate,
  lastPeriodStart,
  periodLength,
  cycleLength,
  dailyLogs,
  allCycles
}: CalendarProps) {
  const [days, setDays] = useState<Date[]>([]);

  useEffect(() => {
    const year = currentMonth.getFullYear();
    const month = currentMonth.getMonth();

    const firstDay = new Date(year, month, 1);
    const lastDay = new Date(year, month + 1, 0);

    const startDay = firstDay.getDay();
    const daysInMonth = lastDay.getDate();

    const calendarDays: Date[] = [];

    for (let i = 0; i < startDay; i++) {
      const prevDate = new Date(year, month, -startDay + i + 1);
      calendarDays.push(prevDate);
    }

    for (let i = 1; i <= daysInMonth; i++) {
      calendarDays.push(new Date(year, month, i));
    }

    const remainingDays = 42 - calendarDays.length;
    for (let i = 1; i <= remainingDays; i++) {
      calendarDays.push(new Date(year, month + 1, i));
    }

    setDays(calendarDays);
  }, [currentMonth]);

  const isCurrentMonth = (date: Date) => {
    return date.getMonth() === currentMonth.getMonth();
  };

  const isToday = (date: Date) => {
    const today = new Date();
    return date.toDateString() === today.toDateString();
  };

  const isSelected = (date: Date) => {
    return selectedDate && date.toDateString() === selectedDate.toDateString();
  };

  const previousMonth = () => {
    onMonthChange(new Date(currentMonth.getFullYear(), currentMonth.getMonth() - 1, 1));
  };

  const nextMonth = () => {
    onMonthChange(new Date(currentMonth.getFullYear(), currentMonth.getMonth() + 1, 1));
  };

  const monthYear = currentMonth.toLocaleDateString('en-US', {
    month: 'long',
    year: 'numeric'
  }).toLowerCase();

  const isPeriod = (date: Date): boolean => {
    if (!allCycles || allCycles.length === 0) return false;

    const dateStr = formatDate(date);

    for (const cycle of allCycles) {
      const periodStart = parseDate(cycle.period_start_date);
      const periodEnd = new Date(periodStart);

      const actualPeriodLength = cycle.period_end_date
        ? Math.floor((parseDate(cycle.period_end_date).getTime() - periodStart.getTime()) / (1000 * 60 * 60 * 24)) + 1
        : periodLength;

      periodEnd.setDate(periodStart.getDate() + actualPeriodLength - 1);

      if (date >= periodStart && date <= periodEnd) {
        return true;
      }
    }

    return false;
  };

  const hasLog = (date: Date): boolean => {
    return dailyLogs.has(formatDate(date));
  };

  return (
    <div className="w-full max-w-2xl mx-auto">
      <div className="flex items-center justify-between mb-8">
        <button
          onClick={previousMonth}
          className="p-2 hover:bg-neutral-50 transition-colors"
          aria-label="Previous month"
        >
          <ChevronLeft className="w-4 h-4" strokeWidth={1} />
        </button>

        <h2 className="text-sm font-light tracking-wider">{monthYear}</h2>

        <button
          onClick={nextMonth}
          className="p-2 hover:bg-neutral-50 transition-colors"
          aria-label="Next month"
        >
          <ChevronRight className="w-4 h-4" strokeWidth={1} />
        </button>
      </div>

      <div className="grid grid-cols-7 gap-px bg-neutral-100">
        {['sun', 'mon', 'tue', 'wed', 'thu', 'fri', 'sat'].map((day) => (
          <div
            key={day}
            className="bg-white p-2 text-center text-xs font-light text-neutral-400 tracking-wider"
          >
            {day}
          </div>
        ))}

        {days.map((date, index) => {
          const period = isPeriod(date);
          const logged = hasLog(date);
          const current = isCurrentMonth(date);
          const today = isToday(date);
          const selected = isSelected(date);

          return (
            <button
              key={index}
              onClick={() => onDateSelect(date)}
              className={`
                bg-white p-3 text-center relative group transition-all
                ${!current ? 'text-neutral-300' : 'text-neutral-900'}
                ${today ? 'ring-1 ring-neutral-900 ring-inset' : ''}
                ${selected ? 'bg-neutral-50' : 'hover:bg-neutral-50'}
              `}
            >
              <span className="text-xs font-light">{date.getDate()}</span>

              {period && current && (
                <div className="absolute bottom-1 left-1/2 transform -translate-x-1/2 w-1 h-1 bg-[#A67B5B] rounded-full" />
              )}

              {logged && !period && current && (
                <div className="absolute bottom-1 left-1/2 transform -translate-x-1/2 w-1 h-1 bg-neutral-400 rounded-full" />
              )}
            </button>
          );
        })}
      </div>
    </div>
  );
}
