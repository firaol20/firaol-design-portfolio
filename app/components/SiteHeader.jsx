"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

/** Shared site header used across pages to keep navigation consistent. */
export default function SiteHeader({ isHome = false }) {
  const pathname = usePathname() || "";
  const isDesignNotes = pathname.startsWith("/design-evaluation");
  const isWork = pathname.startsWith("/work");

  return (
    <header className="site-header">
      {isHome ? (
        <a className="wordmark" href="#top" aria-label="Firaol Bashada home">
          Firaol<span>.</span>
        </a>
      ) : (
        <Link className="wordmark" href="/" aria-label="Firaol Bashada home">
          Firaol<span>.</span>
        </Link>
      )}
      <nav aria-label="Main navigation">
        {isHome ? (
          <>
            <a href="#work">Work</a>
            <Link href="/design-evaluation">Design Notes</Link>
            <a href="#approach">Approach</a>
            <a href="#about">About</a>
          </>
        ) : (
          <>
            <Link
              href="/#work"
              className={isWork ? "active" : undefined}
              aria-current={isWork ? "page" : undefined}
            >
              Work
            </Link>
            <Link
              href="/design-evaluation"
              className={isDesignNotes ? "active" : undefined}
              aria-current={isDesignNotes ? "page" : undefined}
            >
              Design Notes
            </Link>
            <Link href="/#approach">Approach</Link>
            <Link href="/#about">About</Link>
          </>
        )}
      </nav>
      <a className="header-contact" href="mailto:design.with.firaol@gmail.com">
        Let&apos;s talk <span aria-hidden="true">↗</span>
      </a>
    </header>
  );
}
