import { useState } from 'react';

interface OnboardingProps {
  onComplete: (periodStartDate: string) => void;
}

export default function Onboarding({ onComplete }: OnboardingProps) {
  const [currentScreen, setCurrentScreen] = useState(1);
  const [periodStartDate, setPeriodStartDate] = useState('');

  const handleContinue = () => {
    if (currentScreen < 3) {
      setCurrentScreen(currentScreen + 1);
    }
  };

  const handleGetStarted = () => {
    if (periodStartDate) {
      onComplete(periodStartDate);
    }
  };

  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-white px-4">
      <div className="w-full max-w-md flex flex-col items-center">
        {currentScreen === 1 && (
          <div className="text-center space-y-6 animate-fadeIn">
            <h1 className="text-3xl font-light tracking-wide leading-tight">
              track your cycle.<br />understand your body.
            </h1>
            <p className="text-sm font-light text-neutral-500 max-w-sm mx-auto">
              A minimal cycle tracker based on the science of your hormones.
            </p>
          </div>
        )}

        {currentScreen === 2 && (
          <div className="text-center space-y-6 animate-fadeIn">
            <h1 className="text-3xl font-light tracking-wide leading-tight">
              your cycle has<br />four phases
            </h1>
            <p className="text-sm font-light text-neutral-500 max-w-sm mx-auto">
              Each phase affects your energy, mood, and focus. We'll show you what's happening in your body throughout the month.
            </p>
          </div>
        )}

        {currentScreen === 3 && (
          <div className="text-center space-y-8 w-full animate-fadeIn">
            <h1 className="text-3xl font-light tracking-wide leading-tight">
              when did your last<br />period start?
            </h1>
            <div className="w-full max-w-sm mx-auto">
              <input
                type="date"
                value={periodStartDate}
                onChange={(e) => setPeriodStartDate(e.target.value)}
                max={new Date().toISOString().split('T')[0]}
                className="w-full px-4 py-3 border border-neutral-200 bg-white text-sm font-light focus:outline-none focus:border-neutral-400 transition-colors text-center"
                required
              />
            </div>
            <p className="text-xs font-light text-neutral-500 max-w-sm mx-auto">
              Your data stays on your device. We never collect, sell, or share your personal information.
            </p>
          </div>
        )}

        <div className="mt-12 w-full max-w-sm mx-auto">
          {currentScreen < 3 ? (
            <button
              onClick={handleContinue}
              className="w-full py-3 bg-neutral-900 text-white text-sm font-light tracking-wide hover:bg-neutral-800 transition-colors"
            >
              continue
            </button>
          ) : (
            <button
              onClick={handleGetStarted}
              disabled={!periodStartDate}
              className="w-full py-3 bg-neutral-900 text-white text-sm font-light tracking-wide hover:bg-neutral-800 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
            >
              get started
            </button>
          )}
        </div>

        <div className="flex gap-2 mt-8">
          {[1, 2, 3].map((screen) => (
            <div
              key={screen}
              className={`w-2 h-2 rounded-full transition-colors ${
                screen === currentScreen ? 'bg-neutral-900' : 'bg-neutral-200'
              }`}
            />
          ))}
        </div>
      </div>
    </div>
  );
}
