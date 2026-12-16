/* ArrivalMates — demo data & configuration
   Package prices confirmed by the client for launch (Nov 2026); add-on prices still indicative. */
window.DV = window.DV || {}; var DV = window.DV;

DV.config = {
  brand: 'ArrivalMates',
  tagline: 'Your first week in New Zealand, taken care of.',
  city: 'Auckland',
  whatsapp: '64226750050',                // WhatsApp number, international format, no +
  email: 'hello@arrivalmates.nz',     // placeholder
  phone: '+64 22 675 0050',
  address: '[Street address], Auckland',
  hours: 'Mon–Sat, 8am–8pm NZT · WhatsApp monitored 7 days',
  currency: 'NZD',
  gstNote: 'Prices in NZ dollars and include GST.',
  refPrefix: 'AM',
  supabaseUrl: 'https://ucnldyuxatvxgzgbpblw.supabase.co',
  supabaseKey: 'sb_publishable_luMKwEJ-BJnL9-cgwM4qRw_kDRSBDIX'   // public key: safe in the browser, data is protected by database rules
};

DV.origins = [
  { id: 'IN', name: 'India' }, { id: 'CN', name: 'China' }, { id: 'PH', name: 'Philippines' },
  { id: 'VN', name: 'Vietnam' }, { id: 'KR', name: 'South Korea' }, { id: 'JP', name: 'Japan' },
  { id: 'NP', name: 'Nepal' }, { id: 'LK', name: 'Sri Lanka' }, { id: 'BR', name: 'Brazil' },
  { id: 'ZA', name: 'South Africa' }, { id: 'GB', name: 'UK & Europe' }, { id: 'OT', name: 'Somewhere else' }
];
DV.originNotes = {
  IN: 'Vegetarian and Jain food packs, Indian grocers mapped, hosts who know the India–Auckland routes. Flights usually land mid-morning via Singapore or Kuala Lumpur.',
  CN: 'Mandarin-speaking host on request, Asian supermarkets mapped, WeChat updates alongside WhatsApp. Shanghai and Guangzhou flights land early morning.',
  PH: 'Filipino community introductions, Tagalog-speaking host on request, halal options where needed. Manila flights land late evening, so day one is rest.',
  VN: 'Vietnamese grocers mapped and a host who has made this journey. Hanoi and Ho Chi Minh City connections land late afternoon.',
  KR: 'Korean groceries mapped around Northcote and the CBD; KakaoTalk-friendly updates. Direct Seoul flights arrive around 11am.',
  JP: 'Japanese grocers and quiet, well-reviewed accommodation. Tokyo flights arrive in the morning; your box includes green tea and a Japanese transport guide.',
  NP: 'Nepali community introductions and vegetarian-friendly packs. Kathmandu connections usually route via Singapore or Kuala Lumpur — we track the whole itinerary.',
  LK: 'Sri Lankan grocers and community introductions. Colombo connections land late; we keep the first morning free and start admin on day two.',
  BR: 'Portuguese-speaking host on request and a food pack with a few familiar things. Flights arrive via Santiago or Dubai, usually mid-afternoon.',
  ZA: 'Johannesburg flights land in the morning via Sydney or Perth. Braai-friendly grocery tips included, naturally.',
  GB: 'Long-haul via Singapore, Dubai or Los Angeles; most land early morning. We keep day one light and start the bank visit on day two.',
  OT: 'Tell us where you are flying from when you book — we tailor the food pack, the host and the first-week plan around when you land.'
};

DV.packages = [
  {
    id: 'essential', name: 'Essential Arrival', price: 399, days: 'Day 1',
    for: 'A safe, simple first night after a long flight.',
    tagline: 'Met at the airport, a private room for the night, connected and fed.',
    includes: ['Meet & greet at Auckland Airport', 'Transfer to your accommodation', '1 night in a private room', 'NZ SIM or eSIM, activated', 'One meal on arrival (veg, non-veg or halal)', 'Arrival briefing and essentials pack (toiletries)', 'NZ Traveller Declaration (NZTD) assistance', 'Weekly check-in calls for 4 weeks'],
    excludes: ['Bank & IRD appointments', 'Shopping trip and college orientation']
  },
  {
    id: 'threeday', name: '3-Day Starter', price: 799, days: 'Days 1–3',
    for: 'A few days to settle in and get your bank and IRD started.',
    tagline: 'Three nights, a daily meal and someone beside you at the bank.',
    includes: ['Everything in Essential Arrival', '3 nights in vetted accommodation', 'One meal a day (veg, non-veg or halal)', 'Accompanied bank & IRD appointments'],
    excludes: ['Shopping trip', 'College / campus orientation']
  },
  {
    id: 'starter', name: '7-Day Starter', price: 1499, days: 'Days 1–7', featured: true,
    for: 'Most students. Everything for a confident first week.',
    tagline: 'A week to stay, your admin done and your room set up.',
    includes: ['Everything in Essential Arrival', '7 nights in vetted accommodation', 'Accompanied bank & IRD appointments', 'Shopping trip (3 hours): bedding, kitchen basics, groceries', 'College / campus orientation (3 hours)'],
    excludes: ['Daily meals (add the Welcome Box, or choose Premium Landing)']
  },
  {
    id: 'premium', name: 'Premium Landing', price: 1899, days: 'Days 1–7',
    for: 'When you want your first week completely taken care of.',
    tagline: 'Everything in the 7-Day Starter, plus a meal every day and the Welcome Box.',
    includes: ['Everything in 7-Day Starter', 'One meal a day for 7 days (veg, non-veg or halal)', 'NZ Welcome Box waiting in your room'],
    excludes: ['Vehicle hire', 'Immigration advice (we don’t give it)']
  }
];

DV.addons = [
  { id: 'welcomebox', name: 'NZ Welcome Box', price: 79, desc: 'Power adapter, toiletries, snacks, tea & coffee, noodles, water bottle, maps and your bank/IRD checklist — waiting in your room.' },
  { id: 'extra_night', name: 'Extra night of accommodation', price: 65, desc: 'Per night, same room, subject to availability.' },
  { id: 'extra_pax', name: 'Additional traveller at pickup', price: 45, desc: 'A friend or family member on the same flight.' }
];

DV.statuses = [
  ['pending_payment', 'Pending payment'], ['paid', 'Paid'], ['in_progress', 'In progress'],
  ['services_confirmed', 'Services confirmed'], ['ready_for_arrival', 'Ready for arrival'],
  ['arrived', 'Arrived'], ['completed', 'Completed'], ['cancelled', 'Cancelled'], ['expired', 'Expired']
];
DV.statusLabel = s => (DV.statuses.find(x => x[0] === s) || [s, s])[1];

DV.milestones = [
  ['pickup', 'Airport pickup confirmed'], ['accommodation', 'Accommodation confirmed'],
  ['sim', 'SIM / eSIM ready'], ['food', 'Food starter pack ordered'],
  ['bank', 'Bank appointment booked'], ['ird', 'IRD application assistance scheduled']
];

DV.faqs = [
  ['Who will meet me at the airport?', 'An ArrivalMates arrival host with a named sign, your booking reference and a photo we send you in advance. We track your flight, so if it is delayed we are still there.'],
  ['Can my parents book and pay for me?', 'Yes. The booking form asks for the person paying and the person travelling separately. Both receive the confirmation and progress updates.'],
  ['Can you open my bank account or get my IRD number?', 'No — and anyone who promises that should worry you. The bank decides on accounts and Inland Revenue issues IRD numbers. We book the appointment, check your documents, come with you (3-Day Starter and above) and explain the process.'],
  ['Do you give immigration or visa advice?', 'No. We are not licensed immigration advisers and we do not advise on visas. We help with the practical things once your visa is sorted.'],
  ['What food options are in the starter pack?', 'Vegetarian, vegan, halal, Jain-friendly and standard packs. Tell us in the booking form and we will stock accordingly, including some familiar brands from home where we can.'],
  ['What if my flight changes?', 'Send us the new flight number on WhatsApp. We reschedule the pickup at no charge up to 24 hours before arrival.'],
  ['When do I pay, and can I cancel?', 'You pay the full package price securely by card when you book. Cancellations more than 14 days before arrival are refunded in full less a small admin fee; see our cancellation policy for the detail.'],
  ['Which cities do you cover?', 'Auckland for now. Wellington and Christchurch are next — tell us if you need them and we will let you know when they open.']
];
