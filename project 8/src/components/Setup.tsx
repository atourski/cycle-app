import { useState } from 'react';
import { supabase } from '../lib/supabase';
import { formatDate } from '../lib/cycleUtils';

interface SetupProps {
  userId: string;
  initialPeriodStart?: string;
  onComplete: () => void;
}

export default function Setup({ userId, initialPeriodStart = '', onComplete }: SetupProps) {
  const [periodStart, setPeriodStart] = useState(initialPeriodStart);
  const [cycleLength, setCycleLength] = useState(28);
  const [periodLength, setPeriodLength] = useState(5);
  const [saving, setSaving] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);

    try {
      await supabase.from('user_settings').upsert({
        user_id: userId,
        average_cycle_length: cycleLength,
        average_period_length: periodLength
      });

      const periodStartDate = new Date(periodStart);
      const periodEndDate = new Date(periodStartDate);
      periodEndDate.setDate(periodStartDate.getDate() + periodLength - 1);

      await supabase.from('cycles').insert({
        user_id: userId,
        period_start_date: periodStart,
        period_end_date: formatDate(periodEndDate),
        cycle_end_date: null
      });

      onComplete();
    } catch (error) {
      console.error('Error saving settings:', error);
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-white px-4">
      <div className="w-full max-w-md">
        <h1 className="text-2xl font-light text-center mb-2 tracking-wide">welcome</h1>
        <p className="text-sm font-light text-neutral-500 text-center mb-12">
          let's get started with a few details
        </p>

        <form onSubmit={handleSubmit} className="space-y-6">
          <div>
            <label className="text-xs font-light tracking-wide text-neutral-500 mb-2 block">
              when did your last period start?
            </label>
            <input
              type="date"
              value={periodStart}
              onChange={(e) => setPeriodStart(e.target.value)}
              max={formatDate(new Date())}
              className="w-full px-4 py-3 border border-neutral-200 bg-white text-sm font-light focus:outline-none focus:border-neutral-400 transition-colors"
              required
            />
          </div>

          <div>
            <label className="text-xs font-light tracking-wide text-neutral-500 mb-2 block">
              average cycle length (days)
            </label>
            <input
              type="number"
              value={cycleLength}
              onChange={(e) => setCycleLength(parseInt(e.target.value))}
              min="21"
              max="35"
              className="w-full px-4 py-3 border border-neutral-200 bg-white text-sm font-light focus:outline-none focus:border-neutral-400 transition-colors"
              required
            />
            <p className="text-xs text-neutral-400 mt-1">typically between 21-35 days</p>
          </div>

          <div>
            <label className="text-xs font-light tracking-wide text-neutral-500 mb-2 block">
              average period length (days)
            </label>
            <input
              type="number"
              value={periodLength}
              onChange={(e) => setPeriodLength(parseInt(e.target.value))}
              min="3"
              max="7"
              className="w-full px-4 py-3 border border-neutral-200 bg-white text-sm font-light focus:outline-none focus:border-neutral-400 transition-colors"
              required
            />
            <p className="text-xs text-neutral-400 mt-1">typically between 3-7 days</p>
          </div>

          <button
            type="submit"
            disabled={saving}
            className="w-full py-3 bg-neutral-900 text-white text-sm font-light tracking-wide hover:bg-neutral-800 transition-colors disabled:opacity-50"
          >
            {saving ? 'saving...' : 'continue'}
          </button>
        </form>
      </div>
    </div>
  );
}
