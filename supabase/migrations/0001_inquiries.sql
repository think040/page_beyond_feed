-- 상담 신청 테이블
create table if not exists public.inquiries (
  id              uuid primary key default gen_random_uuid(),
  created_at      timestamptz not null default now(),
  name            text not null check (char_length(name) between 1 and 80),
  contact_method  text not null check (contact_method in ('kakao', 'phone', 'email')),
  contact_value   text not null check (char_length(contact_value) between 1 and 120),
  consent         boolean not null check (consent = true),
  consent_at      timestamptz not null default now(),
  instagram       text check (instagram is null or char_length(instagram) <= 200),
  scope           text check (scope is null or scope in ('inform', 'apply', 'sell', 'story', 'display', 'shop', 'unsure')),
  hesitation      text check (hesitation is null or char_length(hesitation) <= 2000),
  source          text,
  -- 관리자 페이지(3차)에서 씁니다
  status          text not null default 'new' check (status in ('new', 'contacted', 'done', 'dropped')),
  admin_memo      text
);

create index if not exists inquiries_created_at_idx on public.inquiries (created_at desc);
create index if not exists inquiries_status_idx on public.inquiries (status);

-- 보안 규칙: 방문자(anon)는 '신청 저장'만 할 수 있고, 읽기·수정·삭제는 할 수 없습니다.
alter table public.inquiries enable row level security;

drop policy if exists "anon can submit inquiry" on public.inquiries;
create policy "anon can submit inquiry"
  on public.inquiries
  for insert
  to anon
  with check (
    consent = true
    and status = 'new'
    and admin_memo is null
  );

-- 관리자 읽기/수정 규칙은 3차(관리자 페이지)에서 추가합니다.
