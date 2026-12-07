-- Run once in a new Supabase project, using SQL Editor.
begin;
create table public.admins(user_id uuid primary key references auth.users(id) on delete cascade);
alter table public.admins enable row level security;
create policy own_membership on public.admins for select to authenticated using (user_id=auth.uid());
revoke all on public.admins from anon, authenticated;
grant select on public.admins to authenticated;
create function public.is_wedding_admin() returns boolean language sql stable security definer set search_path='' as $$ select exists(select 1 from public.admins where user_id=auth.uid()) $$;
revoke all on function public.is_wedding_admin() from public;
grant execute on function public.is_wedding_admin() to authenticated;
create table public.website(id int primary key check(id=1),names text not null,date timestamptz not null,venue text not null,church text not null,story text not null,hero text not null default '',gallery text not null default '');
insert into public.website values(1,'Παναγιώτης & η αγαπημένη του','2027-06-26T00:00:00+03:00','Έπακρον · Πάτρα','Θα ανακοινωθεί','Η πιο όμορφη ιστορία μας γράφεται τώρα.','','');
alter table public.website enable row level security;
create policy public_website on public.website for select to anon,authenticated using(true);
create policy edit_website on public.website for update to authenticated using(public.is_wedding_admin()) with check(public.is_wedding_admin());
revoke all on public.website from anon,authenticated;
grant select on public.website to anon,authenticated;
grant update on public.website to authenticated;
create table public.guests(id uuid primary key default gen_random_uuid(),created_at timestamptz not null default now(),name text not null,email text not null default '',capacity int not null default 1 check(capacity between 1 and 40),status text not null default 'pending' check(status in ('pending','accepted','declined')),adults int not null default 0 check(adults>=0),children int not null default 0 check(children>=0),table_name text not null default '',note text not null default '',token uuid unique not null default gen_random_uuid(),check(adults+children<=capacity));
create table public.budget(id uuid primary key default gen_random_uuid(),created_at timestamptz not null default now(),name text not null,amount numeric(12,2) not null default 0 check(amount>=0),paid numeric(12,2) not null default 0 check(paid>=0),due date);
create table public.tables(id uuid primary key default gen_random_uuid(),created_at timestamptz not null default now(),name text unique not null,capacity int not null check(capacity>0));
create table public.vendors(id uuid primary key default gen_random_uuid(),created_at timestamptz not null default now(),name text not null,category text not null default '',contact text not null default '',note text not null default '');
create table public.tasks(id uuid primary key default gen_random_uuid(),created_at timestamptz not null default now(),name text not null,due date,owner text not null default '',status text not null default 'pending' check(status in ('pending','in_progress','done')));
create table public.schedule(id uuid primary key default gen_random_uuid(),created_at timestamptz not null default now(),name text not null,time time,note text not null default '');
create table public.notes(id uuid primary key default gen_random_uuid(),created_at timestamptz not null default now(),name text not null,note text not null default '');
do $$ declare t text; begin foreach t in array array['guests','budget','tables','vendors','tasks','schedule','notes'] loop execute format('alter table public.%I enable row level security',t);execute format('revoke all on public.%I from anon, authenticated',t);execute format('grant select,insert,update,delete on public.%I to authenticated',t);execute format('create policy admin_only on public.%I for all to authenticated using (public.is_wedding_admin()) with check (public.is_wedding_admin())',t);execute format('alter publication supabase_realtime add table public.%I',t);end loop;end $$;
alter publication supabase_realtime add table public.website;
create function public.submit_rsvp(p_token uuid,p_status text,p_adults int,p_children int,p_note text) returns void language plpgsql security definer set search_path='' as $$ begin
if p_status is null or p_status not in ('accepted','declined') or p_adults is null or p_children is null or p_adults<0 or p_children<0 or p_adults>40 or p_children>40 or length(coalesce(p_note,''))>1000 or (p_status='accepted' and p_adults<1) or (p_status='declined' and p_adults+p_children<>0) then raise exception 'Μη έγκυρα στοιχεία RSVP'; end if;
update public.guests set status=p_status,adults=p_adults,children=p_children,note=coalesce(p_note,'') where token=p_token and p_adults+p_children<=capacity;
if not found then raise exception 'Μη έγκυρη πρόσκληση ή υπέρβαση επιτρεπόμενων θέσεων'; end if;
end $$;
revoke all on function public.submit_rsvp(uuid,text,int,int,text) from public;
grant execute on function public.submit_rsvp(uuid,text,int,int,text) to anon,authenticated;
insert into public.vendors(name,category,note) values('Golden Circle Booth','Photobooth','4 ώρες · προκαταβολή 100 €');
-- Confirm full contract value before entering it; do not treat deposit as total price.
insert into public.budget(name,amount,paid) values('Golden Circle Booth — προσωρινό ποσό, εκκρεμεί τελική αξία',100,100);
commit;
