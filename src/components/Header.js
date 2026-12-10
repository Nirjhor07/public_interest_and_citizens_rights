"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { SITE_INFO } from "@/data/siteData";
import ExternalLinkIcon from "./ExternalLinkIcon";

function NavigationLinks({ onNavigate }) {
  return (
    <>
      <Link
        href="/"
        onClick={onNavigate}
        className="nav-link"
      >
        হোম
      </Link>
      <Link
        href="/#rights"
        onClick={onNavigate}
        className="nav-link"
      >
        নাগরিক অধিকার
      </Link>
      <Link
        href="/contact"
        onClick={onNavigate}
        className="nav-link"
      >
        যোগাযোগ
      </Link>
      <a
        href={SITE_INFO.facebookUrl}
        target="_blank"
        rel="noopener noreferrer"
        onClick={onNavigate}
        className="nav-facebook"
      >
        Facebook পেজ
        <ExternalLinkIcon />
      </a>
    </>
  );
}

export default function Header() {
  const [logoError, setLogoError] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="site-header">
      <div className="site-container header-inner">
        <Link href="/" className="brand">
          {!logoError && (
            <Image
              src={SITE_INFO.logoPath}
              alt=""
              className="brand-logo"
              width={43}
              height={43}
              onError={() => setLogoError(true)}
            />
          )}
          <span className="brand-copy">
            <span className="brand-name">{SITE_INFO.name}</span>
            <span className="brand-caption">নাগরিক অধিকার ও জনস্বার্থ</span>
          </span>
        </Link>

        <nav aria-label="প্রধান নেভিগেশন" className="desktop-nav">
          <NavigationLinks />
        </nav>

        <button
          type="button"
          className="mobile-menu-button"
          aria-expanded={menuOpen}
          aria-controls="mobile-nav"
          aria-label={menuOpen ? "মেনু বন্ধ করুন" : "মেনু খুলুন"}
          onClick={() => setMenuOpen((open) => !open)}
        >
          {menuOpen ? (
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" aria-hidden="true">
              <path d="m6 6 12 12M18 6 6 18" strokeWidth="1.8" strokeLinecap="round" />
            </svg>
          ) : (
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" aria-hidden="true">
              <path d="M4 7h16M4 12h16M4 17h16" strokeWidth="1.8" strokeLinecap="round" />
            </svg>
          )}
        </button>
      </div>

      {menuOpen && (
        <nav
          id="mobile-nav"
          aria-label="মোবাইল নেভিগেশন"
          className="site-container mobile-nav"
        >
          <NavigationLinks onNavigate={() => setMenuOpen(false)} />
        </nav>
      )}
    </header>
  );
}
