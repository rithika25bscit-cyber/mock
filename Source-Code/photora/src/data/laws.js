export const STATUS_META = {
  open: {
    label: 'Open',
    color: '#06D6A0',
    bg: 'rgba(6, 214, 160, 0.14)',
    summary: 'Generally permissive in public spaces'
  },
  caution: {
    label: 'Caution',
    color: '#FFB703',
    bg: 'rgba(255, 183, 3, 0.16)',
    summary: 'Allowed with notable privacy or site rules'
  },
  strict: {
    label: 'Strict',
    color: '#FF5A5F',
    bg: 'rgba(255, 90, 95, 0.14)',
    summary: 'Strong personality or consent protections'
  },
  restricted: {
    label: 'Restricted',
    color: '#9B5DE5',
    bg: 'rgba(155, 93, 229, 0.15)',
    summary: 'Heavy restrictions on people and security sites'
  }
}

export const REGIONS = ['All', 'Americas', 'Europe', 'Asia', 'Oceania', 'Africa', 'Middle East']

export const LIBRARY_CATEGORIES = ['All', 'National Laws', 'Privacy & Rights', 'Drones & Aviation', 'Copyright & Ethics']

export const LEGAL_LIBRARY = [
  {
    id: 'wipo-berne',
    title: 'Berne Convention (Copyright)',
    category: 'Copyright & Ethics',
    region: 'Global',
    color: '#8B5CF6',
    citation: 'WIPO — Berne Convention for the Protection of Literary and Artistic Works',
    summary: 'International foundation protecting automatic copyright ownership of original photographs across 180+ countries.',
    url: 'https://www.wipo.int/treaties/en/ip/berne/'
  },
  {
    id: 'un-udhr',
    title: 'Universal Declaration of Human Rights',
    category: 'Privacy & Rights',
    region: 'Global',
    color: '#10B981',
    citation: 'UN — Articles 12 (Privacy) & 19 (Expression)',
    summary: 'Global human-rights baseline balancing freedom of expression and documentation with personal privacy.',
    url: 'https://www.un.org/en/about-us/universal-declaration-of-human-rights'
  },
  {
    id: 'gdpr-eu',
    title: 'EU GDPR Official Portal',
    category: 'Privacy & Rights',
    region: 'Europe',
    color: '#3B82F6',
    citation: 'Regulation (EU) 2016/679',
    summary: 'Official European Union guide to personal data, identifiable photographs, and lawful consent requirements.',
    url: 'https://gdpr.eu/'
  },
  {
    id: 'usa-congress',
    title: 'U.S. Constitution — First Amendment',
    category: 'National Laws',
    region: 'Americas',
    color: '#3B82F6',
    citation: 'Constitution Annotated — Amendment I',
    summary: 'Official Library of Congress reference for free speech, press, and public documentation principles in the United States.',
    url: 'https://constitution.congress.gov/constitution/amendment-1/'
  },
  {
    id: 'india-code',
    title: 'India Code — Official Central Acts',
    category: 'National Laws',
    region: 'Asia',
    color: '#10B981',
    citation: 'Legislative Department, Government of India',
    summary: 'Official repository of Indian laws including constitutional rights, IT Act provisions, and Official Secrets rules.',
    url: 'https://www.indiacode.nic.in/'
  },
  {
    id: 'uk-gov',
    title: 'UK Legislation Portal',
    category: 'National Laws',
    region: 'Europe',
    color: '#60A5FA',
    citation: 'The National Archives — legislation.gov.uk',
    summary: 'Official source for UK statutes including the Human Rights Act, Data Protection Act, and Copyright Act.',
    url: 'https://www.legislation.gov.uk/'
  },
  {
    id: 'france-legifrance',
    title: 'Légifrance — French Civil Code',
    category: 'National Laws',
    region: 'Europe',
    color: '#8B5CF6',
    citation: 'Code Civil — Article 9 (Respect de la vie privée)',
    summary: 'Official French law portal documenting privacy and image-right protections (“Droit à l’image”).',
    url: 'https://www.legifrance.gouv.fr/'
  },
  {
    id: 'germany-kug',
    title: 'Germany — KunstUrhG §22–23',
    category: 'National Laws',
    region: 'Europe',
    color: '#A78BFA',
    citation: 'Gesetze im Internet — Federal Ministry of Justice',
    summary: 'Official German statutory text governing portrait consent (“Recht am eigenen Bild”) and public exceptions.',
    url: 'https://www.gesetze-im-internet.de/kunsturhg/'
  },
  {
    id: 'faa-drones',
    title: 'FAA DroneZone (USA)',
    category: 'Drones & Aviation',
    region: 'Americas',
    color: '#00E5A0',
    citation: 'Federal Aviation Administration — UAS Rules',
    summary: 'Official U.S. portal for recreational TRUST guidance, drone registration, and controlled airspace authorizations.',
    url: 'https://www.faa.gov/uas'
  },
  {
    id: 'dgca-india',
    title: 'DGCA Digital Sky (India)',
    category: 'Drones & Aviation',
    region: 'Asia',
    color: '#10B981',
    citation: 'Directorate General of Civil Aviation — India',
    summary: 'Official Indian drone registration (UIN), pilot certification, and Green/Yellow/Red airspace map portal.',
    url: 'https://digitalsky.dgca.gov.in/'
  },
  {
    id: 'caa-uk',
    title: 'UK CAA Drone Code',
    category: 'Drones & Aviation',
    region: 'Europe',
    color: '#3B82F6',
    citation: 'Civil Aviation Authority — United Kingdom',
    summary: 'Official Flyer ID, Operator ID, altitude limits, and safe flying rules for the UK.',
    url: 'https://register-drones.caa.co.uk/drone-code'
  },
  {
    id: 'easa-eu',
    title: 'EASA Drone Rules (Europe)',
    category: 'Drones & Aviation',
    region: 'Europe',
    color: '#60A5FA',
    citation: 'European Union Aviation Safety Agency',
    summary: 'Harmonized Open, Specific, and Certified drone categories across European Union member states.',
    url: 'https://www.easa.europa.eu/en/domains/drones-air-mobility'
  },
  {
    id: 'creative-commons',
    title: 'Creative Commons Licensing',
    category: 'Copyright & Ethics',
    region: 'Global',
    color: '#10B981',
    citation: 'Creative Commons — Open License Suite',
    summary: 'Clear framework for sharing photographs openly with attribution, non-commercial, or remix conditions.',
    url: 'https://creativecommons.org/share-your-work/'
  },
  {
    id: 'nppa-ethics',
    title: 'NPPA Code of Ethics',
    category: 'Copyright & Ethics',
    region: 'Global',
    color: '#8B5CF6',
    citation: 'National Press Photographers Association',
    summary: 'Trusted global ethics standard promoting accuracy, dignity, and respect when documenting people and events.',
    url: 'https://nppa.org/resources/code-ethics'
  }
]

export const REAL_LIFE_SITUATIONS = [
  {
    id: 1,
    emoji: '🌅',
    title: 'Taking a sunset photo from a public sidewalk',
    verdict: 'green',
    label: 'Allowed',
    explanation: 'Open views of skies, buildings, and public streets captured from public ground are generally legal in most countries around the world.',
    bestMove: 'Enjoy the shot! Just avoid blocking pedestrian walkways or stepping onto private lawns.'
  },
  {
    id: 2,
    emoji: '🎸',
    title: 'Photographing a street musician for social media',
    verdict: 'amber',
    label: 'Caution',
    explanation: 'In open countries (USA, UK, Australia) public performers are usually fine to capture, while strict privacy nations (France, Germany, South Korea) expect consent for close-ups posted online.',
    bestMove: 'Smile, leave a small tip if you can, and ask if it’s okay to tag or post their portrait.'
  },
  {
    id: 3,
    emoji: '✈️',
    title: 'Taking a selfie in an airport security line',
    verdict: 'red',
    label: 'Avoid',
    explanation: 'Security checkpoints, X-ray monitors, immigration booths, and screening staff are restricted in nearly every airport worldwide for safety and identity privacy.',
    bestMove: 'Wait until you pass security into the public departure lounge or gate area before taking travel selfies.'
  },
  {
    id: 4,
    emoji: '☕',
    title: 'Snapping a photo of your coffee at a café',
    verdict: 'green',
    label: 'Allowed',
    explanation: 'Quick personal food/drink photos are almost always welcomed—just remember cafés are private property and owners set the rules for larger shoots.',
    bestMove: 'Keep your camera compact, avoid capturing other guests’ faces, and ask staff before using a tripod.'
  },
  {
    id: 5,
    emoji: '👮',
    title: 'Filming police officers during a public traffic stop',
    verdict: 'amber',
    label: 'Caution',
    explanation: 'Protected in places like the USA, UK, Canada, and Australia if you do not interfere, but restricted or illegal in countries like the UAE and near sensitive security zones.',
    bestMove: 'Stay well back, keep your hands visible, never obstruct officers, and check your local country guide.'
  },
  {
    id: 6,
    emoji: '🧒',
    title: 'Photographing children playing in a public park',
    verdict: 'red',
    label: 'Avoid',
    explanation: 'Even where technically permitted in open crowds, taking identifiable photos of minors without parent/guardian consent carries serious safety, privacy, and legal risks worldwide.',
    bestMove: 'Always ask the parent or guardian first, or frame wide distant scenery with no recognizable faces.'
  },
  {
    id: 7,
    emoji: '🏛️',
    title: 'Using camera flash inside an art museum or temple',
    verdict: 'red',
    label: 'Avoid',
    explanation: 'Repeated flash bursts damage fragile pigments, ancient textiles, and historic artworks—and sacred shrines often prohibit photography altogether.',
    bestMove: 'Turn flash completely off, check entry signs, and respect staff guidance in sacred spaces.'
  },
  {
    id: 8,
    emoji: '🚁',
    title: 'Flying a drone over a crowded beach festival',
    verdict: 'red',
    label: 'Avoid',
    explanation: 'Aviation authorities worldwide (FAA, DGCA, CAA, EASA, CASA) heavily restrict flying drones over uninvolved crowds due to injury and airspace risks.',
    bestMove: 'Only fly in approved open zones, check airspace apps first, and keep safe distance from people.'
  },
  {
    id: 9,
    emoji: '🏥',
    title: 'Taking photos inside a hospital waiting room',
    verdict: 'red',
    label: 'Avoid',
    explanation: 'Medical spaces protect patient privacy strictly (HIPAA, GDPR, and national health privacy laws). Other patients, charts, and staff should never be photographed without consent.',
    bestMove: 'Put your camera away in clinics and emergency areas unless you have explicit written permission.'
  },
  {
    id: 10,
    emoji: '🗿',
    title: 'Shooting a famous historic monument with a tripod',
    verdict: 'amber',
    label: 'Caution',
    explanation: 'Handheld personal shots are usually fine, but many monuments and archaeological sites (like in India, Italy, and Mexico) ban tripods or charge camera/permit fees.',
    bestMove: 'Check ticket desk rules before setting up a tripod—paying a small permit fee keeps your shoot stress-free.'
  },
  {
    id: 11,
    emoji: '🪟',
    title: 'Zooming through a stranger’s open window from the street',
    verdict: 'red',
    label: 'Avoid',
    explanation: 'People have a strong legal expectation of privacy inside their own homes—using a telephoto lens to look inside violates privacy laws almost everywhere.',
    bestMove: 'Keep your framing strictly on public exteriors, streets, and architecture.'
  },
  {
    id: 12,
    emoji: '🛍️',
    title: 'Using a stranger’s candid portrait to advertise a product',
    verdict: 'red',
    label: 'Avoid',
    explanation: 'Commercial ads almost universally require a signed Model Release from identifiable people. Without it, you risk takedowns and financial claims.',
    bestMove: 'Use Photora’s Release Builder tab to get written permission before publishing any paid or promotional image.'
  },
  {
    id: 13,
    emoji: '🚆',
    title: 'Photographing a busy train station platform',
    verdict: 'amber',
    label: 'Caution',
    explanation: 'Quick travel snapshots are often tolerated, yet many transit authorities ban tripods, flash, or filming security personnel for commuter safety.',
    bestMove: 'Keep gear handheld, never use flash toward oncoming trains, and step clear of platform edges.'
  },
  {
    id: 14,
    emoji: '🛡️',
    title: 'Taking photos near a military base or border fence',
    verdict: 'red',
    label: 'Avoid',
    explanation: 'Defence bases, borders, and marked protected sites (“Skyddsobjekt”, “National Key Points”) are strictly banned under national-security laws.',
    bestMove: 'Lower your camera immediately whenever you spot restricted-area signage—even if shooting from outside.'
  },
  {
    id: 15,
    emoji: '🚑',
    title: 'Posting a photo of a road accident or injured person',
    verdict: 'red',
    label: 'Avoid',
    explanation: 'Sharing photos of victims, emergencies, or accidents violates human dignity and carries severe fines under cybercrime laws (e.g., UAE) and privacy statutes worldwide.',
    bestMove: 'Leave space for emergency responders and never photograph or share injured people online.'
  }
]

export const KNOW_YOUR_RIGHTS = [
  {
    id: 'public-view',
    title: 'The Public View Right',
    color: '#10B981',
    emoji: '👀',
    simple: 'In many countries, if you stand on a public sidewalk or park, you can photograph what is openly visible.',
    detail: 'This generally covers skylines, streets, shops from outside, and public landmarks—always check for local security signs first.'
  },
  {
    id: 'keep-photos',
    title: 'Your Photos & Camera Stay Yours',
    color: '#3B82F6',
    emoji: '📷',
    simple: 'Private security guards and passersby normally cannot force you to delete photos or seize your camera.',
    detail: 'If someone claims you broke a rule, stay calm, step back onto public ground, and ask which law or site rule applies.'
  },
  {
    id: 'ownership',
    title: 'You Own What You Create',
    color: '#8B5CF6',
    emoji: '©️',
    simple: 'The moment you press the shutter, copyright in your original photo automatically belongs to you in most nations.',
    detail: 'Others generally need your permission before reposting, printing, or selling your work commercially.'
  },
  {
    id: 'privacy-respect',
    title: 'Others Have Privacy Rights Too',
    color: '#00E5A0',
    emoji: '🤝',
    simple: 'Your creative freedom stops where another person’s private space or dignity begins.',
    detail: 'Never shoot into private homes, restrooms, hospitals, or sensitive situations—and always ask parents before photographing children.'
  },
  {
    id: 'boundaries',
    title: 'Public vs. Private Boundaries',
    color: '#60A5FA',
    emoji: '📍',
    simple: 'Malls, cafés, museums, and hotels are private property even when open to everyone.',
    detail: 'Staff can set photo rules or ask you to leave. Stepping outside onto a public street usually changes what rules apply.'
  },
  {
    id: 'commercial',
    title: 'Editorial vs. Commercial Use',
    color: '#A78BFA',
    emoji: '💼',
    simple: 'Taking a photo and selling it for an ad are two very different things legally.',
    detail: 'Personal, educational, and news use is often more flexible, while ads and paid brands usually require signed model releases.'
  }
]

export const CALM_STEPS = [
  { step: '01', title: 'Stay Calm & Friendly', color: '#10B981', text: 'Lower your camera slightly, smile, and keep your voice relaxed. Calm energy solves most misunderstandings fast.' },
  { step: '02', title: 'Check Where You Stand', color: '#3B82F6', text: 'Are you on a public sidewalk or inside private property? Knowing the boundary helps you respond politely and accurately.' },
  { step: '03', title: 'Explain Simply', color: '#8B5CF6', text: 'Say who you are and what you are shooting (e.g., “Just taking architecture photos for my portfolio”).' },
  { step: '04', title: 'Protect Safety First', color: '#00E5A0', text: 'If tension rises or you are asked to leave private land, walk away calmly. No single photograph is worth your safety.' }
]

export const MYTHS_FACTS = [
  {
    id: 1,
    myth: 'A mall guard can force me to hand over my memory card.',
    isTrue: false,
    verdict: 'Myth',
    fact: 'Generally FALSE. Private staff can ask you to stop shooting or leave the property, not seize your gear or force deletion.'
  },
  {
    id: 2,
    myth: 'If I take a photo on a public street, I can sell it for any ad.',
    isTrue: false,
    verdict: 'Myth',
    fact: 'Generally FALSE. Commercial ads almost always require signed model or property releases from identifiable people.'
  },
  {
    id: 3,
    myth: 'You automatically own copyright to your original photo the moment you shoot it.',
    isTrue: true,
    verdict: 'Fact',
    fact: 'TRUE in most countries. Under international copyright norms (Berne Convention), ownership starts the instant you capture the frame.'
  },
  {
    id: 4,
    myth: 'No-flash signs in museums are just to be annoying.',
    isTrue: false,
    verdict: 'Myth',
    fact: 'FALSE. Intense camera flashes gradually fade ancient pigments, textiles, and priceless historic paintings.'
  },
  {
    id: 5,
    myth: 'Drones follow the exact same rules as handheld cameras.',
    isTrue: false,
    verdict: 'Myth',
    fact: 'FALSE. Aviation authorities (FAA, DGCA, CAA, EASA, CASA) regulate drone weight, altitude, crowds, and no-fly zones.'
  },
  {
    id: 6,
    myth: 'Always ask a parent or guardian before photographing identifiable children.',
    isTrue: true,
    verdict: 'Fact',
    fact: 'TRUE. Even in permissive public spaces, obtaining guardian consent protects child privacy, safety, and your legal standing.'
  },
  {
    id: 7,
    myth: 'Standing on a public sidewalk makes it legal to zoom into a stranger’s bedroom window.',
    isTrue: false,
    verdict: 'Myth',
    fact: 'FALSE. People have a strong legal expectation of privacy inside their own homes—zooming inside violates privacy laws.'
  },
  {
    id: 8,
    myth: 'Private cafés and malls can set their own photography rules inside.',
    isTrue: true,
    verdict: 'Fact',
    fact: 'TRUE. Even when open to shoppers, private venues can ban tripods, commercial shoots, or photography altogether.'
  },
  {
    id: 9,
    myth: 'Posting a photo of a car accident victim online is legal everywhere because it happened outdoors.',
    isTrue: false,
    verdict: 'Myth',
    fact: 'FALSE. Sharing accident victims violates privacy and dignity and carries severe fines under cybercrime laws (e.g., UAE) and other statutes.'
  },
  {
    id: 10,
    myth: 'In strict privacy countries like France and Germany, close-up street portraits usually need consent before publishing.',
    isTrue: true,
    verdict: 'Fact',
    fact: 'TRUE. Laws like France’s “Droit à l’image” and Germany’s “Recht am eigenen Bild” strongly protect identifiable image publication.'
  }
]

export const SENSITIVE_ZONES = [
  {
    id: 'airports',
    title: 'Airports & Border Zones',
    emoji: '✈️',
    level: 'Strict Security',
    color: '#3B82F6',
    privacy: 'Passengers, airport staff, and border officers have heightened security and identity privacy around checkpoints. Screens, passports, and boarding passes contain sensitive personal data.',
    consent: 'Always ask before photographing airline staff, fellow travellers up close, or families with children. Never film security officers performing screening duties without official clearance.',
    rules: 'Casual terminal photos in public departure/arrival halls are often okay, but security screening, immigration, customs, and tarmac areas are strictly off-limits for photography.',
    neverShoot: [
      'X-ray scanners, metal detectors, and baggage screening monitors',
      'Passport control booths, visas, or immigration officers',
      'Boarding passes with visible barcodes/names of other travellers',
      'Airfield aprons, control towers, or emergency drills (where restricted)'
    ],
    globalNote: 'Heavily enforced in the USA (TSA/CBP checkpoints), India (DGCA/CISF), Singapore, UK, Japan, and UAE. Look for camera-ban signs before raising your phone.'
  },
  {
    id: 'hospitals',
    title: 'Hospitals & Healthcare Spaces',
    emoji: '🏥',
    level: 'High Privacy',
    color: '#10B981',
    privacy: 'Patients are vulnerable and medically protected. Laws like HIPAA (USA), GDPR (EU), and national medical privacy codes strongly protect health status, faces, and treatment details.',
    consent: 'Written consent from the patient (or legal guardian) AND hospital administration is usually required before photographing anyone inside a clinic, ward, or emergency entrance.',
    rules: 'Personal family photos in a private room may be allowed with staff permission, provided no other patients, charts, monitors, or medical staff appear in frame.',
    neverShoot: [
      'Other patients, waiting room crowds, or visitors without consent',
      'Patient charts, wristbands, prescriptions, or monitor screens',
      'Emergency bays, active ambulances, or accident victims',
      'Doctors, nurses, or staff without their explicit agreement'
    ],
    globalNote: 'Posting photos of accidents or injured individuals online without consent carries severe fines under UAE Cybercrime Law and strict tort/privacy laws across Europe and Asia.'
  },
  {
    id: 'restricted',
    title: 'Restricted & Security Places',
    emoji: '🛡️',
    level: 'Prohibited',
    color: '#8B5CF6',
    privacy: 'Security facilities, defence personnel, and protected government operations carry national-security and operational confidentiality protections.',
    consent: 'Casual verbal consent from a guard is NOT enough. Official written authorization or a press/film permit from the governing authority is required.',
    rules: 'Obey every “No Photography”, “Protected Area”, or “Skyddsobjekt” sign immediately—even from outside a fence or with a drone overhead.',
    neverShoot: [
      'Military bases, naval docks, barracks, and border fences',
      'Police checkpoints, intelligence offices, and active security drills',
      'Courthouses, courtrooms, and witness/defendant areas',
      'Power plants, dams, nuclear sites, and critical infrastructure'
    ],
    globalNote: 'Covered by Official Secrets Acts (India, UK), National Key Points Act (South Africa), Skyddsobjekt signs (Sweden), and strict Federal decrees (UAE, Singapore).'
  }
]

export const PLACE_RULES = [
  {
    id: 'streets',
    place: 'Public Streets & Sidewalks',
    emoji: '🏙️',
    badge: 'Allowed',
    color: '#10B981',
    simple: 'Usually free to shoot buildings, scenery, and street life from open public sidewalks.',
    canDo: [
      'Photograph architecture, street art, sunsets, and passing crowds.',
      'Stand safely on public pavements without blocking pedestrians or traffic.'
    ],
    watchOut: [
      'Avoid zooming into private windows, homes, or fenced backyards.',
      'Do not follow or repeatedly photograph one stranger who looks uncomfortable.'
    ],
    worldNote: 'Very open in the USA, UK, Australia, and Sweden. In France, Germany, South Korea, and UAE, ask before posting close-up faces of strangers.'
  },
  {
    id: 'parks',
    place: 'Parks, Beaches & Nature',
    emoji: '🌳',
    badge: 'Allowed',
    color: '#10B981',
    simple: 'Great for landscapes and outdoor shoots—just respect privacy and drone bans.',
    canDo: [
      'Shoot trees, coastlines, trails, and wide scenic views for personal use.',
      'Use handheld cameras freely in most public city parks.'
    ],
    watchOut: [
      'Be extra respectful at beaches and pools where people wear swimwear.',
      'Check rules before using drones—many national parks ban them to protect wildlife.'
    ],
    worldNote: 'Sweden’s “Right to Roam” and Australia’s open beaches are friendly. South Africa and US national parks restrict drones tightly.'
  },
  {
    id: 'museums',
    place: 'Museums, Galleries & Temples',
    emoji: '🏛️',
    badge: 'Ask First',
    color: '#3B82F6',
    simple: 'Always check the door sign—flash and tripods are often prohibited to protect art.',
    canDo: [
      'Take quiet, handheld, no-flash photos where signs permit it.',
      'Admire and photograph exteriors and courtyards politely.'
    ],
    watchOut: [
      'Never use flash near paintings, ancient textiles, or religious idols.',
      'Temporary exhibitions and sacred prayer rooms often ban cameras completely.'
    ],
    worldNote: 'India, Mexico, and Italy may charge small camera or tripod fees at heritage sites. Japan’s shrines often display “No Photo” signs.'
  },
  {
    id: 'malls',
    place: 'Malls, Cafés & Shops',
    emoji: '☕',
    badge: 'Ask First',
    color: '#3B82F6',
    simple: 'These feel public, but they are private property—owners set the photo rules.',
    canDo: [
      'Snap a quick photo of your coffee, food, or friends with staff okay.',
      'Step outside onto the public sidewalk if you want wide exterior shots.'
    ],
    watchOut: [
      'Avoid setting up tripods, lights, or big lenses without manager permission.',
      'If security asks you to stop, stay polite and put the camera away.'
    ],
    worldNote: 'Nearly everywhere (USA, UK, India, Singapore, Japan), private property owners can legally ask you to stop photographing or leave.'
  },
  {
    id: 'transit',
    place: 'Airports, Train & Metro Stations',
    emoji: '✈️',
    badge: 'Restricted',
    color: '#8B5CF6',
    simple: 'Casual travel snaps are usually okay, but never film security checks or staff gates.',
    canDo: [
      'Photograph departure boards, architecture, or travel selfies in open halls.',
      'Keep your gear compact and out of commuter walkways.'
    ],
    watchOut: [
      'Never photograph X-ray scanners, passport desks, or security officers.',
      'Avoid using tripods on busy platforms—they are often banned for safety.'
    ],
    worldNote: 'Singapore, India, UAE, and Japan strictly watch transit security zones. Some European stations require permits for pro shoots.'
  },
  {
    id: 'gov',
    place: 'Government & Military Buildings',
    emoji: '🛡️',
    badge: 'Avoid',
    color: '#7C3AED',
    simple: 'Skip sensitive sites completely unless signs clearly say photography is permitted.',
    canDo: [
      'Enjoy famous historic parliament exteriors only from designated tourist spots.',
      'Look for official visitor guidance before raising a camera.'
    ],
    watchOut: [
      'Never shoot military bases, border fences, embassies, or police checkpoints.',
      'Ignore this at your own risk—security can detain cameras or issue heavy fines.'
    ],
    worldNote: 'Marked “Skyddsobjekt” in Sweden, “National Key Points” in South Africa, and strictly protected under Official Secrets or Cybercrime laws in India and UAE.'
  },
  {
    id: 'markets',
    place: 'Festivals, Markets & Street Events',
    emoji: '🎪',
    badge: 'Allowed',
    color: '#10B981',
    simple: 'Events are lively and camera-friendly—a smile and quick nod unlocks amazing shots.',
    canDo: [
      'Capture colourful stalls, performers, lights, and festive atmosphere.',
      'Ask vendors warmly before photographing close-ups of handmade goods.'
    ],
    watchOut: [
      'Never block performers, parades, or emergency paths.',
      'If using a photo to sell ads or products later, get a signed model release.'
    ],
    worldNote: 'Public festivals are generally easier to publish even in stricter privacy countries like Germany and France when framed as event/crowd scenes.'
  },
  {
    id: 'sensitive',
    place: 'Schools, Playgrounds & Hospitals',
    emoji: '🏥',
    badge: 'Avoid',
    color: '#7C3AED',
    simple: 'Always protect privacy and safety—never photograph patients or children without permission.',
    canDo: [
      'Only take photos if you have clear consent from a parent, guardian, or facility.',
      'Keep cameras lowered around clinics, entrances, and family areas.'
    ],
    watchOut: [
      'Do not take candid photos of minors anywhere in the world without guardian approval.',
      'Avoid capturing medical records, patient faces, or ambulance emergencies.'
    ],
    worldNote: 'Strict privacy and child-protection expectations apply globally, with especially heavy penalties for posting online without consent.'
  }
]

export const COUNTRIES = [
  {
    id: 'usa',
    name: 'United States',
    flag: '🇺🇸',
    region: 'Americas',
    status: 'open',
    accent: '#4361EE',
    tagline: 'Strong First Amendment protection in public spaces.',
    publicSpaces: 'Generally legal to photograph anything in plain view from a public place (streets, parks, sidewalks).',
    people: 'No reasonable expectation of privacy in public crowds. Avoid private areas like restrooms or peering into homes.',
    police: 'Filming police performing official duties in public is constitutionally protected, provided you do not interfere.',
    drones: 'FAA rules apply: recreational TRUST certificate, under 400 ft, no flight over crowds without compliance, respect no-fly zones.',
    commercial: 'Editorial/artistic use usually needs no release; commercial advertising typically requires a signed model/property release.',
    keyLaw: 'First Amendment & State Privacy Statutes',
    tip: 'If approached on private property (like a mall), owners can ask you to stop or leave—politely comply.'
  },
  {
    id: 'india',
    name: 'India',
    flag: '🇮🇳',
    region: 'Asia',
    status: 'caution',
    accent: '#FF5A5F',
    tagline: 'Vibrant street culture balanced with privacy and heritage rules.',
    publicSpaces: 'Photography is generally allowed on public streets, though many monuments and museums restrict tripods or charge camera fees.',
    people: 'Be respectful, especially with women, children, and religious gatherings. Consent is strongly advised for close-up portraits.',
    police: 'Avoid photographing military zones, border areas, airports, and sensitive government installations.',
    drones: 'DGCA Digital Sky rules require drone registration (UIN) and checking Green/Yellow/Red airspace zones before flying.',
    commercial: 'Commercial use of identifiable people requires explicit consent / model release; monument shoots often need permits.',
    keyLaw: 'Constitution Art. 19(1)(a), Art. 21 (Privacy) & Official Secrets Act',
    tip: 'Ask with a smile before taking portraits—most locals appreciate respect and often pose warmly!'
  },
  {
    id: 'uk',
    name: 'United Kingdom',
    flag: '🇬🇧',
    region: 'Europe',
    status: 'open',
    accent: '#00B4D8',
    tagline: 'No general right to privacy in open public spaces.',
    publicSpaces: 'Taking photos in public places is broadly permitted, even of buildings and landmarks (Freedom of Panorama applies).',
    people: 'Generally allowed in public without consent, though harassment or stalking laws apply if someone is repeatedly targeted.',
    police: 'Legal to photograph police in public. Officers generally cannot force you to delete photos or seize cameras without lawful grounds.',
    drones: 'CAA registration and Flyer ID required for most drones above 250g; keep clear of airports and uninvolved crowds.',
    commercial: 'Commercial campaigns require model releases for identifiable people and permission for certain trademarked sites.',
    keyLaw: 'Human Rights Act, GDPR (data handling) & Protection from Harassment Act',
    tip: 'Trafalgar Square and Royal Parks have special commercial filming permit requirements.'
  },
  {
    id: 'france',
    name: 'France',
    flag: '🇫🇷',
    region: 'Europe',
    status: 'strict',
    accent: '#7B2CBF',
    tagline: 'Famous for strong "Droit à l’image" (right to one’s image).',
    publicSpaces: 'Public scenes are allowed, but note that some modern landmarks (like the Eiffel Tower night light show) carry copyright.',
    people: 'Publishing identifiable close-up photos of individuals usually requires their explicit consent unless it is a genuine crowd/news scene.',
    police: 'Filming police is lawful as long as it is not done with malicious intent to cause harm or obstruct duties.',
    drones: 'EU EASA rules apply; flying drones over urban public areas or crowds in France is tightly restricted.',
    commercial: 'Strict requirement for written model releases; non-consensual commercial use can result in fines.',
    keyLaw: 'French Civil Code Article 9 (Right to Privacy & Image)',
    tip: 'Shoot wider environmental frames or silhouettes when capturing candid Paris moments without asking.'
  },
  {
    id: 'germany',
    name: 'Germany',
    flag: '🇩🇪',
    region: 'Europe',
    status: 'strict',
    accent: '#FFB703',
    tagline: 'Strict privacy rights under "Recht am eigenen Bild".',
    publicSpaces: 'Architecture from public streets is generally okay (Panoramafreiheit), but avoid peering into private yards or homes.',
    people: 'Publishing identifiable photos of people generally requires prior consent, except for public figures, crowds, or newsworthy events.',
    police: 'Do not publish identifiable faces of officers in non-newsworthy contexts; never impede emergency services.',
    drones: 'EU EASA drone framework applies, with strong local bans near hospitals, highways, residential homes, and nature reserves.',
    commercial: 'Written releases are essential for commercial or promotional publication.',
    keyLaw: 'KUG §22–23 & EU GDPR',
    tip: 'Keep portraits private or obtain a quick signed release on your phone before sharing publicly.'
  },
  {
    id: 'japan',
    name: 'Japan',
    flag: '🇯🇵',
    region: 'Asia',
    status: 'caution',
    accent: '#F72585',
    tagline: 'Strong cultural emphasis on privacy and portrait rights (Shōzōken).',
    publicSpaces: 'Street scenes and landscapes are widely loved, though shrines, temples, and shops often post "No Photo" signs.',
    people: 'Avoid close-up candid portraits of strangers, especially minors, without permission. Faces may be expected to be blurred online.',
    police: 'Do not block traffic or disrupt public order. Many train stations restrict tripods and commercial shoots.',
    drones: 'Strict MLIT rules: registration required for drones 100g+, densely populated areas (DID) are no-fly without permits.',
    commercial: 'Explicit model and location releases are standard for any monetized or promotional use.',
    keyLaw: 'Civil Code Tort Provisions & Portrait Rights Precedent',
    tip: 'Saying "Sumimasen, shashin ii desu ka?" (Excuse me, may I take a photo?) goes a very long way.'
  },
  {
    id: 'australia',
    name: 'Australia',
    flag: '🇦🇺',
    region: 'Oceania',
    status: 'open',
    accent: '#06D6A0',
    tagline: 'Generally free in public places with strong decency protections.',
    publicSpaces: 'You can legally photograph from public land, including buildings, street art, and landscapes.',
    people: 'No general tort of privacy prevents street photography, though harassing, stalking, or indecent filming is illegal.',
    police: 'Allowed to film police from a safe distance without obstructing their work.',
    drones: 'CASA rules: max 120m height, 30m away from people, keep within visual line of sight, no night flying without approval.',
    commercial: 'Avoid implying endorsement of a product or brand without a signed model release.',
    keyLaw: 'State Summary Offences Acts & Australian Consumer Law',
    tip: 'Always double-check rules at beaches, pools, and children’s playgrounds where sensitivity is high.'
  },
  {
    id: 'canada',
    name: 'Canada',
    flag: '🇨🇦',
    region: 'Americas',
    status: 'open',
    accent: '#FF5A5F',
    tagline: 'Broad public freedoms, with extra caution in Quebec.',
    publicSpaces: 'Public photography is broadly permitted nationwide. Check transit and museum rules for tripods.',
    people: 'Most provinces allow public street photography, but Quebec’s Civil Code strongly protects a person’s right to control their image.',
    police: 'Legal to record police in public as long as you do not obstruct or interfere.',
    drones: 'Transport Canada regulates drones 250g+ with pilot certification, registration, and strict airspace checks.',
    commercial: 'Model releases are required for commercial advertising; Quebec requires consent even for many editorial publications.',
    keyLaw: 'Charter of Rights & Quebec Civil Code (Art. 35–36)',
    tip: 'Traveling to Montreal? Treat portrait publishing more like France—ask before posting close-ups!'
  },
  {
    id: 'brazil',
    name: 'Brazil',
    flag: '🇧🇷',
    region: 'Americas',
    status: 'caution',
    accent: '#06D6A0',
    tagline: 'Colourful street life with constitutional image-right protection.',
    publicSpaces: 'Public streets and landmarks are freely photographed for personal enjoyment.',
    people: 'Publishing someone’s image for commercial gain—or in a way that harms dignity—requires explicit authorization.',
    police: 'Exercise awareness and situational safety; filming authorities in public is lawful when safe and non-obstructive.',
    drones: 'ANAC, DECEA, and ANATEL registrations apply depending on drone weight and flight zone.',
    commercial: 'Written model releases are mandatory for commercial advertising and paid campaigns.',
    keyLaw: 'Federal Constitution Art. 5(X) & Civil Code Art. 20',
    tip: 'Be mindful of personal safety and camera visibility in busy urban districts.'
  },
  {
    id: 'south-africa',
    name: 'South Africa',
    flag: '🇿🇦',
    region: 'Africa',
    status: 'caution',
    accent: '#FFB703',
    tagline: 'Open public photography except near National Key Points.',
    publicSpaces: 'General street and wildlife photography is popular and legal, though private estates and reserves have entry rules.',
    people: 'Respectful consent is expected for recognizable portraits, particularly of vulnerable groups and children.',
    police: 'Avoid photographing National Key Points (certain military, energy, and security sites) without authorization.',
    drones: 'SACAA prohibits flying drones near crowds, roads, national parks, or above 120m without an operating certificate.',
    commercial: 'Model and property releases are needed for commercial publications.',
    keyLaw: 'Constitution of South Africa & National Key Points Act',
    tip: 'In national parks, drones are strictly banned to protect wildlife from stress.'
  },
  {
    id: 'singapore',
    name: 'Singapore',
    flag: '🇸🇬',
    region: 'Asia',
    status: 'caution',
    accent: '#00B4D8',
    tagline: 'Clean, scenic city with strict rules on security and harassment.',
    publicSpaces: 'Public sightseeing and architecture shots are allowed; malls and MRT stations may restrict tripods or commercial gear.',
    people: 'Public shots are common, but upskirting, voyeurism, or harassing photography carry severe legal penalties.',
    police: 'Avoid sensitive defence/government installations marked with "No Photography" signs.',
    drones: 'CAAS permits are required for drones over 250g in many areas; strict no-fly zones near airports and military bases.',
    commercial: 'Commercial shoots at iconic public venues often require agency permits and signed releases.',
    keyLaw: 'Protection from Harassment Act & Protected Areas Act',
    tip: 'Always watch for small "No Photography" signs near government buildings and transit hubs.'
  },
  {
    id: 'uae',
    name: 'United Arab Emirates',
    flag: '🇦🇪',
    region: 'Middle East',
    status: 'restricted',
    accent: '#9B5DE5',
    tagline: 'Strict cybercrime and privacy laws—always ask before photographing people.',
    publicSpaces: 'Iconic skylines and tourist attractions are fine for personal photos, provided no restricted sites are in frame.',
    people: 'Photographing or sharing images of individuals (including accidents) without consent can lead to heavy fines or legal action.',
    police: 'Never photograph police, military sites, royal palaces, courthouses, or airport security.',
    drones: 'Recreational drone flying has frequently been suspended or tightly licensed; always verify current GCAA notices.',
    commercial: 'Written permits and model releases are strictly enforced for commercial production.',
    keyLaw: 'UAE Cybercrime Law (Federal Decree-Law No. 34 of 2021)',
    tip: 'Keep portraits strictly consensual and avoid posting strangers online without permission.'
  },
  {
    id: 'south-korea',
    name: 'South Korea',
    flag: '🇰🇷',
    region: 'Asia',
    status: 'strict',
    accent: '#4361EE',
    tagline: 'Modern camera-shutter rules protect public privacy closely.',
    publicSpaces: 'Scenic cityscapes and palaces are popular, though tripods and commercial setups may require permission.',
    people: 'Strong portrait-right expectations; phones sold in Korea even emit a shutter sound to deter covert photos.',
    police: 'Avoid military installations, DMZ-adjacent restricted areas, and official security checkpoints.',
    drones: 'Strictly regulated around Seoul and borders; permits via Drone One-Stop portal are required.',
    commercial: 'Always secure written model releases for commercial or sponsored content.',
    keyLaw: 'Act on Special Cases Concerning Sexual Crimes & Civil Act',
    tip: 'Blurring faces of passersby in street vlogs and posts is a widely respected local norm.'
  },
  {
    id: 'italy',
    name: 'Italy',
    flag: '🇮🇹',
    region: 'Europe',
    status: 'caution',
    accent: '#FF5A5F',
    tagline: 'Incredible heritage with special rules for cultural sites.',
    publicSpaces: 'Streets and piazzas are open for personal shots, but Italy has limited Freedom of Panorama for some heritage sites.',
    people: 'Publishing identifiable portraits requires consent unless connected to public events, news, or notable public figures.',
    police: 'Avoid military facilities and active security operations.',
    drones: 'EU EASA framework applies; major historic centers (like Rome, Florence, Venice) are heavily restricted no-fly zones.',
    commercial: 'Commercial use of cultural heritage imagery often requires authorization and licensing fees.',
    keyLaw: 'Italian Copyright Law & Cultural Heritage Code',
    tip: 'Ask permission inside churches and museums—flash is almost always prohibited to protect artworks.'
  },
  {
    id: 'mexico',
    name: 'Mexico',
    flag: '🇲🇽',
    region: 'Americas',
    status: 'caution',
    accent: '#F72585',
    tagline: 'Colourful architecture with archaeological permit requirements.',
    publicSpaces: 'Street photography is widely enjoyed, but archaeological zones (like Chichén Itzá) charge fees for pro cameras/video.',
    people: 'Ask permission before photographing indigenous communities or individuals, as consent is deeply respected.',
    police: 'Avoid sensitive security checkpoints and military zones; stay aware of surroundings.',
    drones: 'AFAC rules restrict drones near airports, crowds, and protected archaeological monuments.',
    commercial: 'INAH permits are mandatory for commercial shoots at historic/archaeological sites.',
    keyLaw: 'Federal Copyright Law (Art. 87) & INAH Regulations',
    tip: 'Paying the small camera fee at ruins supports local conservation and keeps your shoot stress-free.'
  },
  {
    id: 'sweden',
    name: 'Sweden',
    flag: '🇸🇪',
    region: 'Europe',
    status: 'open',
    accent: '#00B4D8',
    tagline: 'Open "Right to Roam" paired with EU privacy ethics.',
    publicSpaces: 'Photography in public spaces is broadly permitted, supported by Allemansrätten (freedom to roam in nature).',
    people: 'Taking photos in public is legal, though offensive photography (kränkande fotografering) in private settings is a crime.',
    police: 'Allowed to document public events, but respect protected security zones (skyddsobjekt) marked with clear signs.',
    drones: 'EU EASA rules apply; publishing aerial photos showing the horizon may need review under national security rules.',
    commercial: 'Publishing someone’s image in advertising requires explicit consent under the Name and Image in Advertising Act.',
    keyLaw: 'Penal Code (Offensive Photography) & EU GDPR',
    tip: 'Watch for yellow/blue "Skyddsobjekt" signs—never photograph those protected sites.'
  }
]

export const DAILY_TIPS = [
  'Carry a simple digital or printed model release when shooting portraits you plan to sell or promote.',
  'A smile and a quick gesture toward your camera diffuses 90% of street photography tension anywhere in the world.',
  'If a security guard asks you to stop on private property, stay calm, step back to the public sidewalk, and know the boundary.',
  'Check drone airspace apps BEFORE unfolding your propellers—historic sites, parks, and borders often hide no-fly zones.',
  'Never photograph children without explicit consent from their parent or guardian, even in permissive countries.',
  'Turn off flash in museums and heritage temples—intense light gradually damages ancient pigments and artworks.',
  'In strict privacy countries like France, Germany, and UAE, shoot wide environmental silhouettes if you can’t ask for consent.',
  'Back up your rights card offline before travelling—international roaming isn’t always available when you need quick facts.'
]

export const ETIQUETTE_SCRIPTS = [
  {
    id: 'approach',
    title: 'Friendly Portrait Ask',
    color: '#06D6A0',
    context: 'When you spot someone wearing great style or working in an interesting light.',
    script: '“Hi! I love the colours and light here. I’m a public photographer—would it be alright if I took one quick photo of you? I’m happy to show you right after!”'
  },
  {
    id: 'security',
    title: 'Private Property Guard',
    color: '#FFB703',
    context: 'When approached near a mall, café, or office plaza.',
    script: '“Thanks for letting me know! I want to respect your property rules. Am I okay to step back onto the public sidewalk? I’ll keep the shot focused outside.”'
  },
  {
    id: 'police',
    title: 'Calm Public Encounter',
    color: '#4361EE',
    context: 'When an officer questions your camera in a public area.',
    script: '“Hello officer, I’m just photographing the public area and staying completely out of your way. Am I breaking any law here? I’m happy to step back if needed.”'
  },
  {
    id: 'delete',
    title: 'Respectful Removal',
    color: '#FF5A5F',
    context: 'When a stranger looks uncomfortable after a candid street frame.',
    script: '“I’m sorry if that made you uncomfortable! I’d be happy to delete that frame right now so you can have peace of mind.”'
  }
]

export const QUIZ_QUESTIONS = [
  {
    q: 'In France, what does "Droit à l’image" generally protect?',
    options: [
      'A person’s right to control how their identifiable image is published',
      'Free use of drones over every public monument',
      'A photographer’s right to enter private homes',
      'Unlimited flash photography inside museums'
    ],
    answer: 0,
    explanation: 'France strongly protects a person’s right to their own image under Civil Code Article 9, especially for identifiable close-up portraits.'
  },
  {
    q: 'You are in the USA on a public sidewalk taking a photo of a bank building. A guard says it’s illegal. Usually, what is true?',
    options: [
      'You must hand over your memory card immediately',
      'Photographing what is visible from a public sidewalk is generally legal',
      'Buildings over 5 stories require a federal permit',
      'Only smartphones are allowed, never DSLR cameras'
    ],
    answer: 1,
    explanation: 'Under the First Amendment, photographing objects and buildings in plain view from public spaces in the USA is generally legal.'
  },
  {
    q: 'Which country strictly penalizes photographing strangers or accidents and sharing them online without consent under Cybercrime Law?',
    options: ['United Kingdom', 'Australia', 'United Arab Emirates', 'United States'],
    answer: 2,
    explanation: 'The UAE enforces strict privacy and cybercrime rules; sharing photos of people or accidents without consent can lead to heavy fines.'
  },
  {
    q: 'When is a signed Model Release MOST commonly required worldwide?',
    options: [
      'Taking a blurry sunset landscape',
      'Using an identifiable person’s photo in commercial advertising',
      'Photographing a public mountain range',
      'Saving a personal vacation photo on your phone'
    ],
    answer: 1,
    explanation: 'Commercial and promotional advertising almost universally requires written model releases for recognizable individuals.'
  },
  {
    q: 'In Japan, what is the cultural and legal expectation around candid close-up portraits of strangers?',
    options: [
      'Strictly encouraged without asking',
      'Only legal if using a flash',
      'Respectful consent is strongly advised due to portrait rights (Shōzōken)',
      'Always requires a government drone license'
    ],
    answer: 2,
    explanation: 'Japan values personal privacy and recognizes Shōzōken (portrait rights); asking permission or blurring faces online is widely expected.'
  },
  {
    q: 'In Canada, which province has notably stricter civil-code rules protecting a person’s image?',
    options: ['Alberta', 'British Columbia', 'Quebec', 'Nova Scotia'],
    answer: 2,
    explanation: 'Quebec’s Civil Code gives strong protection to personal image rights, even requiring consent for many editorial publications.'
  },
  {
    q: 'What should you ALWAYS do before flying a drone in a new country?',
    options: [
      'Fly above 400 meters for a clearer view',
      'Check local airspace/registration rules and no-fly zones',
      'Fly directly over crowds so people can see it',
      'Remove the serial label for aerodynamics'
    ],
    answer: 1,
    explanation: 'Drone laws vary sharply worldwide (DGCA, FAA, CAA, EASA, CASA). Always check registration, weight limits, and restricted airspace.'
  },
  {
    q: 'In South Africa, why are drones strictly banned inside national parks?',
    options: [
      'Because GPS does not work in Africa',
      'To protect wildlife from stress and prevent poaching surveillance',
      'Because cameras cannot zoom there',
      'They are only allowed on Tuesdays'
    ],
    answer: 1,
    explanation: 'Drones disturb wildlife and pose security concerns related to anti-poaching efforts, so national parks ban them.'
  },
  {
    q: 'What is "Freedom of Panorama" (Panoramafreiheit)?',
    options: [
      'A law allowing free panoramic camera apps',
      'Permission to photograph buildings and public art permanently located in public spaces',
      'A rule requiring every camera to shoot 16:9',
      'Exemption from all airport security checks'
    ],
    answer: 1,
    explanation: 'Freedom of Panorama allows photographers to capture and publish images of architecture or sculptures permanently displayed in public.'
  },
  {
    q: 'What is the safest approach when photographing minors/children in public anywhere in the world?',
    options: [
      'Shoot close-ups secretly so they don’t look at the lens',
      'Get clear consent from a parent or legal guardian first',
      'Post immediately with their school name',
      'Use a drone close to playgrounds'
    ],
    answer: 1,
    explanation: 'Always obtain explicit consent from a parent or guardian before photographing identifiable children—both legally and ethically.'
  },
  {
    q: 'In Sweden, what does a yellow-and-blue "Skyddsobjekt" sign indicate?',
    options: [
      'Best sunset viewpoint',
      'Free Wi-Fi zone',
      'A protected security site where photography is prohibited',
      'Recommended tripod spot'
    ],
    answer: 2,
    explanation: 'Skyddsobjekt signs mark sensitive defence, infrastructure, or government facilities where photographing is strictly prohibited.'
  },
  {
    q: 'If you are photographing in a museum or temple and no flash is allowed, why is that rule in place?',
    options: [
      'To save the museum’s electricity bill',
      'To protect delicate pigments, textiles, and artworks from light damage',
      'Because cameras break near statues',
      'To prevent phones from overheating'
    ],
    answer: 1,
    explanation: 'Repeated camera flashes degrade light-sensitive paints, ancient fabrics, and historic artifacts over time.'
  }
]

export const SCENARIO_OPTIONS = {
  places: [
    { id: 'street', label: 'Public Street / Park', icon: '🌳' },
    { id: 'mall', label: 'Private Mall / Café', icon: '☕' },
    { id: 'museum', label: 'Museum / Temple', icon: '🏛️' },
    { id: 'transit', label: 'Airport / Station', icon: '✈️' },
    { id: 'gov', label: 'Gov / Military Site', icon: '🛡️' },
    { id: 'beach', label: 'Beach / Pool', icon: '🏖️' }
  ],
  subjects: [
    { id: 'arch', label: 'Architecture / View', icon: '🏙️' },
    { id: 'stranger', label: 'Strangers / Candid', icon: '🧑‍🎨' },
    { id: 'child', label: 'Children / Minors', icon: '🧒' },
    { id: 'police', label: 'Police / Officials', icon: '👮' },
    { id: 'home', label: 'Inside Private Home', icon: '🏠' },
    { id: 'brand', label: 'Brand / Product', icon: '🛍️' }
  ],
  purposes: [
    { id: 'personal', label: 'Personal / Hobby', icon: '🎒' },
    { id: 'social', label: 'Social / Portfolio', icon: '📱' },
    { id: 'news', label: 'Journalism / News', icon: '📰' },
    { id: 'commercial', label: 'Paid / Commercial', icon: '💼' }
  ]
}

export function evaluateScenario(place, subject, purpose) {
  if (subject === 'home') {
    return {
      level: 'red',
      title: 'Stop — High Privacy Violation Risk',
      summary: 'Photographing inside a private home or fenced yard—even from a public street—violates reasonable expectations of privacy in most countries.',
      tips: [
        'Reframe your shot to focus only on public street architecture.',
        'If shooting a home interior or doorway feature, get written permission from the occupant.'
      ]
    }
  }
  if (subject === 'child') {
    return {
      level: 'red',
      title: 'Ask Parent or Guardian First',
      summary: 'Even in permissive countries, photographing identifiable minors without guardian consent creates serious legal, platform, and safety risks.',
      tips: [
        'Approach the parent/guardian warmly and explain your purpose before lifting the camera.',
        'For wide street scenes, keep faces unidentifiable or shoot silhouettes from behind.'
      ]
    }
  }
  if (place === 'gov') {
    return {
      level: 'red',
      title: 'Restricted — Check Security Signs',
      summary: 'Military installations, border zones, courthouses, and sensitive government sites are heavily restricted in nearly every region.',
      tips: [
        'Look for "No Photography" or "Skyddsobjekt" signage before taking a shot.',
        'Never photograph security checkpoints, gates, or access badges.'
      ]
    }
  }
  if (purpose === 'commercial' && (subject === 'stranger' || subject === 'brand' || place === 'museum' || place === 'mall')) {
    return {
      level: 'amber',
      title: 'Releases or Permits Required',
      summary: 'Commercial/paid work almost always requires signed model releases, property releases, or venue permits worldwide.',
      tips: [
        'Use Photora’s Release Builder tab to prepare a clean model/property release.',
        'For brands and logos, avoid implying endorsement without written authorization.'
      ]
    }
  }
  if (place === 'mall' || place === 'museum' || place === 'transit') {
    return {
      level: 'amber',
      title: 'Ask Venue Staff / Check Rules',
      summary: 'These spaces often have private property rules, tripod bans, flash restrictions, or security policies—even if open to the public.',
      tips: [
        'Turn off flash inside museums and temples to protect artworks.',
        'If asked to stop by staff, comply politely and step back to a public sidewalk if needed.'
      ]
    }
  }
  if (subject === 'police') {
    return {
      level: 'amber',
      title: 'Legal in Many Places — Stay Safe',
      summary: 'Filming public officials is protected in places like the US, UK, Canada, and Australia, but restricted in UAE and near sensitive sites.',
      tips: [
        'Keep a respectful distance and never interfere with active duties.',
        'Check your specific country card in the World Atlas before shooting.'
      ]
    }
  }
  if (place === 'beach' && subject === 'stranger') {
    return {
      level: 'amber',
      title: 'Be Extra Respectful of Privacy',
      summary: 'While public beaches may technically allow photos, people in swimwear have heightened privacy sensitivity worldwide.',
      tips: [
        'Avoid telephoto shots focused on individuals; stick to wide scenic horizons.',
        'Ask permission directly if a person is the main subject of your frame.'
      ]
    }
  }
  if (subject === 'stranger' && (purpose === 'social' || purpose === 'commercial')) {
    return {
      level: 'amber',
      title: 'Proceed With Consent Awareness',
      summary: 'In strict privacy nations (France, Germany, UAE, South Korea, Quebec), posting identifiable strangers online requires consent.',
      tips: [
        'Ask for a quick yes—or use wider framing / silhouettes when shooting candidly.',
        'Offer to delete the frame immediately if someone looks uncomfortable.'
      ]
    }
  }
  return {
    level: 'green',
    title: 'Generally Good to Shoot!',
    summary: 'In most countries, capturing this subject from a public area for this purpose is legally permitted and widely welcomed.',
    tips: [
      'Always respect local signage, cultural norms, and personal space.',
      'Be cautious with drones—verify local airspace maps separately.'
    ]
  }
}
