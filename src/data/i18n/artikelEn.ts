import type { ArticleItem } from '../../types/literacy';

export const ARTICLES_EN: ArticleItem[] = [
  {
    id: 'artikel-pesan-berantai',
    category: '4 Pillars & Anti-Hoax',
    readMinutes: 4,
    title: 'Understanding the 4 Pillars of Digital Literacy & Stopping Chain-Message Hoaxes',
    summary:
      'The 4 Pillars of Digital Literacy framework (Skills, Safety, Culture, and Ethics) from Kemkomdigi and Siberkreasi helps students break misleading chain messages.',
    imageSrc: '/src/assets/images/artikel_pesan_berantai_1795886917324.jpg',
    imageAlt:
      'Minimalist illustration of a smartphone with message bubbles and a verified magnifying glass',
    paragraphs: [
      'Indonesia’s Ministry of Communication and Digital Affairs (Kemkomdigi), together with the National Digital Literacy Movement (GNLD) Siberkreasi and Japelidi, formulated four core pillars remembered in Indonesia as CABE: Digital Skills (Cakap), Digital Safety (Aman), Digital Culture (Budaya), and Digital Ethics (Etis).',
      'One of the most common everyday challenges students face is broadcast chain messages in WhatsApp or Telegram groups. Hoax messages typically use panicked or urgent phrasing—such as "forward immediately to 10 groups before deletion" or "verified insider info"—so readers hit forward before checking the facts.',
      'According to recurring patterns documented by MAFINDO’s TurnBackHoax.id, fabricated chain messages almost always drop the name of a respected institution without a verifiable reference link, omit clear dates, and use excessive exclamation marks or capitalization to trigger emotional reactions.',
      'Practicing "Filter Before Sharing" means pausing before forwarding any claim. Whenever you are unsure about the original source, choosing not to pass the message along is already a meaningful step toward keeping campus information spaces healthy.',
    ],
    checklistTitle: 'Quick Steps to Handle Chain Messages',
    checklist: [
      'Apply the 4 pillars of digital literacy—Skills, Safety, Culture, and Ethics—in every online activity.',
      'Be skeptical of messages demanding urgent forwarding or provoking intense fear.',
      'Check whether the message clearly states its official issuer, event date, and verifiable source.',
      'When in doubt, pause sharing and verify via TurnBackHoax.id or the institution’s official channel.',
    ],
    sources: [
      {
        title: 'Official Indonesia Digital Literacy Portal (4-Pillar Curriculum)',
        publisher: 'Ministry of Communication and Digital Affairs & Siberkreasi',
        url: 'https://literasidigital.id',
      },
      {
        title: 'National Digital Literacy Movement — Skills, Safety, Culture & Ethics Modules',
        publisher: 'Siberkreasi',
        url: 'https://gnld.siberkreasi.id',
      },
      {
        title: 'Hoax & Chain-Message Fact-Check Database',
        publisher: 'TurnBackHoax.id (MAFINDO)',
        url: 'https://turnbackhoax.id',
      },
    ],
  },
  {
    id: 'artikel-sumber-tanggal',
    category: 'Fact-Checking & Verification',
    readMinutes: 4,
    title: 'Professional Fact-Checking Techniques: Verifying Sources, Dates, and Visual Proof',
    summary:
      'Learn verification methods used by the CekFakta coalition and MAFINDO to check news authenticity, recycled old photos, and media credibility.',
    imageSrc: '/src/assets/images/artikel_sumber_tanggal_1795886919142.jpg',
    imageAlt:
      'Minimalist illustration of document pages, a calendar, and a context-checking compass',
    paragraphs: [
      'Amid fast-moving social media feeds, relying only on headlines or cropped screenshots easily causes misunderstandings. The CekFakta coalition—initiated by MAFINDO, AJI, AMSI, and national newsrooms—emphasizes verifying the full body of an article, its cited sources, and its time context.',
      'One of the most widespread hoax formats is false context: a photo or video from years ago is re-uploaded as if it happened today. Students can verify visual claims using reverse image search tools like Google Lens or Yandex Images to trace when and where an image was first published.',
      'Beyond checking publication dates, always inspect the "About Us" or "Editorial Board" page on unfamiliar websites. Credible press outlets transparently list their office address, accountable editors, and verification status with the Press Council.',
      'The most powerful final habit is lateral reading: open a new browser tab, search the claim keywords alongside "fact check" or "hoax", and cross-compare coverage across at least two reputable mainstream outlets or official fact-checking portals.',
    ],
    checklistTitle: 'Four Journalist-Style Fact-Checking Steps',
    checklist: [
      'Read the entire article from headline to final paragraph before drawing conclusions.',
      'Check the publication date and verify whether photos or videos are recent or recycled.',
      'Use reverse image search (such as Google Lens) to trace the origin of viral images.',
      'Practice lateral reading across CekFakta.com, TurnBackHoax.id, or at least two credible news outlets.',
    ],
    sources: [
      {
        title: 'CekFakta.com — National Collaborative Fact-Checking Portal',
        publisher: 'Cek Fakta Coalition (MAFINDO, AJI, AMSI)',
        url: 'https://cekfakta.com',
      },
      {
        title: 'Indonesian Anti-Slander Society — Fact-Checking Guide',
        publisher: 'MAFINDO',
        url: 'https://www.mafindo.or.id',
      },
      {
        title: 'Public Fact-Check & Clarification Archive',
        publisher: 'TurnBackHoax.id',
        url: 'https://turnbackhoax.id',
      },
    ],
  },
  {
    id: 'artikel-saring-sharing',
    category: 'Algorithms & Social Media',
    readMinutes: 4,
    title: 'Understanding Echo Chambers, Filter Bubbles, and Staying Objective Online',
    summary:
      'Social media algorithms tend to serve only content that matches our preferences. Learn how filter bubbles and echo chambers work so you stay critical.',
    imageSrc: '/src/assets/images/artikel_saring_sharing_1795886920660.jpg',
    imageAlt:
      'Minimalist illustration of a filter funnel screening sharing icons and a protective shield',
    paragraphs: [
      'Has your social media timeline ever felt filled with identical opinions as if everyone agrees with you? This phenomenon stems from two vital media literacy concepts: filter bubbles and echo chambers.',
      'A filter bubble forms automatically as platform algorithms—across search engines, TikTok, Instagram, or YouTube—filter and recommend posts based on your click history, watch time, and likes. As a result, differing viewpoints rarely appear on your screen.',
      'Meanwhile, an echo chamber forms socially when users surround themselves exclusively with like-minded accounts or groups, repeatedly reinforcing initial beliefs and blocking corrective facts. Together, these effects fuel confirmation bias and make people more likely to accept hoaxes that align with their own views.',
      'As academic thinkers, students can step outside echo chambers by intentionally following diverse verified sources, occasionally clearing search history or browsing in private mode during research, and applying three checks before sharing: Is it True, Useful, and Safe?',
    ],
    checklistTitle: 'How to Break Out of Filter Bubbles & Echo Chambers',
    checklist: [
      'Follow multiple credible news and educational channels representing diverse viewpoints.',
      'Watch out for confirmation bias: still check the evidence even when a claim matches your opinion.',
      'Apply the Filter Before Sharing test: is it true, useful, and safe to share?',
      'Post a polite correction promptly if you ever accidentally share inaccurate information.',
    ],
    sources: [
      {
        title: 'Information Literacy & Social Media Bias Education',
        publisher: 'CekFakta.com',
        url: 'https://cekfakta.com',
      },
      {
        title: 'Digital Ethics & Culture Learning Modules',
        publisher: 'National Digital Literacy Movement Siberkreasi',
        url: 'https://gnld.siberkreasi.id',
      },
      {
        title: 'Media and Information Literacy (MIL) Resources',
        publisher: 'UNESCO',
        url: 'https://www.unesco.org',
      },
    ],
  },
  {
    id: 'artikel-phishing-keamanan',
    category: 'Cybersecurity',
    readMinutes: 4,
    title: 'Beware of Phishing, Malicious APK Traps, and Social Engineering',
    summary:
      'Recognize digital scams impersonating official agencies, look-alike URLs, and psychological manipulation based on advisories from BSSN and Kemkomdigi.',
    imageSrc: '/src/assets/images/artikel_phishing_keamanan_1795898810952.jpg',
    imageAlt:
      'Minimalist illustration of a smartphone with a padlock shield blocking a phishing hook and suspicious envelope',
    paragraphs: [
      'Indonesia’s National Cyber and Crypto Agency (BSSN) notes that phishing remains one of the most frequent cyberattacks targeting individuals and institutions. In a phishing attack, perpetrators impersonate trusted parties—such as campus admins, banks, delivery couriers, or government offices—to steal passwords, PINs, card details, or OTP codes.',
      'Beyond fake emails and look-alike domains (typosquatting), phishing scams in Indonesia heavily exploit malicious Android .apk files sent over messaging apps. Disguised as "Wedding Invitations", "Delivery Receipts", or "Traffic Tickets", installing these files lets malware intercept SMS messages including banking OTP codes.',
      'Phishing attacks almost always pair with social engineering—psychological manipulation designed to trigger panic, fear of account suspension, or excitement over sudden prizes so victims act hastily without verifying.',
      'The golden rule in the Digital Safety Module is never to share passwords, PINs, or OTP codes with anyone—even someone claiming to be an official representative. If you receive a suspicious message, close it and contact the organization independently through its official channel.',
    ],
    checklistTitle: 'Defense Steps Against Phishing Attacks',
    checklist: [
      'Inspect website URLs letter by letter before typing your email or password.',
      'Never download or install .apk files sent by unknown contacts.',
      'Keep passwords, PINs, and OTP codes strictly private—official staff never ask for them.',
      'Stay calm when facing urgent threats or sudden prize claims, then verify via official channels.',
    ],
    sources: [
      {
        title: 'Cybersecurity Advisories & Anti-Phishing Education',
        publisher: 'National Cyber and Crypto Agency (BSSN)',
        url: 'https://www.bssn.go.id',
      },
      {
        title: 'Digital Safety Module (Modul Aman Bermedia Digital)',
        publisher: 'Ministry of Communication and Digital Affairs & Siberkreasi',
        url: 'https://literasidigital.id/buku/modul-aman-bermedia-digital',
      },
    ],
  },
  {
    id: 'artikel-jejak-privasi',
    category: 'Privacy & Data Law',
    readMinutes: 5,
    title: 'Protecting Personal Data & Digital Footprints Under Law No. 27 of 2022 (UU PDP)',
    summary:
      'Understand the difference between general and specific personal data protected by Indonesia’s Personal Data Protection Law and how to safeguard your digital footprint.',
    imageSrc: '/src/assets/images/artikel_jejak_privasi_1795898812030.jpg',
    imageAlt:
      'Minimalist illustration of a digital footprint inside a blue shield alongside a locked profile card',
    paragraphs: [
      'Every time we upload a photo, post a comment, fill out an online form, or grant app location access, we leave behind a digital footprint. Digital footprints fall into two types: active footprints we intentionally share (such as social posts) and passive footprints automatically recorded by systems (such as IP addresses, cookies, and search logs).',
      'In Indonesia, personal data protection now has strong legal standing under Law No. 27 of 2022 on Personal Data Protection (UU PDP), enacted on October 17, 2022. UU PDP distinguishes general personal data (full name, gender, nationality) from specific personal data (health records, biometric data, genetic data, criminal records, and personal financial data).',
      'UU PDP guarantees data subject rights, including the right to know how your data is processed, correct inaccurate records, withdraw consent, and request deletion of personal data. Unlawfully collecting or disclosing another person’s personal data carries administrative and even criminal penalties.',
      'Even with legal safeguards, oversharing remains a major vulnerability. Never publish photos of national ID cards (KTP), student IDs (KTM), flight boarding passes, home addresses, or real-time location schedules on public profiles, as they can be exploited for identity theft and fraud.',
    ],
    checklistTitle: 'Student Privacy & Digital Footprint Audit',
    checklist: [
      'Never post photos of national IDs, student IDs, bank account numbers, or boarding passes publicly.',
      'Know your data rights under UU PDP before granting broad app permissions.',
      'Review social media visibility and tighten phone camera, microphone, and location permissions.',
      'Search your own name periodically to ensure your public digital footprint remains professional.',
    ],
    sources: [
      {
        title: 'Law No. 27 of 2022 on Personal Data Protection (UU PDP)',
        publisher: 'Republic of Indonesia Legislation Database (Peraturan.go.id)',
        url: 'https://peraturan.go.id/id/uu-no-27-tahun-2022',
      },
      {
        title: 'Cyber Data Protection & Privacy Guidelines',
        publisher: 'National Cyber and Crypto Agency (BSSN)',
        url: 'https://www.bssn.go.id',
      },
    ],
  },
  {
    id: 'artikel-cyberbullying-kampus',
    category: 'Anti-Bullying',
    readMinutes: 4,
    title: 'Preventing Cyberbullying, Doxing, and Online Harassment on Campus',
    summary:
      'Learn forms of cyberbullying, the dangers of doxing, and response guides for both targets and bystanders based on UNICEF Indonesia and SAFEnet.',
    imageSrc: '/src/assets/images/artikel_cyberbullying_kampus_1795898812266.jpg',
    imageAlt:
      'Minimalist illustration of a friendly speech bubble with a blue heart protected by a shield deflecting harsh messages',
    paragraphs: [
      'According to UNICEF Indonesia, cyberbullying is repeated bullying carried out through digital technologies—across social media, messaging apps, gaming platforms, or mobile phones—intended to scare, anger, or humiliate the targeted person.',
      'Forms of digital harm commonly encountered among students include body-shaming comments, spreading rumors via anonymous accounts, social exclusion in academic group chats, and doxing—publishing someone’s private details (such as phone numbers or home addresses) without consent to intimidate them.',
      'Digital rights defender SAFEnet also highlights rising cases of Online Gender-Based Violence (KBGO), including threats to leak non-consensual intimate content. Its psychological impact is severe because online attacks stay accessible 24 hours a day and spread rapidly when bystanders reshare them.',
      'Breaking the cycle of harassment requires collective courage: do not retaliate with insults, preserve all evidence via screenshots showing account URLs and timestamps, use platform block and report tools, and support targets in seeking campus counseling or official advocacy services.',
    ],
    checklistTitle: 'Right Actions Against Cyberbullying & Doxing',
    checklist: [
      'Save screenshots showing the perpetrator’s profile URL and timestamps as documented evidence.',
      'Avoid trading insults; immediately block, restrict comments, and report the offending account.',
      'Refuse to laugh at, comment on, or forward posts that humiliate another person.',
      'Stand by affected peers and reach out to campus counselors or support organizations like SAFEnet.',
    ],
    sources: [
      {
        title: 'Cyberbullying: What Is It and How to Stop It?',
        publisher: 'UNICEF Indonesia',
        url: 'https://www.unicef.org/indonesia/id/child-protection/apa-itu-cyberbullying',
      },
      {
        title: 'Digital Rights, Anti-Doxing, and Online Harassment Guides',
        publisher: 'SAFEnet (Southeast Asia Freedom of Expression Network)',
        url: 'https://safenet.or.id',
      },
    ],
  },
  {
    id: 'artikel-deepfake-ai',
    category: 'AI & Media Manipulation',
    readMinutes: 4,
    title: 'Spotting Deepfakes & AI-Generated Audio-Visual Manipulation',
    summary:
      'AI can now imitate the faces and voices of public figures and relatives alike. Learn the telltale signs of deepfakes and how to verify them.',
    imageSrc: '/src/assets/images/artikel_deepfake_ai_1795900861627.jpg',
    imageAlt:
      'Minimalist illustration of a smartphone screen displaying a synthetic face mask and audio waveform inspected under a magnifying glass',
    paragraphs: [
      'Deepfakes are fabricated videos, photos, or audio recordings created with Artificial Intelligence (deep learning) so they look and sound highly convincing—as if a real person actually spoke or performed those actions.',
      'The CekFakta coalition and BSSN warn that deepfakes are increasingly exploited for financial scams and disinformation. Examples include fake videos of public figures appearing to endorse illegal investments or online gambling, as well as AI voice-cloning scams impersonating family members asking for urgent money transfers.',
      'Although AI keeps improving, deepfakes often leave subtle artifacts when inspected calmly: lip movements slightly out of sync with speech, stiff or infrequent blinking, blurred borders around the face and hairline when the head turns, and flat vocal intonation lacking natural breathing pauses.',
      'To guard against AI-driven scams, always perform cross-channel verification. For shocking clips of public figures, check their verified accounts or official press releases. If you receive an urgent call sounding like a relative requesting money, hang up and call back on their known number or ask a personal question only the two of you know.',
    ],
    checklistTitle: 'Visual-Audio Clues & Ways to Verify Deepfakes',
    checklist: [
      'Observe lip synchronization, blinking patterns, cheek lighting, and face edges during movement.',
      'Listen for overly flat intonation, repetitive cadence, or missing natural breathing pauses.',
      'Verify claims in public-figure clips through official channels or fact-checkers like CekFakta.com.',
      'If a caller sounding like a relative asks for urgent money, hang up and confirm via a callback or secret question.',
    ],
    sources: [
      {
        title: 'Modern Social Engineering & Cyber Manipulation Advisories',
        publisher: 'National Cyber and Crypto Agency (BSSN)',
        url: 'https://www.bssn.go.id',
      },
      {
        title: 'AI Manipulation & Deepfake Fact-Checks',
        publisher: 'CekFakta.com',
        url: 'https://cekfakta.com',
      },
      {
        title: 'Archive of Clarified AI-Manipulated Videos & Audio',
        publisher: 'TurnBackHoax.id (MAFINDO)',
        url: 'https://turnbackhoax.id',
      },
    ],
  },
  {
    id: 'artikel-password-2fa',
    category: 'Account Security',
    readMinutes: 4,
    title: 'Strong Password Hygiene & Why Two-Factor Authentication (2FA) Matters',
    summary:
      'Reusing one password across multiple platforms leaves every account exposed. Master passphrases and dual-layer 2FA protection.',
    imageSrc: '/src/assets/images/artikel_password_2fa_1795900862213.jpg',
    imageAlt:
      'Minimalist illustration of a digital padlock connected to a smartphone showing a shield and two-factor authentication key',
    paragraphs: [
      'Many student account takeovers begin with predictable passwords—such as birth dates, student IDs, or "123456"—combined with reusing the same password across sites. When one platform suffers a data breach, attackers automatically test those leaked email-password pairs on other services (credential stuffing).',
      'BSSN and the Digital Safety Module recommend long, unique passwords for each account combining uppercase letters, lowercase letters, numbers, and symbols. An approach that is both stronger and easier to remember is a passphrase: 3–4 unrelated words combined with numbers and symbols, totaling at least 12 characters.',
      'Even a strong password alone is no longer enough. Users are strongly advised to enable Two-Factor Authentication (2FA). With 2FA active, logging in requires a second proof of identity beyond the password—such as a 6-digit code refreshing every 30 seconds inside an authenticator app.',
      'Whenever available, authenticator apps (like Google Authenticator or Microsoft Authenticator) are significantly safer than SMS OTP codes because they resist SIM-swap hijacking and SMS-stealing malware. Remember to store backup recovery codes safely in case your phone is lost.',
    ],
    checklistTitle: 'Gold Standard for Digital Account Security',
    checklist: [
      'Use a password or passphrase of at least 12 characters mixing uppercase, lowercase, numbers, and symbols.',
      'Use separate passwords for primary email, campus portals, social media, and banking services.',
      'Enable authenticator-app 2FA across all critical accounts.',
      'Store backup codes securely and consider using a trusted password manager.',
    ],
    sources: [
      {
        title: 'Password Hygiene & Electronic System Authentication Guide',
        publisher: 'National Cyber and Crypto Agency (BSSN)',
        url: 'https://www.bssn.go.id',
      },
      {
        title: 'Digital Safety Module — Account Security & 2FA',
        publisher: 'Ministry of Communication and Digital Affairs & Siberkreasi',
        url: 'https://literasidigital.id/buku/modul-aman-bermedia-digital',
      },
    ],
  },
  {
    id: 'artikel-misinformasi-clickbait',
    category: 'Information Literacy',
    readMinutes: 4,
    title: 'Distinguishing Misinformation, Disinformation, Malinformation, and Clickbait Traps',
    summary:
      'Not all misleading information is created with the same intent. Learn UNESCO’s 3 categories of information disorder and how to recognize clickbait.',
    imageSrc: '/src/assets/images/artikel_misinformasi_clickbait_1795900862603.jpg',
    imageAlt:
      'Minimalist illustration of a sensational news card with exclamation marks compared against a verified document under a magnifying glass',
    paragraphs: [
      'In UNESCO’s media literacy handbook, information disorder is divided into three main categories based on factual accuracy and intent to cause harm: Misinformation, Disinformation, and Malinformation.',
      'Misinformation is false information shared without malicious intent because the sender genuinely believes it is true—for example, forwarding an outdated exam schedule. By contrast, Disinformation is false information deliberately fabricated and spread to deceive, stir hatred, or gain unfair advantage.',
      'Meanwhile, Malinformation is based on real facts but intentionally leaked or shared out of context without permission to harm someone’s reputation—such as maliciously exposing private personal records or past photos.',
      'Alongside these three categories, internet users routinely encounter clickbait—sensational, exaggerated, or cliffhanger headlines ("Number 4 Will Shock You!") crafted solely to drive ad clicks. Reading articles thoroughly and relying on credible newsrooms keeps us free from clickbait and information disorder.',
    ],
    checklistTitle: 'Quick Summary of Information Disorder Types',
    checklist: [
      'Misinformation: False content shared without harmful intent (due to error or skipping verification).',
      'Disinformation: Fabricated content deliberately created and spread to mislead the public.',
      'Malinformation: Genuine facts weaponized or leaked intentionally to harm someone.',
      'Stay alert to clickbait titles packed with all-caps urgency and curiosity traps.',
    ],
    sources: [
      {
        title: 'Journalism, Fake News & Disinformation: Handbook for Journalism Education',
        publisher: 'UNESCO',
        url: 'https://www.unesco.org',
      },
      {
        title: 'Misinformation, Disinformation & Indonesian Fact-Checking Classifications',
        publisher: 'CekFakta.com',
        url: 'https://cekfakta.com',
      },
      {
        title: 'Public Anti-Disinformation Education',
        publisher: 'Indonesian Anti-Slander Society (MAFINDO)',
        url: 'https://www.mafindo.or.id',
      },
    ],
  },
  {
    id: 'artikel-hak-cipta-sitasi',
    category: 'Academic Ethics & Copyright',
    readMinutes: 5,
    title: 'Academic Citation Ethics, Digital Copyright, and Preventing Student Plagiarism',
    summary:
      'Respecting others’ work online reflects student integrity. Understand Copyright Law No. 28 of 2014 and plagiarism-free citation standards.',
    imageSrc: '/src/assets/images/artikel_hak_cipta_sitasi_1795900865184.jpg',
    imageAlt:
      'Minimalist illustration of an open academic book with quotation marks, a fountain pen, and a copyright shield',
    paragraphs: [
      'Because copying and pasting text, images, source code, or papers from the internet takes seconds, some students forget that nearly all digital creations are legally protected. In Indonesia, intellectual property protection for scientific, artistic, literary works, and computer programs is governed by Law No. 28 of 2014 on Copyright.',
      'Under Copyright Law administered by the Directorate General of Intellectual Property (DJKI), copyright arises automatically the moment a work is expressed in tangible form. It includes two pillars: Moral Rights (the creator’s permanent right to attribution and integrity of their work) and Economic Rights (the right to derive economic benefit from the work).',
      'In higher education, using someone else’s writing, ideas, or data without crediting the source constitutes plagiarism—strictly prohibited under Ministerial Regulation No. 17 of 2010 on Plagiarism Prevention in Higher Education. Merely swapping a few synonyms without citing the original source still violates academic integrity.',
      'The safe and ethical way to prepare papers, software projects, or digital content is to paraphrase genuinely in your own words with full citations (such as APA or IEEE styles), and use open-licensed assets like Creative Commons (CC) while respecting attribution requirements.',
    ],
    checklistTitle: 'Academic Integrity & Digital Copyright Practices',
    checklist: [
      'Always include accurate in-text citations and full references when quoting ideas, data, or visuals.',
      'Paraphrase thoroughly in your own words rather than copy-pasting or swapping synonyms.',
      'Understand Moral Rights (creator attribution) and Economic Rights under Law No. 28 of 2014.',
      'Follow license terms (such as Creative Commons or MIT) when reusing photos, icons, or open-source code.',
    ],
    sources: [
      {
        title: 'Law No. 28 of 2014 on Copyright (UU Hak Cipta)',
        publisher: 'Republic of Indonesia Legislation Database (Peraturan.go.id)',
        url: 'https://peraturan.go.id/id/uu-no-28-tahun-2014',
      },
      {
        title: 'Official Portal of the Directorate General of Intellectual Property (Copyright)',
        publisher: 'DJKI Ministry of Law & Human Rights RI',
        url: 'https://www.dgip.go.id',
      },
      {
        title: 'Digital Ethics Module — Copyright & Anti-Plagiarism',
        publisher: 'Ministry of Communication and Digital Affairs & Siberkreasi',
        url: 'https://literasidigital.id',
      },
    ],
  },
];
