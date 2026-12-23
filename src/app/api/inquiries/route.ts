import { NextResponse } from "next/server";
import { normalize } from "@/lib/inquiry";
import { getSupabase } from "@/lib/supabase";

export async function POST(req: Request) {
  let body: unknown;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ ok: false, error: "invalid_json" }, { status: 400 });
  }

  const input = normalize(body);
  if (!input) return NextResponse.json({ ok: false, error: "invalid_input" }, { status: 422 });

  // 숨은 칸이 채워졌으면 자동 입력(스팸)으로 보고, 저장하지 않고 성공처럼 답합니다.
  if (input.website) return NextResponse.json({ ok: true });

  const supabase = getSupabase();
  if (!supabase) {
    console.error("[inquiries] Supabase 환경 변수가 설정되지 않았습니다.");
    return NextResponse.json({ ok: false, error: "not_configured" }, { status: 503 });
  }

  const { error } = await supabase.from("inquiries").insert({
    name: input.name,
    contact_method: input.contactMethod,
    contact_value: input.contactValue,
    consent: true,
    consent_at: new Date().toISOString(),
    instagram: input.instagram || null,
    scope: input.scope || null,
    hesitation: input.hesitation || null,
    source: req.headers.get("referer")?.slice(0, 300) ?? null,
  });

  if (error) {
    console.error("[inquiries] insert failed", error.message);
    return NextResponse.json({ ok: false, error: "insert_failed" }, { status: 500 });
  }

  return NextResponse.json({ ok: true });
}
