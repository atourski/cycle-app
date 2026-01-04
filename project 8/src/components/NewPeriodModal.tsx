import { useState } from 'react';
import { X } from 'lucide-react';
import { supabase } from '../lib/supabase';
import { formatDate } from '../lib/cycleUtils';

interface NewPeriodModalProps {
  userId: string;
  onClose: () => void;
  onSuccess: () => void;
  periodLength: number;
}

export default function NewPeriodModal({ userId, onClose, onSuccess, periodLength }: NewPeriodModalProps) {
  const [startDate, setStartDate] = useState(formatDate(new Date()));
  const [saving, setSaving] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);

    try {
      const periodStartDate = new Date(startDate);
      const periodEndDate = new Date(periodStartDate);
      periodEndDate.setDate(periodStartDate.getDate() + periodLength - 1);

      const { error } = await supabase.from('cycles').insert({
        user_id: userId,
        period_start_date: startDate,
        period_end_date: formatDate(periodEndDate),
        cycle_end_date: null
      });

      if (error) throw error;
      onSuccess();
      onClose();
    } catch (error) {
      console.error('Error starting new period:', error);
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="fixed inset-0 bg-black/20 flex items-center justify-center z-50 px-4">
      <div className="bg-white w-full max-w-md p-6">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-sm font-light tracking-wider">start new period</h2>
          <button
            onClick={onClose}
            className="p-2 hover:bg-neutral-50 transition-colors"
            aria-label="Close"
          >
            <X className="w-4 h-4" strokeWidth={1} />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="text-xs font-light tracking-wide text-neutral-500 mb-2 block">
              start date
            </label>
            <input
              type="date"
              value={startDate}
              onChange={(e) => setStartDate(e.target.value)}
              max={formatDate(new Date())}
              className="w-full px-4 py-3 border border-neutral-200 bg-white text-sm font-light focus:outline-none focus:border-neutral-400 transition-colors"
              required
            />
          </div>

          <button
            type="submit"
            disabled={saving}
            className="w-full py-3 bg-neutral-900 text-white text-sm font-light tracking-wide hover:bg-neutral-800 transition-colors disabled:opacity-50"
          >
            {saving ? 'saving...' : 'save'}
          </button>
        </form>
      </div>
    </div>
  );
}
