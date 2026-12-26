"use client";

import { useEffect } from "react";
import { startSectionFocus } from "@/lib/sectionFocus";

/** 메인 페이지 섹션 포커스 관리자를 켭니다(그리는 것은 없음). 판정 규칙은 lib/sectionFocus.ts */
export function SectionFocus() {
  useEffect(() => startSectionFocus(), []);
  return null;
}
