/*
  # Update mood field to support multiple selections

  ## Changes
  - Modify `mood` column in `daily_logs` table from text to text[] to support multiple mood selections
  - This allows users to track multiple moods simultaneously (e.g., both "happy" and "anxious")

  ## Migration Safety
  - Converts existing single mood values to single-item arrays
  - Preserves all existing data
*/

-- Update the mood column to be an array type
-- First, convert existing mood values to arrays
DO $$
BEGIN
  -- Check if the mood column is currently text type
  IF EXISTS (
    SELECT 1 FROM information_schema.columns 
    WHERE table_name = 'daily_logs' 
    AND column_name = 'mood' 
    AND data_type = 'text'
  ) THEN
    -- Add a temporary column for the array
    ALTER TABLE daily_logs ADD COLUMN IF NOT EXISTS mood_array text[];
    
    -- Copy existing mood values to the array column
    UPDATE daily_logs 
    SET mood_array = ARRAY[mood] 
    WHERE mood IS NOT NULL;
    
    -- Drop the old column
    ALTER TABLE daily_logs DROP COLUMN mood;
    
    -- Rename the new column
    ALTER TABLE daily_logs RENAME COLUMN mood_array TO mood;
  END IF;
END $$;