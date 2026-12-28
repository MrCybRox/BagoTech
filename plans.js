/* Har service ke 3 plans. Qeemat aur points apne hisaab se badlein.
   Tarteeb: Basic, Growth, Premium */
const PLAN_NAMES = ["Basic", "Growth", "Premium"];
const PLAN_PRICES = ["Price on request", "Price on request", "Price on request"];

const PLANS = {
  "Content Creation": [
    ["8 post designs a month", "Captions and hashtags", "1 round of changes"],
    ["15 post designs a month", "4 short videos", "Content calendar", "2 rounds of changes"],
    ["30 post and story designs", "10 short videos", "Script writing", "Content calendar", "Priority changes"]
  ],
  "AI Reel Creation": [
    ["4 AI reels a month", "Up to 30 seconds each", "Music and captions"],
    ["10 AI reels a month", "Script and hook writing", "AI voiceover", "Captions and branding"],
    ["20 AI reels a month", "Custom concepts", "AI voiceover", "Ad-ready versions", "Priority delivery"]
  ],
  "Social Media Management": [
    ["1 platform", "12 posts a month", "Page setup", "Monthly report"],
    ["2 platforms", "20 posts a month", "Comment and inbox replies", "Fortnightly report"],
    ["3 platforms", "30 posts a month", "Stories and reels posting", "Inbox management", "Weekly report"]
  ],
  "TikTok Ads": [
    ["1 campaign", "Account and pixel setup", "Audience targeting", "Monthly report"],
    ["Up to 3 campaigns", "4 ad creatives", "A/B testing", "Fortnightly report"],
    ["Up to 6 campaigns", "8 ad creatives", "Retargeting", "Weekly optimisation and report"]
  ],
  "Facebook Ads": [
    ["1 campaign", "Facebook and Instagram setup", "Audience targeting", "Monthly report"],
    ["Up to 3 campaigns", "4 ad creatives", "Pixel setup and A/B testing", "Fortnightly report"],
    ["Up to 6 campaigns", "8 ad creatives", "Retargeting and lookalikes", "Weekly optimisation and report"]
  ],
  "Google Ads": [
    ["1 search campaign", "Keyword research", "Ad copy", "Monthly report"],
    ["Search and display campaigns", "Conversion tracking", "Negative keywords", "Fortnightly report"],
    ["Search, display and YouTube", "Performance Max campaign", "Retargeting", "Weekly optimisation and report"]
  ],
  "Shopify Stores": [
    ["Ready theme setup", "Up to 10 products", "Payment and shipping setup", "Mobile friendly"],
    ["Customised theme", "Up to 50 products", "Essential apps", "Basic SEO", "Handover training"],
    ["Custom store design", "Up to 150 products", "Upsell features", "Pixel and analytics setup", "Support after launch"]
  ],
  "Web Development": [
    ["1 page landing website", "Mobile friendly design", "WhatsApp button and contact form"],
    ["Up to 5 pages", "Custom design", "Animations", "Basic SEO", "Domain and hosting guidance"],
    ["Up to 12 pages", "Custom features", "Editable content panel", "Speed optimisation", "Support after launch"]
  ]
};
