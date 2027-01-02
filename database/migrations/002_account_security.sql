-- FAIRUZA account foundation. Applied to development branch only.
-- This file documents the additive schema currently present in Neon development.
CREATE EXTENSION IF NOT EXISTS pgcrypto;
CREATE TABLE IF NOT EXISTS users (
 id uuid PRIMARY KEY DEFAULT gen_random_uuid(), email text NOT NULL, phone_e164 text NOT NULL,
 password_hash text NOT NULL, date_of_birth date NOT NULL,
 status text NOT NULL DEFAULT 'pending_verification' CHECK(status IN ('pending_verification','active','suspended','deleted')),
 email_verified_at timestamptz, phone_verified_at timestamptz,
 created_at timestamptz NOT NULL DEFAULT now(), updated_at timestamptz NOT NULL DEFAULT now(),
 CHECK(email=lower(email)), CHECK(length(email)<=320),
 CHECK(phone_e164 ~ '^\\+[1-9][0-9]{7,14}$'),
 CHECK(date_of_birth <= (current_date - interval '18 years')::date)
);
CREATE UNIQUE INDEX IF NOT EXISTS users_email_lower_uq ON users(lower(email));
CREATE UNIQUE INDEX IF NOT EXISTS users_phone_uq ON users(phone_e164);
CREATE TABLE IF NOT EXISTS profiles (
 user_id uuid PRIMARY KEY REFERENCES users(id) ON DELETE CASCADE, username text NOT NULL,
 display_name text NOT NULL, bio text NOT NULL DEFAULT '', avatar_url text,
 visibility text NOT NULL DEFAULT 'public' CHECK(visibility IN ('public','private','hidden')),
 is_discoverable boolean NOT NULL DEFAULT true,
 created_at timestamptz NOT NULL DEFAULT now(), updated_at timestamptz NOT NULL DEFAULT now(),
 CHECK(username ~ '^[a-zA-Z0-9_.]{3,30}$'), CHECK(length(display_name) BETWEEN 1 AND 80), CHECK(length(bio)<=500)
);
CREATE UNIQUE INDEX IF NOT EXISTS profiles_username_lower_uq ON profiles(lower(username));
CREATE TABLE IF NOT EXISTS verification_challenges (
 id uuid PRIMARY KEY DEFAULT gen_random_uuid(), user_id uuid NOT NULL REFERENCES users(id) ON DELETE CASCADE,
 channel text NOT NULL CHECK(channel IN ('email','sms')), purpose text NOT NULL DEFAULT 'signup' CHECK(purpose IN ('signup','login','recovery','change_contact')),
 code_hash text NOT NULL, expires_at timestamptz NOT NULL, consumed_at timestamptz,
 attempt_count integer NOT NULL DEFAULT 0 CHECK(attempt_count BETWEEN 0 AND 10), created_at timestamptz NOT NULL DEFAULT now()
);
CREATE INDEX IF NOT EXISTS verification_challenges_user_idx ON verification_challenges(user_id,channel,created_at DESC);
CREATE TABLE IF NOT EXISTS auth_sessions (
 id uuid PRIMARY KEY DEFAULT gen_random_uuid(), user_id uuid NOT NULL REFERENCES users(id) ON DELETE CASCADE,
 token_hash text NOT NULL UNIQUE, expires_at timestamptz NOT NULL, revoked_at timestamptz,
 created_at timestamptz NOT NULL DEFAULT now(), last_seen_at timestamptz NOT NULL DEFAULT now(), user_agent text, ip_hash text
);
CREATE INDEX IF NOT EXISTS auth_sessions_user_idx ON auth_sessions(user_id,expires_at DESC);
CREATE TABLE IF NOT EXISTS security_events (
 id bigserial PRIMARY KEY, user_id uuid REFERENCES users(id) ON DELETE SET NULL,
 event_type text NOT NULL, detail jsonb NOT NULL DEFAULT '{}'::jsonb, created_at timestamptz NOT NULL DEFAULT now()
);
CREATE INDEX IF NOT EXISTS security_events_user_idx ON security_events(user_id,created_at DESC);
