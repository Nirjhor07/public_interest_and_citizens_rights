import Link from "next/link";
import { SITE_INFO } from "@/data/siteData";
import ExternalLinkIcon from "./ExternalLinkIcon";

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="site-container">
        <div className="footer-main">
          <div className="footer-brand">
            <p className="footer-brand-name">{SITE_INFO.name}</p>
            <p className="footer-disclaimer">
              {SITE_INFO.legalDisclaimer}{" "}
              <Link href="https://moha.gov.bd/pages/static-pages/694032c735ce18e1c0562460">আইনগত সতর্কতা পড়ুন</Link>
            </p>
          </div>

          <div className="footer-contact">
            <p className="footer-contact-title">যোগাযোগ</p>
            <a href={SITE_INFO.phoneUrl}>ফোন: {SITE_INFO.phone}</a>
            <a href={SITE_INFO.emailUrl}>ইমেইল: {SITE_INFO.email}</a>
          </div>

          <nav aria-label="ফুটার নেভিগেশন" className="footer-nav">
            <Link href="/">হোম</Link>
            <Link href="/#rights">নাগরিক অধিকার</Link>
            <Link href="/contact">যোগাযোগ</Link>
            <a
              href={SITE_INFO.facebookUrl}
              target="_blank"
              rel="noopener noreferrer"
            >
              Facebook পেজ
              <ExternalLinkIcon />
            </a>
          </nav>
        </div>

        <div className="footer-copyright">
          © ২০২৬ {SITE_INFO.name}। সর্বস্বত্ব সংরক্ষিত।
        </div>
      </div>
    </footer>
  );
}
