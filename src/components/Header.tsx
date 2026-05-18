"use client";

import { Menu, X } from "lucide-react";
import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import { navItems, site } from "../data/site";
import AppLink from "./AppLink";
import Button from "./Button";

export default function Header() {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  return (
    <header className="site-header">
      <AppLink href="/" className="brand" aria-label={`${site.shortName} トップページ`}>
        <span className="brand-mark" aria-hidden="true">
          港
        </span>
        <span className="brand-copy">
          <strong>{site.shortName}</strong>
          <small>{site.englishName}</small>
        </span>
      </AppLink>

      <nav id="global-nav" className={`global-nav ${open ? "is-open" : ""}`} aria-label="主要ナビゲーション">
        {navItems.map((item) => (
          <AppLink key={item.href} href={item.href} onClick={() => setOpen(false)}>
            {item.label}
          </AppLink>
        ))}
      </nav>

      <Button href="/contact" className="header-cta">
        初回相談を予約する
      </Button>

      <button
        className="menu-button"
        type="button"
        aria-label={open ? "メニューを閉じる" : "メニューを開く"}
        aria-expanded={open}
        aria-controls="global-nav"
        onClick={() => setOpen((value) => !value)}
      >
        {open ? <X size={23} aria-hidden="true" /> : <Menu size={23} aria-hidden="true" />}
      </button>
    </header>
  );
}
