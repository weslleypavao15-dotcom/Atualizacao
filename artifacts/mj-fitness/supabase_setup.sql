-- ============================================================
-- MJ Fitness – Setup das Tabelas no Supabase
-- Execute este script no Supabase Dashboard → SQL Editor
-- ============================================================

-- Tabela de Alunos
CREATE TABLE IF NOT EXISTS public.students (
  id            UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name          TEXT NOT NULL,
  cpf           TEXT,
  phone         TEXT,
  plan          TEXT NOT NULL DEFAULT 'Plano Mensal – R$ 100,00',
  payment_method TEXT NOT NULL,
  enrollment_date DATE NOT NULL,
  due_date       DATE NOT NULL,
  created_at     TIMESTAMPTZ DEFAULT NOW()
);

-- Tabela de Transações
CREATE TABLE IF NOT EXISTS public.transactions (
  id            UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  student_id    UUID REFERENCES public.students(id) ON DELETE CASCADE,
  student_name  TEXT NOT NULL,
  amount        NUMERIC NOT NULL DEFAULT 100,
  payment_method TEXT NOT NULL,
  date          DATE NOT NULL,
  description   TEXT,
  created_at    TIMESTAMPTZ DEFAULT NOW()
);

-- ============================================================
-- Row Level Security (RLS) – permite acesso via chave anon
-- ============================================================
ALTER TABLE public.students ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.transactions ENABLE ROW LEVEL SECURITY;

-- Políticas: acesso total para anon (app de gestão privada)
CREATE POLICY "allow_all_students" ON public.students
  FOR ALL USING (true) WITH CHECK (true);

CREATE POLICY "allow_all_transactions" ON public.transactions
  FOR ALL USING (true) WITH CHECK (true);
