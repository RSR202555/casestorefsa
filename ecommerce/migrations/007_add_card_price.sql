-- ============================================================
-- Adicionar campo card_price (preço no cartão) na tabela products
-- ============================================================

ALTER TABLE public.products
ADD COLUMN IF NOT EXISTS card_price DECIMAL(10, 2) CHECK (card_price >= 0);
