"use client";

import Link from "next/link";
import { useState } from "react";
import { site } from "@/content/site";
import { LogoMark } from "./LogoMark";

/** 글자 로고 + 새싹 마크. PC에서 올리면 마크가 다시 자라고 '너머'의 자간이 넓어집니다. */
export function Logo() {
  const [replay, setReplay] = useState(0);
  return (
    <Link
      href="/"
      className="logo"
      aria-label={`${site.name} ${site.tagline}, 처음으로`}
      onMouseEnter={() => setReplay((n) => n + 1)}
    >
      <LogoMark size={34} replay={replay} />
      <span className="logo__mark" aria-hidden="true">
        피드<span className="logo__beyond">너머</span>
      </span>
      <span className="logo__tag" aria-hidden="true">
        {site.tagline}
      </span>
    </Link>
  );
}
