import Link from "next/link";
import Image from "next/image";
import { RIGHTS_LIST, SITE_INFO } from "@/data/siteData";
import RightCard from "@/components/RightCard";
import ExternalLinkIcon from "@/components/ExternalLinkIcon";

export default function HomePage() {
  return (
    <div className="home-page">
      <section className="hero-section">
        <div className="site-container hero-layout">
          <div className="hero-copy">
            <p className="eyebrow">
              <span className="eyebrow-mark" aria-hidden="true" />
              নাগরিক অধিকার · জনস্বার্থ
            </p>
            <h1>নিজের অধিকার জানুন, সচেতন হোন</h1>
            <p className="hero-description">
              বাংলাদেশের নাগরিক অধিকার সম্পর্কে জানুন সহজ ভাষায়, সংবিধানের
              সূত্রসহ। তথ্য বুঝুন, মূল আইন পড়ুন, সচেতন আলোচনায় যুক্ত হোন।
            </p>
            <div className="hero-actions">
              <a className="button button-primary" href="#rights">
                অধিকারগুলো দেখুন
                <span aria-hidden="true">↓</span>
              </a>
              <a
                className="button button-outline"
                href={SITE_INFO.facebookUrl}
                target="_blank"
                rel="noopener noreferrer"
              >
                Facebook পেজে যান
                <ExternalLinkIcon />
              </a>
            </div>
            <p className="hero-note">
              সাধারণ সচেতনতার জন্য · ব্যক্তিগত আইনগত পরামর্শ নয়
            </p>
          </div>

          <figure className="hero-visual">
            <Image
              src="/images/dhaka-community.jpg"
              alt="ঢাকায় একটি সেতুর ওপর দাঁড়িয়ে থাকা মানুষের দল"
              width={1600}
              height={900}
              fetchPriority="high"
            />
            <figcaption className="photo-credit">
              <span>জনজীবন ও নাগরিক কণ্ঠ</span>
              <a
                href="https://unsplash.com/photos/a-group-of-people-standing-on-a-bridge-fu5DeEnDm1s"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="ছবির উৎস Unsplash-এ দেখুন (নতুন ট্যাবে খুলবে)"
              >
                ছবি: Refat Ul Islam / Unsplash
              </a>
            </figcaption>
            <div className="image-note" aria-hidden="true">
              <span className="image-note-icon">01</span>
              <span>জানুন · বুঝুন · অংশ নিন</span>
            </div>
          </figure>
        </div>
      </section>

      <section className="intro-section" aria-labelledby="intro-heading">
        <div className="site-container intro-layout">
          <div>
            <p className="section-kicker">এই উদ্যোগ সম্পর্কে</p>
            <h2 id="intro-heading">অধিকার জানা হোক সহজ ও সবার জন্য</h2>
          </div>
          <div className="intro-copy">
            <p>
              {SITE_INFO.name} নাগরিক অধিকার ও জনস্বার্থ বিষয়ে সচেতনতা
              বৃদ্ধির একটি উদ্যোগ। এখানে সংবিধানে উল্লেখিত কয়েকটি মৌলিক অধিকার
              সহজ ভাষায় তুলে ধরা হয়েছে।
            </p>
            <p>
              প্রতিটি বিষয়ের সঙ্গে সংশ্লিষ্ট অনুচ্ছেদ ও মূল আইন পড়ার লিংক
              রয়েছে—যাতে সংক্ষিপ্ত পরিচিতির পাশাপাশি নির্ভরযোগ্য সূত্রও পাওয়া
              যায়।
            </p>
          </div>
        </div>
      </section>

      <section id="rights" className="rights-section">
        <div className="site-container">
          <div className="section-heading">
            <div>
              <p className="section-kicker">বাংলাদেশের সংবিধান</p>
              <h2>মৌলিক নাগরিক অধিকার</h2>
              <p className="section-description">
                নিচের সংক্ষিপ্ত পরিচিতিগুলো প্রাথমিক ধারণার জন্য। বিস্তারিত
                জানতে সংশ্লিষ্ট অনুচ্ছেদ ও মূল আইন পড়ুন।
              </p>
            </div>
            <span className="rights-count" aria-hidden="true">
              {String(RIGHTS_LIST.length).padStart(2, "0")} বিষয়
            </span>
          </div>

          <div className="rights-grid">
            {RIGHTS_LIST.map((right, index) => (
              <RightCard key={right.id} right={right} index={index} />
            ))}
          </div>

          <div className="constitution-panel">
            <div className="constitution-image">
              <Image
                src="/images/justice.jpg"
                alt="কাঠের বিচারকের হাতুড়ি—আইন বিষয়ে সচেতনতার প্রতীকী ছবি"
                width={1000}
                height={1500}
                loading="lazy"
              />
              <a
                className="photo-credit"
                href="https://unsplash.com/photos/a-wooden-judges-hammer-on-top-of-a-table-RnfF8SXkzRw"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="ছবির উৎস Unsplash-এ দেখুন (নতুন ট্যাবে খুলবে)"
              >
                ছবি: Wesley Tingey / Unsplash
              </a>
            </div>
            <div className="constitution-copy">
              <p className="section-kicker">প্রাথমিক সারাংশের বাইরে</p>
              <h3>মূল সংবিধান থেকে জানুন</h3>
              <p>
                এখানে দেওয়া বিবরণগুলো সংক্ষিপ্ত পরিচিতি মাত্র। নির্দিষ্ট
                প্রয়োগ, ব্যতিক্রম ও পূর্ণ ভাষা জানতে সংবিধানের মূল পাঠ দেখুন।
              </p>
              <a
                className="text-link"
                href={SITE_INFO.constitutionUrl}
                target="_blank"
                rel="noopener noreferrer"
              >
                সংবিধানে মৌলিক অধিকার পড়ুন
                <ExternalLinkIcon />
              </a>
              <p className="legal-review-note">
                {SITE_INFO.legalVerificationNote}
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="discussion-section">
        <div className="site-container discussion-layout">
          <div>
            <p className="section-kicker">আলোচনায় যুক্ত হোন</p>
            <h2>আপনার কোনো প্রশ্ন আছে?</h2>
            <p>
              নাগরিক অধিকার বা জনস্বার্থের কোনো বিষয় নিয়ে প্রশ্ন করতে কিংবা
              আলোচনা করতে আমাদের Facebook পেজে যান।
            </p>
          </div>
          <div className="discussion-action">
            <a
              className="button button-light"
              href={SITE_INFO.facebookUrl}
              target="_blank"
              rel="noopener noreferrer"
            >
              Facebook পেজে যান
              <ExternalLinkIcon />
            </a>
            <p className="privacy-note">
              প্রকাশ্যে পোস্ট করার আগে ব্যক্তিগত বা সংবেদনশীল তথ্য শেয়ার করা
              থেকে বিরত থাকুন।
            </p>
          </div>
        </div>
      </section>

      <section id="disclaimer" className="disclaimer-section">
        <div className="site-container disclaimer-card">
          <div className="disclaimer-symbol" aria-hidden="true">
            i
          </div>
          <div>
            <h2>আইনগত সতর্কতা</h2>
            <p>{SITE_INFO.legalDisclaimer}</p>
          </div>
          <Link className="text-link" href="/contact">
            যোগাযোগ
            <span aria-hidden="true">→</span>
          </Link>
        </div>
      </section>
    </div>
  );
}
