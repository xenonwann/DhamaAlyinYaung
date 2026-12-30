/* ==========================================================================
   Dhamma Alin Yaung — Complete Bilingual Dictionary (EN / MY)
   Persists preference in localStorage ('day_lang') with smooth crossfade
   ========================================================================== */

(function () {
  const I18N = {
    en: {
      /* Page Titles */
      'title.home': 'Dhamma Alin Yaung — Theravada Meditation Sanctuary (Pa-Auk Tawya)',
      'title.about': 'About & Lineage — Dhamma Alin Yaung',
      'title.meditation': 'Meditation & Discourses — Dhamma Alin Yaung',
      'title.sanctuaries': 'Our Three Sanctuaries — Dhamma Alin Yaung',
      'title.guide': 'Visitor Guide — Dhamma Alin Yaung',
      'title.contact': 'Contact Us — Dhamma Alin Yaung',

      /* Accessibility & Shared UI */
      'skip.main': 'Skip to main content',
      'aria.openMenu': 'Open navigation menu',
      'aria.closeMenu': 'Close navigation menu',
      'aria.primaryNav': 'Primary navigation',
      'aria.langSwitch': 'Language selection',
      'aria.prevSlide': 'Previous spotlight card',
      'aria.nextSlide': 'Next spotlight card',
      'aria.closeLightbox': 'Close image preview',
      'aria.prevImage': 'Previous image',
      'aria.nextImage': 'Next image',

      /* Brand & Navigation */
      'brand.name': 'Dhamma Alin Yaung',
      'brand.sub': 'Pa-Auk Tawya • Est. 1999',
      'nav.home': 'Home',
      'nav.about': 'About',
      'nav.meditation': 'Meditation',
      'nav.sanctuaries': 'Sanctuaries',
      'nav.guide': 'Visitor Guide',
      'nav.contact': 'Contact Us',
      'drawer.tagline': 'Three Theravada meditation sanctuaries in Myanmar dedicated to stillness, discipline, and wisdom since 1999.',
      'scroll.label': 'Scroll',

      /* Common Actions */
      'cta.contact': 'Contact Us',
      'cta.explore': 'Explore',
      'cta.exploreSanctuaries': 'Explore Sanctuaries',
      'cta.exploreLineage': 'Explore Lineage',
      'cta.learnMore': 'Explore',
      'cta.viewMap': 'Open in Google Maps',
      'cta.watchTalks': 'Watch Discourses',
      'cta.visitorGuide': 'Visitor Guide',
      'cta.callPhone': 'Call +95 9 405 044 424',

      /* Footer */
      'footer.lineage': 'Theravada Buddhism • Pa-Auk Tawya Lineage',
      'footer.contactHeading': 'Connect',
      'footer.hoursNote': 'Please call ahead regarding retreat availability, monastery visits, or dāna offerings.',
      'footer.copyright': '© 1999–2026 Dhamma Alin Yaung (Pa-Auk Tawya)',
      'footer.creditPrefix': 'Made by Wan (Contact:',
      'footer.creditSuffix': ')',

      /* Home — Hero */
      'home.hero.eyebrow': 'Est. 1999 • Theravada Pa-Auk Tawya',
      'home.hero.title': 'Dhamma Alin Yaung',
      'home.hero.subtitle': 'A quiet sanctuary of mindfulness and inner clarity across three serene monasteries in Myanmar—welcoming devotees, meditators, and seekers of peace.',

      /* Home — Manifesto / Poem */
      'home.manifesto.eyebrow': 'Words of the Abbot',
      'home.manifesto.poem': 'I have wings,<br>yet I am without a sky to fly…<br><br>I hold the practice book <strong>“Do You Know How to Breathe?”</strong>,<br>yet I claim I have no time to practice…<br><br>Still, remaining days are left to me,<br>yet the passing senses and desires of this world<br>quietly carry us ever closer to mortality…',
      'home.manifesto.author': '— Sayadaw Bhaddanta Dhammapati',
      'home.manifesto.intro': 'Rooted in the classical Theravada teachings of the Pa-Auk Tawya tradition since 1999, Dhamma Alin Yaung provides a dignified, unhurried environment where monastics and lay practitioners cultivate virtue, concentration, and liberating insight.',
      'home.fact.1.value': '1999',
      'home.fact.1.label': 'Year Established',
      'home.fact.2.value': '3',
      'home.fact.2.label': 'Sanctuaries in Myanmar',
      'home.fact.3.value': 'Theravāda',
      'home.fact.3.label': 'Pa-Auk Tawya Lineage',

      /* Home — Spotlight Carousel */
      'home.spotlight.eyebrow': 'In The Spotlight',
      'home.spotlight.title': 'Moments of Stillness',
      'home.spotlight.desc': 'Glimpses of daily monastic harmony—morning forest paths, silent group meditation, reverent alms offerings, and candlelit devotion.',
      'spot.1.tag': 'Paung Forest',
      'spot.1.title': 'Misty Morning Walkway',
      'spot.1.desc': 'A quiet canopy path ascending through trees at Nat Kyi Chaung before dawn.',
      'spot.2.tag': 'Paung Sanctuary',
      'spot.2.title': 'Golden Reclining Buddha',
      'spot.2.desc': 'A peaceful shrine hall for unhurried contemplation beneath the gilded image.',
      'spot.3.tag': 'Daily Dāna',
      'spot.3.title': 'The Alms Procession',
      'spot.3.desc': 'Resident monks walking in mindful silence to receive morning meal offerings.',
      'spot.4.tag': 'Silent Practice',
      'spot.4.title': 'Group Meditation Hall',
      'spot.4.desc': 'Monastics and lay yogis seated together in unified stillness and devotion.',
      'spot.5.tag': 'Evening Shrine',
      'spot.5.title': 'Candlelit Serenity',
      'spot.5.desc': 'Fresh chrysanthemums and quiet candlelight framing the white marble Buddha.',
      'spot.6.tag': 'Monastic Life',
      'spot.6.title': 'The Calling of the Bell',
      'spot.6.desc': 'A young novice (Ko Yin A Shin SanDiMa) ringing the temple bell. Photographer: Patrick Wan.',

      /* Home — Three Sanctuaries */
      'home.branches.eyebrow': 'Three Places of Refuge',
      'home.branches.title': 'Our Sanctuaries in Myanmar',
      'home.branches.desc': 'Each sanctuary reflects the same Theravada discipline while offering its own calm landscape—from forested hills in Mon State to a peaceful urban refuge in Yangon.',
      'branch.paung.region': 'Mon State • Forest Sanctuary',
      'branch.paung.title': 'Nat Kyi Chaung (Paung)',
      'branch.paung.short': 'Tucked among shaded trees and quiet hillsides, featuring the Golden Reclining Buddha, forest walkways, and the Sima hall.',
      'branch.motetama.region': 'Mon State • Thein Daw Sanctuary',
      'branch.motetama.title': 'Moke Ta Ma (Mottama)',
      'branch.motetama.short': 'Home to our grand white-arched ordination hall housing three serene marble Buddhas, modern gatehouse, and river-view pagoda.',
      'branch.ygn.region': 'Yangon Region • City Refuge',
      'branch.ygn.title': 'North Okkalapa (Yangon)',
      'branch.ygn.short': 'An accessible city meditation sanctuary featuring a warm teak-ceilinged Dhamma hall, carved wooden altar, and supportive practice spaces.',

      /* Home — Discourses */
      'home.videos.eyebrow': 'Recorded Teachings',
      'home.videos.title': 'Dhamma Discourses',
      'home.videos.desc': 'Listen directly to foundational guidance on Ānāpānasati (mindfulness of breathing) delivered by Sayadaw Bhaddanta Dhammapati.',
      'video.1.meta': 'Myanmar Discourse • Paung Sanctuary',
      'video.1.title': 'Introduction to Ānāpānasati Meditation',
      'video.1.desc': 'Sayadaw Bhaddanta Dhammapati introduces the core principles and gentle posture of mindfulness of breathing at Dhamma Alin Yaung, Paung.',
      'video.2.meta': 'English & Guidance • 28 August 2023',
      'video.2.title': 'Meditation Guidelines for New Yogis',
      'video.2.desc': 'Practical orientation and encouraging advice delivered by Sayadaw Bhaddanta Dhammapati for newly arrived retreatants beginning their practice.',

      /* Home — Banner CTA */
      'home.banner.eyebrow': 'Plan Your Visit',
      'home.banner.title': 'A Quiet Space Awaits Your Practice',
      'home.banner.desc': 'Whether you wish to join a meditation retreat, offer dāna, or arrange a respectful visit to one of our three branches, please reach out by phone.',

      /* Home — Dāna / Spirit of Generosity */
      'home.dana.eyebrow': 'The Spirit of Generosity',
      'home.dana.title': 'Supporting the Sanctuary (Dāna)',
      'home.dana.p1': 'Since 1999, every roof, hall, meditation cushion, and daily meal (soon) across our three sanctuaries has been sustained solely by the heartfelt generosity of lay supporters.',
      'home.dana.p2': 'In Myanmar Buddhist tradition, dāna is offered freely without obligation—whether toward morning alms meals, monastic requisites, clean drinking water, or the peaceful upkeep of our meditation grounds.',
      'home.dana.p3': 'To arrange a meal offering or inquire about supporting a specific branch, please call our sanctuary directly.',

      /* About Page */
      'about.hero.eyebrow': 'Our Heritage • Since 1999',
      'about.hero.title': 'Lineage & Sanctuary',
      'about.hero.subtitle': 'Over two decades of quiet devotion to the Buddha’s teaching in the Pa-Auk Tawya Theravada tradition.',
      'about.heritage.eyebrow': 'Founding Vision',
      'about.heritage.title': 'Built on Silence, Generosity & Wisdom',
      'about.heritage.p1': 'Established in 1999, Dhamma Alin Yaung (“Light of the Dhamma”) was founded to provide an authentic, peaceful sanctuary where both monastics and laypeople could devote themselves wholeheartedly to meditation and moral cultivation.',
      'about.heritage.p2': 'Over the years, the sanctuary grew steadily through the unwavering faith and generosity (dāna) of local Myanmar devotees, now caring for practitioners across three distinct locations: Nat Kyi Chaung (Paung), Moke Ta Ma (Mottama), and North Okkalapa (Yangon).',
      'about.abbot.eyebrow': 'Abbot & Principal Teacher',
      'about.abbot.title': 'Sayadaw Bhaddanta Dhammapati',
      'about.abbot.p1': 'Guiding the Dhamma Alin Yaung community is Sayadaw Bhaddanta Dhammapati, a respected meditation teacher in the Pa-Auk Tawya tradition known for his clear, compassionate, and direct instruction in Ānāpānasati (mindfulness of breathing).',
      'about.abbot.p2': 'Through personal interviews, recorded discourses, and his contemplative manual “သင်အသက်ရှူတတ်ပြီလား” (Do You Know How to Breathe?), Sayadaw encourages practitioners of every age to turn gently from fleeting distractions toward steady inner calm.',
      'about.abbot.quote': '“Time remaining in this life is precious. Begin with one mindful breath, offered sincerely right where you stand.”',
      'about.pillars.eyebrow': 'The Threefold Training',
      'about.pillars.title': 'Foundations of Our Practice',
      'pillar.1.pali': 'Sīla • Moral Discipline',
      'pillar.1.title': 'Virtue',
      'pillar.1.desc': 'Ethical conduct and the Eight Precepts calm remorse and establish a quiet, trustworthy ground for deep meditation.',
      'pillar.2.pali': 'Samādhi • Concentration',
      'pillar.2.title': 'Stillness',
      'pillar.2.desc': 'Through patient mindfulness of breathing (Ānāpānasati), the scattered mind settles into clarity, poise, and luminous calm.',
      'pillar.3.pali': 'Paññā • Insight Wisdom',
      'pillar.3.title': 'Understanding',
      'pillar.3.desc': 'Guided in accordance with the Theravada Pāli canon, practitioners look directly at the true nature of mind and body.',
      'about.gallery.eyebrow': 'Sanctuary Archive',
      'about.gallery.title': 'Life Across Our Three Branches',
      'about.gallery.desc': 'Select a location below to explore quiet corners, shrines, and community moments. Click any photograph to view it full-screen.',
      'filter.all': 'All Photographs',
      'filter.paung': 'Paung',
      'filter.motetama': 'Moke Ta Ma',
      'filter.yangon': 'North Okkalapa',
      'filter.monastic': 'Monastic Life',

      /* Gallery Captions */
      'gal.motetamaHall': 'Moke Ta Ma — Three serene marble Buddhas framed by arched glass in the grand ordination hall.',
      'gal.twilightVista': 'Moke Ta Ma — Twilight glow overlooking the river and hillside pagoda.',
      'gal.motetamaGate': 'Moke Ta Ma — Main architectural entrance gate of Dhamma Alin Yaung (3).',
      'gal.motetamaEvening': 'Moke Ta Ma — Evening illumination reflecting across the polished meditation floor.',
      'gal.motetamaPagoda': 'Moke Ta Ma — Hilltop white pagoda overlooking the river valley during community restoration.',
      'gal.motetamaDana': 'Moke Ta Ma — Monastics and lay supporters during morning dāna meal offerings.',
      'gal.paungPath': 'Nat Kyi Chaung (Paung) — Mist settling over the peaceful green forest walkway.',
      'gal.paungBuddha': 'Nat Kyi Chaung (Paung) — Seated hillside Buddha overlooking the Mon State plains at dusk.',
      'gal.paungReclining': 'Nat Kyi Chaung (Paung) — Quiet prayer beneath the Golden Reclining Buddha.',
      'gal.paungKutis': 'Nat Kyi Chaung (Paung) — Residential meditation quarters nestled amid quiet woodland.',
      'gal.paungSima': 'Nat Kyi Chaung (Paung) — Monks and lay devotees gathered inside the wooden Sima hall.',
      'gal.paungDining': 'Nat Kyi Chaung (Paung) — Open, airy forest dining hall during silent meal practice.',
      'gal.ygnHall': 'North Okkalapa (Yangon) — Exterior of the main Dhamma hall building.',
      'gal.ygnMeditation': 'North Okkalapa (Yangon) — Yogis seated in quiet group meditation beneath the timber ceiling.',
      'gal.ygnAltar': 'North Okkalapa (Yangon) — White seated Buddha upon the intricately carved teakwood altar.',
      'gal.ygnInterview': 'North Okkalapa (Yangon) — One-on-one meditation guidance and Dhamma interview.',
      'gal.candlelight': 'Candlelit white marble Buddha adorned with chrysanthemum offerings.',
      'gal.noviceBell': 'Novice monk (Ko Yin A Shin SanDiMa) ringing the temple bell. Photographer: Patrick Wan.',
      'gal.almsRound': 'Resident monks walking in mindful line during morning alms collection.',
      'gal.groupMed': 'Silent afternoon sitting practice bringing together monks, nuns, and lay yogis.',
      'gal.groupChant': 'Evening chanting and devotion inside the main hall.',

      /* Meditation Page */
      'med.hero.eyebrow': 'Samatha & Vipassanā',
      'med.hero.title': 'The Path of Stillness',
      'med.hero.subtitle': 'Guided in the classical Pa-Auk Tawya Theravada tradition—cultivating virtue, steady mindfulness of breathing, and discerning wisdom.',
      'med.rail.title': 'Stages of Practice',
      'med.stage.1.num': '01',
      'med.stage.1.label': 'Virtue (Sīla)',
      'med.stage.1.eyebrow': 'Stage One • Foundation',
      'med.stage.1.title': 'Grounding the Mind in Virtue',
      'med.stage.1.p1': 'In the Theravada path, meditation never stands apart from daily conduct. Before attempting deep stillness, resident yogis undertake the Eight Precepts (or Ten Precepts for monastics), embracing truthfulness, restraint, and harmlessness.',
      'med.stage.1.p2': 'Observed alongside Noble Silence during retreat periods, this gentle ethical discipline relieves the mind of inner friction and prepares a clear, receptive space for concentration.',
      'med.stage.2.num': '02',
      'med.stage.2.label': 'Mindfulness of Breathing',
      'med.stage.2.eyebrow': 'Stage Two • Ānāpānasati',
      'med.stage.2.title': 'Learning to Rest with the Breath',
      'med.stage.2.p1': 'At the heart of Sayadaw Bhaddanta Dhammapati’s instruction is Ānāpānasati—mindful awareness of the natural in-breath and out-breath at the entrance of the nostrils, without forcing or controlling the breath.',
      'med.stage.2.p2': 'Rather than striving anxiously, practitioners are guided to keep attention gentle, continuous, and patient, supported by Sayadaw’s practical handbook “သင်အသက်ရှူတတ်ပြီလား” (Do You Know How to Breathe?).',
      'med.stage.3.num': '03',
      'med.stage.3.label': 'Concentration (Samādhi)',
      'med.stage.3.eyebrow': 'Stage Three • Tranquility',
      'med.stage.3.title': 'Deepening Calm & Clarity',
      'med.stage.3.p1': 'As restlessness subsides through sustained sitting and quiet walking meditation, concentration grows steady and luminous. In the Pa-Auk Tawya method, tranquility (Samatha) strengthens the mind like a clear, still lamp.',
      'med.stage.3.p2': 'Regular guidance from resident teachers helps practitioners balance effort and relaxation, gently recognizing hindrances without discouragement.',
      'med.stage.4.num': '04',
      'med.stage.4.label': 'Insight (Vipassanā)',
      'med.stage.4.eyebrow': 'Stage Four • Wisdom',
      'med.stage.4.title': 'Seeing Things As They Truly Are',
      'med.stage.4.p1': 'Supported by a quiet, unified mind, practitioners gradually turn wisdom (Paññā) to discern the ever-changing nature of materiality and mentality (nāma-rūpa) and the causes of suffering.',
      'med.stage.4.p2': 'This direct, personal understanding ripens compassion, gratitude, and steady peace that stays with the practitioner long after leaving the meditation hall.',
      'med.note': 'Note on Retreat Dates: Specific retreat periods vary by branch and season. Please call +95 9 405 044 424 directly to confirm current availability and guidance for your stay.',
      'med.banner.eyebrow': 'Plan Your Visit',
      'med.banner.title': 'Speak With Our Sanctuary Before Visiting',
      'med.banner.desc': 'Call us directly for guidance on visiting or joining a meditation retreat at Paung, Moke Ta Ma, or North Okkalapa.',

      /* Sanctuaries Page */
      'sanc.hero.eyebrow': 'Three Locations in Myanmar',
      'sanc.hero.title': 'Our Sanctuaries',
      'sanc.hero.subtitle': 'From forested hillsides in Mon State to a peaceful urban monastery in Yangon—three doors into the same quiet refuge.',
      'sanc.paung.desc1': 'Surrounded by lush rubber trees and quiet hills in Paung Township, Mon State, Nat Kyi Chaung offers an authentic forest-monastery atmosphere ideal for unhurried contemplation.',
      'sanc.paung.desc2': 'Practitioners walk beneath shaded canopies between residential quarters, the Golden Reclining Buddha hall, the open-air dining pavilion, and the historic timber Sima hall.',
      'sanc.paung.addr': 'PH55+9GV, Yay Twin Gone, Kawt Ka Daik Village Tract, Paung Township, Mon State',
      'sanc.motetama.desc1': 'Overlooking the river valley at Mottama, Dhamma Alin Yaung (3) welcomes visitors through its distinctive modern gatehouse into a serene complex anchored by the luminous white ordination hall (Thein Daw).',
      'sanc.motetama.desc2': 'Inside, three sculpted marble Buddhas stand before tall arched windows, while the hillside pagoda outside frames wide twilight horizons across the water.',
      'sanc.motetama.addr': 'GJP4+PCG, Mottama, Paung Township, Mon State',
      'sanc.ygn.desc1': 'Located peacefully near Thudhamma Road in North Okkalapa, our Yangon branch brings the steady rhythm of the Pa-Auk Tawya tradition within easy reach of city devotees and arriving international visitors.',
      'sanc.ygn.desc2': 'The sanctuary centers around a bright, timber-ceilinged meditation hall housing a serene white Buddha image seated upon a finely carved teakwood altar.',
      'sanc.ygn.addr': 'V4MX+4X8, near Thudhamma Rd & Shwe Bhone Pwint Pagoda St, North Okkalapa Township, Yangon',

      /* Visitor Guide Page */
      'guide.hero.eyebrow': 'Preparing for Your Stay',
      'guide.hero.title': 'Visitor Guide',
      'guide.hero.subtitle': 'Personal packing guidance, monastery rules and attire, daily meditation schedule, and reference handbook for devotees and meditators visiting Dhamma Alin Yaung.',
      'guide.pack.eyebrow': 'What to Bring',
      'guide.pack.title': 'Personal Items to Pack',
      'guide.pack.desc': 'Visitors and retreatants are kindly asked to bring their own daily necessities to ensure personal comfort and hygiene throughout their stay.',
      'pack.1.title': 'Toiletries & Personal Care',
      'pack.1.i1': 'Toothbrush and toothpaste',
      'pack.1.i2': 'Bar soap or body wash and shampoo',
      'pack.1.i3': 'Personal bath towel and washcloth',
      'pack.1.i4': 'Any regular prescription or personal medicines',
      'pack.2.title': 'Clothing & Modest Attire',
      'pack.2.i1': 'Your own modest clothing covering shoulders and knees',
      'pack.2.i2': 'White tops paired with brown or dark longyi / loose trousers',
      'pack.2.i3': 'Meditation shawl (yawgi shawl) if available',
      'pack.2.i4': 'Simple, easy slip-on sandals for monastery grounds',
      'pack.3.title': 'Bedding & Pillow (If Possible)',
      'pack.3.i1': 'Bed sheet or sleeping mat cover',
      'pack.3.i2': 'Light blanket or shawl for early morning stillness',
      'pack.3.i3': 'Personal pillow and pillowcase, if you are able to carry them',
      'pack.3.i4': 'Lightweight mosquito net (helpful in forested areas)',
      'pack.4.title': 'Everyday Essentials',
      'pack.4.i1': 'Reusable drinking water bottle',
      'pack.4.i2': 'Small flashlight or torch for early morning and evening paths',
      'pack.4.i3': 'Compact umbrella and personal rain protection',
      'pack.4.i4': 'Mosquito repellent and basic toiletries pouch',
      'guide.pack.note': 'Need help confirming what to bring for a specific branch? Please call +95 9 405 044 424 before travelling so our monastery office can advise you.',
      'guide.etiquette.eyebrow': 'Sanctuary Etiquette',
      'guide.etiquette.title': 'Residence Guidelines & Etiquette',
      'guide.etiquette.desc': 'Out of respect for the Sangha and fellow practitioners, we kindly ask all visitors and retreatants to honor these traditional Theravada guidelines.',
      'acc.1.title': 'Eight Precepts & Moral Conduct',
      'acc.1.body': 'Residential lay meditators traditionally observe the Eight Precepts: refraining from harming living beings, taking what is not given, unchastity, false speech, intoxicants, eating after midday, entertainment/adornments, and luxurious beds.',
      'acc.2.title': 'Noble Silence & Mindful Atmosphere',
      'acc.2.body': 'Please maintain soft voices on monastery grounds and honor Noble Silence around the meditation halls, keeping mobile phones silenced or switched off during practice sessions.',
      'acc.3.title': 'Modest Traditional Attire',
      'acc.3.body': 'All guests are respectfully asked to dress modestly—covering shoulders and knees. For retreatants in Myanmar, a simple white top paired with a brown or dark-colored longyi (sarong) and meditation shawl (yawgi shawl) is customary.',
      'acc.4.title': 'Dāna-Supported Sanctuary',
      'acc.4.body': 'Consistent with Theravada monastic tradition, teachings and sanctuary hospitality are never sold commercially. Lodging and meals for approved retreatants are made possible entirely through voluntary dāna (generosity).',
      'acc.5.title': 'Visiting & International Guests',
      'acc.5.body': 'International meditators wishing to visit or stay should call +95 9 405 044 424 well in advance to confirm arrangements, branch suitability, and current entry requirements.',
      'guide.rules.eyebrow': 'Sanctuary Guidelines',
      'guide.rules.title': 'Monastery Rules & Etiquette',
      'rules.intro': 'The requisites and services available at the monastery are offered by supporters, stewards, and donors for the wellbeing and practice of meditators. This hospitality is extended on the understanding that meditators support the monastery\'s way of life and abide by its rules and regulations. For complete details, please refer to the <a class="text-link" href="assets/docs/rules-for-foreign-meditators.pdf" target="_blank" rel="noopener">Rules and Regulations for Foreign Meditators (PDF)</a>.',
      'rules.1.title': 'Meditation Method',
      'rules.1.body': 'While at the monastery, all yogis practice the meditation method taught by the Buddha (as recorded in the Theravāda <em>Tipiṭaka</em>), expounded by The Most Venerable Pa-Auk Tawya Sayadaw, and taught by the Meditation Teachers. All yogis must attend group sittings in their respective meditation hall, unless permission is given by their Meditation Teacher to do otherwise.',
      'rules.2.title': 'Teacher Interviews',
      'rules.2.body': 'All yogis must attend regular interviews with the Meditation Teacher according to a schedule or time determined by the Teacher.',
      'rules.3.title': 'Daily Schedule',
      'rules.3.body': 'All yogis are expected to observe the monastery\'s daily meditation timetable. <a class="text-link" href="#daily-schedule">Refer to the Daily Schedule below</a>.',
      'rules.4.title': 'Seclusion & Noble Silence',
      'rules.4.body': 'As silence and seclusion are essential supports for meditation, meditators are to observe Noble Silence throughout the grounds. Socializing is not encouraged.',
      'rules.5.title': 'Attire & Modesty',
      'rules.5.monksTitle': 'Monks & Novices',
      'rules.5.monksBody': 'Theravāda monks and novices should wear only allowable robes and sandals. Robes must be kept clean; brightly colored robes (such as red or bright yellow) are not acceptable.',
      'rules.5.menTitle': 'Lay Men',
      'rules.5.menBody': 'Dress modestly at all times—shirts must be worn, with no bare shoulders, bare knees, or bare calves; no shorts, sleeveless shirts, vests, undershirts, ripped, or otherwise improper attire.',
      'rules.5.womenTitle': 'Lay Women',
      'rules.5.womenBody': 'Dress modestly at all times—no bare shoulders, midriff, knees, or calves; no short skirts, shorts, sleeveless shirts or blouses; no thin, transparent, tight, revealing, brightly colored, or otherwise improper attire.',
      'doc.eyebrow': 'Reference Handbook • Pa-Auk Tawya Lineage',
      'doc.title': 'Rules for Foreign Meditators (PDF)',
      'doc.meta': '3 Pages • Pa-Auk Forest Monastery Reference',
      'doc.desc': 'Covers arrival and departure procedures, kuṭi care, meditation hall etiquette, general conduct, the Eight Precepts, and guidelines for monastics and lay practitioners. For branch-specific details at Paung, Moke Ta Ma, or North Okkalapa, please call +95 9 405 044 424.',
      'doc.preview': 'Preview Handbook',
      'doc.hide': 'Hide Preview',
      'doc.open': 'Open in New Tab',
      'doc.download': 'Download PDF',
      'doc.fallback': 'If the document does not display inside your browser, please <a class="text-link" href="assets/docs/rules-for-foreign-meditators.pdf" target="_blank" rel="noopener">open the PDF directly in a new tab</a>.',
      'sched.eyebrow': 'Monastic Rhythm',
      'sched.title': 'Daily Schedule',
      'sched.desc': 'The daily rhythm of group sittings, piṇḍapāta alms rounds, teacher interviews, walking meditation, and evening Dhamma talks.',
      'sched.col.time': 'Time',
      'sched.col.activity': 'Activity',
      'sched.approx': '(approximately)',
      'sched.r1.act': 'Wake-up',
      'sched.r2.act': 'Breakfast Piṇḍapāta',
      'sched.r2.note': 'Exact time of Piṇḍapāta depends on the time of dawn',
      'sched.r3.act': 'Cleaning & Personal Time',
      'sched.r4.act': 'Group Sitting',
      'sched.r5.act': 'Interviews, Walking Meditation & Personal Time',
      'sched.r6.act': 'Lunch Piṇḍapāta',
      'sched.r7.act': 'Group Sitting',
      'sched.r8.act': 'Interviews & Walking Meditation',
      'sched.r9.act': 'Group Sitting',
      'sched.r10.act': 'Interviews, Work Period & Personal Time',
      'sched.r11.act': 'Evening Chanting & Dhamma Talk (in Burmese)',
      'sched.r12.act': 'Group Sitting',
      'sched.note': 'Please note that piṇḍapāta times shift slightly with dawn throughout the year and schedules may vary by branch or season. Kindly call +95 9 405 044 424 to confirm current retreat timings before your visit.',
      'guide.call.eyebrow': 'Questions Before You Arrive?',
      'guide.call.title': 'Speak Directly With Our Sanctuary',
      'guide.call.desc': 'All visits, retreat arrangements, and dāna offerings are coordinated warmly by phone.',

      /* Contact Page */
      'contact.hero.eyebrow': 'Connect With Us',
      'contact.hero.title': 'Contact Our Sanctuaries',
      'contact.hero.subtitle': 'All retreat inquiries, monastery visits, and dāna offerings are handled directly by telephone across our three branches.',
      'contact.phoneLabel': 'Primary Telephone',
      'contact.phoneNote': 'Direct line for sanctuary inquiries, local & international visitors.',
      'contact.branchesLabel': 'Three Locations',
      'contact.branchesValue': 'Paung • Moke Ta Ma • Yangon',
      'contact.branchesNote': 'Select any branch below to view its verified map pin and Plus Code.',
      'contact.socialLabel': 'How to Inquire',
      'contact.socialValue': 'By Phone Only',
      'contact.socialNote': 'Please mention your preferred branch (Paung, Moke Ta Ma, or North Okkalapa) when calling.',
      'contact.map.eyebrow': 'Verified Locations',
      'contact.map.title': 'Find Our Three Sanctuaries',
      'contact.map.desc': 'Click a sanctuary card to switch the interactive map, view its exact Plus Code and coordinates, or open directions in Google Maps.'
    },

    my: {
      /* Page Titles */
      'title.home': 'ဓမ္မအလင်းရောင် — ထေရဝါဒ ဗုဒ္ဓသာသနာ့ရိပ်သာ (ဖားအောက်တောရ)',
      'title.about': 'သမိုင်းကြောင်းနှင့် ဆရာတော် — ဓမ္မအလင်းရောင်',
      'title.meditation': 'တရားကျင့်စဉ်နှင့် တရားတော်များ — ဓမ္မအလင်းရောင်',
      'title.sanctuaries': 'ရိပ်သာသုံးခု — ဓမ္မအလင်းရောင်',
      'title.guide': 'ယောဂီလမ်းညွှန် — ဓမ္မအလင်းရောင်',
      'title.contact': 'ဆက်သွယ်ရန် — ဓမ္မအလင်းရောင်',

      /* Accessibility & Shared UI */
      'skip.main': 'အဓိကအကြောင်းအရာသို့ ကျော်သွားရန်',
      'aria.openMenu': 'မီနူးဖွင့်ရန်',
      'aria.closeMenu': 'မီနူးပိတ်ရန်',
      'aria.primaryNav': 'အဓိကလမ်းညွှန်',
      'aria.langSwitch': 'ဘာသာစကား ရွေးချယ်မှု',
      'aria.prevSlide': 'ယခင်ဓာတ်ပုံ',
      'aria.nextSlide': 'နောက်ထပ်ဓာတ်ပုံ',
      'aria.closeLightbox': 'ပုံကြီးပိတ်ရန်',
      'aria.prevImage': 'ယခင်ပုံ',
      'aria.nextImage': 'နောက်ထပ်ပုံ',

      /* Brand & Navigation */
      'brand.name': 'ဓမ္မအလင်းရောင်',
      'brand.sub': 'ဖားအောက်တောရ • ၁၉၉၉',
      'nav.home': 'ပင်မစာမျက်နှာ',
      'nav.about': 'ရိပ်သာအကြောင်း',
      'nav.meditation': 'တရားကျင့်စဉ်',
      'nav.sanctuaries': 'ရိပ်သာများ',
      'nav.guide': 'ယောဂီလမ်းညွှန်',
      'nav.contact': 'ဆက်သွယ်ရန်',
      'drawer.tagline': '၁၉၉၉ ခုနှစ်မှစတင်၍ သီလ၊ သမာဓိ၊ ပညာ တရားထူးများ ပွားများနိုင်ရန် တည်ထောင်ထားသော ထေရဝါဒရိပ်သာ (၃) ခု။',
      'scroll.label': 'အောက်သို့',

      /* Common Actions */
      'cta.contact': 'ဆက်သွယ်ရန်',
      'cta.explore': 'လေ့လာရန်',
      'cta.exploreSanctuaries': 'ရိပ်သာများ ကြည့်ရှုရန်',
      'cta.exploreLineage': 'သမိုင်းကြောင်း ကြည့်ရှုရန်',
      'cta.learnMore': 'ဆက်လက်ကြည့်ရှုရန်',
      'cta.viewMap': 'Google Maps တွင် ဖွင့်ရန်',
      'cta.watchTalks': 'တရားတော်များ နာယူရန်',
      'cta.visitorGuide': 'ယောဂီလမ်းညွှန်',
      'cta.callPhone': 'ဖုန်းခေါ်ဆိုရန် +95 9 405 044 424',

      /* Footer */
      'footer.lineage': 'ထေရဝါဒ ဗုဒ္ဓဘာသာ • ဖားအောက်တောရ နည်းလမ်း',
      'footer.contactHeading': 'ဆက်သွယ်ရန်',
      'footer.hoursNote': 'တရားစခန်း ဝင်ရောက်ရန်၊ လာရောက်ဖူးမြော်ရန်နှင့် ဆွမ်း/ဒါန ကိစ္စရပ်များအတွက် ကြိုတင်ဖုန်းဆက် မေးမြန်းနိုင်ပါသည်။',
      'footer.copyright': '© ၁၉၉၉–၂၀၂၆ ဓမ္မအလင်းရောင် (ဖားအောက်တောရ)',
      'footer.creditPrefix': 'Made by Wan (Contact:',
      'footer.creditSuffix': ')',

      /* Home — Hero */
      'home.hero.eyebrow': '၁၉၉၉ ခုနှစ် တည်ထောင်သည် • ထေရဝါဒ ဖားအောက်တောရ',
      'home.hero.title': 'ဓမ္မအလင်းရောင် ဗုဒ္ဓသာသနာ့ရိပ်သာ',
      'home.hero.subtitle': 'မြန်မာနိုင်ငံရှိ အေးချမ်းသော ရိပ်သာသုံးခုတွင် သတိပဋ္ဌာန်နှင့် စိတ်တည်ငြိမ်မှုကို ကျင့်ကြံအားထုတ်နိုင်ရန် နွေးထွေးစွာ ကြိုဆိုအပ်ပါသည်။',

      /* Home — Manifesto / Poem */
      'home.manifesto.eyebrow': 'ဆရာတော်၏ ဩဝါဒကဗျာ',
      'home.manifesto.poem': 'ငါ့မှာတောင်ပံရှိတယ် ....<br>ဒါပေမဲ့ ပျံသန်းဖို့ရာ ကောင်းကင်မဲ့နေတယ် ....<br><br>ငါ့မှာကျင့်ဖို့ရာ <strong><em>သင်အသက်ရှူတတ်ပြီလား</em></strong> ကျင့်စဉ်စာအုပ်ရှိတယ် ....<br>ဒါပေမဲ့ ကျင့်ဖို့ရာ အချိန်မဲ့နေတယ် ....<br><br>ငါ့မှာ လက်ကျန် အချိန်တွေရှိသေးတယ် ....<br>ဒါပေမဲ့ သက်ရှိသက်မဲ့ ကာမဝတ္ထုအစုစု အာရုံတွေက<br>သေခြင်း မရဏဘက်သို့ ဆောင်ယူသွားကြတယ် ....',
      'home.manifesto.author': '— အရှင်ဓမ္မပတိ (ဆရာတော် ဦးဓမ္မပတိ)',
      'home.manifesto.intro': '၁၉၉၉ ခုနှစ်မှစတင်၍ ဖားအောက်တောရ ထေရဝါဒနည်းစနစ်ဖြင့် သီလ၊ သမာဓိ၊ ပညာ သိက္ခာသုံးရပ်ကို အေးချမ်းစွာ ကျင့်ကြံနိုင်ရန် ရည်ရွယ်တည်ထောင်ထားသော ဓမ္မအလင်းရောင် ဗုဒ္ဓသာသနာ့ရိပ်သာ ဖြစ်ပါသည်။',
      'home.fact.1.value': '၁၉၉၉',
      'home.fact.1.label': 'တည်ထောင်သည့်နှစ်',
      'home.fact.2.value': '၃',
      'home.fact.2.label': 'မြန်မာနိုင်ငံရှိ ရိပ်သာခွဲများ',
      'home.fact.3.value': 'ထေရဝါဒ',
      'home.fact.3.label': 'ဖားအောက်တောရ နည်းလမ်း',

      /* Home — Spotlight Carousel */
      'home.spotlight.eyebrow': 'ရိပ်သာမြင်ကွင်းများ',
      'home.spotlight.title': 'ငြိမ်းချမ်းသော ဓမ္မအချိန်များ',
      'home.spotlight.desc': 'နံနက်ခင်း တောလမ်းများ၊ အဖွဲ့လိုက် တရားထိုင်ခြင်း၊ ဆွမ်းခံကြွချီခြင်းနှင့် ဘုရားရှိခိုးပူဇော်ခြင်း ပုံရိပ်များ။',
      'spot.1.tag': 'ပေါင်မြို့နယ်',
      'spot.1.title': 'နှင်းဝေသော တောလမ်း',
      'spot.1.desc': 'နံနက်အရုဏ်ဦး နတ်ကြီးချောင်း ရိပ်သာရှိ စိမ်းလန်းအေးမြသော စင်္ကြံလမ်း။',
      'spot.2.tag': 'ပေါင်ရိပ်သာ',
      'spot.2.title': 'လျောင်းတော်မူ ဗုဒ္ဓရုပ်ပွားတော်',
      'spot.2.desc': 'ငြိမ်းချမ်းတည်ငြိမ်စွာ ဖူးမြော်အာရုံပြုနိုင်သော ရွှေရောင်လျောင်းတော်မူ ကျောင်းဆောင်။',
      'spot.3.tag': 'နေ့စဉ် ဒါန',
      'spot.3.title': 'ဆွမ်းခံကြွချီခြင်း',
      'spot.3.desc': 'သံဃာတော်များ သတိဖြင့် အေးချမ်းစွာ ဆွမ်းဘုဉ်းပေးရန် ကြွချီတော်မူပုံ။',
      'spot.4.tag': 'တရားထိုင်ခြင်း',
      'spot.4.title': 'အဖွဲ့လိုက် တရားရှုမှတ်ခြင်း',
      'spot.4.desc': 'ရဟန်း၊ သာမဏေနှင့် ယောဂီသူတော်စင်များ အတူတကွ တရားထိုင်ရှုမှတ်နေပုံ။',
      'spot.5.tag': 'ညနေခင်း ဘုရားခန်း',
      'spot.5.title': 'ဖယောင်းတိုင်အလင်းနှင့် ငြိမ်းချမ်းမှု',
      'spot.5.desc': 'ပန်းများနှင့် ဖယောင်းတိုင်အလင်းရောင်အောက်ရှိ ကျောက်ဆင်းတု ဗုဒ္ဓရုပ်ပွားတော်။',
      'spot.6.tag': 'သာသနာ့ဘဝ',
      'spot.6.title': 'ခေါင်းလောင်းသံ',
      'spot.6.desc': 'ကိုရင် အရှင်စန္ဒိမာ ခေါင်းလောင်းထိုးနေပုံ။',

      /* Home — Three Sanctuaries */
      'home.branches.eyebrow': 'ခိုလှုံရာ နေရာသုံးခု',
      'home.branches.title': 'မြန်မာနိုင်ငံရှိ ကျွန်ုပ်တို့၏ ရိပ်သာများ',
      'home.branches.desc': 'မွန်ပြည်နယ်၏ စိမ်းလန်းသော တောတောင်ရိပ်သာများမှ ရန်ကုန်မြို့ရှိ အေးချမ်းသော ဓမ္မရိပ်သာအထိ တူညီသော ထေရဝါဒစည်းကမ်းဖြင့် ဖွင့်လှစ်ထားပါသည်။',
      'branch.paung.region': 'မွန်ပြည်နယ် • တောရရိပ်သာ',
      'branch.paung.title': 'နတ်ကြီးချောင်း (ပေါင်)',
      'branch.paung.short': 'သစ်ပင်အုပ်ဆိုင်းသော တောင်ခြေ၌ တည်ရှိပြီး လျောင်းတော်မူဘုရား၊ စင်္ကြံတောလမ်းနှင့် သိမ်တော်ကြီး ပါဝင်သည်။',
      'branch.motetama.region': 'မွန်ပြည်နယ် • သိမ်တော်ရိပ်သာ',
      'branch.motetama.title': 'မုတ္တမ',
      'branch.motetama.short': 'အခုံးတံခါးပေါက်များနှင့် ကျောက်ဆင်းတု သုံးဆူရှိရာ သိမ်တော်ကြီး၊ မုခ်ဦးကြီးနှင့် မြစ်ကမ်းမြင်ကွင်း စေတီတော် တည်ရှိသည်။',
      'branch.ygn.region': 'ရန်ကုန်တိုင်း • မြို့ပြရိပ်သာ',
      'branch.ygn.title': 'မြောက်ဥက္ကလာပ (ရန်ကုန်)',
      'branch.ygn.short': 'ရန်ကုန်မြို့မှ အလွယ်တကူ လာရောက်နိုင်ပြီး သစ်သားမျက်နှာကြက်နှင့် ကျွန်းပလ္လင်တော်ပါရှိသော တရားခန်းမကြီး ရှိပါသည်။',

      /* Home — Discourses */
      'home.videos.eyebrow': 'တရားတော်များ',
      'home.videos.title': 'မှတ်တမ်းတင် တရားတော်များ',
      'home.videos.desc': 'ဆရာတော် ဦးဓမ္မပတိ ဟောကြားတော်မူသော အာနာပါနဿတိ ကမ္မဋ္ဌာန်းနှင့် ယောဂီအသစ်များအတွက် လမ်းညွှန်ချက်များကို နာယူနိုင်ပါသည်။',
      'video.1.meta': 'မြန်မာဘာသာ တရားတော် • ပေါင်ရိပ်သာ',
      'video.1.title': 'အာနာပါန သတိ မိတ်ဆက် နိဒါန်း',
      'video.1.desc': 'ဆရာတော် ဦးဓမ္မပတိ ဟောကြားတော်မူသော ဓမ္မအလင်းရောင် ဖားအောက်ရိပ်သာခွဲ (ပေါင်မြို့) မှ အာနာပါန မိတ်ဆက်တရားတော်။',
      'video.2.meta': 'အင်္ဂလိပ်ဘာသာ လမ်းညွှန်ချက် • ၂၈-၈-၂၀၂၃',
      'video.2.title': 'ယောဂီအသစ်များအတွက် တရားအားထုတ်နည်း လမ်းညွှန်',
      'video.2.desc': 'တရားစတင်အားထုတ်မည့် ယောဂီအသစ်များအတွက် ဆရာတော် ဦးဓမ္မပတိ၏ အားပေးလမ်းညွှန် တရားတော်။',

      /* Home — Banner CTA */
      'home.banner.eyebrow': 'ဆက်သွယ်မေးမြန်းရန်',
      'home.banner.title': 'သင့်တရားအားထုတ်မှုအတွက် အေးချမ်းရာ နေရာ',
      'home.banner.desc': 'တရားစခန်း ဝင်ရောက်လိုသည်ဖြစ်စေ၊ ဆွမ်းဒါန ပြုလုပ်လိုသည်ဖြစ်စေ၊ ရိပ်သာသို့ လာရောက်ဖူးမြော်လိုသည်ဖြစ်စေ ဖုန်းဖြင့် တိုက်ရိုက်ဆက်သွယ် မေးမြန်းနိုင်ပါသည်။',

      /* Home — Dāna / Spirit of Generosity */
      'home.dana.eyebrow': 'ဒါနပါရမီ',
      'home.dana.title': 'ရိပ်သာအတွက် ကုသိုလ်ဒါန ပါဝင်လှူဒါန်းခြင်း',
      'home.dana.p1': '၁၉၉၉ ခုနှစ်မှစ၍ ရိပ်သာသုံးခုရှိ ကျောင်းဆောင်များ၊ တရားခန်းမများနှင့် နေ့စဉ်ဆွမ်းအာဟာရများကို သဒ္ဓါကြည်လင်သော ဒါယကာ၊ ဒါယိကာမများ၏ ဒါနကုသိုလ်ဖြင့်သာ ထောက်ပံ့လာခဲ့ပါသည်။',
      'home.dana.p2': 'နံနက်ဆွမ်း၊ နေ့ဆွမ်း၊ သံဃာ့အသုံးအဆောင်၊ သောက်သုံးရေနှင့် ရိပ်သာထိန်းသိမ်းရေးတို့အတွက် စေတနာအလျောက် လွတ်လပ်စွာ ပါဝင်လှူဒါန်းနိုင်ပါသည်။',
      'home.dana.p3': 'ဆွမ်းကုသိုလ် သို့မဟုတ် လှူဒါန်းမှု ပြုလုပ်လိုပါက ရိပ်သာဖုန်းနံပါတ်သို့ တိုက်ရိုက်ဆက်သွယ် မေးမြန်းနိုင်ပါသည်။',

      /* About Page */
      'about.hero.eyebrow': 'သမိုင်းကြောင်း • ၁၉၉၉ ခုနှစ်မှစ၍',
      'about.hero.title': 'ရိပ်သာသမိုင်းနှင့် ဆရာတော်',
      'about.hero.subtitle': 'ဖားအောက်တောရ ထေရဝါဒနည်းလမ်းဖြင့် နှစ်ပေါင်း နှစ်ဆယ်ကျော် တည်ငြိမ်စွာ သာသနာပြုလာသော ရိပ်သာ။',
      'about.heritage.eyebrow': 'တည်ထောင်ရခြင်း ရည်ရွယ်ချက်',
      'about.heritage.title': 'သီလ၊ သမာဓိ၊ ပညာဖြင့် တည်ဆောက်ထားသော ရိပ်သာ',
      'about.heritage.p1': 'ဓမ္မအလင်းရောင် ဗုဒ္ဓသာသနာ့ရိပ်သာကို ၁၉၉၉ ခုနှစ်တွင် ရဟန်းရှင်လူ ယောဂီသူတော်စင်များ အေးချမ်းစွာ တရားအားထုတ်နိုင်ရန် ရည်ရွယ်တည်ထောင်ခဲ့ပါသည်။',
      'about.heritage.p2': 'ပြည်တွင်း၊ ပြည်ပ ဒါယကာ၊ ဒါယိကာမများ၏ သဒ္ဓါတရားဖြင့် တိုးတက်စည်ပင်လာခဲ့ပြီး ယခုအခါ နတ်ကြီးချောင်း (ပေါင်)၊ မုတ္တမနှင့် မြောက်ဥက္ကလာပ (ရန်ကုန်) ရိပ်သာသုံးခုတွင် သာသနာ့တာဝန် ထမ်းဆောင်လျက်ရှိပါသည်။',
      'about.abbot.eyebrow': 'ကျောင်းထိုင်ဆရာတော်',
      'about.abbot.title': 'ဆရာတော် ဦးဓမ္မပတိ',
      'about.abbot.p1': 'ဓမ္မအလင်းရောင် ရိပ်သာများကို ဖားအောက်တောရ ကမ္မဋ္ဌာန်းနည်းပြ ဆရာတော် ဦးဓမ္မပတိက ဦးစီးဦးဆောင်ပြုကာ အာနာပါနဿတိ ကမ္မဋ္ဌာန်းတရားကို ရှင်းလင်းပြတ်သားစွာ သင်ကြားပေးလျက် ရှိပါသည်။',
      'about.abbot.p2': 'တရားစစ်ဆေးခြင်း၊ တရားဟောကြားခြင်းနှင့် “သင်အသက်ရှူတတ်ပြီလား” ကျင့်စဉ်စာအုပ်မှတစ်ဆင့် အသက်အရွယ်မရွေး လူအပေါင်းအား ငြိမ်းချမ်းမှုလမ်းကြောင်းသို့ ညွှန်ပြတော်မူပါသည်။',
      'about.abbot.quote': '“ကျန်ရှိနေသော ဘဝအချိန်သည် အလွန်တန်ဖိုးရှိပါသည်။ သင်ရှိရာနေရာမှပင် သတိကပ်သော ဝင်လေထွက်လေ တစ်ချက်ဖြင့် စတင်လိုက်ပါ။”',
      'about.pillars.eyebrow': 'သိက္ခာသုံးရပ်',
      'about.pillars.title': 'ကျင့်စဉ်၏ အခြေခံမဏ္ဍိုင်များ',
      'pillar.1.pali': 'သီလ • ကိုယ်ကျင့်သီလ',
      'pillar.1.title': 'သီလစင်ကြယ်မှု',
      'pillar.1.desc': 'ရှစ်ပါးသီလနှင့် ကိုယ်ကျင့်သီလကို စောင့်ထိန်းခြင်းဖြင့် စိတ်၏ ပူပန်မှုကင်းစင်ပြီး သမာဓိအတွက် အခြေခံကောင်း ရရှိစေပါသည်။',
      'pillar.2.pali': 'သမာဓိ • စိတ်တည်ငြိမ်မှု',
      'pillar.2.title': 'စိတ်၏ ငြိမ်သက်မှု',
      'pillar.2.desc': 'အာနာပါနဿတိ (ဝင်လေထွက်လေ သတိ) ကို စိတ်ရှည်စွာ ရှုမှတ်ခြင်းဖြင့် ပျံ့လွင့်သောစိတ်သည် ကြည်လင်တည်ငြိမ်လာပါသည်။',
      'pillar.3.pali': 'ပညာ • ဝိပဿနာဉာဏ်',
      'pillar.3.title': 'အမှန်သိမြင်မှု',
      'pillar.3.desc': 'ထေရဝါဒ ပိဋကတ်တော်နှင့်အညီ ရုပ်နာမ်တရားတို့၏ ဖြစ်ပျက်သဘောအမှန်ကို ကိုယ်တိုင်သိမြင်အောင် ရှုမှတ်ကြပါသည်။',
      'about.gallery.eyebrow': 'ဓာတ်ပုံမှတ်တမ်း',
      'about.gallery.title': 'ရိပ်သာသုံးခုမှ ပုံရိပ်များ',
      'about.gallery.desc': 'အောက်ပါခလုတ်များဖြင့် ရိပ်သာအလိုက် ရွေးချယ်ကြည့်ရှုနိုင်ပြီး ပုံတစ်ပုံချင်းစီကို နှိပ်၍ ပုံကြီးကြည့်ရှုနိုင်ပါသည်။',
      'filter.all': 'အားလုံး',
      'filter.paung': 'ပေါင်',
      'filter.motetama': 'မုတ္တမ',
      'filter.yangon': 'မြောက်ဥက္ကလာပ',
      'filter.monastic': 'သာသနာ့ဘဝ',

      /* Gallery Captions */
      'gal.motetamaHall': 'မုတ္တမ — သိမ်တော်ကြီးအတွင်းရှိ ကျောက်ဆင်းတု သုံးဆူနှင့် အခုံးတံခါးပေါက်များ။',
      'gal.twilightVista': 'မုတ္တမ — မြစ်ကမ်းနှင့် တောင်ခြေစေတီတော်အပေါ် နေဝင်ချိန်မြင်ကွင်း။',
      'gal.motetamaGate': 'မုတ္တမ — ဓမ္မအလင်းရောင် ဗုဒ္ဓသာသနာ့ရိပ်သာ (၃) မုခ်ဦးကြီး။',
      'gal.motetamaEvening': 'မုတ္တမ — ညနေခင်း မီးရောင်နှင့် ဗုဒ္ဓရုပ်ပွားတော် အရိပ်ထင်ဟပ်ပုံ။',
      'gal.motetamaPagoda': 'မုတ္တမ — မြစ်ကမ်းကို လှမ်းမြင်ရသော တောင်ကုန်းပေါ်မှ စေတီတော်။',
      'gal.motetamaDana': 'မုတ္တမ — နံနက်ဆွမ်းဘုဉ်းပေးချိန် သံဃာတော်များနှင့် ဒါယကာများ။',
      'gal.paungPath': 'နတ်ကြီးချောင်း (ပေါင်) — နှင်းဝေနေသော စိမ်းလန်းအေးမြသည့် စင်္ကြံလမ်း။',
      'gal.paungBuddha': 'နတ်ကြီးချောင်း (ပေါင်) — ညနေဆည်းဆာအချိန် တောင်ပေါ်မှ ဗုဒ္ဓရုပ်ပွားတော်။',
      'gal.paungReclining': 'နတ်ကြီးချောင်း (ပေါင်) — ရွှေရောင် လျောင်းတော်မူ ဗုဒ္ဓရုပ်ပွားတော်အောက်၌ ဘုရားရှိခိုးနေပုံ။',
      'gal.paungKutis': 'နတ်ကြီးချောင်း (ပေါင်) — တောအုပ်ကြားရှိ ယောဂီနားနေဆောင်များ။',
      'gal.paungSima': 'နတ်ကြီးချောင်း (ပေါင်) — သိမ်တော်ကြီးအတွင်း ရဟန်းရှင်လူများ စုဝေးနေပုံ။',
      'gal.paungDining': 'နတ်ကြီးချောင်း (ပေါင်) — ကျယ်ဝန်းအေးချမ်းသော ဆွမ်းစားဆောင်။',
      'gal.ygnHall': 'မြောက်ဥက္ကလာပ (ရန်ကုန်) — ဓမ္မဗိမာန်တော်ကြီး၏ အပြင်ဘက်မြင်ကွင်း။',
      'gal.ygnMeditation': 'မြောက်ဥက္ကလာပ (ရန်ကုန်) — အဖွဲ့လိုက် တရားထိုင်ရှုမှတ်နေကြသော ယောဂီများ။',
      'gal.ygnAltar': 'မြောက်ဥက္ကလာပ (ရန်ကုန်) — လက်ရာမြောက် ကျွန်းပလ္လင်တော်ပေါ်မှ ဗုဒ္ဓရုပ်ပွားတော်။',
      'gal.ygnInterview': 'မြောက်ဥက္ကလာပ (ရန်ကုန်) — တရားအလုပ်ပေးနှင့် တရားစစ်ဆေးနေပုံ။',
      'gal.candlelight': 'ပန်းအလှများနှင့် ဖယောင်းတိုင်အလင်းရောင်ကြားမှ ကျောက်ဆင်းတု ဗုဒ္ဓရုပ်ပွားတော်။',
      'gal.noviceBell': 'ကိုရင် အရှင်စန္ဒိမာ ခေါင်းလောင်းထိုးနေပုံ။',
      'gal.almsRound': 'နံနက်ခင်း ဆွမ်းခံတန်းစီ ကြွချီတော်မူနေသော သံဃာတော်များ။',
      'gal.groupMed': 'ရဟန်း၊ သီလရှင်နှင့် ယောဂီသူတော်စင်များ အဖွဲ့လိုက် တရားထိုင်နေပုံ။',
      'gal.groupChant': 'သိမ်တော်ကြီးအတွင်း ညနေခင်း စုပေါင်းဘုရားရှိခိုးပူဇော်နေပုံ။',

      /* Meditation Page */
      'med.hero.eyebrow': 'သမထနှင့် ဝိပဿနာ',
      'med.hero.title': 'ငြိမ်းချမ်းမှုသို့ သွားရာလမ်း',
      'med.hero.subtitle': 'ဖားအောက်တောရ ထေရဝါဒနည်းလမ်းအတိုင်း သီလ၊ အာနာပါနဿတိ သမာဓိနှင့် ဝိပဿနာပညာကို အဆင့်ဆင့် ပွားများခြင်း။',
      'med.rail.title': 'ကျင့်စဉ် အဆင့်များ',
      'med.stage.1.num': '၀၁',
      'med.stage.1.label': 'သီလဆောက်တည်ခြင်း',
      'med.stage.1.eyebrow': 'အဆင့် (၁) • အခြေခံ',
      'med.stage.1.title': 'သီလဖြင့် စိတ်ကို အခြေခိုင်စေခြင်း',
      'med.stage.1.p1': 'ထေရဝါဒ ဗုဒ္ဓဘာသာတွင် တရားရှုမှတ်ခြင်းသည် သီလနှင့် မကင်းကွာပါ။ ယောဂီသူတော်စင်များသည် ရှစ်ပါးသီလ (ရဟန်းတော်များအတွက် ပါတိမောက္ခသီလ) ကို စောင့်ထိန်းကာ စိတ်၏ နောင်တပူပန်မှု ကင်းစင်အောင် စတင်ကြပါသည်။',
      'med.stage.1.p2': 'တရားစခန်းကာလအတွင်း ငြိမ်သက်စွာ နေထိုင်ခြင်း (အရိယာဆိတ်ဆိတ်နေခြင်း) ဖြင့် ပေါင်းစပ်လိုက်သောအခါ စိတ်တည်ငြိမ်မှုအတွက် အကောင်းဆုံး အခြေခံကို ရရှိစေပါသည်။',
      'med.stage.2.num': '၀၂',
      'med.stage.2.label': 'အာနာပါနဿတိ',
      'med.stage.2.eyebrow': 'အဆင့် (၂) • အာနာပါန',
      'med.stage.2.title': 'ဝင်လေထွက်လေကို သတိဖြင့် ရှုမှတ်ခြင်း',
      'med.stage.2.p1': 'ဆရာတော် ဦးဓမ္မပတိ၏ သင်ကြားမှု အဓိကအချက်မှာ နှာသီးဝ၌ ပုံမှန်ရှူသွင်း၊ ရှူထုတ်နေသော ဝင်လေထွက်လေကို ပြုပြင်ခြင်းမရှိဘဲ သတိကပ်၍ ရှုမှတ်ခြင်း ဖြစ်ပါသည်။',
      'med.stage.2.p2': 'စိတ်လောကြီးခြင်းမရှိဘဲ ဆရာတော်၏ “သင်အသက်ရှူတတ်ပြီလား” ကျင့်စဉ်စာအုပ် လမ်းညွှန်အတိုင်း နူးညံ့တည်ငြိမ်စွာ ဆက်တိုက်ရှုမှတ်ကြပါသည်။',
      'med.stage.3.num': '၀၃',
      'med.stage.3.label': 'သမာဓိတည်ဆောက်ခြင်း',
      'med.stage.3.eyebrow': 'အဆင့် (၃) • သမထ',
      'med.stage.3.title': 'တည်ငြိမ်ကြည်လင်သော သမာဓိ',
      'med.stage.3.p1': 'ထိုင်လျက်၊ စင်္ကြံလျှောက်လျက် ဆက်တိုက်အားထုတ်လာသောအခါ ပျံ့လွင့်မှုများ ငြိမ်းအေးပြီး သမာဓိသည် ကြည်လင်တောက်ပလာပါသည်။ ဖားအောက်နည်းစနစ်တွင် သမထသမာဓိသည် ဉာဏ်ပညာအတွက် ကြည်လင်သော ဆီမီးအလင်းနှင့် တူပါသည်။',
      'med.stage.3.p2': 'ဆရာတော်ထံ တရားစစ်ဆေးမှုများဖြင့် ဝီရိယနှင့် သမာဓိကို ညီမျှအောင် ထိန်းညှိနိုင်ပါသည်။',
      'med.stage.4.num': '၀၄',
      'med.stage.4.label': 'ဝိပဿနာပညာ',
      'med.stage.4.eyebrow': 'အဆင့် (၄) • ပညာ',
      'med.stage.4.title': 'အမှန်တရားကို ကိုယ်တိုင်သိမြင်ခြင်း',
      'med.stage.4.p1': 'အားကောင်းသော သမာဓိအကူအညီဖြင့် ရုပ်နာမ်တရားတို့၏ အမြဲမပြတ် ပြောင်းလဲနေသော သဘောအမှန်ကို ပညာဖြင့် ရှုမြင်ဆင်ခြင်ကြပါသည်။',
      'med.stage.4.p2': 'ဤသို့ ကိုယ်တိုင်သိမြင်လာသောအခါ မေတ္တာ၊ ကရုဏာနှင့် တည်ငြိမ်သော စိတ်ချမ်းသာမှုသည် နေ့စဉ်ဘဝထဲအထိ တည်မြဲနေမည် ဖြစ်ပါသည်။',
      'med.note': 'တရားစခန်း ရက်စွဲများအကြောင်း - ရိပ်သာအလိုက် တရားစခန်းဖွင့်လှစ်ချိန်များ ကွာခြားနိုင်ပါသည်။ လက်ရှိ တရားစခန်းအခြေအနေကို သိရှိလိုပါက ဖုန်းနံပါတ် +95 9 405 044 424 သို့ တိုက်ရိုက်ဆက်သွယ် မေးမြန်းနိုင်ပါသည်။',
      'med.banner.eyebrow': 'မေးမြန်းလိုပါသလား',
      'med.banner.title': 'မကြွရောက်မီ ရိပ်သာသို့ ကြိုတင်ဆက်သွယ်ပါ',
      'med.banner.desc': 'ပေါင်၊ မုတ္တမ သို့မဟုတ် မြောက်ဥက္ကလာပ ရိပ်သာတစ်ခုခုတွင် တရားအားထုတ်ရန် ဖုန်းဖြင့် တိုက်ရိုက်ဆက်သွယ် မေးမြန်းနိုင်ပါသည်။',

      /* Sanctuaries Page */
      'sanc.hero.eyebrow': 'မြန်မာနိုင်ငံရှိ ရိပ်သာ (၃) ခု',
      'sanc.hero.title': 'ကျွန်ုပ်တို့၏ ရိပ်သာများ',
      'sanc.hero.subtitle': 'မွန်ပြည်နယ်၏ တောတောင်ရိပ်သာများမှ ရန်ကုန်မြို့ရှိ အေးချမ်းသော ရိပ်သာအထိ တူညီသော ဓမ္မခိုလှုံရာ သုံးခု။',
      'sanc.paung.desc1': 'မွန်ပြည်နယ် ပေါင်မြို့နယ်ရှိ စိမ်းလန်းသော သစ်ပင်တောအုပ်နှင့် တောင်ခြေအေးချမ်းရာ၌ တည်ရှိပြီး တောရရိပ်သာအငွေ့အသက်ကို အပြည့်အဝ ခံစားနိုင်ပါသည်။',
      'sanc.paung.desc2': 'ယောဂီနားနေဆောင်များ၊ ရွှေရောင်လျောင်းတော်မူဘုရား၊ ဆွမ်းစားဆောင်နှင့် သစ်သားသိမ်တော်ကြီးတို့ကို အရိပ်အာဝါသကောင်းသော တောလမ်းများဖြင့် ဆက်သွယ်ထားပါသည်။',
      'sanc.paung.addr': 'PH55+9GV၊ ရေတွင်းကုန်း၊ ကော့ကဒိုက်ကျေးရွာအုပ်စု၊ ပေါင်မြို့နယ်၊ မွန်ပြည်နယ်',
      'sanc.motetama.desc1': 'မုတ္တမမြို့ မြစ်ကမ်းမြင်ကွင်းပေါ်တွင် တည်ရှိသော ဓမ္မအလင်းရောင် (၃) ရိပ်သာသို့ ထူးခြားလှပသော မုခ်ဦးကြီးမှတစ်ဆင့် ဝင်ရောက်နိုင်ပါသည်။',
      'sanc.motetama.desc2': 'အခုံးတံခါးပေါက်များဖြင့် အလင်းရောင်ဝင်ရောက်သော သိမ်တော်ကြီးအတွင်း ကျောက်ဆင်းတု သုံးဆူ စံပယ်တော်မူလျက်ရှိပြီး အပြင်ဘက်တွင် မြစ်ကမ်းကို လှမ်းမြင်ရသော စေတီတော် တည်ရှိပါသည်။',
      'sanc.motetama.addr': 'GJP4+PCG၊ မုတ္တမ၊ ပေါင်မြို့နယ်၊ မွန်ပြည်နယ်',
      'sanc.ygn.desc1': 'ရန်ကုန်မြို့ မြောက်ဥက္ကလာပ သုဓမ္မာလမ်းအနီးတွင် တည်ရှိပြီး မြို့ပြနေ ယောဂီများနှင့် ပြည်ပမှ ကြွရောက်လာသော ဧည့်သည်များအတွက် သွားလာရလွယ်ကူ အေးချမ်းပါသည်။',
      'sanc.ygn.desc2': 'သစ်သားမျက်နှာကြက်နှင့် ကျယ်ဝန်းသော တရားခန်းမကြီးအတွင်း လက်ရာမြောက် ကျွန်းပလ္လင်တော်ပေါ်မှ ဗုဒ္ဓရုပ်ပွားတော်ကို ကြည်ညိုဖွယ် ဖူးမြော်နိုင်ပါသည်။',
      'sanc.ygn.addr': 'V4MX+4X8၊ သုဓမ္မာလမ်းနှင့် ရွှေဘုန်းပွင့်ဘုရားလမ်းအနီး၊ မြောက်ဥက္ကလာပမြို့နယ်၊ ရန်ကုန်မြို့',

      /* Visitor Guide Page */
      'guide.hero.eyebrow': 'လာရောက်ရန် ပြင်ဆင်မှု',
      'guide.hero.title': 'ယောဂီလမ်းညွှန်',
      'guide.hero.subtitle': 'ဓမ္မအလင်းရောင် ရိပ်သာသို့ လာရောက်မည့် ယောဂီများနှင့် ဧည့်သည်များအတွက် ယူဆောင်ရမည့် ပစ္စည်းများ၊ စည်းကမ်းချက်များ၊ နေ့စဉ်အချိန်ဇယားနှင့် လမ်းညွှန်စာအုပ် (PDF)။',
      'guide.pack.eyebrow': 'ယူဆောင်ရန် ပစ္စည်းများ',
      'guide.pack.title': 'ကိုယ်ပိုင်ယူဆောင်လာရမည့် အသုံးအဆောင်များ',
      'guide.pack.desc': 'နေထိုင်စဉ် သက်တောင့်သက်သာနှင့် သန့်ရှင်းမှုရှိစေရန် အောက်ပါ ကိုယ်ပိုင်အသုံးအဆောင်များကို ကြိုတင်ယူဆောင်လာပေးပါရန် မေတ္တာရပ်ခံအပ်ပါသည်။',
      'pack.1.title': 'တစ်ကိုယ်ရေ သန့်ရှင်းရေးပစ္စည်းများ',
      'pack.1.i1': 'သွားတိုက်တံနှင့် သွားတိုက်ဆေး',
      'pack.1.i2': 'ဆပ်ပြာနှင့် ခေါင်းလျှော်ရည်',
      'pack.1.i3': 'ကိုယ်ပိုင် မျက်နှာသုတ်ပဝါနှင့် လက်သုတ်ပဝါ',
      'pack.1.i4': 'ပုံမှန်သောက်သုံးနေရသော ကိုယ်ပိုင်ဆေးဝါးများ',
      'pack.2.title': 'အဝတ်အစားနှင့် ယဉ်ကျေးသော ဝတ်စုံ',
      'pack.2.i1': 'ပခုံးနှင့် ဒူးခေါင်း လုံခြုံသော ကိုယ်ပိုင်အဝတ်အစားများ',
      'pack.2.i2': 'အဖြူရောင်အင်္ကျီနှင့် အညိုရောင် သို့မဟုတ် အရောင်ရင့် လုံချည်',
      'pack.2.i3': 'ယောဂီတဘက် (ရှိပါက)',
      'pack.2.i4': 'ရိပ်သာအတွင်း စီးရလွယ်ကူသော ဖိနပ်',
      'pack.3.title': 'အိပ်ရာခင်းနှင့် ခေါင်းအုံး (ဖြစ်နိုင်ပါက)',
      'pack.3.i1': 'အိပ်ရာခင်း သို့မဟုတ် ဖျာအဖုံး',
      'pack.3.i2': 'နံနက်ခင်း အေးမြချိန်အတွက် ပါးလွှာသော စောင်',
      'pack.3.i3': 'သယ်ဆောင်နိုင်ပါက ကိုယ်ပိုင် ခေါင်းအုံးနှင့် ခေါင်းအုံးစွပ်',
      'pack.3.i4': 'ခြင်ထောင် (တောရရိပ်သာများအတွက် အသုံးဝင်ပါသည်)',
      'pack.4.title': 'နေ့စဉ် လိုအပ်သော ပစ္စည်းများ',
      'pack.4.i1': 'ပြန်လည်အသုံးပြုနိုင်သော ရေဘူး',
      'pack.4.i2': 'နံနက်စောစောနှင့် ညနေခင်းအတွက် လက်နှိပ်ဓာတ်မီးငယ်',
      'pack.4.i3': 'ထီးနှင့် မိုးကာပစ္စည်း',
      'pack.4.i4': 'ခြင်မကိုက်ဆေး (ခြင်လိမ်းဆေး)',
      'guide.pack.note': 'သင်လာရောက်မည့် ရိပ်သာအလိုက် ယူဆောင်ရန် လိုအပ်သည်များကို ကြိုတင်သိရှိလိုပါက +95 9 405 044 424 သို့ ဖုန်းဆက် မေးမြန်းနိုင်ပါသည်။',
      'guide.etiquette.eyebrow': 'ရိပ်သာစည်းကမ်း',
      'guide.etiquette.title': 'ရိပ်သာနေထိုင်မှု စည်းကမ်းချက်များ',
      'guide.etiquette.desc': 'သံဃာတော်များနှင့် အခြားယောဂီများ၏ တရားအားထုတ်မှုကို လေးစားသောအားဖြင့် အောက်ပါ ထေရဝါဒစည်းကမ်းချက်များကို လိုက်နာပေးပါရန် မေတ္တာရပ်ခံအပ်ပါသည်။',
      'acc.1.title': 'ရှစ်ပါးသီလနှင့် ကိုယ်ကျင့်တရား',
      'acc.1.body': 'တရားစခန်းဝင် လူယောဂီများသည် ရှစ်ပါးသီလကို ဆောက်တည်ကြရပါမည် — သူ့အသက်သတ်ခြင်း၊ ခိုးယူခြင်း၊ မမြတ်သောအကျင့်၊ လိမ်လည်ပြောဆိုခြင်း၊ မူးယစ်ဆေးသုံးခြင်း၊ နေ့လွဲညစာစားခြင်း၊ အကအခုန်အလှပြင်ခြင်းနှင့် မြင့်မြတ်သောနေရာအိပ်ခြင်းတို့မှ ရှောင်ကြဉ်ရပါမည်။',
      'acc.2.title': 'ငြိမ်သက်စွာ နေထိုင်ခြင်း',
      'acc.2.body': 'ရိပ်သာအတွင်း အသံတိုးတိုးပြောဆိုခြင်းနှင့် တရားခန်းမအနီးတွင် ဆိတ်ဆိတ်နေထိုင်ခြင်းကို ထိန်းသိမ်းပေးပါ။ တရားထိုင်ချိန်အတွင်း လက်ကိုင်ဖုန်းများကို အသံပိတ် သို့မဟုတ် ပိတ်ထားပေးပါ။',
      'acc.3.title': 'ယဉ်ကျေးသိမ်မွေ့သော ဝတ်စားဆင်ယင်မှု',
      'acc.3.body': 'ပခုံးနှင့် ဒူးခေါင်း လုံခြုံသော အဝတ်အစားများကို ဝတ်ဆင်လာပါရန် မေတ္တာရပ်ခံပါသည်။ ယောဂီများအနေဖြင့် အဖြူရောင်အင်္ကျီ၊ အညိုရောင် သို့မဟုတ် အရောင်ရင့် လုံချည်နှင့် ယောဂီတဘက်ကို ဝတ်ဆင်လေ့ရှိပါသည်။',
      'acc.4.title': 'ဒါနဖြင့် ရပ်တည်သော ရိပ်သာ',
      'acc.4.body': 'ထေရဝါဒ ထုံးစံအတိုင်း တရားတော်နှင့် ရိပ်သာတည်းခိုခကို စီးပွားဖြစ် ကောက်ခံခြင်းမရှိပါ။ ခွင့်ပြုချက်ရရှိသော ယောဂီများ၏ နေထိုင်ရေးနှင့် ဆွမ်းအာဟာရကို စေတနာရှင်များ၏ ဒါနကုသိုလ်ဖြင့်သာ ထောက်ပံ့ထားပါသည်။',
      'acc.5.title': 'ပြည်ပဧည့်သည်များအတွက် လမ်းညွှန်',
      'acc.5.body': 'ပြည်ပမှ လာရောက်လိုသော ယောဂီများသည် ကြိုတင်၍ +95 9 405 044 424 သို့ ဖုန်းဆက်ကာ ရိပ်သာရွေးချယ်မှုနှင့် လိုအပ်သော စာရွက်စာတမ်းများကို မေးမြန်းဆွေးနွေးနိုင်ပါသည်။',
      'guide.rules.eyebrow': 'ရိပ်သာစည်းကမ်း',
      'guide.rules.title': 'ရိပ်သာစည်းကမ်းနှင့် ကျင့်ဝတ်များ',
      'rules.intro': 'ရိပ်သာရှိ အဆောင်အဦနှင့် ဝန်ဆောင်မှုများကို ယောဂီသူတော်စင်များ တရားအားထုတ်နိုင်ရန် ဒါယကာ၊ ဒါယိကာမများနှင့် ဝေယျာဝစ္စအဖွဲ့များက လှူဒါန်းဆောင်ရွက်ပေးထားခြင်း ဖြစ်ပါသည်။ ယောဂီများအနေဖြင့် ရိပ်သာ၏ စည်းကမ်းချက်များကို လေးစားလိုက်နာပေးပါရန် မေတ္တာရပ်ခံအပ်ပါသည်။ အသေးစိတ်ကို <a class="text-link" href="assets/docs/rules-for-foreign-meditators.pdf" target="_blank" rel="noopener">ပြည်ပယောဂီများအတွက် စည်းမျဉ်းစည်းကမ်းများ (PDF)</a> တွင် ဖတ်ရှုနိုင်ပါသည်။',
      'rules.1.title': 'တရားအားထုတ်နည်းစနစ်',
      'rules.1.body': 'ရိပ်သာတွင် နေထိုင်စဉ် ယောဂီအားလုံးသည် ထေရဝါဒ ပိဋကတ်တော်လာ မြတ်စွာဘုရားရှင်၏ နည်းလမ်းအတိုင်း ဖားအောက်တောရ ဆရာတော်ကြီး ညွှန်ကြားတော်မူပြီး ကမ္မဋ္ဌာန်းဆရာတော်များ သင်ကြားပေးသည့် တရားနည်းလမ်းကို ကျင့်ကြံရပါမည်။ ဆရာတော်၏ ခွင့်ပြုချက်မရှိဘဲ အဖွဲ့လိုက်တရားထိုင်ချိန်များကို မပျက်ကွက်ရပါ။',
      'rules.2.title': 'တရားစစ်ဆေးခြင်း (အင်တာဗျူး)',
      'rules.2.body': 'ယောဂီအားလုံးသည် ကမ္မဋ္ဌာန်းဆရာတော် သတ်မှတ်ထားသော အချိန်ဇယားအတိုင်း ပုံမှန် တရားစစ်ဆေးခံယူရပါမည်။',
      'rules.3.title': 'နေ့စဉ် အချိန်ဇယား',
      'rules.3.body': 'ယောဂီအားလုံးသည် ရိပ်သာ၏ နေ့စဉ် တရားထိုင်အချိန်ဇယားကို လိုက်နာရပါမည်။ <a class="text-link" href="#daily-schedule">အောက်ပါ နေ့စဉ်အချိန်ဇယားတွင် ကြည့်ရှုပါ</a>။',
      'rules.4.title': 'ဆိတ်ငြိမ်စွာ နေထိုင်ခြင်း',
      'rules.4.body': 'တိတ်ဆိတ်ခြင်းနှင့် ဆိတ်ငြိမ်ရာ၌ နေထိုင်ခြင်းသည် တရားအားထုတ်မှုအတွက် အရေးကြီးသောကြောင့် ယောဂီများအနေဖြင့် မြတ်သောဆိတ်ငြိမ်မှု (Noble Silence) ကို ထိန်းသိမ်း၍ လူမှုရေးစကားပြောဆိုခြင်းကို ရှောင်ကြဉ်ရပါမည်။',
      'rules.5.title': 'ဝတ်စားဆင်ယင်မှု စည်းကမ်း',
      'rules.5.monksTitle': 'ရဟန်းနှင့် သာမဏေများ',
      'rules.5.monksBody': 'ထေရဝါဒ ရဟန်းနှင့် သာမဏေများသည် ဝိနည်းနှင့်အညီ ခွင့်ပြုထားသော သင်္ကန်းနှင့် ဖိနပ်များကိုသာ ဝတ်ရုံရပါမည်။ သင်္ကန်းများ သန့်ရှင်းရမည်ဖြစ်ပြီး အရောင်တောက်ပသော (အနီရောင်၊ အဝါတောက်ရောင် စသည့်) သင်္ကန်းများ ဝတ်ရုံခြင်းကို ခွင့်မပြုပါ။',
      'rules.5.menTitle': 'အမျိုးသား ယောဂီများ',
      'rules.5.menBody': 'အချိန်တိုင်း ယဉ်ကျေးသိမ်မွေ့စွာ ဝတ်ဆင်ရပါမည် — အင်္ကျီအမြဲဝတ်ဆင်ရမည်၊ ပခုံး၊ ဒူးနှင့် ခြေသလုံးပေါ်သော ဘောင်းဘီတို၊ လက်ပြတ်၊ စွပ်ကျယ်နှင့် စုတ်ပြဲသော အဝတ်အစားများ မဝတ်ရပါ။',
      'rules.5.womenTitle': 'အမျိုးသမီး ယောဂီများ',
      'rules.5.womenBody': 'အချိန်တိုင်း ယဉ်ကျေးသိမ်မွေ့စွာ ဝတ်ဆင်ရပါမည် — ပခုံး၊ ခါး၊ ဒူးနှင့် ခြေသလုံးပေါ်သော စကတ်တို၊ ဘောင်းဘီတို၊ လက်ပြတ်အင်္ကျီများနှင့် ပါးလွှာသော၊ အသားမြင်သော၊ ကျပ်သော သို့မဟုတ် အရောင်တောက်သော အဝတ်အစားများ မဝတ်ရပါ။',
      'doc.eyebrow': 'ကိုးကားစာစောင် • ဖားအောက်တောရ',
      'doc.title': 'ပြည်ပယောဂီများအတွက် စည်းမျဉ်းစည်းကမ်းများ (PDF)',
      'doc.meta': 'စာမျက်နှာ ၃ မျက်နှာ • ဖားအောက်တောရ ကိုးကားစာစောင်',
      'doc.desc': 'ရောက်ရှိ/ထွက်ခွာခြင်း၊ ကုဋိထိန်းသိမ်းခြင်း၊ တရားခန်းမစည်းကမ်း၊ ရှစ်ပါးသီလနှင့် ရဟန်း/လူ ယောဂီများ လိုက်နာရမည့် အသေးစိတ်အချက်အလက်များ ပါဝင်ပါသည်။ ပေါင်၊ မုတ္တမ သို့မဟုတ် မြောက်ဥက္ကလာပ ရိပ်သာအလိုက် အသေးစိတ်သိရှိလိုပါက +95 9 405 044 424 သို့ ဆက်သွယ်ပါ။',
      'doc.preview': 'စာအုပ်ကို ဤနေရာတွင် ကြည့်ရန်',
      'doc.hide': 'ကြည့်ရှုမှု ပိတ်ရန်',
      'doc.open': 'စာမျက်နှာသစ်တွင် ဖွင့်ရန်',
      'doc.download': 'PDF ဒေါင်းလုဒ်ဆွဲရန်',
      'doc.fallback': 'သင့်ဘရောက်ဇာအတွင်း PDF မပေါ်ပါက <a class="text-link" href="assets/docs/rules-for-foreign-meditators.pdf" target="_blank" rel="noopener">စာမျက်နှာသစ်တွင် တိုက်ရိုက်ဖွင့်ကြည့်ပါ</a>။',
      'sched.eyebrow': 'နေ့စဉ်လုပ်ငန်းစဉ်',
      'sched.title': 'နေ့စဉ် အချိန်ဇယား',
      'sched.desc': 'အဖွဲ့လိုက် တရားထိုင်ခြင်း၊ ဆွမ်းခံကြွချီခြင်း၊ တရားစစ်ဆေးခြင်း၊ စင်္ကြံလျှောက်ခြင်းနှင့် ညနေခင်း တရားတော်နာယူခြင်း အချိန်ဇယား။',
      'sched.col.time': 'အချိန်',
      'sched.col.activity': 'လုပ်ဆောင်ချက်',
      'sched.approx': '(ခန့်မှန်း)',
      'sched.r1.act': 'နံနက် အိပ်ရာထချိန်',
      'sched.r2.act': 'အရုဏ်ဆွမ်းခံ (Piṇḍapāta)',
      'sched.r2.note': 'ဆွမ်းခံအချိန်အတိအကျသည် အရုဏ်တက်ချိန်ပေါ် မူတည်ပါသည်',
      'sched.r3.act': 'သန့်ရှင်းရေးနှင့် ကိုယ်ပိုင်အချိန်',
      'sched.r4.act': 'အဖွဲ့လိုက် တရားထိုင်ချိန်',
      'sched.r5.act': 'တရားစစ်ဆေးခြင်း၊ စင်္ကြံလျှောက်ခြင်းနှင့် ကိုယ်ပိုင်အချိန်',
      'sched.r6.act': 'နေ့ဆွမ်းခံ (Piṇḍapāta)',
      'sched.r7.act': 'အဖွဲ့လိုက် တရားထိုင်ချိန်',
      'sched.r8.act': 'တရားစစ်ဆေးခြင်းနှင့် စင်္ကြံလျှောက်ခြင်း',
      'sched.r9.act': 'အဖွဲ့လိုက် တရားထိုင်ချိန်',
      'sched.r10.act': 'တရားစစ်ဆေးခြင်း၊ ဝေယျာဝစ္စနှင့် ကိုယ်ပိုင်အချိန်',
      'sched.r11.act': 'ညနေခင်း ဘုရားရှိခိုးနှင့် တရားတော် (မြန်မာဘာသာ)',
      'sched.r12.act': 'အဖွဲ့လိုက် တရားထိုင်ချိန်',
      'sched.note': 'ဆွမ်းခံချိန်သည် ရာသီအလိုက် အရုဏ်တက်ချိန်နှင့် ရိပ်သာခွဲအပေါ် မူတည်၍ အနည်းငယ် ပြောင်းလဲနိုင်ပါသည်။ လက်ရှိ အချိန်ဇယားကို အတည်ပြုရန် +95 9 405 044 424 သို့ ကြိုတင်ဖုန်းဆက် မေးမြန်းနိုင်ပါသည်။',
      'guide.call.eyebrow': 'မေးမြန်းလိုသည်များ ရှိပါသလား',
      'guide.call.title': 'ရိပ်သာသို့ တိုက်ရိုက်ဆက်သွယ်ပါ',
      'guide.call.desc': 'လာရောက်ဖူးမြော်ခြင်း၊ တရားစခန်းနှင့် ဒါနကိစ္စရပ်များအားလုံးကို ဖုန်းဖြင့် တိုက်ရိုက်လက်ခံ ဆောင်ရွက်ပေးပါသည်။',

      /* Contact Page */
      'contact.hero.eyebrow': 'ဆက်သွယ်ရန်',
      'contact.hero.title': 'ရိပ်သာသို့ ဆက်သွယ်မေးမြန်းပါ',
      'contact.hero.subtitle': 'တရားစခန်း ဝင်ရောက်ရန်၊ ရိပ်သာသို့ လာရောက်ဖူးမြော်ရန်နှင့် ဆွမ်းဒါန ပြုလုပ်ရန်အတွက် ဖုန်းဖြင့်သာ တိုက်ရိုက်ဆက်သွယ်နိုင်ပါသည်။',
      'contact.phoneLabel': 'ဆက်သွယ်ရန် ဖုန်းနံပါတ်',
      'contact.phoneNote': 'ပြည်တွင်း၊ ပြည်ပ ယောဂီများနှင့် ဒါယကာများအတွက် တိုက်ရိုက်ဖုန်းလိုင်း။',
      'contact.branchesLabel': 'ရိပ်သာ (၃) ခု',
      'contact.branchesValue': 'ပေါင် • မုတ္တမ • ရန်ကုန်',
      'contact.branchesNote': 'အောက်ပါ ရိပ်သာကတ်များကို နှိပ်၍ မြေပုံနှင့် Plus Code ကို ကြည့်ရှုနိုင်ပါသည်။',
      'contact.socialLabel': 'ဆက်သွယ်မှု လမ်းညွှန်',
      'contact.socialValue': 'ဖုန်းဖြင့်သာ ဆက်သွယ်ပါ',
      'contact.socialNote': 'ဖုန်းခေါ်ဆိုရာတွင် သင်လာရောက်လိုသော ရိပ်သာ (ပေါင်၊ မုတ္တမ သို့မဟုတ် မြောက်ဥက္ကလာပ) ကို ပြောကြားပေးပါ။',
      'contact.map.eyebrow': 'အတည်ပြုပြီး တည်နေရာများ',
      'contact.map.title': 'ရိပ်သာသုံးခု၏ မြေပုံနှင့် လိပ်စာ',
      'contact.map.desc': 'ရိပ်သာတစ်ခုကို ရွေးချယ်နှိပ်၍ မြေပုံ၊ Plus Code၊ တည်နေရာညွှန်ကိန်းနှင့် Google Maps လမ်းညွှန်ကို ကြည့်ရှုနိုင်ပါသည်။'
    }
  };

  window.I18N = I18N;

  function getLang() {
    // EN/MY toggle temporarily hidden; always default to English for now
    return 'en';
  }

  window.t = function (key) {
    const lang = document.documentElement.lang === 'my' ? 'my' : 'en';
    return (I18N[lang] && I18N[lang][key]) || (I18N.en && I18N.en[key]) || key;
  };

  function applyLanguage(lang, animate) {
    const dict = I18N[lang] || I18N.en;
    const doSwap = () => {
      document.documentElement.lang = lang;

      const pageTitleKey = document.body.getAttribute('data-title-key');
      if (pageTitleKey && dict[pageTitleKey]) {
        document.title = dict[pageTitleKey];
      }

      document.querySelectorAll('[data-i18n]').forEach((el) => {
        const key = el.getAttribute('data-i18n');
        if (dict[key] !== undefined) el.textContent = dict[key];
      });

      document.querySelectorAll('[data-i18n-html]').forEach((el) => {
        const key = el.getAttribute('data-i18n-html');
        if (dict[key] !== undefined) el.innerHTML = dict[key];
      });

      document.querySelectorAll('[data-i18n-placeholder]').forEach((el) => {
        const key = el.getAttribute('data-i18n-placeholder');
        if (dict[key] !== undefined) el.setAttribute('placeholder', dict[key]);
      });

      document.querySelectorAll('[data-i18n-aria]').forEach((el) => {
        const key = el.getAttribute('data-i18n-aria');
        if (dict[key] !== undefined) el.setAttribute('aria-label', dict[key]);
      });

      document.querySelectorAll('[data-lang-btn]').forEach((btn) => {
        const isCurrent = btn.getAttribute('data-lang-btn') === lang;
        btn.classList.toggle('is-active', isCurrent);
        btn.setAttribute('aria-pressed', String(isCurrent));
      });

      try {
        localStorage.setItem('day_lang', lang);
      } catch (e) {}

      document.dispatchEvent(new CustomEvent('langchange', { detail: { lang } }));
    };

    if (animate) {
      document.body.classList.add('is-lang-switching');
      setTimeout(() => {
        doSwap();
        requestAnimationFrame(() => document.body.classList.remove('is-lang-switching'));
      }, 140);
    } else {
      doSwap();
    }
  }

  window.setLanguage = (lang) => applyLanguage(lang === 'my' ? 'my' : 'en', true);

  document.addEventListener('DOMContentLoaded', () => {
    applyLanguage(getLang(), false);

    document.addEventListener('click', (e) => {
      const btn = e.target.closest('[data-lang-btn]');
      if (!btn) return;
      const targetLang = btn.getAttribute('data-lang-btn');
      if (targetLang && targetLang !== document.documentElement.lang) {
        applyLanguage(targetLang, true);
      }
    });
  });
})();
