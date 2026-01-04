import { useState } from 'react';
import { X } from 'lucide-react';
import { supabase } from '../lib/supabase';
import { formatDate } from '../lib/cycleUtils';

interface EditCycleModalProps {
  userId: string;
  onClose: () => void;
  onSuccess: () => void;
  lastPeriodStart: Date | null;
  periodLength: number;
}

export default function EditCycleModal({
  userId,
  onClose,
  onSuccess,
  lastPeriodStart,
  periodLength
}: EditCycleModalProps) {
  const [selectedDate, setSelectedDate] = useState(
    lastPeriodStart ? formatDate(lastPeriodStart) : formatDate(new Date())
  );
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState('');

  const handleUpdate = async () => {
    setSaving(true);
    setError('');

    try {
      const newPeriodStart = new Date(selectedDate + 'T00:00:00');
      const newPeriodEnd = new Date(newPeriodStart);
      newPeriodEnd.setDate(newPeriodStart.getDate() + periodLength - 1);

      const { error: updateError } = await supabase
        .from('cycles')
        .update({
          period_start_date: formatDate(newPeriodStart),
          period_end_date: formatDate(newPeriodEnd),
          updated_at: new Date().toISOString()
        })
        .eq('user_id', userId)
        .order('period_start_date', { ascending: false })
        .limit(1);

      if (updateError) throw updateError;

      onSuccess();
      onClose();
    } catch (err) {
      console.error('Error updating cycle:', err);
      setError('Failed to update period start date. Please try again.');
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="fixed inset-0 bg-black/20 flex items-center justify-center z-50 p-4">
      <div className="bg-white max-w-sm w-full border border-neutral-200 relative">
        <button
          onClick={onClose}
          className="absolute top-4 right-4 p-1 hover:bg-neutral-50 transition-colors"
          aria-label="Close"
        >
          <X className="w-4 h-4" strokeWidth={1} />
        </button>

        <div className="p-6">
          <h2 className="text-base font-light mb-6">Edit Cycle</h2>

          <div className="space-y-6">
            <div>
              <label className="block text-sm font-light text-neutral-700 mb-3">
                When did your last period start?
              </label>
              <input
                type="date"
                value={selectedDate}
                onChange={(e) => {
                  setSelectedDate(e.target.value);
                  setError('');
                }}
                max={formatDate(new Date())}
                className="w-full px-3 py-2 border border-neutral-200 text-sm font-light focus:outline-none focus:border-neutral-400"
              />
            </div>

            {error && (
              <p className="text-xs font-light text-red-600">{error}</p>
            )}

            <button
              onClick={handleUpdate}
              disabled={saving}
              className="w-full py-2 text-sm font-light border border-neutral-200 hover:border-neutral-400 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {saving ? 'Updating...' : 'Update'}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
