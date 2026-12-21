-- run once in Supabase > SQL Editor
create table if not exists jobs (
  id text primary key,
  user_id uuid not null references auth.users(id) on delete cascade,
  prompt text,
  model text,
  status text not null default 'pending',
  polling_url text,
  video_path text,
  error text,
  created_at timestamptz not null default now()
);
alter table jobs enable row level security;
create policy "read own jobs" on jobs for select using (auth.uid() = user_id);

insert into storage.buckets (id, name, public) values ('frames','frames',true), ('videos','videos',false)
  on conflict (id) do nothing;

create policy "upload own frames" on storage.objects for insert to authenticated
  with check (bucket_id = 'frames' and (storage.foldername(name))[1] = auth.uid()::text);
