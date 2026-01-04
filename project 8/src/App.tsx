import { useState, useEffect } from 'react';
import { supabase } from './lib/supabase';
import { parseDate } from './lib/cycleUtils';
import Auth from './components/Auth';
import Setup from './components/Setup';
import Onboarding from './components/Onboarding';
import Header from './components/Header';
import Calendar from './components/Calendar';
import DayDetail from './components/DayDetail';
import NewPeriodModal from './components/NewPeriodModal';
import EditCycleModal from './components/EditCycleModal';
import Settings from './components/Settings';
import type { User } from '@supabase/supabase-js';

function App() {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);
  const [needsSetup, setNeedsSetup] = useState(false);
  const [showOnboarding, setShowOnboarding] = useState(false);
  const [initialPeriodDate, setInitialPeriodDate] = useState<string>('');
  const [currentMonth, setCurrentMonth] = useState(new Date());
  const [selectedDate, setSelectedDate] = useState<Date | null>(null);
  const [showNewPeriodModal, setShowNewPeriodModal] = useState(false);
  const [showEditCycleModal, setShowEditCycleModal] = useState(false);
  const [showSettings, setShowSettings] = useState(false);

  const [lastPeriodStart, setLastPeriodStart] = useState<Date | null>(null);
  const [cycleLength, setCycleLength] = useState(28);
  const [periodLength, setPeriodLength] = useState(5);
  const [dailyLogs, setDailyLogs] = useState(new Map());
  const [allCycles, setAllCycles] = useState<any[]>([]);

  useEffect(() => {
    supabase.auth.getSession().then(({ data: { session } }) => {
      setUser(session?.user ?? null);
      setLoading(false);
    });

    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange((_event, session) => {
      setUser(session?.user ?? null);
    });

    return () => subscription.unsubscribe();
  }, []);

  useEffect(() => {
    if (user) {
      checkSetup();
      loadUserData();
    }
  }, [user]);

  const checkSetup = async () => {
    if (!user) return;

    try {
      const { data: settings } = await supabase
        .from('user_settings')
        .select('*')
        .eq('user_id', user.id)
        .maybeSingle();

      const { data: cycles } = await supabase
        .from('cycles')
        .select('*')
        .eq('user_id', user.id)
        .order('period_start_date', { ascending: false })
        .limit(1);

      const needsSetupValue = !settings || !cycles || cycles.length === 0;

      if (needsSetupValue) {
        setShowOnboarding(true);
      }
      setNeedsSetup(needsSetupValue);
    } catch (error) {
      console.error('Error checking setup:', error);
    }
  };

  const loadUserData = async () => {
    if (!user) return;

    try {
      const { data: settings } = await supabase
        .from('user_settings')
        .select('*')
        .eq('user_id', user.id)
        .maybeSingle();

      if (settings) {
        setCycleLength(settings.average_cycle_length);
        setPeriodLength(settings.average_period_length);
      }

      const { data: cycles } = await supabase
        .from('cycles')
        .select('*')
        .eq('user_id', user.id)
        .order('period_start_date', { ascending: false });

      if (cycles && cycles.length > 0) {
        setLastPeriodStart(parseDate(cycles[0].period_start_date));
        setAllCycles(cycles);
      }

      const { data: logs } = await supabase
        .from('daily_logs')
        .select('*')
        .eq('user_id', user.id);

      if (logs) {
        const logsMap = new Map();
        logs.forEach(log => {
          logsMap.set(log.log_date, log);
        });
        setDailyLogs(logsMap);
      }
    } catch (error) {
      console.error('Error loading user data:', error);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-white">
        <div className="text-sm font-light text-neutral-400">loading...</div>
      </div>
    );
  }

  if (!user) {
    return <Auth />;
  }

  if (showOnboarding && needsSetup) {
    return <Onboarding onComplete={(periodDate) => {
      setInitialPeriodDate(periodDate);
      setShowOnboarding(false);
    }} />;
  }

  if (needsSetup) {
    return <Setup
      userId={user.id}
      initialPeriodStart={initialPeriodDate}
      onComplete={() => {
        setNeedsSetup(false);
        setShowOnboarding(false);
        setInitialPeriodDate('');
        loadUserData();
      }}
    />;
  }

  if (showSettings) {
    return <Settings
      userId={user.id}
      onClose={() => {
        setShowSettings(false);
        loadUserData();
      }}
    />;
  }

  return (
    <div className="min-h-screen bg-white">
      <Header
        onNewPeriod={() => setShowNewPeriodModal(true)}
        onEditCycle={() => setShowEditCycleModal(true)}
        onSettings={() => setShowSettings(true)}
      />

      <main className="py-8 px-4">
        <Calendar
          currentMonth={currentMonth}
          onMonthChange={setCurrentMonth}
          onDateSelect={setSelectedDate}
          selectedDate={selectedDate}
          lastPeriodStart={lastPeriodStart}
          periodLength={periodLength}
          cycleLength={cycleLength}
          dailyLogs={dailyLogs}
          allCycles={allCycles}
        />
      </main>

      {selectedDate && (
        <DayDetail
          date={selectedDate}
          onClose={() => setSelectedDate(null)}
          userId={user.id}
          lastPeriodStart={lastPeriodStart}
          periodLength={periodLength}
          cycleLength={cycleLength}
          onLogUpdate={loadUserData}
        />
      )}

      {showNewPeriodModal && (
        <NewPeriodModal
          userId={user.id}
          onClose={() => setShowNewPeriodModal(false)}
          onSuccess={loadUserData}
          periodLength={periodLength}
        />
      )}

      {showEditCycleModal && (
        <EditCycleModal
          userId={user.id}
          onClose={() => setShowEditCycleModal(false)}
          onSuccess={loadUserData}
          lastPeriodStart={lastPeriodStart}
          periodLength={periodLength}
        />
      )}
    </div>
  );
}

export default App;
