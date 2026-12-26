/**
 * 사이트 전체에서 쓰는 값을 한곳에 모았습니다.
 * `[ ]`로 표시된 값은 아직 정해지지 않은 자리입니다. 정해지는 대로 이 파일만 고치면 됩니다.
 */

export const site = {
  name: "피드너머",
  tagline: "홈페이지 제작",
  url: "https://beyondfeed.studio",
  instagram: {
    handle: "@beyondfeed.studio",
    url: "https://www.instagram.com/beyondfeed.studio/",
  },
  /** 카카오톡 채널 주소. 예: https://pf.kakao.com/_xxxxx/chat */
  kakaoChannelUrl: "",
  phone: "[연락처]",
  email: "[이메일]",
  /** 완료 화면에 약속하는 상담 답변 기한 */
  replyWithin: "[기한]",
  /** 상담 신청으로 받은 개인정보의 보관 기간 (제안값, 확정 필요) */
  privacyRetention: "상담이 끝난 뒤 1년",
  /** 개인정보 보호책임자 */
  privacyOfficer: "[이름, 연락처]",
  business: {
    name: "피드너머",
    owner: "[대표자]",
    registrationNumber: "[사업자등록번호]",
    mailOrderNumber: "[통신판매업 신고번호]",
    address: "[사업장 주소]",
  },
} as const;

/** 업종: 공방과 작은 브랜드는 하려는 일이 달라 범위를 따로 둡니다. */
export type BizId = "craft" | "brand";

export const bizes: { id: BizId; name: string }[] = [
  { id: "craft", name: "공방" },
  { id: "brand", name: "작은 브랜드" },
];

export type ScopeId = "inform" | "apply" | "sell" | "story" | "display" | "shop";

export type Scope = {
  id: ScopeId;
  name: string;
  fit: string;
  size: string;
  includes: string[];
  price: string;
  period: string;
};

export const craftScopes: Scope[] = [
  {
    id: "inform",
    name: "알리기",
    fit: "인스타 링크를 누른 손님에게 제대로 소개하고 싶다",
    size: "한 페이지",
    includes: ["소개", "작품 사진", "위치", "문의 버튼"],
    price: "[금액]부터",
    period: "[기간]",
  },
  {
    id: "apply",
    name: "신청받기",
    fit: "클래스 문의에 매번 DM으로 답하기 벅차다",
    size: "여러 페이지",
    includes: ["알리기 전체", "클래스 안내", "일정", "신청서"],
    price: "[금액]부터",
    period: "[기간]",
  },
  {
    id: "sell",
    name: "판매하기",
    fit: "클래스와 키트를 홈페이지에서 바로 팔고 싶다",
    size: "여러 페이지와 결제",
    includes: ["신청받기 전체", "클래스 결제", "DIY 키트 판매", "주문 확인"],
    price: "[금액]부터",
    period: "[기간]",
  },
];

/** 작은 브랜드: 클래스 없이 물건을 만들어 파는 1~3인 브랜드(조명, 소품, 패션, 향, 식품 등) */
export const brandScopes: Scope[] = [
  {
    id: "story",
    name: "소개하기",
    fit: "인스타 링크를 누른 손님에게 우리 브랜드가 어떤 곳인지 보여 주고 싶다",
    size: "한 페이지",
    includes: ["브랜드 이야기", "대표 상품", "구매처 연결", "문의 버튼"],
    price: "[금액]부터",
    period: "[기간]",
  },
  {
    id: "display",
    name: "진열하기",
    fit: "상품이 늘어 '이거 얼마예요, 아직 있나요?' DM에 답하기 벅차다",
    size: "여러 페이지",
    includes: ["소개하기 전체", "상품 목록과 상세", "배송·교환 안내", "입점·협업 문의서"],
    price: "[금액]부터",
    period: "[기간]",
  },
  {
    id: "shop",
    name: "판매하기",
    fit: "다른 쇼핑몰을 거치지 않고 내 홈페이지에서 바로 팔고 싶다",
    size: "여러 페이지와 결제",
    includes: ["진열하기 전체", "장바구니와 결제", "주문 확인", "품절 표시"],
    price: "[금액]부터",
    period: "[기간]",
  },
];

export const scopeSets: Record<BizId, Scope[]> = { craft: craftScopes, brand: brandScopes };

export const bizOf = (id: ScopeId): BizId => (craftScopes.some((s) => s.id === id) ? "craft" : "brand");

/** 업종마다 바뀌는 문구 */
export const bizCopy: Record<BizId, { lead: string; rare: string; pages: [string, string, string, string] }> = {
  craft: {
    lead: "소개 한 장으로 시작해도 충분합니다. 신청과 판매는 필요해질 때 더하면 됩니다.",
    rare: "온라인 클래스처럼 드문 기능은 따로 상의해 정합니다.",
    pages: ["소개", "클래스", "신청서", "결제"],
  },
  brand: {
    lead: "소개 한 장으로 시작해도 충분합니다. 진열과 판매는 필요해질 때 더하면 됩니다.",
    rare: "정기 구독, 해외 배송처럼 드문 기능은 따로 상의해 정합니다.",
    pages: ["소개", "상품", "문의", "결제"],
  },
};

export const scopeLabel: Record<ScopeId | "unsure", string> = {
  inform: "알리기",
  apply: "신청받기",
  sell: "판매하기",
  story: "소개하기",
  display: "진열하기",
  shop: "판매하기",
  unsure: "아직 모르겠어요",
};

export const commonIncludes = ["문구 정리", "휴대폰 화면", "도메인 연결", "검색 기본 설정"];

/** 메인 9번 섹션의 '손님의 망설임' 선택지. 고른 값은 신청서에 미리 적힙니다. */
export const worries = [
  { id: "beginner", label: "초보여도 될지", prefill: "초보도 할 수 있는지 자주 물어보세요." },
  { id: "price", label: "가격이 맞을지", prefill: "가격이 맞을지 망설이는 것 같아요." },
  { id: "unsure", label: "잘 모르겠어요", prefill: "" },
] as const;

export type WorryId = (typeof worries)[number]["id"];

export type Sample = {
  id: string;
  name: string;
  kind: string;
  url: string;
  summary: string;
  hesitation: string;
  whatWeDid: string;
};

export const samples: Sample[] = [
  {
    id: "atelier-impasto",
    name: "Atelier Impasto",
    kind: "공방",
    url: "https://page-atelier-impasto.vercel.app",
    summary: "소개, 클래스 결제, DIY 키트 결제까지 이어지는 길. 모든 기능을 넣은 예시입니다.",
    hesitation: "클래스가 궁금해도 일정과 가격을 DM으로 물어봐야 해서, 묻기 전에 멈춥니다.",
    whatWeDid: "소개 다음에 바로 클래스 일정과 가격을 두고, 고른 자리에서 결제까지 끝나게 순서를 짰습니다.",
  },
  {
    id: "lumea",
    name: "Lumea",
    kind: "조명 스튜디오",
    url: "https://lumea-lightstudio.weegloo.app",
    summary: "마우스와 손끝에 반응하는 첫 화면. 조명이라는 상품을 손님이 직접 켜 보게 합니다.",
    hesitation: "사진만으로는 빛이 공간에서 어떻게 보일지 짐작하기 어렵습니다.",
    whatWeDid: "첫 화면에서 손님이 움직이는 대로 빛이 따라오게 해, 설명보다 먼저 느끼게 했습니다.",
  },
];

export const faqs = [
  {
    q: "글을 못 쓰는데 괜찮나요?",
    a: "괜찮습니다. 상담에서 나눈 이야기를 바탕으로 문구를 정리해 드립니다. 사장님은 읽어 보고 사장님 말투가 맞는지만 확인해 주시면 됩니다.",
  },
  {
    q: "사진이 인스타에 올린 것뿐인데요.",
    a: "인스타에 올린 사진으로 시작해도 충분합니다. 홈페이지에 맞게 고르고 순서를 정하는 일은 함께 합니다.",
  },
  {
    q: "나중에 결제를 추가할 수 있나요?",
    a: "네. 알리기나 신청받기로 시작한 뒤, 필요해질 때 판매하기 범위로 넓힐 수 있게 처음부터 만들어 둡니다.",
  },
  {
    q: "제가 직접 고칠 수 있나요?",
    a: "[직접 고칠 수 있는 범위와 방법을 적어 주세요]",
  },
];

export const process = [
  { step: "상담", prepare: "지금 홈페이지가 필요한 이유, 손님이 자주 묻는 질문" },
  { step: "구성과 문구 확인", prepare: "초안을 읽고 사장님 말투가 맞는지 확인" },
  { step: "제작", prepare: "작품 사진, 클래스 정보 등 들어갈 자료" },
  { step: "수정", prepare: "휴대폰으로 직접 눌러 보고 고칠 곳 알려 주기" },
  { step: "공개", prepare: "인스타 프로필 링크 바꾸기" },
];

export const extraCosts = [
  { item: "도메인", detail: "[연 비용과 결제처]" },
  { item: "결제 수수료", detail: "[결제 대행사 수수료, 판매하기 범위만 해당]" },
  { item: "유지관리비", detail: "[공개 후 무료 기간과 그 뒤의 월 비용]" },
];

export const promises = [
  { item: "수정 횟수", detail: "[횟수]" },
  { item: "중간 취소와 환불", detail: "[조건]" },
  { item: "공개 후 도와드리는 기간", detail: "[기간]" },
];
