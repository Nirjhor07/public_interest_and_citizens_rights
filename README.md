# Public Interest & Citizen’s Rights

নাগরিক অধিকার ও জনস্বার্থ বিষয়ে সচেতনতামূলক একটি static, lightweight এবং responsive Next.js ওয়েবসাইট।

## ১. Project Install ও Run করার নিয়ম

```bash
npm install
npm run dev
```

ব্রাউজারে `http://localhost:3000` ওপেন করুন।

## ২. Logo এবং Image পরিবর্তনের নিয়ম

- **Logo:** `public/Logo.png` ফাইলে লোগো রাখা আছে। লোগো পরিবর্তন করতে চাইলে `public/Logo.png` ফাইলটি প্রতিস্থাপন করুন (অথবা `src/data/siteData.js`-এ `logoPath` আপডেট করুন)। লোগো ফাইল না থাকলে ওয়েবসাইটের নাম text হিসেবে দেখাবে।
- **Website Photos:** `public/images/` ফোল্ডারে ওয়েবসাইটের ছবি রাখা হয়েছে। হোমপেজের hero image `dhaka-community.jpg` এবং সংবিধান-সংক্রান্ত পরিচিতি `justice.jpg`; ছবি বদলালে `src/app/page.js`-এ সংশ্লিষ্ট path ও alt text-ও আপডেট করুন। নাগরিক অধিকার কার্ডে স্থানীয় SVG icon ব্যবহার করা হয়।

## ৩. Text, Facebook Link ও Address পরিবর্তনের নিয়ম

সব মূল তথ্য, ঠিকানা, Facebook লিংক এবং নাগরিক অধিকারের তালিকা `src/data/siteData.js` ফাইলে রাখা হয়েছে:
- `SITE_INFO.facebookUrl`: Facebook পেজের লিংক
- `SITE_INFO.phone`, `SITE_INFO.email`, `SITE_INFO.whatsappUrl`: ফোন, ইমেইল ও WhatsApp যোগাযোগের তথ্য
- `SITE_INFO.address`: বাংলা ও ইংরেজি ঠিকানা
- `SITE_INFO.constitutionUrl`: বাংলাদেশ সংবিধানের মৌলিক অধিকার লিংক
- `RIGHTS_LIST`: মৌলিক অধিকারের কার্ডগুলোর শিরোনাম, বিবরণ ও অনুচ্ছেদ

## ৪. Static Build ও Deployment-এর নিয়ম

`next.config.mjs`-এ `output: "export"` সক্রিয় করা আছে। Static ফাইল তৈরি করতে:

```bash
npm run build
```

এতে `out/` ফোল্ডারে সম্পূর্ণ static HTML/CSS/JS তৈরি হবে, যা Vercel, Netlify, Cloudflare Pages বা যেকোনো static hosting-এ deploy করা যাবে।

## ৫. ব্যবহৃত Image-এর Source ও Licence

- `public/Logo.png`: প্রজেক্টের নিজস্ব লোগো।
- `public/images/dhaka-community.jpg`: Refat Ul Islam, [Unsplash photo](https://unsplash.com/photos/a-group-of-people-standing-on-a-bridge-fu5DeEnDm1s).
- `public/images/justice.jpg`: Wesley Tingey, [Unsplash photo](https://unsplash.com/photos/a-wooden-judges-hammer-on-top-of-a-table-RnfF8SXkzRw).
- ছবি দুটো Unsplash License-এর অধীনে ব্যবহৃত; ওই লাইসেন্সে attribution বাধ্যতামূলক নয়। এই প্রকল্পে আলোকচিত্রীর নাম ও উৎস লিংক দেওয়া হয়েছে। অধিকার কার্ডের SVG icon-গুলো প্রকল্পের নিজস্ব।
