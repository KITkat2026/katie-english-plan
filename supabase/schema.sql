-- Supabase Cloud Sync Schema for Katie改進計劃
-- 請登入 Supabase -> SQL Editor -> 貼上並執行以下 SQL

create table if not exists public.katie_study_state (
  family_code text primary key,
  payload jsonb not null default '{}'::jsonb,
  updated_at timestamptz not null default now()
);

alter table public.katie_study_state enable row level security;

-- 注意：以下策略容許持有家庭同步代碼嘅裝置讀寫該組紀錄。
-- 建議使用唔易估中嘅家庭同步代碼（例如：katie-home-9842-english）。
drop policy if exists "Allow read by family_code" on public.katie_study_state;
create policy "Allow read by family_code"
  on public.katie_study_state
  for select
  using (true);

drop policy if exists "Allow insert by family_code" on public.katie_study_state;
create policy "Allow insert by family_code"
  on public.katie_study_state
  for insert
  with check (char_length(family_code) >= 4);

drop policy if exists "Allow update by family_code" on public.katie_study_state;
create policy "Allow update by family_code"
  on public.katie_study_state
  for update
  using (char_length(family_code) >= 4)
  with check (char_length(family_code) >= 4);
