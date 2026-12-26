import type { BizId, ScopeId, WorryId } from "@/content/site";

/** 메인·가격 페이지에서 고른 값을 상담 신청서까지 넘깁니다. */
const SCOPE_KEY = "bf:scope";
const BIZ_KEY = "bf:biz";
const WORRY_KEY = "bf:worry";

function safe<T>(fn: () => T, fallback: T): T {
  try {
    return fn();
  } catch {
    return fallback;
  }
}

export const handoff = {
  setScope(id: ScopeId) {
    safe(() => sessionStorage.setItem(SCOPE_KEY, id), undefined);
  },
  getScope(): ScopeId | null {
    return safe(() => sessionStorage.getItem(SCOPE_KEY) as ScopeId | null, null);
  },
  setBiz(id: BizId) {
    safe(() => sessionStorage.setItem(BIZ_KEY, id), undefined);
  },
  getBiz(): BizId | null {
    return safe(() => sessionStorage.getItem(BIZ_KEY) as BizId | null, null);
  },
  setWorry(id: WorryId | null) {
    safe(() => (id ? sessionStorage.setItem(WORRY_KEY, id) : sessionStorage.removeItem(WORRY_KEY)), undefined);
  },
  getWorry(): WorryId | null {
    return safe(() => sessionStorage.getItem(WORRY_KEY) as WorryId | null, null);
  },
};
