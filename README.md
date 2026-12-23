# 피드너머 홈페이지

Next.js 16 (App Router) + TypeScript · Vercel 호스팅 · Supabase (상담 신청 저장)

## 실행

```bash
npm install
cp .env.example .env.local   # Supabase URL과 anon key 입력
npm run dev                  # http://localhost:3000
```

## 내용 고치기

가격, 기간, 연락처, 사업자 정보, 카카오톡 채널 주소, 자주 묻는 질문은 모두 `src/content/site.ts` 한 파일에 있습니다. `[ ]`로 표시된 값이 아직 정해지지 않은 자리입니다.

## Supabase 연결

1. Supabase에서 프로젝트를 만듭니다.
2. SQL Editor에서 `supabase/migrations/0001_inquiries.sql`을 실행합니다. 방문자는 신청 저장만 할 수 있고 읽을 수는 없습니다.
3. `.env.local`(로컬)과 Vercel 환경 변수에 `NEXT_PUBLIC_SUPABASE_URL`, `NEXT_PUBLIC_SUPABASE_ANON_KEY`를 넣습니다.

## 구조

| 경로 | 내용 |
| --- | --- |
| `/` | 메인 (원고 9개 섹션 + 추가 A 만든 홈페이지, 추가 B 범위와 가격) |
| `/work` | 만든 홈페이지 |
| `/price` | 제작 범위와 가격, 진행 순서, 약속, 자주 묻는 질문 |
| `/about` | 만드는 사람 |
| `/contact` | 상담 신청 (`/api/inquiries` → Supabase `inquiries`) |
| `/privacy` | 개인정보처리방침 |
