"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";

const navItems = [
  { href: "/infos", label: "お知らせ" },
  { href: "/rent", label: "賃貸物件" },
  { href: "/deal", label: "売買物件" },
  { href: "/company", label: "会社概要" },
  { href: "/contact", label: "お問い合わせ" },
];

export function SiteHeader() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  return (
    <header className="border-b border-stone-200 bg-white">
      <div className="mx-auto flex w-full max-w-6xl items-center justify-between gap-3 px-4 py-3 sm:px-6">
        <Link href="/" className="shrink-0" aria-label="太陽不動産株式会社">
          <Image
            src="/brand/logo.png"
            alt="太陽不動産株式会社"
            width={676}
            height={176}
            priority
            className="h-12 w-auto sm:h-14"
          />
        </Link>
        <button
          type="button"
          className="grid size-10 place-items-center rounded-md text-stone-800 hover:bg-stone-100 sm:hidden border"
          aria-expanded={open}
          aria-controls="site-menu"
          onClick={() => setOpen((current) => !current)}
        >
          <MenuIcon open={open} />
          <span className="sr-only">{open ? "メニューを閉じる" : "メニューを開く"}</span>
        </button>
        <nav aria-label="主要" className="hidden flex-wrap gap-x-4 gap-y-2 text-sm font-medium sm:flex">
          {navItems.map((item) => (
            <NavLink key={item.href} href={item.href} label={item.label} />
          ))}
        </nav>
      </div>
      <nav
        id="site-menu"
        aria-label="主要"
        className={`${open ? "flex" : "hidden"} flex-col border-t border-stone-200 px-4 py-2 text-sm underline font-medium sm:hidden`}
        style={{ backgroundColor: "#faf3f3" }}
      >
        {navItems.map((item) => (
          <NavLink key={item.href} href={item.href} label={item.label} />
        ))}
      </nav>
    </header>
  );
}

function NavLink({ href, label }: { href: string; label: string }) {
  return (
    <Link
      href={href}
      className="py-3 text-stone-700 underline decoration-transparent underline-offset-4 hover:text-sky-900 hover:decoration-sky-900 sm:py-0"
    >
      {label}
    </Link>
  );
}

function MenuIcon({ open }: { open: boolean }) {
  return (
    <svg viewBox="0 0 24 24" className="size-6" aria-hidden="true">
      {open ? (
        <path
          d="M6 6l12 12M18 6 6 18"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.75"
          strokeLinecap="round"
        />
      ) : (
        <path
          d="M4 7h16M4 12h16M4 17h16"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.75"
          strokeLinecap="round"
        />
      )}
    </svg>
  );
}
