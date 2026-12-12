export const SECTIONS = {
  services: {
    title: 'সার্ভিস', icon: '🛠️', table: 'services', order: 'sort_order',
    cols: ['title', 'price_from', 'is_active'],
    fields: [
      { k: 'title', l: 'সার্ভিসের নাম', t: 'text', req: true },
      { k: 'slug', l: 'লিংক নাম (ইংরেজিতে, যেমন web-development)', t: 'text', hint: 'ফাঁকা রাখলে নিজে তৈরি হবে। পরে বদলালে পুরনো লিংক কাজ করবে না।' },
      { k: 'image_url', l: 'সার্ভিসের ছবি', t: 'image', hint: 'সাইজ 1200×750 (16:10)। ছবি না দিলে সুন্দর ডিফল্ট ডিজাইন দেখাবে।' },
      { k: 'short_desc', l: 'ছোট বিবরণ (কার্ডে দেখায়)', t: 'textarea' },
      { k: 'description', l: 'পূর্ণ বিবরণ', t: 'textarea' },
      { k: 'price_from', l: 'শুরুর দাম (৳)', t: 'number' },
      { k: 'packages', l: 'প্যাকেজ', t: 'packages', hint: 'প্রতি লাইনে একটি প্যাকেজ: নাম | দাম | ফিচার১; ফিচার২; ফিচার৩' },
      { k: 'sort_order', l: 'ক্রম (ছোট সংখ্যা আগে)', t: 'number' },
      { k: 'is_featured', l: 'ফিচারড', t: 'bool' },
      { k: 'is_active', l: 'সাইটে দেখান', t: 'bool', def: true },
    ],
  },
  banners: {
    title: 'স্লাইড ব্যানার', icon: '🖼️', table: 'banners', order: 'sort_order',
    cols: ['title', 'button_text', 'sort_order', 'is_active'],
    fields: [
      { k: 'title', l: 'শিরোনাম', t: 'text', req: true },
      { k: 'subtitle', l: 'উপশিরোনাম', t: 'textarea' },
      { k: 'button_text', l: 'বাটনের লেখা', t: 'text' },
      { k: 'button_link', l: 'বাটনের লিংক (যেমন /services)', t: 'text' },
      { k: 'image_url', l: 'ব্যাকগ্রাউন্ড ছবি (ঐচ্ছিক)', t: 'image', hint: 'সাইজ 1920×800। বাম দিক ফাঁকা রাখলে লেখা পরিষ্কার দেখায়।' },
      { k: 'sort_order', l: 'ক্রম', t: 'number' },
      { k: 'is_active', l: 'দেখান', t: 'bool', def: true },
    ],
  },
  tools: {
    title: 'টুলস', icon: '🧰', table: 'tools', order: 'sort_order',
    cols: ['icon', 'title', 'category', 'is_popular', 'is_active'],
    fields: [
      { k: 'title', l: 'টুলের নাম', t: 'text', req: true },
      { k: 'slug', l: 'লিংক নাম (ইংরেজিতে)', t: 'text' },
      { k: 'category', l: 'ক্যাটাগরি', t: 'text', req: true, def: 'Utilities' },
      { k: 'icon', l: 'আইকন (ইমোজি)', t: 'text' },
      { k: 'description', l: 'বিবরণ', t: 'textarea' },
      { k: 'legacy_file', l: 'এমবেড ফাইল (public/legacy ফোল্ডারের ফাইল, যেমন age-calculator.html)', t: 'text' },
      { k: 'external_url', l: 'বাইরের লিংক (ঐচ্ছিক)', t: 'text' },
      { k: 'sort_order', l: 'ক্রম', t: 'number' },
      { k: 'is_popular', l: 'জনপ্রিয় (হোমে দেখাবে)', t: 'bool' },
      { k: 'is_active', l: 'দেখান', t: 'bool', def: true },
    ],
  },
  faqs: {
    title: 'FAQ', icon: '❓', table: 'faqs', order: 'sort_order',
    cols: ['question', 'sort_order', 'is_active'],
    fields: [
      { k: 'question', l: 'প্রশ্ন', t: 'text', req: true },
      { k: 'answer', l: 'উত্তর', t: 'textarea', req: true },
      { k: 'sort_order', l: 'ক্রম', t: 'number' },
      { k: 'is_active', l: 'দেখান', t: 'bool', def: true },
    ],
  },
  testimonials: {
    title: 'ক্লায়েন্টদের মতামত', icon: '⭐', table: 'testimonials', order: 'sort_order',
    cols: ['name', 'role', 'rating', 'is_active'],
    fields: [
      { k: 'name', l: 'নাম', t: 'text', req: true },
      { k: 'role', l: 'পদ / প্রতিষ্ঠান', t: 'text' },
      { k: 'text', l: 'মতামত (শুধু সত্যিকারের ক্লায়েন্টের মতামত দিন)', t: 'textarea', req: true },
      { k: 'rating', l: 'রেটিং (১-৫)', t: 'number', def: 5 },
      { k: 'sort_order', l: 'ক্রম', t: 'number' },
      { k: 'is_active', l: 'দেখান', t: 'bool', def: true },
    ],
  },
};
export const STATUSES = [
  ['new', 'নতুন'], ['contacted', 'যোগাযোগ হয়েছে'], ['in_progress', 'কাজ চলছে'], ['completed', 'সম্পন্ন'], ['cancelled', 'বাতিল'],
];
