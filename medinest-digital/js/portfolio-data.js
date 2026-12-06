/* =============================================================
   PORTFOLIO — প্রতিটি ক্যাটাগরি একটি ক্যারোসেল (স্লাইডার)
   -------------------------------------------------------------
   ছবি যোগ করার নিয়ম:
   1) ছবিটি সঠিক ফোল্ডারে আপলোড করুন:
        images/portfolio/printing/        → মেডিক্যাল ও ক্লিনিক প্রিন্টিং
        images/portfolio/social-media/    → হেলথ অ্যাওয়ারনেস / সোশ্যাল মিডিয়া পোস্ট
        images/portfolio/posters/         → পোস্টার ডিজাইন
        images/portfolio/websites/        → ডাক্তার ও ক্লিনিকের ওয়েবসাইট
        images/portfolio/google-profile/  → গুগল প্রোফাইল
        images/portfolio/software/        → ক্লিনিক সফটওয়্যার ও অ্যাপ
   2) নিচে সেই ক্যাটাগরির  imgs: [ ... ]  তালিকায় ফাইলের নামটা একটা লাইনে যোগ করুন:
        "images/portfolio/printing/prescription-pad-dr-das.jpg",
      (প্রতিটি নাম "..." এর মধ্যে, শেষে কমা , দিন)
   3) তালিকার প্রথম ছবিটাই কার্ডে প্রথমে দেখাবে। ক্রম বদলাতে লাইনগুলো উপর-নিচ করুন।
   ছবি মুছতে: সেই লাইনটা মুছে দিন।

   টিপস: ছবি jpg / png / webp, প্রস্থ ১২০০ পিক্সেলের মতো, ৩০০ KB-এর কম।
   ফাইলের নাম ইংরেজিতে, ফাঁকা জায়গা ছাড়া (যেমন  opd-file-1.jpg).
   bg = ছবির চারপাশে ফাঁকা জায়গা থাকলে তার রং (ছবি পুরোটা দেখানো হয়, কাটা পড়ে না)।
   cat = website | app | poster | social | google | print  (ফিল্টারের জন্য, বদলাবেন না)
   ============================================================= */
window.PORTFOLIO = [
  {
    cat: "website", en: "Doctor & Clinic Websites", bn: "ডাক্তার ও ক্লিনিকের ওয়েবসাইট", bg: "#022b39",
    imgs: [
      "images/portfolio/websites/01-doctor-clinic-websites.webp",
      "images/portfolio/websites/02-clinic-website.svg",
      "images/portfolio/websites/03-pharmacy-website.svg"
    ]
  },
  {
    cat: "app", en: "Clinic Software & Apps", bn: "ক্লিনিক সফটওয়্যার ও অ্যাপ", bg: "#012532",
    imgs: [
      "images/portfolio/software/01-clinic-software-apps.webp",
      "images/portfolio/software/02-opd-software.svg"
    ]
  },
  {
    cat: "print", en: "Medical & Clinic Printing", bn: "মেডিক্যাল ও ক্লিনিক প্রিন্টিং", bg: "#012331",
    imgs: [
      "images/portfolio/printing/01-medical-clinic-printing.webp",
      "images/portfolio/printing/02-prescription-pad.svg",
      "images/portfolio/printing/03-opd-file-envelope.svg",
      "images/portfolio/printing/04-pharmacy-bag.svg",
      "images/portfolio/printing/05-id-cards.svg",
      "images/portfolio/printing/06-flex-banner.svg"
    ]
  },
  {
    cat: "google", en: "Google Profile Management", bn: "গুগল প্রোফাইল ম্যানেজমেন্ট", bg: "#f8fdfc",
    imgs: [
      "images/portfolio/google-profile/01-google-profile.webp",
      "images/portfolio/google-profile/02-clinic-profile.svg"
    ]
  },
  {
    cat: "social", en: "Health Awareness Posts", bn: "স্বাস্থ্য সচেতনতা পোস্ট", bg: "#f9fbfa",
    imgs: [
      "images/portfolio/social-media/01-health-awareness.webp",
      "images/portfolio/social-media/02-instagram-page.svg"
    ]
  },
  {
    cat: "poster", en: "Poster Design", bn: "পোস্টার ডিজাইন", bg: "#eef1fb",
    imgs: [
      "images/portfolio/posters/01-world-health-day.svg",
      "images/portfolio/posters/02-health-camp.svg"
    ]
  }
];
