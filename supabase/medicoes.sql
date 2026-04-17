-- Tabela de medições de glicemia
create table medicoes (
  id uuid default gen_random_uuid() primary key,
  user_id uuid references auth.users(id) on delete cascade not null,
  valor numeric(5,1) not null,
  medido_em timestamptz not null,
  momento_dia text check (momento_dia in ('jejum','pre_refeicao','pos_refeicao','antes_dormir')),
  refeicao text,
  insulina numeric(5,1),
  sintomas text,
  created_at timestamptz default now()
);

-- Cada usuário só acessa suas próprias medições
alter table medicoes enable row level security;

create policy "usuario_ve_proprias_medicoes"
  on medicoes for all
  using (auth.uid() = user_id)
  with check (auth.uid() = user_id);
