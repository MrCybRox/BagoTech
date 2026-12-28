/* ===== Apni maloomat sirf is file mein badlein ===== */
const SITE = {
  name: "Bagotech",
  tagline: "Content, ads and websites that grow your brand",
  whatsapp: "+923478674951",          // Country code ke saath, + ke baghair. Misal: 923001234567
  phoneShown: "+92 347 8674951",
  email: "Bagotechofficial@gmail.com",
  city: "Faisalabad, Pakistan",
  social: { Instagram: "https://www.instagram.com/bagotechofficial/", Facebook: "https://www.facebook.com/profile.php?id=100090841898137", TikTok: "#", LinkedIn: "#" },

  /* Apne asli numbers likhein. value mein "00" ki jagah number daalein */
  stats: [
    { value: "199", suffix: "+", label: "Projects completed" },
    { value: "364", suffix: "+", label: "Happy clients" },
    { value: "450", suffix: "+", label: "Reels and creatives" },
    { value: "130", suffix: "+", label: "Ad campaigns" }
  ],

  /* Sirf asli clients ke reviews, un ki ijazat se. Phir sample: false kar dein */
  reviews: [
    { sample: false, text: "Excellent experience working with this team! They managed our social media platforms, created engaging content, and ran brand awareness campaigns to increase our online visibility. Their marketing strategy and creative work really helped our business build a stronger online presence.", name: "Muhammad Ahmed", business: "Ahmed Foods" },
    { sample: false, text: "Very satisfied with their services! They handled everything from ladies' suit designing and creative content to Shopify store development and social media advertising. The overall branding and online store look amazing. Highly recommended for professional e-commerce solutions.", name: "Sameer Khan", business: "Shop Sameera" },
    { sample: false, text: "Working with this team has been a great experience. They managed our social media, created professional content, and handled advertising campaigns for our tiles business. Their creative approach helped improve our brand awareness and present our products more professionally online.", name: "Ali Hassan", business: "Aura Ceramics" }
  ],

  /* Home page ki reels: videos assets/videos/ folder mein rakhein */
  reels: [
    { title: "Product reel", text: "Show what you sell",     video: "assets/videos/reel1.mp4" },
    { title: "AI reel",      text: "Ideas brought to life",  video: "assets/videos/reel2.mp4" },
    { title: "Ad creative",  text: "Made to get clicks",     video: "assets/videos/reel3.mp4" },
    { title: "Brand story",  text: "Tell people who you are", video: "assets/videos/reel4.mp4" }
  ],

  /* Photos images/ folder mein rakhein aur photo mein naam likhein, jaise "images/ali.jpg" */
  ceo:     { name: "Syed Abdullah Shah",     role: "CEO & Digital Marketer", work: "Leads company strategy and key client relationships.", photo: "images/abdullah.jpeg" },
  /* Team ke 4 members. Naam, role, kaam aur photo yahan likhein */
  team: [
    { name: "Tabarruk Hussain", role: "Developer", work: "Shopify & Website Developer.", photo: "images/tabarruk.png" },
    { name: "Arooj Rajpoot", role: "Infulencer", work: "Content Creator & Infulencer.", photo: "images/arooj.jpeg" },
    { name: "Khurram Saeed", role: "Creator", work: "Content Creator.", photo: "images/khurram.jpeg" },
    { name: "Muhammad Hasan Baig", role: "Editor", work: "Graphic Designer & Video Editor.", photo: "images/hassan.jpeg" }
  ],

  /* price mein apni qeemat likhein, jaise "PKR 25,000 / month" */
  packages: [
    { name: "Starter", price: "Price on request", featured: false, items: ["Content for 1 platform", "Social media posting plan", "Basic ad setup", "Monthly report"] },
    { name: "Growth",  price: "Price on request", featured: true,  items: ["Content and AI reels", "Social media management", "Facebook and TikTok ads", "Fortnightly reports"] },
    { name: "Premium",   price: "Price on request", featured: false, items: ["Everything in Growth", "Google ads", "Shopify store or website", "Priority support"] }
  ]

  /* Portfolio ke projects portfolio.js file mein hain */
};

const SERVICES = [
  ["Content Creation", "Scripts, photos, videos and graphics made for your brand's voice.", "✎"],
  ["AI Reel Creation", "Scroll-stopping short videos produced with AI tools and human editing.", "▶"],
  ["Social Media Management", "Planning, posting and replying so your pages stay active.", "◎"],
  ["TikTok Ads", "Short-video campaigns aimed at the audiences most likely to buy.", "♪"],
  ["Facebook Ads", "Targeted Facebook and Instagram campaigns with regular testing.", "f"],
  ["Google Ads", "Search and display ads that reach people already looking for you.", "G"],
  ["Shopify Stores", "Store setup, product pages, payments and checkout.", "⛁"],
  ["Web Development", "Fast, responsive business websites and landing pages.", "</>"]
];
