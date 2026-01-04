import { useState, useEffect } from 'react';
import { X, ChevronDown } from 'lucide-react';
import { supabase } from '../lib/supabase';
import { formatDate, getDayOfCycle, getCyclePhase, getPhaseInfo } from '../lib/cycleUtils';
import type { DailyLog } from '../lib/types';

interface DayDetailProps {
  date: Date;
  onClose: () => void;
  userId: string;
  lastPeriodStart: Date | null;
  periodLength: number;
  cycleLength: number;
  onLogUpdate: () => void;
}

const MOODS = ['calm', 'energetic', 'creative', 'anxious', 'irritable', 'happy', 'sad', 'focused'];
const SYMPTOMS = ['cramps', 'headache', 'bloating', 'breast tenderness', 'fatigue', 'acne', 'back pain', 'nausea'];

export default function DayDetail({
  date,
  onClose,
  userId,
  lastPeriodStart,
  periodLength,
  cycleLength,
  onLogUpdate
}: DayDetailProps) {
  const [log, setLog] = useState<DailyLog>({
    log_date: formatDate(date),
    mood: [],
    energy_level: undefined,
    symptoms: [],
    notes: ''
  });
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [deeperInsightsExpanded, setDeeperInsightsExpanded] = useState(false);

  useEffect(() => {
    loadLog();
  }, [date, userId]);

  const loadLog = async () => {
    setLoading(true);
    try {
      const { data, error } = await supabase
        .from('daily_logs')
        .select('*')
        .eq('user_id', userId)
        .eq('log_date', formatDate(date))
        .maybeSingle();

      if (error) throw error;

      if (data) {
        setLog({
          log_date: data.log_date,
          mood: data.mood || [],
          energy_level: data.energy_level || undefined,
          symptoms: data.symptoms || [],
          notes: data.notes || ''
        });
      } else {
        setLog({
          log_date: formatDate(date),
          mood: [],
          energy_level: undefined,
          symptoms: [],
          notes: ''
        });
      }
    } catch (error) {
      console.error('Error loading log:', error);
    } finally {
      setLoading(false);
    }
  };

  const saveLog = async () => {
    setSaving(true);
    try {
      const { error } = await supabase
        .from('daily_logs')
        .upsert({
          user_id: userId,
          log_date: log.log_date,
          mood: log.mood && log.mood.length > 0 ? log.mood : null,
          energy_level: log.energy_level || null,
          symptoms: log.symptoms && log.symptoms.length > 0 ? log.symptoms : null,
          notes: log.notes || null
        });

      if (error) throw error;
      onLogUpdate();
    } catch (error) {
      console.error('Error saving log:', error);
    } finally {
      setSaving(false);
    }
  };

  const toggleMood = (mood: string) => {
    const moods = log.mood || [];
    if (moods.includes(mood)) {
      setLog({ ...log, mood: moods.filter(m => m !== mood) });
    } else {
      setLog({ ...log, mood: [...moods, mood] });
    }
  };

  const toggleSymptom = (symptom: string) => {
    const symptoms = log.symptoms || [];
    if (symptoms.includes(symptom)) {
      setLog({ ...log, symptoms: symptoms.filter(s => s !== symptom) });
    } else {
      setLog({ ...log, symptoms: [...symptoms, symptom] });
    }
  };

  const phaseInfo = lastPeriodStart
    ? getPhaseInfo(
        getCyclePhase(getDayOfCycle(lastPeriodStart, date, cycleLength), periodLength),
        getDayOfCycle(lastPeriodStart, date, cycleLength)
      )
    : null;

  const dateString = date.toLocaleDateString('en-US', {
    weekday: 'long',
    month: 'long',
    day: 'numeric'
  }).toLowerCase();

  return (
    <div className="fixed inset-0 bg-white z-50 overflow-y-auto">
      <div className="max-w-2xl mx-auto px-4 py-8">
        <div className="flex items-center justify-between mb-8">
          <h2 className="text-sm font-light tracking-wider">{dateString}</h2>
          <button
            onClick={onClose}
            className="p-2 hover:bg-neutral-50 transition-colors"
            aria-label="Close"
          >
            <X className="w-4 h-4" strokeWidth={1} />
          </button>
        </div>

        {phaseInfo && (
          <div className="mb-12 pb-8 border-b border-neutral-100">
            <div className="text-xs font-light tracking-wider text-neutral-400 mb-2">
              day {phaseInfo.dayInPhase} — {phaseInfo.description}
            </div>

            <div className="space-y-4 mt-6">
              <div>
                <h3 className="text-xs font-light tracking-wide text-neutral-500 mb-2">what's happening</h3>
                <p className="text-sm font-light leading-relaxed text-neutral-700">{phaseInfo.whatIsHappening}</p>
              </div>

              <div>
                <h3 className="text-xs font-light tracking-wide text-neutral-500 mb-2">what you might notice</h3>
                <p className="text-sm font-light leading-relaxed text-neutral-700">{phaseInfo.whatYouMightNotice}</p>
              </div>

              <div>
                <h3 className="text-xs font-light tracking-wide text-neutral-500 mb-2">nutrition support</h3>
                <p className="text-sm font-light leading-relaxed text-neutral-700">{phaseInfo.nutritionSupport}</p>
              </div>

              {phaseInfo.deeperInsights && (
                <div>
                  <button
                    onClick={() => setDeeperInsightsExpanded(!deeperInsightsExpanded)}
                    className="flex items-center justify-between w-full text-left group"
                  >
                    <h3 className="text-xs font-light tracking-wide text-neutral-500">deeper insights</h3>
                    <ChevronDown
                      className={`w-3 h-3 text-black transition-transform ${deeperInsightsExpanded ? 'rotate-180' : ''}`}
                      strokeWidth={1.5}
                    />
                  </button>
                  {deeperInsightsExpanded && (
                    <p className="text-sm font-light leading-relaxed text-neutral-700 mt-2">{phaseInfo.deeperInsights}</p>
                  )}
                </div>
              )}
            </div>
          </div>
        )}

        {loading ? (
          <div className="text-center text-sm text-neutral-400">loading...</div>
        ) : (
          <div className="space-y-8">
            <div>
              <label className="text-xs font-light tracking-wide text-neutral-500 mb-3 block">mood</label>
              <div className="flex flex-wrap gap-2">
                {MOODS.map((mood) => (
                  <button
                    key={mood}
                    onClick={() => toggleMood(mood)}
                    className={`
                      px-3 py-1.5 text-xs font-light border transition-colors
                      ${(log.mood || []).includes(mood)
                        ? 'bg-neutral-900 text-white border-neutral-900'
                        : 'bg-white text-neutral-600 border-neutral-200 hover:border-neutral-400'
                      }
                    `}
                  >
                    {mood}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <label className="text-xs font-light tracking-wide text-neutral-500 mb-3 block">
                energy level
              </label>
              <div className="flex gap-2">
                {[1, 2, 3, 4, 5].map((level) => (
                  <button
                    key={level}
                    onClick={() => setLog({ ...log, energy_level: level })}
                    className={`
                      w-12 h-12 text-xs font-light border transition-colors
                      ${log.energy_level === level
                        ? 'bg-neutral-900 text-white border-neutral-900'
                        : 'bg-white text-neutral-600 border-neutral-200 hover:border-neutral-400'
                      }
                    `}
                  >
                    {level}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <label className="text-xs font-light tracking-wide text-neutral-500 mb-3 block">symptoms</label>
              <div className="flex flex-wrap gap-2">
                {SYMPTOMS.map((symptom) => (
                  <button
                    key={symptom}
                    onClick={() => toggleSymptom(symptom)}
                    className={`
                      px-3 py-1.5 text-xs font-light border transition-colors
                      ${(log.symptoms || []).includes(symptom)
                        ? 'bg-neutral-900 text-white border-neutral-900'
                        : 'bg-white text-neutral-600 border-neutral-200 hover:border-neutral-400'
                      }
                    `}
                  >
                    {symptom}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <label className="text-xs font-light tracking-wide text-neutral-500 mb-3 block">notes</label>
              <textarea
                value={log.notes}
                onChange={(e) => setLog({ ...log, notes: e.target.value })}
                className="w-full px-4 py-3 border border-neutral-200 bg-white text-sm font-light focus:outline-none focus:border-neutral-400 transition-colors resize-none"
                rows={4}
                placeholder="how are you feeling today?"
              />
            </div>

            <button
              onClick={saveLog}
              disabled={saving}
              className="w-full py-3 bg-neutral-900 text-white text-sm font-light tracking-wide hover:bg-neutral-800 transition-colors disabled:opacity-50"
            >
              {saving ? 'saving...' : 'save'}
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
