
import Link from "next/link";
import { SITE_INFO } from "@/data/siteData";
import ExternalLinkIcon from "@/components/ExternalLinkIcon";

export const metadata = {
  title: "যোগাযোগ | Public Interest & Citizen’s Rights",
  description:
    "Public Interest & Citizen’s Rights-এর ঠিকানা এবং Facebook পেজে যোগাযোগের তথ্য।",
};

export default function ContactPage() {
  return (
    <div className="contact-page">
      <div className="site-container">
        <header className="contact-hero">
          <p className="section-kicker">সরাসরি যোগাযোগ</p>
          <h1>যোগাযোগ করুন</h1>
          <p>
            নাগরিক অধিকার বা জনস্বার্থের বিষয়ে আলোচনা করতে Facebook পেজে
            যোগাযোগ করুন। ঠিকানাটি নিচে দেওয়া হলো।
          </p>
        </header>

        <div className="contact-grid">
          <section className="contact-card" aria-labelledby="address-heading">
            <p className="section-kicker">ঢাকা, বাংলাদেশ</p>
            <h2 id="address-heading">ঠিকানা</h2>

            <address className="contact-address">
              <div>
                {SITE_INFO.address.bn.map((line) => (
                  <p key={line}>{line}</p>
                ))}
              </div>

              <div className="address-en">
                {SITE_INFO.address.en.map((line) => (
                  <p key={line}>{line}</p>
                ))}
              </div>
            </address>

            {/* Phone and Email */}
            <div className="mt-5 space-y-3 text-sm leading-7">
              <p>
                <strong className="font-semibold">ফোন:</strong>{" "}
                <a
                  href="tel:+8801886335544"
                  className="text-inherit transition-colors hover:underline"
                >
                  +880 1886335544
                </a>
              </p>

              <p>
                <strong className="font-semibold">ইমেইল:</strong>{" "}
                <a
                  href="mailto:cromwelllppr2@gmail.com"
                  className="break-all text-inherit transition-colors hover:underline"
                >
                  cromwelllppr2@gmail.com
                </a>
              </p>
            </div>

            <div className="contact-buttons">
              <a
                className="button button-primary"
                href={SITE_INFO.facebookUrl}
                target="_blank"
                rel="noopener noreferrer"
              >
                Facebook-এ যোগাযোগ করুন
                <ExternalLinkIcon />
              </a>

              <a
                className="button button-outline"
                href={SITE_INFO.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
              >
                WhatsApp-এ যোগাযোগ করুন
                <ExternalLinkIcon />
              </a>

              <a
                className="button button-outline"
                href={SITE_INFO.googleMapsUrl}
                target="_blank"
                rel="noopener noreferrer"
              >
                Google Maps-এ ঠিকানা দেখুন
                <ExternalLinkIcon />
              </a>
            </div>
          </section>

          <aside className="contact-card contact-help-card">
            <div>
              <p className="section-kicker">প্রশ্ন ও আলোচনা</p>
              <h2>কথা বলুন আমাদের Facebook পেজে</h2>
              <p>
                ওয়েবসাইটে যোগাযোগ ফর্ম নেই। প্রশ্ন বা আলোচনার জন্য Facebook
                পেজ ব্যবহার করুন। ব্যক্তিগত বা সংবেদনশীল তথ্য প্রকাশ্যে শেয়ার
                করবেন না।
              </p>
            </div>

            <a
              className="button button-light"
              href={SITE_INFO.facebookUrl}
              target="_blank"
              rel="noopener noreferrer"
            >
              Facebook পেজে যান
              <ExternalLinkIcon />
            </a>
          </aside>
        </div>

        <Link href="/" className="contact-back">
          <span aria-hidden="true">←</span>
          হোমপেজে ফিরে যান
        </Link>
      </div>
    </div>
  );
}
