-- SQL DDL for NearGram (core tables)
CREATE EXTENSION IF NOT EXISTS pgcrypto;

CREATE TABLE IF NOT EXISTS users (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  email varchar(320) UNIQUE NOT NULL,
  password_hash text,
  username varchar(64) UNIQUE,
  display_name varchar(128),
  bio text,
  avatar_url text,
  dob date,
  is_email_verified boolean DEFAULT false,
  privacy_settings jsonb DEFAULT '{}'::jsonb,
  obfuscated_lat double precision,
  obfuscated_lng double precision,
  location_tile varchar(64),
  last_active_at timestamptz,
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);

CREATE TABLE IF NOT EXISTS media (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  owner_id uuid REFERENCES users(id) ON DELETE SET NULL,
  storage_key text NOT NULL,
  mime_type text,
  width integer,
  height integer,
  duration integer,
  size_bytes bigint,
  phash text,
  created_at timestamptz DEFAULT now()
);

CREATE TABLE IF NOT EXISTS posts (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid REFERENCES users(id) ON DELETE CASCADE,
  caption text,
  media jsonb,
  visibility varchar(16) NOT NULL DEFAULT 'public',
  likes_count integer DEFAULT 0,
  comments_count integer DEFAULT 0,
  created_at timestamptz DEFAULT now(),
  deleted_at timestamptz
);

CREATE TABLE IF NOT EXISTS conversations (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  is_group boolean DEFAULT false,
  created_at timestamptz DEFAULT now()
);

CREATE TABLE IF NOT EXISTS messages (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  conversation_id uuid REFERENCES conversations(id) ON DELETE CASCADE,
  sender_id uuid REFERENCES users(id) ON DELETE SET NULL,
  body text,
  media_id uuid REFERENCES media(id),
  metadata jsonb,
  encrypted boolean DEFAULT false,
  created_at timestamptz DEFAULT now()
);
