export interface Database {
  public: {
    Tables: {
      cycles: {
        Row: {
          id: string;
          user_id: string;
          period_start_date: string;
          period_end_date: string | null;
          cycle_end_date: string | null;
          notes: string | null;
          created_at: string;
          updated_at: string;
        };
        Insert: {
          id?: string;
          user_id: string;
          period_start_date: string;
          period_end_date?: string | null;
          cycle_end_date?: string | null;
          notes?: string | null;
          created_at?: string;
          updated_at?: string;
        };
        Update: {
          id?: string;
          user_id?: string;
          period_start_date?: string;
          period_end_date?: string | null;
          cycle_end_date?: string | null;
          notes?: string | null;
          created_at?: string;
          updated_at?: string;
        };
      };
      daily_logs: {
        Row: {
          id: string;
          user_id: string;
          log_date: string;
          mood: string[] | null;
          energy_level: number | null;
          symptoms: string[] | null;
          notes: string | null;
          created_at: string;
          updated_at: string;
        };
        Insert: {
          id?: string;
          user_id: string;
          log_date: string;
          mood?: string[] | null;
          energy_level?: number | null;
          symptoms?: string[] | null;
          notes?: string | null;
          created_at?: string;
          updated_at?: string;
        };
        Update: {
          id?: string;
          user_id?: string;
          log_date?: string;
          mood?: string[] | null;
          energy_level?: number | null;
          symptoms?: string[] | null;
          notes?: string | null;
          created_at?: string;
          updated_at?: string;
        };
      };
      user_settings: {
        Row: {
          user_id: string;
          average_cycle_length: number;
          average_period_length: number;
          created_at: string;
          updated_at: string;
        };
        Insert: {
          user_id: string;
          average_cycle_length?: number;
          average_period_length?: number;
          created_at?: string;
          updated_at?: string;
        };
        Update: {
          user_id?: string;
          average_cycle_length?: number;
          average_period_length?: number;
          created_at?: string;
          updated_at?: string;
        };
      };
    };
  };
}

export type CyclePhase = 'menstrual' | 'follicular' | 'ovulatory' | 'luteal';

export interface PhaseInfo {
  phase: CyclePhase;
  dayInPhase: number;
  description: string;
  whatIsHappening: string;
  whatYouMightNotice: string;
  nutritionSupport: string;
  deeperInsights?: string;
  color: string;
}

export interface DailyLog {
  id?: string;
  log_date: string;
  mood?: string[];
  energy_level?: number;
  symptoms?: string[];
  notes?: string;
}
