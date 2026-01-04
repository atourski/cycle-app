import { Plus, Menu } from 'lucide-react';

interface HeaderProps {
  onNewPeriod: () => void;
  onEditCycle: () => void;
  onSettings: () => void;
}

export default function Header({ onNewPeriod, onEditCycle, onSettings }: HeaderProps) {
  return (
    <header className="border-b border-neutral-100">
      <div className="max-w-2xl mx-auto px-4 py-4 flex items-center justify-between">
        <h1 className="text-lg font-light tracking-wider">flo</h1>

        <div className="flex items-center gap-2">
          <button
            onClick={onNewPeriod}
            className="flex items-center gap-1.5 px-3 py-1.5 text-xs font-light border border-neutral-200 hover:border-neutral-400 transition-colors"
            aria-label="Start new period"
          >
            <Plus className="w-3 h-3" strokeWidth={1} />
            <span>period</span>
          </button>

          <button
            onClick={onSettings}
            className="p-2 hover:bg-neutral-50 transition-colors"
            aria-label="Menu"
          >
            <Menu className="w-4 h-4" strokeWidth={1} />
          </button>
        </div>
      </div>
    </header>
  );
}
