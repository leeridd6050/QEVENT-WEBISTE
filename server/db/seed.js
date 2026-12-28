const IK = 'https://ik.imagekit.io/r005dd/q%20envents';

export const IMAGEKIT_ASSETS = {
  heroWedding: `${IK}/weddings/Screenshot%202026-12-01%20192725.png?updatedAt=1798441856032`,
  founderPortrait: `${IK}/team/WhatsApp%20Image%202026-12-28%20at%2012.13.30%20PM.jpeg?updatedAt=1798441631057`,
  weddingUdaipur: `${IK}/weddings/Screenshot%202026-12-01%20190052.png?updatedAt=1798441857329`,
  weddingSangeet: `${IK}/weddings/Screenshot%202026-12-01%20190141.png?updatedAt=1798441857260`,
  weddingMahabaleshwar: `${IK}/weddings/Screenshot%202026-12-01%20190740.png?updatedAt=1798441856066`,
  weddingSustainable: `${IK}/weddings/Screenshot%202026-12-01%20190714.png?updatedAt=1798441856137`,
  weddingDecor1: `${IK}/weddings/Screenshot%202026-12-01%20190830.png?updatedAt=1798441855965`,
  weddingDecor2: `${IK}/weddings/Screenshot%202026-12-01%20190939.png?updatedAt=1798441855852`,
  weddingDecor3: `${IK}/weddings/Screenshot%202026-12-01%20190124.png?updatedAt=1798441857168`,
  birthday1: `${IK}/birthday/Screenshot%202026-12-01%20192852.png?updatedAt=1798441820115`,
  birthday2: `${IK}/birthday/Screenshot%202026-12-01%20192904.png?updatedAt=1798441820037`,
  birthday3: `${IK}/birthday/Screenshot%202026-12-01%20193043.png?updatedAt=1798441819911`,
  birthday4: `${IK}/birthday/Screenshot%202026-12-01%20192952.png?updatedAt=1798441819834`,
  event1: `${IK}/envents/Screenshot%202026-12-01%20190252.png?updatedAt=1798441776254`,
  event2: `${IK}/envents/Screenshot%202026-12-01%20190311.png?updatedAt=1798441776225`,
  event3: `${IK}/envents/Screenshot%202026-12-01%20190509.png?updatedAt=1798441776145`,
  event4: `${IK}/envents/Screenshot%202026-12-01%20190425.png?updatedAt=1798441776048`,
};

export const seedData = {
  brand: {
    name: 'Q Events & Weddings',
    shortName: 'Q',
    foundedYear: 2006,
    founder: 'Damini Oberoi',
    heroImage: IMAGEKIT_ASSETS.heroWedding,
    founderImage: IMAGEKIT_ASSETS.founderPortrait,
    tagline: 'Designing immersive weddings and celebrations across India and around the world since 2006.',
    subTagline: 'Thoughtfully curated with artistry, emotion, and exceptional hospitality.',
    manifesto:
      'At Q Events & Weddings, we believe the most unforgettable celebrations are those that tell a story. Through thoughtful design, refined hospitality, and layered experiences, we create events that feel intimate, elevated, and entirely your own.',
    philosophyQuote: 'For us, luxury lies not only in how a celebration looks, but in how it feels.',
    secondaryQuote: 'Every celebration has a story. We bring it to life.',
    contact: {
      address: '79/80-1, Sahani Sujan Park, Opposite Solitaire Apartments, Lullanagar, Pune, Maharashtra 411040, INDIA',
      email: 'info@qevents.in',
      phone: '+91 98220 39090',
      hours: 'Mon – Sat · 10:00 AM – 7:00 PM IST (By Appointment)',
      socials: {
        instagram: 'https://www.instagram.com/qeventsandweddings/',
        facebook: 'https://www.facebook.com/qeventsandweddings/',
        youtube: 'https://www.youtube.com/',
      },
    },
    stats: [
      { value: '18+', label: 'Years of Craft', note: 'Curating milestones since 2006' },
      { value: '350+', label: 'Celebrations Woven', note: 'Across India & worldwide' },
      { value: '24', label: 'Destinations', note: 'Palaces, hills, coasts & estates' },
      { value: '100%', label: 'Bespoke Approach', note: 'Zero cookie-cutter templates' },
    ],
  },

  services: [
    {
      id: 'srv-destination-weddings',
      slug: 'destination-weddings',
      category: 'Weddings',
      title: 'Destination Weddings',
      subtitle: 'Multi-day celebrations orchestrated with poise across palaces, coasts & estates.',
      image: IMAGEKIT_ASSETS.weddingUdaipur,
      description:
        'From Udaipur palaces to serene hillside sanctuaries and international estates, we orchestrate multi-day destination weddings with complete creative direction, precision logistics, and warm hospitality.',
      highlights: [
        'Destination & Venue Scouting, Negotiation & Contracting',
        'End-to-End Multi-Day Itinerary Architecture',
        'Guest RSVPs, Flight Manifests & Airport Transfers',
        'Dedicated On-Site Hospitality Desks & Concierge Care',
      ],
      duration: '3 – 14 Months Planning',
    },
    {
      id: 'srv-concept-decor',
      slug: 'concept-design-decor',
      category: 'Weddings',
      title: 'Concept, Theme & Décor Styling',
      subtitle: 'Architectural storytelling brought to life through light, florals & texture.',
      image: IMAGEKIT_ASSETS.heroWedding,
      description:
        'Every couple carries an aesthetic fingerprint. Our studio translates memories and heritage into bespoke mood boards, spatial simulations, floral sculptures, custom wedding logos, and layered lighting.',
      highlights: [
        'Bespoke Visual Narratives & Custom Wedding Monograms',
        '3D Layout Plans & Lighting Mood Simulations',
        'Botanical Installations & Sustainable Floral Design',
        'Sound, Stage & Technical Production Oversight',
      ],
      duration: 'Custom Creative Direction',
    },
    {
      id: 'srv-hospitality-logistics',
      slug: 'hospitality-guest-care',
      category: 'Weddings',
      title: 'Hospitality & Guest Logistics',
      subtitle: 'Extended-family warmth from the first welcome note to the farewell brunch.',
      image: IMAGEKIT_ASSETS.event1,
      description:
        'True luxury resides in how guests feel cared for. From handwritten welcome notes and artisanal hampers to seamless transfers and elder care, we make every guest feel deeply cherished.',
      highlights: [
        'Artisanal Welcome Hampers & Seasonal Stationery',
        'Chauffeur Fleet, Room Allocation & Check-in Flows',
        'Cultural Bridges for International Guest Groups',
        '24/7 On-Ground Family & Elder Care Coordinators',
      ],
      duration: 'Full Wedding Weekend',
    },
    {
      id: 'srv-private-celebrations',
      slug: 'private-celebrations',
      category: 'Private Celebrations',
      title: 'Private Celebrations & Birthdays',
      subtitle: 'Milestone birthdays, anniversaries, secret suppers & intimate weekend escapes.',
      image: IMAGEKIT_ASSETS.birthday1,
      description:
        'Beyond traditional weddings, we design atmospheric gatherings that honor life’s quiet and joyful chapters—milestone birthdays, children’s wonderlands, proposals, and heirloom family reunions.',
      highlights: [
        'Milestone Birthdays, Anniversaries & Renewal Vows',
        'Private Estate Takeovers & Weekend Getaways',
        'Candlelit Secret Suppers & Chef-Table Experiences',
        'Thoughtful Children’s Parties & Family Celebrations',
      ],
      duration: 'Bespoke Production',
    },
    {
      id: 'srv-curated-experiences',
      slug: 'curated-experiences',
      category: 'Curated Experiences',
      title: 'Curated Experiences',
      subtitle: 'Layered, unexpected touches designed to surprise and delight every guest.',
      image: IMAGEKIT_ASSETS.event2,
      description:
        'We specialize in crafting unforgettable micro-moments woven around your main celebrations: sunset botanical picnics, open-air cinema nights, stargazing soirées, and soulful live performances.',
      highlights: [
        'Curated Botanical Picnics & Garden Teas',
        'Open-Air Cinema Nights & Stargazing Lounges',
        'Bespoke Proposals & Intimate Couple Dinners',
        'Artist Curation, Live Bands, Choreographers & DJs',
      ],
      duration: 'Single or Multi-Moment',
    },
    {
      id: 'srv-sustainable-weddings',
      slug: 'sustainable-celebrations',
      category: 'Curated Experiences',
      title: 'Mindful & Sustainable Weddings',
      subtitle: 'Elevated eco-conscious celebrations crafted without compromise.',
      image: IMAGEKIT_ASSETS.weddingSustainable,
      description:
        'Intentional design respects both beauty and the earth. Using locally grown blooms, potted living installations, plastic-free hospitality, and zero-waste culinary collaborations, we prove sustainability feels effortless.',
      highlights: [
        'Zero Single-Use Plastic Hospitality Protocols',
        'Living Potted Florals & Local Artisan Sourcing',
        'Digital & Seed-Paper Wedding Stationery Suites',
        'Food Redistribution & Mindful Vendor Practices',
      ],
      duration: 'Eco-First Curation',
    },
  ],

  process: [
    {
      step: '01',
      title: 'Deep Listening & Discovery',
      summary:
        'We begin with unhurried conversations to understand your story, family rhythms, cultural nuances, and the exact feeling you wish every guest to carry home.',
    },
    {
      step: '02',
      title: 'Brainstorming & Visualization',
      summary:
        'Our studio develops bespoke mood boards, spatial layouts, color stories, and computer simulations—turning abstract dreams into tangible aesthetic clarity.',
    },
    {
      step: '03',
      title: 'Curated Design & Alignment',
      summary:
        'Transparent budgets, trusted artisan sourcing, artist lineups, permissions, and timeline choreography come together seamlessly—whether you live in Pune or overseas.',
    },
    {
      step: '04',
      title: 'Warm On-Site Execution',
      summary:
        'When your celebration begins, our team moves quietly like extended family—managing weather shifts, vendor cues, and every guest touchpoint with calm grace.',
    },
  ],

  work: [
    {
      id: 'wrk-rhea-arjun',
      slug: 'rhea-and-arjun-udaipur',
      couple: 'Rhea & Arjun',
      title: 'A Royal Affair in Udaipur',
      category: 'Destination Weddings',
      location: 'Udaipur, Rajasthan',
      venue: 'The Leela Palace & Trident Udaipur',
      year: '2025',
      guests: '240 Guests',
      duration: '3 Days · 5 Celebrations',
      featured: true,
      palette: ['#512C5F', '#AD9AE0', '#EC9B9F', '#F4AB6A'],
      heroImage: IMAGEKIT_ASSETS.weddingUdaipur,
      gallery: [IMAGEKIT_ASSETS.weddingUdaipur, IMAGEKIT_ASSETS.heroWedding, IMAGEKIT_ASSETS.weddingDecor1],
      excerpt:
        'A two-property royal celebration balancing historic lakeside grandeur with intimate candlelit warmth across Udaipur’s iconic palaces.',
      story:
        'Spanning The Leela Palace Udaipur and Trident Udaipur, Rhea and Arjun’s celebration blended Rajasthani architectural heritage with a contemporary lilac-and-blush botanical sensibility. Each event unfolded like a distinct chapter—from a sunlit lakeside mehendi draped in apricot silks to a twilight pheras mandap reflected across Lake Pichola.',
      highlights: [
        'Dual-venue logistics synchronizing private boats, vintage transfers & 240 international guests',
        'Custom lavender-and-champagne monogram printed across linen menus and artisanal welcome boxes',
        'Suspended wisteria glasshouse Sangeet featuring live orchestral fusion and candlelit lounges',
        'Hand-poured apricot taper candles and 14,000 locally sourced blush and white lilies',
      ],
      quote:
        'Every transition felt like magic—as if the palaces had quietly been dressed just for our families.',
    },
    {
      id: 'wrk-pratiksha-shubham',
      slug: 'pratiksha-and-shubham-mahabaleshwar',
      couple: 'Pratiksha & Shubham',
      title: 'Whispering Pines & Wild Lilies',
      category: 'Intimate Weddings',
      location: 'Mahabaleshwar, Maharashtra',
      venue: 'Le Méridien Mahabaleshwar Resort & Spa',
      year: '2025',
      guests: '130 Guests',
      duration: '2 Days · 4 Celebrations',
      featured: true,
      palette: ['#EC9B9F', '#F7DDB0', '#AD9AE0', '#9A4969'],
      heroImage: IMAGEKIT_ASSETS.weddingMahabaleshwar,
      gallery: [IMAGEKIT_ASSETS.weddingMahabaleshwar, IMAGEKIT_ASSETS.weddingDecor2, IMAGEKIT_ASSETS.weddingDecor3],
      excerpt:
        'An ethereal forest-wrapped wedding designed around morning mist, organic floral arches, and unhurried mountain hospitality.',
      story:
        'Nestled inside the forested hills of Mahabaleshwar, Pratiksha and Shubham dreamed of a wedding where nature stayed the protagonist. We replaced heavy structures with airy arches of white lilies, blush garden roses, soft lavender delphiniums, and warm champagne drapes fluttering gently beneath the evergreens.',
      highlights: [
        'Zero-obstruction forest aisle embracing natural canopy sightlines and soft dappled sunlight',
        'Artisanal berry-preserve & hand-dyed silk welcome hampers crafted by local makers',
        'Candlelit courtyard welcome supper followed by acoustic stargazing lounge',
        'Weather-resilient glasshouse backup ready within 40 minutes for mountain mist shifts',
      ],
      quote:
        'Damini and the team made a hill-station wedding feel effortless, intimate, and deeply soulful.',
    },
    {
      id: 'wrk-tanvi-rohit',
      slug: 'tanvi-and-rohit-sustainable',
      couple: 'Tanvi & Rohit',
      title: 'Twenty Days to Mindful Forever',
      category: 'Sustainable',
      location: 'Pune, Maharashtra',
      venue: 'Heritage Courtyard Estate',
      year: '2024',
      guests: '160 Guests',
      duration: '2 Days · Planned in 20 Days',
      featured: true,
      palette: ['#9A4969', '#F4AB6A', '#F7DDB0', '#512C5F'],
      heroImage: IMAGEKIT_ASSETS.weddingSustainable,
      gallery: [IMAGEKIT_ASSETS.weddingSustainable, IMAGEKIT_ASSETS.weddingDecor1, IMAGEKIT_ASSETS.founderPortrait],
      excerpt:
        'A luminous, eco-conscious celebration dreamed up and executed in just 20 days—proving sustainability and luxury belong together.',
      story:
        'When Tanvi and Rohit approached our studio with only twenty days before their auspicious date, their priority was unmistakable: celebrate richly while treading lightly. We leaned on terracotta vessels, potted living lavender and roses, reusable brass diyas, heirloom textiles, and farm-to-table dining to build an unforgettable heritage courtyard wedding.',
      highlights: [
        'Conceived, designed, and executed end-to-end inside a remarkable 20-day window',
        '100% potted florals later gifted to guests and planted across Pune community gardens',
        'Plastic-free hospitality bars with copper vessels, cloth napkins & seed-paper stationery',
        'Surplus banquet meals thoughtfully redirected with local nourishment partners',
      ],
      quote:
        'In just twenty days, Q Events turned our ecological values into the most luminous celebration of our lives.',
    },
    {
      id: 'wrk-ananya-kabeer',
      slug: 'ananya-and-kabeer-sangeet',
      couple: 'Ananya & Kabeer',
      title: 'Starlight Under Lavender Wisteria',
      category: 'Destination Weddings',
      location: 'Goa, India',
      venue: 'Glasshouse Coastal Estate',
      year: '2024',
      guests: '210 Guests',
      duration: '3 Days · 5 Celebrations',
      featured: true,
      palette: ['#512C5F', '#AD9AE0', '#F4AB6A', '#9A4969'],
      heroImage: IMAGEKIT_ASSETS.weddingSangeet,
      gallery: [IMAGEKIT_ASSETS.weddingSangeet, IMAGEKIT_ASSETS.heroWedding, IMAGEKIT_ASSETS.event3],
      excerpt:
        'A theatrical evening glasshouse Sangeet suspended in lavender wisteria, warm amber chandeliers, and deep plum velvet lounges.',
      story:
        'Designed for a couple splitting life between London and Mumbai, Ananya and Kabeer’s coastal weekend culminated in an unforgettable black-tie Sangeet. Our production team sculpted a clear glasshouse enveloped in drifting lilac wisteria, dusty berry floral bars, and crystal chandeliers casting an apricot glow over guests dancing till sunrise.',
      highlights: [
        'Custom suspended botanical ceiling spanning 180 feet of hand-strung wisteria & orchids',
        'Deep plum velvet cocktail lounges paired with artisanal botanical mixology stations',
        'Seamless cross-continental planning across UK & Indian time zones',
        'Surprise midnight vinyl lounge & artisanal gelato cart for international guests',
      ],
      quote:
        'Our guests are still calling it the most atmospheric night they have ever experienced.',
    },
    {
      id: 'wrk-meera-secret-supper',
      slug: 'meera-fortieth-secret-supper',
      couple: 'Milestone Birthdays',
      title: 'Private Birthday & Secret Supper',
      category: 'Private Celebrations',
      location: 'Pune & Lonavala',
      venue: 'Private Heritage Villa',
      year: '2025',
      guests: '48 Guests',
      duration: '1 Evening · Bespoke Soirée',
      featured: false,
      palette: ['#512C5F', '#EC9B9F', '#F4AB6A', '#F7DDB0'],
      heroImage: IMAGEKIT_ASSETS.birthday1,
      gallery: [IMAGEKIT_ASSETS.birthday1, IMAGEKIT_ASSETS.birthday2, IMAGEKIT_ASSETS.birthday3],
      excerpt:
        'Signature milestone birthdays and enchanting children’s wonderlands brought to life with immersive styling and heartfelt details.',
      story:
        'Whether orchestrating a surprise milestone dinner under fairy lights or a whimsical themed birthday for loved ones, our Private Celebrations team designs every room, table, and surprise moment so guests step straight into a living story.',
      highlights: [
        'Bespoke theme direction, custom props, balloon & botanical installations',
        'Personalized table styling, keepsake favors & interactive activity corners',
        'Dedicated hospitality & entertainment curation from magicians to live bands',
        'Complete timeline management so hosts stay effortlessly present',
      ],
      quote:
        'Every detail whispered thoughtfulness—it felt like stepping inside a dream.',
    },
    {
      id: 'wrk-isha-dev-curation',
      slug: 'isha-and-dev-curation',
      couple: 'Curated Events',
      title: 'Bespoke Soirées & Experiences',
      category: 'Private Celebrations',
      location: 'Pune, Maharashtra',
      venue: 'Boutique Heritage Bungalow',
      year: '2024',
      guests: '85 Guests',
      duration: '1 Weekend · Curated Celebration',
      featured: false,
      palette: ['#AD9AE0', '#EC9B9F', '#F7DDB0', '#9A4969'],
      heroImage: IMAGEKIT_ASSETS.event1,
      gallery: [IMAGEKIT_ASSETS.event1, IMAGEKIT_ASSETS.event2, IMAGEKIT_ASSETS.event4],
      excerpt:
        'Layered events, artisanal styling, and intimate gatherings steeped in warm lighting, textures, and unforgettable hospitality.',
      story:
        'Our curated events celebrate the moments between milestones—welcome teas, intimate cocktail soirées, festive gatherings, and family celebrations crafted with the same design rigor and emotional warmth as our grandest weddings.',
      highlights: [
        'Bespoke spatial styling layered with seasonal florals & warm candlelight',
        'Custom invitation suites, welcome notes & regional gifting hampers',
        'Curated culinary stations & live acoustic entertainment',
        'Warm on-site coordination from arrival toast to farewell favor',
      ],
      quote:
        'Guests refused to leave—every corner carried our personality and warmth.',
    },
  ],

  testimonials: [
    {
      id: 'tst-1',
      couple: 'Khushbu & David',
      event: 'Cross-Cultural Destination Wedding',
      location: 'Pune, India',
      rating: 5,
      featured: true,
      date: '2025-01-12',
      quote:
        'They are the #DreamTeam! I cannot express enough gratitude and appreciation for Damini and her team. They went above and beyond for my wedding! From dealing with climatic changes to a team member handling my drunk friends, and another team member taking extra care of my grandmother, they managed everything so beautifully. They gave me the best references for everything and made sure I got exactly what I wanted—fun, Instagram-worthy, and comfortable! You literally do not have to worry about anything!',
      status: 'approved',
    },
    {
      id: 'tst-2',
      couple: 'Rhea & Arjun',
      event: 'Royal Palace Destination Wedding',
      location: 'Udaipur, Rajasthan',
      rating: 5,
      featured: true,
      date: '2025-02-04',
      quote:
        'Planning a multi-property wedding across The Leela Palace and Trident from overseas felt daunting until we met Damini. Q Events listened deeply to our aesthetic instincts and translated them into spaces that took our breath away. More than planners, they genuinely felt like extended family looking after every grandparent, cousin, and international friend.',
      status: 'approved',
    },
    {
      id: 'tst-3',
      couple: 'Pratiksha & Shubham',
      event: 'Intimate Hill-Station Celebration',
      location: 'Mahabaleshwar, Maharashtra',
      rating: 5,
      featured: true,
      date: '2025-03-19',
      quote:
        'From the very first mood board call to our final sunlit brunch in the pines, the communication and calm energy of Q Events never wavered. Every corner looked effortless, timeless, and completely true to who we are—never staged or overdone.',
      status: 'approved',
    },
    {
      id: 'tst-4',
      couple: 'Tanvi & Rohit',
      event: '20-Day Sustainable Wedding',
      location: 'Pune, Maharashtra',
      rating: 5,
      featured: false,
      date: '2024-11-28',
      quote:
        'We had only twenty days and a firm dream of keeping our wedding eco-conscious without losing warmth or beauty. Damini embraced the challenge with pure joy. Every potted flower, linen runner, and brass diya reflected extraordinary care and zero waste.',
      status: 'approved',
    },
    {
      id: 'tst-5',
      couple: 'Ananya & Kabeer',
      event: 'Coastal Glasshouse Weekend',
      location: 'Goa, India',
      rating: 5,
      featured: false,
      date: '2024-12-15',
      quote:
        'Our glasshouse Sangeet draped in lavender wisteria felt like walking straight into a dream. Their vendor alignment, timeline poise, and design sensibility are unmatched—we actually got to be guests at our own wedding!',
      status: 'approved',
    },
  ],

  blogs: [
    {
      id: 'blg-1',
      slug: 'planning-a-wedding-in-20-days-sustainable-celebration',
      title: "Planning a Wedding in 20 Days: Tanvi and Rohit's Sustainable Celebration",
      category: 'Sustainability',
      author: 'Damini Oberoi',
      date: 'March 14, 2026',
      readTime: '6 min read',
      image: IMAGEKIT_ASSETS.weddingDecor1,
      excerpt:
        'How a tight 20-day timeline became a canvas for intentional design, living potted florals, zero single-use plastics, and luminous heritage warmth.',
      content: [
        'When Tanvi and Rohit called our Pune studio with twenty days until their wedding morning, most planners would have braced for compromise. Instead, we saw an extraordinary opportunity: short timelines strip away unnecessary excess and bring clarity to what genuinely matters.',
        'Our very first decision was to anchor every visual element in permanence and craft. Rather than cut foam-based installations discarded at dawn, we partnered with local nurseries to dress the courtyard with potted lavender, blooming blush roses, and ferns—each later carried home by family members as living keepsakes.',
        'Hospitality carried the same mindful elegance. Plastic water bottles vanished entirely, replaced by hand-hammered copper dispensers infused with rose and vetiver. Digital save-the-dates paired effortlessly with a handful of heirloom seed-paper menus placed atop blush handloom linen runners.',
        'When the courtyard glowed amber with brass diyas on evening one, not a single guest asked how long it had taken to plan. They simply remarked on how deeply calm, joyful, and intentional the air felt. True luxury never rushes—and sustainability only makes a story richer.',
      ],
    },
    {
      id: 'blg-2',
      slug: 'designing-with-soft-lilac-plum-and-apricot',
      title: 'The New Romantic Palette: Blending Deep Plum, Lilac & Warm Apricot',
      category: 'Design Journal',
      author: 'Q Events Atelier',
      date: 'February 22, 2026',
      readTime: '5 min read',
      image: IMAGEKIT_ASSETS.weddingDecor2,
      excerpt:
        'Moving beyond predictable red-and-gold palettes to embrace layered floral hues inspired by oil paintings, twilight light, and antique glass.',
      content: [
        'For years, Indian luxury weddings leaned heavily on stark crimson and metallic gold. While timeless in its own right, a new generation of couples craves palettes that breathe—colors that shift gracefully from misty morning sunlight into candlelit dusk.',
        'Enter our favorite painterly combination: deep royal plum (#512C5F) grounding the space with heritage poise, lifted by soft lavender (#AD9AE0) and blush petal pink (#EC9B9F) florals, bridged by dusty berry (#9A4969) linens, and warmed through glowing apricot amber (#F4AB6A) candlelight against champagne cream (#F7DDB0).',
        'The secret to making soft pastels feel unmistakably opulent is contrast and texture. Layer velvet plum seating against sheer cream silk drapes, mix structured sandstone architecture with wild fluttering stems, and let warm candlelight unify every hue after sunset.',
      ],
    },
    {
      id: 'blg-3',
      slug: 'art-of-multi-day-destination-hospitality',
      title: 'The Art of Thoughtful Hospitality: Making Guests Feel Like Extended Family',
      category: 'Hospitality',
      author: 'Damini Oberoi',
      date: 'January 18, 2026',
      readTime: '7 min read',
      image: IMAGEKIT_ASSETS.birthday4,
      excerpt:
        'Why the quietest details—a handwritten note, an elder-care escort, or a surprise secret supper—are the memories guests treasure ten years later.',
      content: [
        'Years after the music fades and floral arches return to the earth, what do guests still speak about over Sunday dinner? Almost never the height of the stage. They remember how seen, welcomed, and cared for they felt the moment they landed.',
        'At Q Events & Weddings, hospitality begins weeks before takeoff. Customized travel notes answer practical questions with warmth, while room welcome hampers reflect both the destination and the couple’s favorite flavors—handwritten itineraries, artisan teas, and thoughtful comfort items.',
        'During the celebration itself, our coordinators quietly assign dedicated family touchpoints: ensuring grandparents enjoy shaded seating and gentle transit, keeping children enchanted with curated craft corners, and bridging cultural rituals gracefully for international visitors.',
        'Because for us, luxury has never been measured solely in how a celebration looks—it is measured in how deeply it is felt.',
      ],
    },
  ],

  faqs: [
    {
      question: 'How far in advance should we book Q Events & Weddings?',
      answer:
        'For destination weddings spanning multiple days, we recommend connecting 6 to 12 months ahead so we can secure ideal venues, artisans, and guest room blocks. That said, we have successfully crafted remarkable celebrations in as little as 20 days when timelines call for swift artistry.',
    },
    {
      question: 'Do you plan destination weddings outside Pune and internationally?',
      answer:
        'Yes! While our creative studio is proudly rooted in Lullanagar, Pune, we curate and produce weddings and private celebrations across Udaipur, Goa, Mahabaleshwar, Lonavala, Jaipur, Mumbai, and global destinations worldwide.',
    },
    {
      question: 'We live abroad—how does remote planning work?',
      answer:
        'Many of our couples reside in the US, UK, Europe, and Singapore. We host structured video discovery sessions, share 3D spatial renders and interactive mood boards, provide transparent budget trackers, and handle all local vendor negotiations, legal permissions, and on-ground logistics.',
    },
    {
      question: 'Do you also curate intimate gatherings, birthdays, and secret suppers?',
      answer:
        'Absolutely. Our Private Celebrations & Curated Experiences vertical designs milestone birthdays, anniversaries, children’s parties, proposals, botanical picnics, open-air movie nights, stargazing evenings, and candlelit secret suppers.',
    },
    {
      question: 'Can our wedding be designed sustainably without compromising luxury?',
      answer:
        'Without question. From living potted florals and reusable brass lighting to plastic-free bars, local artisan hampers, and mindful food redistribution, we weave sustainability effortlessly into elevated visual storytelling.',
    },
  ],

  inquiries: [
    {
      id: 'inq-1001',
      name: 'Nandini Kulkarni',
      email: 'nandini.k@example.com',
      phone: '+91 98230 11223',
      eventType: 'Destination Wedding',
      destination: 'Udaipur, Rajasthan',
      eventDate: '2026-11-22',
      guestCount: '220',
      budgetRange: '₹80L – ₹1.5Cr',
      message: 'Dreaming of a lakeside palace wedding inspired by lavender, blush, and candlelight for our families flying in from Pune and London.',
      status: 'new',
      createdAt: '2026-12-26T09:15:00.000Z',
    },
    {
      id: 'inq-1002',
      name: 'Siddharth Mehta',
      email: 'siddharth.m@example.com',
      phone: '+91 98190 44556',
      eventType: 'Private Celebration',
      destination: 'Lonavala, Maharashtra',
      eventDate: '2026-08-14',
      guestCount: '55',
      budgetRange: '₹15L – ₹30L',
      message: 'Planning a surprise 50th anniversary secret supper for my parents with live classical music and botanical styling.',
      status: 'contacted',
      createdAt: '2026-12-22T14:40:00.000Z',
    },
  ],

  newsletter: [
    {
      id: 'nws-1',
      email: 'aarohi.desai@example.com',
      subscribedAt: '2026-12-18T11:20:00.000Z',
    },
    {
      id: 'nws-2',
      email: 'devika.kapoor@example.com',
      subscribedAt: '2026-12-24T17:05:00.000Z',
    },
  ],
};
