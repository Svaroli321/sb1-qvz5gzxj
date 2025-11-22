/*
  # Create Mega-Sena Draws Table

  1. New Tables
    - `draws`
      - `id` (uuid, primary key) - Unique identifier for each draw
      - `contest_number` (integer, unique, not null) - Official contest number
      - `draw_date` (date, not null) - Date of the draw
      - `numbers` (integer array, not null) - Array of 6 winning numbers (1-60)
      - `winners` (integer, default 0) - Number of winners (sena - 6 numbers)
      - `winners_quina` (integer, default 0) - Number of winners with 5 numbers
      - `winners_quadra` (integer, default 0) - Number of winners with 4 numbers
      - `prize_amount` (numeric, default 0) - Prize amount in BRL
      - `created_at` (timestamptz, default now()) - Record creation timestamp

  2. Security
    - Enable RLS on `draws` table
    - Add policy for public read access (lottery results are public data)
    - No write policies (data managed by admin only)

  3. Indexes
    - Index on contest_number for fast lookups
    - Index on draw_date for chronological queries
*/

CREATE TABLE IF NOT EXISTS draws (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  contest_number integer UNIQUE NOT NULL,
  draw_date date NOT NULL,
  numbers integer[] NOT NULL CHECK (array_length(numbers, 1) = 6),
  winners integer DEFAULT 0,
  winners_quina integer DEFAULT 0,
  winners_quadra integer DEFAULT 0,
  prize_amount numeric DEFAULT 0,
  created_at timestamptz DEFAULT now()
);

ALTER TABLE draws ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Anyone can view draw results"
  ON draws FOR SELECT
  TO anon, authenticated
  USING (true);

CREATE INDEX IF NOT EXISTS idx_draws_contest_number ON draws(contest_number);
CREATE INDEX IF NOT EXISTS idx_draws_date ON draws(draw_date DESC);