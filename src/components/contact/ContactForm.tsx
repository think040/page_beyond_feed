"use client";

import Link from "next/link";
import { useEffect, useRef, useState, type FormEvent } from "react";
import { bizes, scopeLabel, scopeSets, site, worries } from "@/content/site";
import { handoff } from "@/lib/handoff";
import {
  contactMethods,
  messages,
  scopeChoices,
  validate,
  type ContactMethod,
  type FieldErrors,
  type ScopeChoice,
} from "@/lib/inquiry";

type Status = "idle" | "sending" | "failed" | "done";

export function ContactForm() {
  const [name, setName] = useState("");
  const [method, setMethod] = useState<ContactMethod | null>(null);
  const [contactValue, setContactValue] = useState("");
  const [consent, setConsent] = useState(false);
  const [instagram, setInstagram] = useState("");
  const [scope, setScope] = useState<ScopeChoice | "">("");
  const [hesitation, setHesitation] = useState("");
  const [website, setWebsite] = useState("");

  const [errors, setErrors] = useState<FieldErrors>({});
  const [status, setStatus] = useState<Status>("idle");

  const nameRef = useRef<HTMLInputElement>(null);
  const contactRef = useRef<HTMLInputElement>(null);
  const firstMethodRef = useRef<HTMLInputElement>(null);
  const consentRef = useRef<HTMLInputElement>(null);
  const doneRef = useRef<HTMLDivElement>(null);

  // 메인·가격 페이지에서 고른 값을 미리 채웁니다.
  useEffect(() => {
    const s = handoff.getScope();
    if (s && scopeChoices.includes(s)) setScope(s);
    const w = worries.find((x) => x.id === handoff.getWorry());
    if (w?.prefill) setHesitation((prev) => prev || w.prefill);
  }, []);

  useEffect(() => {
    if (status === "done") doneRef.current?.focus();
  }, [status]);

  const currentMethod = contactMethods.find((m) => m.id === method);

  const onSubmit = async (e: FormEvent) => {
    e.preventDefault();
    const errs = validate({ name, contactValue, consent });
    setErrors(errs);
    if (errs.name) return nameRef.current?.focus();
    if (errs.contactValue) return (method ? contactRef.current : firstMethodRef.current)?.focus();
    if (errs.consent) return consentRef.current?.focus();

    setStatus("sending");
    try {
      const res = await fetch("/api/inquiries", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name,
          contactMethod: method,
          contactValue,
          consent,
          instagram,
          scope,
          hesitation,
          website,
        }),
      });
      if (!res.ok) throw new Error(String(res.status));
      setStatus("done");
      handoff.setWorry(null);
    } catch {
      setStatus("failed");
    }
  };

  if (status === "done") {
    return (
      <div className="done" ref={doneRef} tabIndex={-1} aria-live="polite">
        <p className="done__title">상담 신청을 받았습니다.</p>
        <p style={{ marginTop: 16 }}>
          {site.replyWithin} 안에 고르신 방법({currentMethod?.label})으로 연락드립니다.
        </p>
        <h2 className="h-section" style={{ fontSize: 22, marginTop: 56 }}>
          상담 전에 준비하면 좋은 것
        </h2>
        <ol className="prep-list measure">
          <li>좋아하는 작품 사진 몇 장</li>
          <li>손님에게 자주 받는 질문</li>
          <li>마음에 드는 홈페이지 주소 (업종이 달라도 괜찮습니다)</li>
        </ol>
        {site.kakaoChannelUrl && (
          <p style={{ marginTop: 32 }}>
            <a className="link" href={site.kakaoChannelUrl} target="_blank" rel="noopener noreferrer">
              더 하실 말씀은 카카오톡 채널로 보내 주세요<span className="new-tab">(새 탭)</span>
            </a>
          </p>
        )}
        <p style={{ marginTop: 32 }}>
          <Link href="/" className="link">
            처음으로 돌아가기
          </Link>
        </p>
      </div>
    );
  }

  const sending = status === "sending";

  return (
    <form className="form" onSubmit={onSubmit} noValidate>
      {/* 이름 또는 상호 */}
      <div className="field">
        <label className="field__label" htmlFor="f-name">
          이름 또는 상호<span className="field__req">필수</span>
        </label>
        <input
          ref={nameRef}
          id="f-name"
          className="input"
          type="text"
          autoComplete="organization"
          value={name}
          onChange={(e) => setName(e.target.value)}
          aria-invalid={!!errors.name}
          aria-describedby={errors.name ? "e-name" : undefined}
          maxLength={80}
        />
        {errors.name && (
          <p className="field__error" id="e-name">
            {errors.name}
          </p>
        )}
      </div>

      {/* 연락받을 방법 */}
      <fieldset className="field" aria-describedby="h-method">
        <legend className="field__label">
          연락받을 방법<span className="field__req">필수</span>
        </legend>
        <p className="field__help" id="h-method">
          고르신 방법으로만 연락드립니다.
        </p>
        <div className="choice-row">
          {contactMethods.map((m, i) => (
            <label className="choice" key={m.id}>
              <input
                ref={i === 0 ? firstMethodRef : undefined}
                type="radio"
                name="method"
                value={m.id}
                checked={method === m.id}
                onChange={() => {
                  setMethod(m.id);
                  setContactValue("");
                  requestAnimationFrame(() => contactRef.current?.focus());
                }}
              />
              <span>{m.label}</span>
            </label>
          ))}
        </div>
        <div className={`reveal${method ? " is-open" : ""}`} inert={!method}>
          <div>
            <div className="reveal__inner">
              <label className="sr-only" htmlFor="f-contact">
                {currentMethod?.field ?? "연락처"}
              </label>
              <input
                ref={contactRef}
                id="f-contact"
                className="input"
                type={currentMethod?.type ?? "text"}
                inputMode={method === "phone" ? "tel" : method === "email" ? "email" : undefined}
                autoComplete={currentMethod?.autoComplete}
                placeholder={currentMethod?.field}
                value={contactValue}
                onChange={(e) => setContactValue(e.target.value)}
                aria-invalid={!!errors.contactValue}
                aria-describedby={errors.contactValue ? "e-contact" : undefined}
                maxLength={120}
              />
              {method === "kakao" && site.kakaoChannelUrl && (
                <a className="kakao-link" href={site.kakaoChannelUrl} target="_blank" rel="noopener noreferrer">
                  아이디 대신 카카오톡 채널로 바로 문의하기<span className="new-tab">(새 탭)</span>
                </a>
              )}
            </div>
          </div>
        </div>
        {errors.contactValue && (
          <p className="field__error" id="e-contact">
            {errors.contactValue}
          </p>
        )}
      </fieldset>

      {/* 인스타 주소 */}
      <div className="field">
        <label className="field__label" htmlFor="f-insta">
          인스타 주소<span className="field__opt">선택</span>
        </label>
        <p className="field__help" id="h-insta">
          미리 보고 상담을 준비합니다.
        </p>
        <input
          id="f-insta"
          className="input"
          type="text"
          placeholder="@아이디 또는 주소"
          value={instagram}
          onChange={(e) => setInstagram(e.target.value)}
          aria-describedby="h-insta"
          maxLength={200}
        />
      </div>

      {/* 하고 싶은 일 */}
      <fieldset className="field">
        <legend className="field__label">
          하고 싶은 일<span className="field__opt">선택</span>
        </legend>
        {/* 업종마다 한 줄. 이름이 같은 '판매하기'도 업종이 달라 따로 고릅니다. */}
        {bizes.map((b) => (
          <div className="choice-group" key={b.id}>
            <span className="choice-group__k" aria-hidden="true">
              {b.name}
            </span>
            <div className="choice-row">
              {scopeSets[b.id].map(({ id }) => (
                <label className="choice" key={id}>
                  <input
                    type="radio"
                    name="scope"
                    value={id}
                    checked={scope === id}
                    onChange={() => setScope(id)}
                    aria-label={`${b.name} ${scopeLabel[id]}`}
                  />
                  <span>{scopeLabel[id]}</span>
                </label>
              ))}
            </div>
          </div>
        ))}
        <div className="choice-row choice-row--unsure">
          <label className="choice">
            <input
              type="radio"
              name="scope"
              value="unsure"
              checked={scope === "unsure"}
              onChange={() => setScope("unsure")}
            />
            <span>{scopeLabel.unsure}</span>
          </label>
        </div>
      </fieldset>

      {/* 손님이 자주 망설이는 점 */}
      <div className="field">
        <label className="field__label" htmlFor="f-hesitation">
          손님이 자주 망설이는 점<span className="field__opt">선택</span>
        </label>
        <p className="field__help" id="h-hesitation">
          예: 초보도 할 수 있는지 자주 물어보세요.
        </p>
        <textarea
          id="f-hesitation"
          className="textarea"
          value={hesitation}
          onChange={(e) => setHesitation(e.target.value)}
          aria-describedby="h-hesitation"
          maxLength={2000}
        />
      </div>

      {/* 개인정보 수집 동의 */}
      <div className="field">
        <div className="consent">
          <input
            ref={consentRef}
            id="f-consent"
            type="checkbox"
            checked={consent}
            onChange={(e) => setConsent(e.target.checked)}
            aria-invalid={!!errors.consent}
            aria-describedby={`consent-detail${errors.consent ? " e-consent" : ""}`}
          />
          <label htmlFor="f-consent" className="field__label" style={{ marginBottom: 0 }}>
            개인정보 수집과 이용에 동의합니다<span className="field__req">필수</span>
          </label>
        </div>
        <dl className="consent-detail" id="consent-detail">
          <div>
            <dt>모으는 항목: </dt>
            <dd>이름 또는 상호, 연락처, (적으신 경우) 인스타 주소와 상담 내용</dd>
          </div>
          <div>
            <dt>쓰는 목적: </dt>
            <dd>상담 신청 확인과 연락</dd>
          </div>
          <div>
            <dt>보관 기간: </dt>
            <dd>{site.privacyRetention}, 그 뒤 바로 지웁니다</dd>
          </div>
          <div>
            <dt>거부할 권리: </dt>
            <dd>동의하지 않을 수 있으며, 이 경우 신청서로는 상담을 받을 수 없습니다.</dd>
          </div>
          <div style={{ marginTop: 8 }}>
            <Link href="/privacy" className="link" style={{ fontSize: 14 }}>
              개인정보처리방침 전문 보기
            </Link>
          </div>
        </dl>
        {errors.consent && (
          <p className="field__error" id="e-consent">
            {errors.consent}
          </p>
        )}
      </div>

      {/* 스팸 방지 숨은 칸 */}
      <div className="hp" aria-hidden="true">
        <label htmlFor="f-website">웹사이트</label>
        <input
          id="f-website"
          type="text"
          tabIndex={-1}
          autoComplete="off"
          value={website}
          onChange={(e) => setWebsite(e.target.value)}
        />
      </div>

      <div className="form__submit">
        <button type="submit" className="btn" disabled={sending} aria-disabled={sending}>
          {sending ? "보내는 중…" : "상담 신청 보내기"}
        </button>
        <p className="form__status form__status--error" role="alert">
          {status === "failed" ? messages.failed : ""}
        </p>
      </div>
    </form>
  );
}
