CREATE TABLE IF NOT EXISTS user_dsa_progress (
  id              UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id         TEXT NOT NULL,
  problem_slug    TEXT NOT NULL,
  status          TEXT NOT NULL CHECK (status IN ('UNSOLVED', 'SOLVED')) DEFAULT 'UNSOLVED',
  last_language   TEXT NOT NULL DEFAULT 'cpp',
  last_code       TEXT,
  best_runtime_ms INTEGER,
  attempts        INTEGER NOT NULL DEFAULT 0,
  solved_at       TIMESTAMPTZ,
  updated_at      TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  UNIQUE (user_id, problem_slug)
);

CREATE TABLE IF NOT EXISTS user_dsa_submissions (
  id              UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id         TEXT NOT NULL,
  problem_slug    TEXT NOT NULL,
  language        TEXT NOT NULL,
  code            TEXT NOT NULL,
  verdict         TEXT NOT NULL, -- ACCEPTED | WRONG_ANSWER | TLE | COMPILE_ERROR | RUNTIME_ERROR
  passed_count    INTEGER NOT NULL,
  total_count     INTEGER NOT NULL,
  runtime_ms      INTEGER,
  created_at      TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS idx_dsa_progress_user ON user_dsa_progress(user_id);
CREATE INDEX IF NOT EXISTS idx_dsa_submissions_user_slug ON user_dsa_submissions(user_id, problem_slug);
