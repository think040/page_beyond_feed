"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { Logo } from "./Logo";
import { ScrollProgress } from "./ScrollProgress";

const links = [
  { href: "/work", label: "만든 홈페이지" },
  { href: "/price", label: "제작 범위와 가격" },
  { href: "/about", label: "만드는 사람" },
];

export function Header() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => setOpen(false), [pathname]);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <header className={`site-header${scrolled ? " is-scrolled" : ""}`}>
      <div className="container site-header__inner">
        <Logo />
        <nav className="nav" aria-label="주 메뉴">
          {links.map((l) => (
            <Link key={l.href} href={l.href} aria-current={pathname === l.href ? "page" : undefined}>
              {l.label}
            </Link>
          ))}
        </nav>
        <div className="header-actions">
          {pathname !== "/contact" && (
            <Link href="/contact" className="btn btn-sm">
              상담하기
              <span className="btn-arrow" aria-hidden="true">→</span>
            </Link>
          )}
          <button
            type="button"
            className="menu-btn"
            aria-expanded={open}
            aria-controls="mobile-nav"
            onClick={() => setOpen((v) => !v)}
          >
            <span className="menu-btn__bars" aria-hidden="true" />
            <span className="sr-only">{open ? "메뉴 닫기" : "메뉴 열기"}</span>
          </button>
        </div>
      </div>
      <div id="mobile-nav" className={`mobile-nav${open ? " is-open" : ""}`} inert={!open}>
        <div>
          <nav className="container" aria-label="휴대폰 메뉴">
            <ul>
              {links.map((l) => (
                <li key={l.href}>
                  <Link
                    href={l.href}

                    aria-current={pathname === l.href ? "page" : undefined}
                  >
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        </div>
      </div>
      {pathname === "/" && <ScrollProgress />}
    </header>
  );
}
