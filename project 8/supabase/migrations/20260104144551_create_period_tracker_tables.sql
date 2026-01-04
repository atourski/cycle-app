/*
  # Period and Hormonal Tracker Schema

  ## Overview
  This migration creates the database structure for a minimalist period and hormonal cycle tracker
  based on "In the FLO" principles by Alisa Vitti.

  ## New Tables
  
  ### `cycles`
  Stores each menstrual cycle with start and end dates
  - `id` (uuid, primary key) - Unique cycle identifier
  - `user_id` (uuid, foreign key) - References auth.users
  - `period_start_date` (date) - First day of menstruation
  - `period_end_date` (date, nullable) - Last day of menstruation
  - `cycle_end_date` (date, nullable) - Last day before next period starts
  - `notes` (text, nullable) - Optional cycle notes
  - `created_at` (timestamptz) - Record creation timestamp
  - `updated_at` (timestamptz) - Record update timestamp

  ### `daily_logs`
  Tracks daily moods, energy levels, and symptoms
  - `id` (uuid, primary key) - Unique log identifier
  - `user_id` (uuid, foreign key) - References auth.users
  - `log_date` (date) - Date of the log entry
  - `mood` (text, nullable) - User's mood (calm, energetic, irritable, anxious, happy, etc.)
  - `energy_level` (integer, nullable) - Energy level 1-5 scale
  - `symptoms` (text[], nullable) - Array of symptoms
  - `notes` (text, nullable) - Personal notes
  - `created_at` (timestamptz) - Record creation timestamp
  - `updated_at` (timestamptz) - Record update timestamp

  ### `user_settings`
  Stores user preferences for cycle tracking
  - `user_id` (uuid, primary key, foreign key) - References auth.users
  - `average_cycle_length` (integer) - Average cycle length in days (default 28)
  - `average_period_length` (integer) - Average period length in days (default 5)
  - `created_at` (timestamptz) - Record creation timestamp
  - `updated_at` (timestamptz) - Record update timestamp

  ## Security
  - Enable RLS on all tables
  - Users can only access their own data
  - Policies for SELECT, INSERT, UPDATE, DELETE operations
*/

-- Create cycles table
CREATE TABLE IF NOT EXISTS cycles (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid REFERENCES auth.users(id) ON DELETE CASCADE NOT NULL,
  period_start_date date NOT NULL,
  period_end_date date,
  cycle_end_date date,
  notes text,
  created_at timestamptz DEFAULT now() NOT NULL,
  updated_at timestamptz DEFAULT now() NOT NULL
);

-- Create daily_logs table
CREATE TABLE IF NOT EXISTS daily_logs (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid REFERENCES auth.users(id) ON DELETE CASCADE NOT NULL,
  log_date date NOT NULL,
  mood text,
  energy_level integer CHECK (energy_level >= 1 AND energy_level <= 5),
  symptoms text[],
  notes text,
  created_at timestamptz DEFAULT now() NOT NULL,
  updated_at timestamptz DEFAULT now() NOT NULL,
  UNIQUE(user_id, log_date)
);

-- Create user_settings table
CREATE TABLE IF NOT EXISTS user_settings (
  user_id uuid PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
  average_cycle_length integer DEFAULT 28 NOT NULL,
  average_period_length integer DEFAULT 5 NOT NULL,
  created_at timestamptz DEFAULT now() NOT NULL,
  updated_at timestamptz DEFAULT now() NOT NULL
);

-- Create indexes for better query performance
CREATE INDEX IF NOT EXISTS cycles_user_id_idx ON cycles(user_id);
CREATE INDEX IF NOT EXISTS cycles_period_start_date_idx ON cycles(period_start_date);
CREATE INDEX IF NOT EXISTS daily_logs_user_id_idx ON daily_logs(user_id);
CREATE INDEX IF NOT EXISTS daily_logs_log_date_idx ON daily_logs(log_date);

-- Enable Row Level Security
ALTER TABLE cycles ENABLE ROW LEVEL SECURITY;
ALTER TABLE daily_logs ENABLE ROW LEVEL SECURITY;
ALTER TABLE user_settings ENABLE ROW LEVEL SECURITY;

-- Cycles policies
CREATE POLICY "Users can view own cycles"
  ON cycles FOR SELECT
  TO authenticated
  USING (auth.uid() = user_id);

CREATE POLICY "Users can insert own cycles"
  ON cycles FOR INSERT
  TO authenticated
  WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can update own cycles"
  ON cycles FOR UPDATE
  TO authenticated
  USING (auth.uid() = user_id)
  WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can delete own cycles"
  ON cycles FOR DELETE
  TO authenticated
  USING (auth.uid() = user_id);

-- Daily logs policies
CREATE POLICY "Users can view own daily logs"
  ON daily_logs FOR SELECT
  TO authenticated
  USING (auth.uid() = user_id);

CREATE POLICY "Users can insert own daily logs"
  ON daily_logs FOR INSERT
  TO authenticated
  WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can update own daily logs"
  ON daily_logs FOR UPDATE
  TO authenticated
  USING (auth.uid() = user_id)
  WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can delete own daily logs"
  ON daily_logs FOR DELETE
  TO authenticated
  USING (auth.uid() = user_id);

-- User settings policies
CREATE POLICY "Users can view own settings"
  ON user_settings FOR SELECT
  TO authenticated
  USING (auth.uid() = user_id);

CREATE POLICY "Users can insert own settings"
  ON user_settings FOR INSERT
  TO authenticated
  WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can update own settings"
  ON user_settings FOR UPDATE
  TO authenticated
  USING (auth.uid() = user_id)
  WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can delete own settings"
  ON user_settings FOR DELETE
  TO authenticated
  USING (auth.uid() = user_id);

-- Create function to update updated_at timestamp
CREATE OR REPLACE FUNCTION update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
  NEW.updated_at = now();
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

-- Create triggers for updated_at
CREATE TRIGGER update_cycles_updated_at
  BEFORE UPDATE ON cycles
  FOR EACH ROW
  EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER update_daily_logs_updated_at
  BEFORE UPDATE ON daily_logs
  FOR EACH ROW
  EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER update_user_settings_updated_at
  BEFORE UPDATE ON user_settings
  FOR EACH ROW
  EXECUTE FUNCTION update_updated_at_column();