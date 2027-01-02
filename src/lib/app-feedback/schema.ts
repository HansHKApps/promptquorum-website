// Generated from the first phase's table plus everything added since. Safe to run again and again.
export const SCHEMA_SQL = `
CREATE TABLE IF NOT EXISTS feedback (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  app text NOT NULL,
  kind text NOT NULL CHECK (kind IN ('feedback','maker_message','maker_reply')),
  lang text NOT NULL,
  text_original text NOT NULL,
  name text,
  works text CHECK (works IN ('yes','problems','no')),
  answers jsonb NOT NULL DEFAULT '{}',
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
  ip_hash text,
  dup_hash text NOT NULL,
  created_at timestamptz NOT NULL DEFAULT now(),
  published_at timestamptz
);
CREATE INDEX IF NOT EXISTS feedback_status_idx ON feedback (status, created_at);
CREATE INDEX IF NOT EXISTS feedback_app_idx ON feedback (app, status);
CREATE INDEX IF NOT EXISTS feedback_dup_idx ON feedback (dup_hash);
CREATE TABLE IF NOT EXISTS feedback_signals (
  app text NOT NULL, kind text NOT NULL CHECK (kind IN ('runs_yes','runs_no','use')), voter text NOT NULL,
  os text, memory text, created_at timestamptz NOT NULL DEFAULT now(), PRIMARY KEY (app, voter, kind));
CREATE TABLE IF NOT EXISTS feedback_form_events (
  session text PRIMARY KEY, app text NOT NULL, set_key text NOT NULL, lang text NOT NULL,
  started boolean NOT NULL DEFAULT false, sent boolean NOT NULL DEFAULT false, last_field text,
  created_at timestamptz NOT NULL DEFAULT now());
CREATE TABLE IF NOT EXISTS feedback_ratings (
  feedback_id uuid PRIMARY KEY, stars int NOT NULL CHECK (stars BETWEEN 1 AND 5), comment text,
  created_at timestamptz NOT NULL DEFAULT now());
CREATE TABLE IF NOT EXISTS feedback_reports (
  id bigserial PRIMARY KEY, feedback_id uuid NOT NULL, reason text NOT NULL, handled boolean NOT NULL DEFAULT false,
  created_at timestamptz NOT NULL DEFAULT now());
CREATE TABLE IF NOT EXISTS feedback_maker_codes (
  code_hash text PRIMARY KEY, app text NOT NULL, active boolean NOT NULL DEFAULT true,
  created_at timestamptz NOT NULL DEFAULT now());
ALTER TABLE feedback ADD COLUMN IF NOT EXISTS reply_to uuid;
ALTER TABLE feedback ADD COLUMN IF NOT EXISTS sent_to_maker_at timestamptz;
ALTER TABLE feedback ADD COLUMN IF NOT EXISTS writer_text text;
ALTER TABLE feedback ADD COLUMN IF NOT EXISTS edited_at timestamptz;
`
