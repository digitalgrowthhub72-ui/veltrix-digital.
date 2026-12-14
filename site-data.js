/* =====================================================================
   VELTRIX DIGITAL — EDIT YOUR CONTENT HERE
   You never need to touch index.html to add portfolio items or
   testimonials. Change the lists below, save, and redeploy.
   ===================================================================== */

window.VELTRIX = {
  /* WhatsApp number in international format, digits only (Nigeria = 234 + number without the first 0) */
  whatsapp: "2349030377588",
  email: "sowemimoayuba744@gmail.com",
  upwork: "https://www.upwork.com/freelancers/~01a857cac12194b6c6?mp_source=share",
  booking: "https://calendar.google.com/calendar/appointments/schedules/AcZssZ3epmQY0nYQF_Yl3A0FLdwpH40Y6b3Aoba1AWbiLc5uk9Tn7coQVqORGMZEpZUIXNek8APd2JPm?gv=true",
  instagram: "https://www.instagram.com/ayokunlesowemimo/",
  facebook: "https://www.facebook.com/profile.php?id=61579270116766",

  /* Default message that opens in WhatsApp when someone clicks any button */
  defaultMessage:
    "Hello Ayuba, I found Veltrix Digital online and I'd like to chat about an AI video for my business.",

  /* ---------------------------------------------------------------
     PORTFOLIO
     How to add a project:
       1. Put the image inside the  assets/portfolio  folder
          (example: assets/portfolio/project-1.jpg)
       2. Set  image: "assets/portfolio/project-1.jpg"
       3. Change the title, category, and (optional) link
     Leave  image: ""  to show the "coming soon" placeholder.
       video: optional path to an .mp4 (example: assets/portfolio/my-video.mp4). The card shows the image as a cover and plays the video when clicked.
     category must be one of: "UGC", "Product Ads", "Social Media", "Promo", "Avatar"
       position: "top" or "center" (which part of a tall image shows on the card)
       category = label shown on the card; filter = which filter button it appears under (defaults to category)
       tags = optional small labels shown on the card and in the preview
     --------------------------------------------------------------- */
  portfolio: [
    { title: "AI Product Promo Video", category: "Product Ads", image: "assets/portfolio/ai-product-video.jpg", video: "assets/portfolio/ai-product-video.mp4", position: "center", link: "",
      description: "A short AI-generated product video showcasing a skincare tool in a clean, premium style." },
    { title: "AI Product Ad Video: Acne Patches", category: "Product Ads", image: "assets/portfolio/ai-acne-patches-ad.jpg", video: "assets/portfolio/ai-acne-patches-ad.mp4", position: "center 45%", link: "",
      description: "An AI-generated product ad concept for a skincare brand, built around a clean, eye-catching product reveal with on-screen captions." },
    { title: "AI UGC Video: Sunscreen", category: "UGC", image: "assets/portfolio/ai-ugc-sunscreen.jpg", video: "assets/portfolio/ai-ugc-sunscreen.mp4", position: "center 35%", link: "",
      description: "An AI-generated UGC-style video concept where a creator shares a sunscreen product on camera, in a natural, social-first style." },
    { title: "AI Social Media Video: Lip Care", category: "Social Media", image: "assets/portfolio/ai-lip-care-social.jpg", video: "assets/portfolio/ai-lip-care-social.mp4", position: "center 40%", link: "",
      description: "A short AI-generated social media video concept for a lip care product, with animated text and close-up beauty shots." },
    { title: "AI Product Ad Video: Lip Balm", category: "Product Ads", image: "assets/portfolio/ai-lip-balm-ad.jpg", video: "assets/portfolio/ai-lip-balm-ad.mp4", position: "center 50%", link: "",
      description: "An AI-generated product ad concept for a lip balm range, highlighting key benefits with product close-ups and on-screen text." },
    { title: "AI Promo Video: Fruit Splash", category: "Promo", image: "assets/portfolio/ai-fruit-splash-promo.jpg", video: "assets/portfolio/ai-fruit-splash-promo.mp4", position: "center", link: "",
      description: "A bold AI-generated promo video concept with a dynamic fruit and liquid splash, made to grab attention in seconds." },
    { title: "AI UGC Video: Portable Blender", category: "UGC", image: "assets/portfolio/ai-ugc-blender.jpg", video: "assets/portfolio/ai-ugc-blender.mp4", position: "center 30%", link: "",
      description: "An AI-generated UGC-style video concept where a creator demonstrates a portable blender, from blending to the first sip." },
    { title: "AI Product Ad Video: Luxury Handbag", category: "Product Ads", image: "assets/portfolio/ai-handbag-ad.jpg", video: "assets/portfolio/ai-handbag-ad.mp4", position: "center 40%", link: "",
      description: "An AI-generated product ad concept showcasing a designer-style handbag with a stylish walk through elegant locations." },
    { title: "AI UGC Video: Burger Review", category: "UGC", image: "assets/portfolio/ai-ugc-burger.jpg", video: "assets/portfolio/ai-ugc-burger.mp4", position: "center", link: "",
      description: "An AI-generated UGC-style food video concept with a creator reviewing a burger, mixing close-up food shots and on-camera reactions." },
    { title: "AI UGC Video: Headphones", category: "UGC", image: "assets/portfolio/ai-ugc-headphones.jpg", video: "assets/portfolio/ai-ugc-headphones.mp4", position: "center", link: "",
      description: "An AI-generated UGC-style product video concept where a creator tries and talks through a pair of headphones." },
    { title: "AI Avatar Video: Productivity Planner", category: "Avatar", image: "assets/portfolio/ai-avatar-planner.jpg", video: "assets/portfolio/ai-avatar-planner.mp4", position: "center", link: "",
      description: "An AI-generated presenter-style video concept where an AI avatar walks through a digital productivity planner on screen." },
  ],

  /* ---------------------------------------------------------------
     TESTIMONIALS
     Replace each placeholder with a genuine client review.
       quote     - what the client said
       name      - client's name
       role      - their role / title (optional)
       business  - their business (optional)
       photo     - optional picture, e.g. "assets/clients/ada.jpg" ("" shows a neutral icon)
       rating    - optional number 1-5. Leave out unless the client gave one.
       placeholder - set to false once the review is real (removes the "Placeholder" tag)
     Add or remove entries freely; the carousel adjusts automatically.
     --------------------------------------------------------------- */
  testimonials: [
    { placeholder: false, quote: "Working with Veltrix Digital was a great experience. The AI video content was professionally created, visually engaging and perfectly suited to my brand. I particularly appreciated the creativity, attention to detail and overall quality of the final production.", name: "Marcus Thompson", role: "Startup Founder", business: "Anderson Ventures", photo: "assets/testimonials/marcus-thompson.jpg" },
    { placeholder: false, quote: "I love how creative and professional the video turned out. The AI presenter looked natural, the presentation was engaging, and the overall quality exceeded my expectations. It was exactly the kind of content I wanted for my brand.", name: "Olivia Bennett", role: "Brand Owner", business: "Olivia Creative Studio", photo: "assets/testimonials/olivia-bennett.jpg" },
    { placeholder: false, quote: "Veltrix Digital delivered an impressive AI promotional video for my business. The visuals were clean, the storytelling was engaging, and the final result communicated my brand message effectively. I appreciate the professionalism and creativity throughout the process.", name: "Ethan Mitchell", role: "Small Business Owner", business: "Ethan Digital", photo: "assets/testimonials/ethan-mitchell.jpg" }
  ]
};
