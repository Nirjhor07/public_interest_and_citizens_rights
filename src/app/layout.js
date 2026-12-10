import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

export const metadata = {
  title: "Public Interest & Citizen’s Rights | নাগরিক অধিকার সচেতনতা",
  description:
    "বাংলাদেশে নাগরিকদের মৌলিক অধিকার সহজ ভাষায় জানার ও জনস্বার্থের বিষয়ে আলোচনায় যুক্ত হওয়ার সচেতনতামূলক ওয়েবসাইট।",
  openGraph: {
    title: "Public Interest & Citizen’s Rights",
    description:
      "নিজের অধিকার জানুন, সচেতন হোন। বাংলাদেশে নাগরিকদের মৌলিক অধিকার সম্পর্কে সহজ ও প্রাথমিক ধারণা।",
    type: "website",
    locale: "bn_BD",
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="bn" className="h-full antialiased" data-scroll-behavior="smooth">
      <body className="min-h-full flex flex-col bg-[var(--background)] text-[var(--foreground)]">
        <a className="skip-link" href="#main-content">
          মূল কনটেন্টে যান
        </a>
        <Header />
        <main id="main-content" className="flex-1">
          {children}
        </main>
        <Footer />
      </body>
    </html>
  );
}
