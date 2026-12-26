export const contactMethods = [
  { id: "kakao", label: "카카오톡", field: "카카오톡 아이디 또는 휴대폰 번호", type: "text", autoComplete: "off" },
  { id: "phone", label: "전화", field: "전화번호", type: "tel", autoComplete: "tel" },
  { id: "email", label: "이메일", field: "이메일 주소", type: "email", autoComplete: "email" },
] as const;

export type ContactMethod = (typeof contactMethods)[number]["id"];
export const scopeChoices = ["inform", "apply", "sell", "story", "display", "shop", "unsure"] as const;
export type ScopeChoice = (typeof scopeChoices)[number];

export type InquiryInput = {
  name: string;
  contactMethod: ContactMethod;
  contactValue: string;
  consent: boolean;
  instagram?: string;
  scope?: ScopeChoice | "";
  hesitation?: string;
  /** 스팸 방지용 숨은 칸. 사람은 비워 둡니다. */
  website?: string;
};

export type FieldErrors = Partial<Record<"name" | "contactValue" | "consent", string>>;

export const messages = {
  name: "이름이나 상호를 적어 주세요.",
  contactValue: "연락받을 번호나 주소를 적어 주세요.",
  consent: "개인정보 수집에 동의해 주셔야 신청을 보낼 수 있습니다.",
  failed: "신청이 전송되지 않았습니다. 적은 내용은 그대로 있으니 다시 보내 주세요.",
};

const LIMITS = { name: 80, contactValue: 120, instagram: 200, hesitation: 2000 };

export function validate(input: Partial<InquiryInput>): FieldErrors {
  const e: FieldErrors = {};
  if (!input.name?.trim()) e.name = messages.name;
  if (!input.contactValue?.trim()) e.contactValue = messages.contactValue;
  if (input.consent !== true) e.consent = messages.consent;
  return e;
}

/** 서버에서 받은 값을 정리합니다. 잘못된 값이면 null. */
export function normalize(raw: unknown): InquiryInput | null {
  if (!raw || typeof raw !== "object") return null;
  const r = raw as Record<string, unknown>;
  const str = (v: unknown, max: number) => (typeof v === "string" ? v.trim().slice(0, max) : "");
  const method = contactMethods.some((m) => m.id === r.contactMethod) ? (r.contactMethod as ContactMethod) : null;
  const scope = scopeChoices.includes(r.scope as ScopeChoice) ? (r.scope as ScopeChoice) : "";
  if (!method) return null;
  const input: InquiryInput = {
    name: str(r.name, LIMITS.name),
    contactMethod: method,
    contactValue: str(r.contactValue, LIMITS.contactValue),
    consent: r.consent === true,
    instagram: str(r.instagram, LIMITS.instagram),
    scope,
    hesitation: str(r.hesitation, LIMITS.hesitation),
    website: str(r.website, 200),
  };
  return Object.keys(validate(input)).length ? null : input;
}
