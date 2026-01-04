import { useState, useEffect } from 'react';
import { X } from 'lucide-react';
import { supabase } from '../lib/supabase';
import { formatDate, parseDate } from '../lib/cycleUtils';

interface SettingsProps {
  userId: string;
  onClose: () => void;
}

export default function Settings({ userId, onClose }: SettingsProps) {
  const handleSignOut = async () => {
    await supabase.auth.signOut();
  };
  const [cycleLength, setCycleLength] = useState(28);
  const [periodLength, setPeriodLength] = useState(5);
  const [lastPeriodStart, setLastPeriodStart] = useState('');
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    loadSettings();
  }, []);

  const loadSettings = async () => {
    try {
      const { data } = await supabase
        .from('user_settings')
        .select('*')
        .eq('user_id', userId)
        .maybeSingle();

      if (data) {
        setCycleLength(data.average_cycle_length);
        setPeriodLength(data.average_period_length);
      }

      const { data: cycles } = await supabase
        .from('cycles')
        .select('*')
        .eq('user_id', userId)
        .order('period_start_date', { ascending: false })
        .limit(1);

      if (cycles && cycles.length > 0) {
        setLastPeriodStart(cycles[0].period_start_date);
      }
    } catch (error) {
      console.error('Error loading settings:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleSaveSettings = async () => {
    setSaving(true);
    try {
      const { data: existing } = await supabase
        .from('user_settings')
        .select('*')
        .eq('user_id', userId)
        .maybeSingle();

      if (existing) {
        await supabase
          .from('user_settings')
          .update({
            average_cycle_length: cycleLength,
            average_period_length: periodLength,
          })
          .eq('user_id', userId);
      } else {
        await supabase.from('user_settings').insert({
          user_id: userId,
          average_cycle_length: cycleLength,
          average_period_length: periodLength,
        });
      }
    } catch (error) {
      console.error('Error saving settings:', error);
    } finally {
      setSaving(false);
    }
  };

  const handleCycleLengthChange = (value: number) => {
    if (value >= 21 && value <= 35) {
      setCycleLength(value);
    }
  };

  const handlePeriodLengthChange = (value: number) => {
    if (value >= 3 && value <= 10) {
      setPeriodLength(value);
    }
  };

  const handlePeriodStartChange = async (newDate: string) => {
    setLastPeriodStart(newDate);
    setSaving(true);

    try {
      const newPeriodStartDate = new Date(newDate + 'T00:00:00');
      const newPeriodEnd = new Date(newPeriodStartDate);
      newPeriodEnd.setDate(newPeriodStartDate.getDate() + periodLength - 1);

      await supabase
        .from('cycles')
        .update({
          period_start_date: formatDate(newPeriodStartDate),
          period_end_date: formatDate(newPeriodEnd),
          updated_at: new Date().toISOString()
        })
        .eq('user_id', userId)
        .order('period_start_date', { ascending: false })
        .limit(1);
    } catch (error) {
      console.error('Error updating period start:', error);
    } finally {
      setSaving(false);
    }
  };

  useEffect(() => {
    if (!loading) {
      handleSaveSettings();
    }
  }, [cycleLength, periodLength]);

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-white">
        <div className="text-sm font-light text-neutral-400">loading...</div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-white">
      <div className="max-w-2xl mx-auto px-6 py-8">
        <div className="flex items-center justify-between mb-12">
          <h1 className="text-2xl font-light tracking-wide">settings</h1>
          <button
            onClick={onClose}
            className="p-2 hover:bg-neutral-50 transition-colors"
            aria-label="Close settings"
          >
            <X className="w-5 h-5" strokeWidth={1} />
          </button>
        </div>

        <div className="space-y-12">
          <section>
            <h2 className="text-xs uppercase tracking-wider text-neutral-400 mb-4">cycle</h2>
            <div className="space-y-6">
              <div>
                <label htmlFor="period-start" className="block text-sm font-light text-neutral-700 mb-3">
                  When did your last period start?
                </label>
                <input
                  id="period-start"
                  type="date"
                  value={lastPeriodStart}
                  onChange={(e) => handlePeriodStartChange(e.target.value)}
                  max={formatDate(new Date())}
                  className="w-full px-3 py-2 border border-neutral-200 bg-white text-sm font-light focus:outline-none focus:border-neutral-400 transition-colors"
                />
              </div>

              <div className="flex items-center justify-between">
                <label htmlFor="cycle-length" className="text-sm font-light text-neutral-900">
                  Average cycle length
                </label>
                <div className="flex items-center gap-3">
                  <input
                    id="cycle-length"
                    type="number"
                    min="21"
                    max="35"
                    value={cycleLength}
                    onChange={(e) => handleCycleLengthChange(parseInt(e.target.value))}
                    className="w-16 px-3 py-2 border border-neutral-200 bg-white text-sm font-light text-center focus:outline-none focus:border-neutral-400 transition-colors"
                  />
                  <span className="text-sm font-light text-neutral-500">days</span>
                </div>
              </div>

              <div className="flex items-center justify-between">
                <label htmlFor="period-length" className="text-sm font-light text-neutral-900">
                  Average period length
                </label>
                <div className="flex items-center gap-3">
                  <input
                    id="period-length"
                    type="number"
                    min="3"
                    max="10"
                    value={periodLength}
                    onChange={(e) => handlePeriodLengthChange(parseInt(e.target.value))}
                    className="w-16 px-3 py-2 border border-neutral-200 bg-white text-sm font-light text-center focus:outline-none focus:border-neutral-400 transition-colors"
                  />
                  <span className="text-sm font-light text-neutral-500">days</span>
                </div>
              </div>

              {saving && (
                <p className="text-xs text-neutral-400 text-right">saving...</p>
              )}
            </div>
          </section>

          <section>
            <h2 className="text-xs uppercase tracking-wider text-neutral-400 mb-4">account</h2>
            <button
              onClick={handleSignOut}
              className="text-sm font-light text-neutral-900 hover:text-neutral-600 transition-colors"
            >
              sign out
            </button>
          </section>

          <section>
            <h2 className="text-xs uppercase tracking-wider text-neutral-400 mb-4">about</h2>
            <p className="text-sm font-light leading-relaxed text-neutral-900">
              flo is a minimal cycle tracker based on the science of the menstrual cycle and infradian rhythm. Track your cycle to understand how hormones affect your energy, mood, and body throughout the month.
            </p>
          </section>

          <section>
            <h2 className="text-xs uppercase tracking-wider text-neutral-400 mb-4">privacy</h2>
            <p className="text-sm font-light leading-relaxed text-neutral-900">
              Your data stays on your device. We never collect, sell, or share your personal information. Track your cycle with complete privacy.
            </p>
          </section>

          <section>
            <h2 className="text-xs uppercase tracking-wider text-neutral-400 mb-4">app version</h2>
            <p className="text-sm font-light text-neutral-900">version 1.0</p>
          </section>
        </div>
      </div>
    </div>
  );
}
