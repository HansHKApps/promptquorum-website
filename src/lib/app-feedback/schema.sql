-- App feedback (Neon Postgres). Safe to run again.
CREATE TABLE IF NOT EXISTS feedback (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  app text NOT NULL,
  kind text NOT NULL CHECK (kind IN ('feedback','maker_message','maker_reply')),
  lang text NOT NULL,                        -- page language the form was sent from
  text_original text NOT NULL,
  name text,
  works text CHECK (works IN ('yes','problems','no')),
  answers jsonb NOT NULL DEFAULT '{}',       -- structured fields, one key each
  set_key text NOT NULL,
  claims_maker boolean NOT NULL DEFAULT false,
  maker_verified boolean NOT NULL DEFAULT false,
  status text NOT NULL CHECK (status IN ('pending','unchecked','failed','held','rejected','published','hidden')),
  ai_pass boolean,
  ai_reason text,
  ai_explanation text,
  ai_flags text[] NOT NULL DEFAULT '{}',
  ai_model text,
  input_tokens integer,
  output_tokens integer,
  detected_lang text,
  text_en text,
  translations jsonb NOT NULL DEFAULT '{}',
  review_requested boolean NOT NULL DEFAULT false,
  delete_token_hash text NOT NULL,
  ip_hash text,                              -- cleared after 30 days
  dup_hash text NOT NULL,
  created_at timestamptz NOT NULL DEFAULT now(),
  published_at timestamptz
);
CREATE INDEX IF NOT EXISTS feedback_status_idx ON feedback (status, created_at);
CREATE INDEX IF NOT EXISTS feedback_app_idx ON feedback (app, status);
CREATE INDEX IF NOT EXISTS feedback_dup_idx ON feedback (dup_hash);
