-- SQL Script for Supabase Table Creation
-- Run this in your Supabase SQL Editor to create the 'store_products' table.

CREATE TABLE IF NOT EXISTS public.store_products (
  id              TEXT PRIMARY KEY,
  name            TEXT NOT NULL,
  brand           TEXT DEFAULT 'ML',
  price           NUMERIC NOT NULL DEFAULT 0,
  original_price  NUMERIC,
  discount        INTEGER,
  image           TEXT DEFAULT '',
  images          JSONB DEFAULT '[]',
  description     TEXT DEFAULT '',
  features        JSONB DEFAULT '[]',
  affiliate_link  TEXT DEFAULT '',
  badge           TEXT,
  sold_count      TEXT,
  rating          NUMERIC DEFAULT 4.7,
  gender          TEXT DEFAULT 'unissex',
  ml_item_id      TEXT,
  reviews         JSONB DEFAULT '[]',
  active          BOOLEAN DEFAULT true,
  in_stock        BOOLEAN DEFAULT true,
  free_shipping   BOOLEAN DEFAULT false,
  is_best_seller  BOOLEAN DEFAULT false,
  is_new          BOOLEAN DEFAULT false,
  origin          TEXT DEFAULT 'brasil',
  stock_status    TEXT DEFAULT '',
  frete           TEXT DEFAULT '',
  source_url      TEXT DEFAULT '',
  created_at      TIMESTAMPTZ DEFAULT NOW(),
  updated_at      TIMESTAMPTZ DEFAULT NOW()
);

-- Permissões para a chave anon
GRANT SELECT, INSERT, UPDATE, DELETE ON public.store_products TO anon;
GRANT SELECT, INSERT, UPDATE, DELETE ON public.store_products TO authenticated;
