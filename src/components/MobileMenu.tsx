"use client";

import { business } from "@/config/business";
import type { Dict } from "@/i18n/ru";
import { Menu, X } from "lucide-react";
import { useState, type ReactNode } from "react";

type MobileMenuProps = {
  dict: Dict;
  links: { href: string; label: string }[];
  languageLink: ReactNode;
};

export function MobileMenu({ dict, links, languageLink }: MobileMenuProps) {
  const [open, setOpen] = useState(false);

  return (
    <div className="lg:hidden" onKeyDown={(event) => event.key === "Escape" && setOpen(false)}>
      <button
        type="button"
        aria-expanded={open}
        aria-controls="mobile-menu"
        aria-label={open ? dict.nav.closeMenu : dict.nav.openMenu}
        onClick={() => setOpen(!open)}
        className="flex size-11 items-center justify-center"
      >
        {open ? <X aria-hidden="true" /> : <Menu aria-hidden="true" />}
      </button>
      <nav
        id="mobile-menu"
        hidden={!open}
        aria-label={dict.nav.label}
        className="absolute inset-x-0 top-16 border-t border-ivory/20 bg-night px-4 pb-6"
      >
        <ul onClick={() => setOpen(false)}>
          {links.map((link) => (
            <li key={link.href}>
              <a href={link.href} className="flex min-h-12 items-center text-lg">
                {link.label}
              </a>
            </li>
          ))}
          <li>
            <a
              href={`tel:${business.phoneE164}`}
              data-track="click_call"
              data-location="mobile_menu"
              className="flex min-h-12 items-center text-lg"
            >
              {business.phoneDisplay}
            </a>
          </li>
          <li className="text-lg">{languageLink}</li>
        </ul>
      </nav>
    </div>
  );
}
