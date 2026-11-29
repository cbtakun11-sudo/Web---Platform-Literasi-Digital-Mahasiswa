import type { GlossaryTerm } from '../../types/literacy';

export const GLOSSARY_TERMS_EN: GlossaryTerm[] = [
  {
    id: 'istilah-phishing',
    category: 'Cybersecurity',
    readMinutes: 4,
    term: 'Phishing',
    definition:
      'A cyber scam in which attackers impersonate trusted organizations (banks, universities, couriers, or government agencies) to steal sensitive data such as passwords, PINs, card numbers, and OTP codes.',
    overview: [
      'According to Indonesia’s National Cyber and Crypto Agency (BSSN) and CISA (Cybersecurity and Infrastructure Security Agency), phishing remains the most common entry point for cyberattacks because it exploits human hesitation rather than purely software flaws.',
      'Phishing perpetrators typically create artificial panic ("your account will be locked in 2 hours") or enticing bait ("free student data grant", "lucky prize") so victims click look-alike links or install malicious files without verifying the sender.',
    ],
    variantsTitle: 'Common Types of Phishing Attacks',
    variants: [
      {
        name: 'Mass Email Phishing',
        description:
          'Bulk fake emails displaying official bank, cloud, or campus logos leading to look-alike domains (typosquatting) designed to harvest credentials.',
      },
      {
        name: 'Spear Phishing (Targeted)',
        description:
          'Customized messages targeting a specific person or organization using their real name, role, or academic details to look genuinely credible.',
      },
      {
        name: 'Smishing (SMS & WhatsApp Phishing)',
        description:
          'Text-message phishing sent via SMS or WhatsApp claiming a delayed parcel, bank fee change, or sudden reward with a malicious link.',
      },
      {
        name: 'Vishing (Voice Phishing)',
        description:
          'Phone-call scams where callers impersonate bank officers, telecom staff, or campus admins to pressure victims into reading OTP codes aloud.',
      },
      {
        name: 'Malicious .APK File Phishing',
        description:
          'A widespread scam in Indonesia sending Android .apk files disguised as "Wedding Invitations", "Traffic Tickets", or "Parcel Receipts" that intercept SMS OTP codes.',
      },
      {
        name: 'Whaling & Clone Phishing',
        description:
          'Whaling targets senior executives, while Clone Phishing copies a legitimate email the victim previously received and swaps its link or attachment with malware.',
      },
    ],
    sampleExample:
      'Someone sends a look-alike campus login link or a malicious "Official_Invitation.apk" file on WhatsApp to steal email passwords and intercept SMS OTP codes.',
    realCasesTitle: 'Real-World Phishing Examples',
    realCases: [
      'Malicious .apk files disguised as "Digital Wedding Invitations" or "Courier Delivery Photos" circulated via WhatsApp—repeatedly flagged by BSSN for draining bank accounts via stolen SMS OTPs.',
      'Broadcast messages linking to fake "Interbank Transfer Fee Update" pages tricking customers into typing ATM card numbers, PINs, and OTP codes.',
      'Spoofed campus IT emails threatening to delete a student’s academic account within 24 hours unless they sign in via a look-alike URL.',
    ],
    preventionTips: [
      'Inspect the exact domain URL carefully before typing your email, password, or banking details.',
      'Never download or install .apk files sent through messaging apps by unknown contacts.',
      'Keep passwords, PINs, and OTP codes strictly secret—legitimate banks and campus offices never ask for them.',
      'Enable authenticator-app Two-Factor Authentication (2FA) so accounts stay protected even if a password leaks.',
    ],
    sources: [
      {
        title: 'Cybersecurity Advisories & Anti-Phishing Education',
        publisher: 'National Cyber and Crypto Agency (BSSN)',
        url: 'https://www.bssn.go.id',
      },
      {
        title: 'Phishing Guidance: Stopping the Attack Cycle at Phase One',
        publisher: 'CISA (Cybersecurity and Infrastructure Security Agency)',
        url: 'https://www.cisa.gov/secure-our-world/recognize-and-report-phishing',
      },
      {
        title: 'Digital Safety Module (Modul Aman Bermedia Digital)',
        publisher: 'Ministry of Communication and Digital Affairs & Siberkreasi',
        url: 'https://literasidigital.id/buku/modul-aman-bermedia-digital',
      },
    ],
  },
  {
    id: 'istilah-doxing',
    category: 'Privacy & Digital Rights',
    readMinutes: 4,
    term: 'Doxing',
    definition:
      'Searching for, compiling, and publicly releasing someone’s private personal information without consent to intimidate, humiliate, or endanger them.',
    overview: [
      'The term doxing originates from "dropping docs". On modern social media, perpetrators often stitch together scattered public clues (OSINT)—such as old photos, location tags, or leaked databases—to expose a target’s real-world identity.',
      'In Indonesia, unlawfully disclosing another person’s personal data violates Law No. 27 of 2022 on Personal Data Protection (UU PDP) and can trigger physical safety risks as well as severe psychological distress.',
    ],
    variantsTitle: 'Common Forms of Doxing',
    variants: [
      {
        name: 'Deanonymization',
        description:
          'Exposing the real name, university, or workplace of an anonymous account owner without consent during an online dispute.',
      },
      {
        name: 'Targeting (Leaking Contact & Address)',
        description:
          'Publishing private phone numbers, home addresses, license plates, or real-time locations so online mobs can harass the victim directly.',
      },
      {
        name: 'Delegitimization (Leaking Sensitive Records)',
        description:
          'Releasing private histories, financial records, ID card photos, or private chats to sabotage a target’s academic or professional reputation.',
      },
    ],
    sampleExample:
      'During a social media argument, an account posts another student’s private phone number, home address, and student ID photo without permission.',
    realCasesTitle: 'Real-World Doxing Cases',
    realCases: [
      'Public leaks of national ID photos, phone numbers, and home addresses on social platforms after viral disagreements, resulting in waves of harassment calls from strangers.',
      'Illegal online lending apps scraping contact lists and broadcasting borrowers’ ID photos and personal details to friends or classmates as intimidation.',
      'SAFEnet reports documenting coordinated leaks of journalists’ and young activists’ family addresses following public criticism or reporting.',
    ],
    preventionTips: [
      'Never post photos of national IDs, student IDs, private phone numbers, home addresses, or boarding passes on public accounts.',
      'Use separate passwords and distinct usernames between public forums and sensitive accounts.',
      'Refuse to amplify or reshare threads and screenshots that leak anyone’s personal details.',
      'If targeted by doxing, save URLs and screenshots immediately, report to the platform, and contact SAFEnet or authorities.',
    ],
    sources: [
      {
        title: 'Digital Rights & Anti-Doxing Guides in Indonesia',
        publisher: 'SAFEnet (Southeast Asia Freedom of Expression Network)',
        url: 'https://safenet.or.id',
      },
      {
        title: 'Law No. 27 of 2022 on Personal Data Protection (UU PDP)',
        publisher: 'Republic of Indonesia Legislation Database (Peraturan.go.id)',
        url: 'https://peraturan.go.id/id/uu-no-27-tahun-2022',
      },
    ],
  },
  {
    id: 'istilah-echo-chamber',
    category: 'Algorithms & Social Media',
    readMinutes: 4,
    term: 'Echo Chamber',
    definition:
      'A closed information environment—on social media or group chats—where matching opinions are repeated continuously so opposing viewpoints or corrective facts are rarely heard.',
    overview: [
      'An echo chamber forms when users follow only accounts, communities, or outlets that mirror their existing views. When the exact same claim bounces back from everyone around you, it begins to feel like unquestionable fact.',
      'This dynamic is reinforced by algorithmic curation (filter bubbles) and confirmation bias, making it harder to accept factual corrections and easier to fall for hoaxes that flatter group beliefs.',
    ],
    variantsTitle: 'Mechanisms That Build an Echo Chamber',
    variants: [
      {
        name: 'Algorithmic Filter Bubble',
        description:
          'Recommendation engines (TikTok, Instagram, YouTube) continually serve matching content based on watch history, clicks, and likes.',
      },
      {
        name: 'Confirmation Bias',
        description:
          'The psychological tendency to seek and immediately trust claims confirming existing beliefs while dismissing counter-evidence.',
      },
      {
        name: 'Closed-Group Polarization',
        description:
          'Homogeneous chat groups (WhatsApp/Telegram) repeatedly circulating one-sided narratives where no member challenges or fact-checks claims.',
      },
    ],
    sampleExample:
      'By liking and sharing posts from only one perspective, a social feed displays exclusively matching opinions so alternative facts rarely appear.',
    realCasesTitle: 'Real-World Echo Chamber Examples',
    realCases: [
      'Ahead of elections or policy debates, social media feeds often show clips praising only one side and attacking the other because past interactions trained the algorithm.',
      'Alternative-health chat groups repeating "instant miracle cure" claims while rejecting official medical clarifications from doctors or health ministries.',
      'Campus debates online where dissenting comments face pile-ons, driving away calm, evidence-based discussion.',
    ],
    preventionTips: [
      'Follow multiple reputable mainstream outlets and fact-checkers like CekFakta.com to keep your perspective balanced.',
      'Guard against confirmation bias: verify sources and data even when a story fits your opinion.',
      'Use lateral reading in a new browser tab before drawing conclusions on viral controversies.',
      'Periodically clear search history or browse privately when researching sensitive topics.',
    ],
    sources: [
      {
        title: 'Media and Information Literacy (MIL) Resources',
        publisher: 'UNESCO',
        url: 'https://www.unesco.org',
      },
      {
        title: 'Information Literacy & Social Media Bias Education',
        publisher: 'CekFakta.com',
        url: 'https://cekfakta.com',
      },
    ],
  },
  {
    id: 'istilah-clickbait',
    category: 'Media Literacy',
    readMinutes: 3,
    term: 'Clickbait',
    definition:
      'Sensational, exaggerated, or cliffhanger headlines, thumbnails, or teasers crafted solely to bait clicks for ad traffic even when the actual content falls short.',
    overview: [
      'Clickbait exploits the "curiosity gap"—deliberately withholding the key takeaway right before the punchline so readers feel compelled to click.',
      'Even when a clickbait post is not completely fabricated, misleading headlines cause real harm because many users read only the headline and reshare it immediately, fueling widespread confusion.',
    ],
    variantsTitle: 'Common Clickbait Patterns',
    variants: [
      {
        name: 'Curiosity Gap (Cliffhanger Titles)',
        description:
          'Hiding the core fact behind hooks like "Number 4 Will Shock You!" or "Here Is the Real Reason..." to force page visits.',
      },
      {
        name: 'Sensationalism & All-Caps Urgency',
        description:
          'Using hyperbolic words ("SHOCKING!", "BREAKING!", "READ BEFORE DELETED!") to spark panic or anger over routine news.',
      },
      {
        name: 'Manipulative Thumbnails',
        description:
          'Editing shocked faces, red arrows, or unrelated collages onto thumbnails so a video looks far more dramatic than reality.',
      },
    ],
    sampleExample:
      'A link reads "Students Must Know! Class Rules Change Tomorrow!" when the page is merely a routine holiday notice or product ad.',
    realCasesTitle: 'Real-World Clickbait Traps',
    realCases: [
      'Articles titled "OFFICIAL! Regions Receiving Cash Grants This Month" split across five ad-heavy pages before revealing strict eligibility limits.',
      'Short clips captioned "Sad News About a Famous Celebrity Today" that turn out to discuss a fictional TV character or years-old news.',
      'Scam sites pairing "High-Paying Jobs No Experience Needed" clickbait titles with phishing forms collecting personal data.',
    ],
    preventionTips: [
      'Always read the complete body of an article before forming conclusions or commenting.',
      'Be wary of excessive exclamation marks, all-caps titles, and deliberate cliffhangers.',
      'Rely on verified newsrooms that write informative headlines under journalistic ethics codes.',
      'Never share links when you have only read the headline.',
    ],
    sources: [
      {
        title: 'Journalism, Fake News & Disinformation Handbook',
        publisher: 'UNESCO',
        url: 'https://www.unesco.org',
      },
      {
        title: 'Indonesian Anti-Slander Society — Headline Literacy & Fact-Checking',
        publisher: 'MAFINDO',
        url: 'https://www.mafindo.or.id',
      },
    ],
  },
  {
    id: 'istilah-deepfake',
    category: 'AI & Media Manipulation',
    readMinutes: 4,
    term: 'Deepfake',
    definition:
      'Fabricated video, image, or audio recordings engineered with deep-learning AI so convincingly that a real person appears to say or do something they never did.',
    overview: [
      'The word deepfake combines "deep learning" and "fake". Using modern generative AI, attackers need only a few photos or seconds of audio to synthesize realistic faces or voices that fool viewers at first glance.',
      'BSSN, CekFakta, and TurnBackHoax.id report rising misuse of deepfakes in financial scams, public-figure impersonations, and AI voice-cloning phone fraud.',
    ],
    variantsTitle: 'Types of Deepfake Manipulation',
    variants: [
      {
        name: 'Face-Swap Video',
        description:
          'Mapping a public figure’s or victim’s face onto another person’s body so they appear to perform staged actions.',
      },
      {
        name: 'Lip-Sync Manipulation',
        description:
          'Altering a speaker’s mouth movements in real interview footage to match fabricated audio—such as endorsing illegal investments.',
      },
      {
        name: 'AI Voice Cloning',
        description:
          'Replicating a relative’s or colleague’s voice from short audio clips to run urgent phone-call money scams.',
      },
    ],
    sampleExample:
      'A short clip showing a public figure seemingly promoting a get-rich-quick investment link, where lip movement is out of sync and audio is AI-generated.',
    realCasesTitle: 'Real-World Deepfake Incidents',
    realCases: [
      'Deepfake videos impersonating national officials and TV news anchors appearing to promote online gambling or fake grants (repeatedly debunked by TurnBackHoax.id).',
      'AI voice-cloning phone scams imitating a family member claiming an emergency accident and demanding an immediate transfer to a new account.',
      'Non-consensual AI image manipulation targeting students as a form of online gender-based harassment.',
    ],
    preventionTips: [
      'Look closely for visual artifacts: unsynced lips, stiff blinking, uneven cheek lighting, and blurred edges when heads turn.',
      'Listen for overly flat vocal intonation lacking natural breathing pauses.',
      'Cross-check shocking public-figure clips via verified accounts or CekFakta.com.',
      'If a caller sounding like a relative demands urgent money, hang up and call their real number back or ask a secret family question.',
    ],
    sources: [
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
      {
        title: 'Modern Social Engineering & Cyber Manipulation Advisories',
        publisher: 'National Cyber and Crypto Agency (BSSN)',
        url: 'https://www.bssn.go.id',
      },
    ],
  },
  {
    id: 'istilah-cyberbullying',
    category: 'Anti-Bullying',
    readMinutes: 4,
    term: 'Cyberbullying',
    definition:
      'Repeated bullying carried out via digital devices, social media, messaging apps, or gaming platforms to frighten, anger, or humiliate a targeted person.',
    overview: [
      'UNICEF Indonesia highlights that cyberbullying differs from offline bullying because attacks persist 24 hours a day, perpetrators can hide behind anonymous accounts, and humiliating posts can be reshared rapidly.',
      'Its consequences include chronic stress, social anxiety, declining academic performance, and a hostile campus environment whenever bystanders stay silent or join in laughing.',
    ],
    variantsTitle: 'Common Forms of Cyberbullying',
    variants: [
      {
        name: 'Harassment & Flaming',
        description:
          'Sending repeated insults, body-shaming comments, or threatening messages in public comment sections or direct messages.',
      },
      {
        name: 'Denigration & Anonymous Rumors',
        description:
          'Spreading fabricated gossip, twisted screenshots, or demeaning memes through anonymous confession accounts.',
      },
      {
        name: 'Online Exclusion',
        description:
          'Intentionally removing or isolating a student from academic or organization chat groups to undermine their confidence.',
      },
      {
        name: 'Impersonation & Outing',
        description:
          'Creating fake accounts with a target’s photos to embarrass them, or exposing private secrets to public groups.',
      },
    ],
    sampleExample:
      'An anonymous account repeatedly sends body-shaming comments or circulates humiliating memes mocking a student in a cohort group chat.',
    realCasesTitle: 'Real-World Campus Cyberbullying Cases',
    realCases: [
      'Anonymous campus confession accounts posting candid photos of students paired with body-shaming remarks that trigger dogpiling.',
      'Coordinated comment attacks on a student’s social post after a clip was edited out of context, forcing them to deactivate their accounts.',
      'Persistent mocking and exclusion inside coursework chat groups causing severe classroom anxiety.',
    ],
    preventionTips: [
      'Avoid retaliating with angry replies that prolong and escalate the conflict.',
      'Save complete evidence including screenshots, profile URLs, and timestamps.',
      'Use platform block, comment-restriction, and reporting tools promptly.',
      'Be an active ally: refuse to forward bullying content, support targets, and connect them with campus counselors or SAFEnet.',
    ],
    sources: [
      {
        title: 'Cyberbullying: What Is It and How to Stop It?',
        publisher: 'UNICEF Indonesia',
        url: 'https://www.unicef.org/indonesia/id/child-protection/apa-itu-cyberbullying',
      },
      {
        title: 'Digital Rights & Online Harassment Support Guides',
        publisher: 'SAFEnet (Southeast Asia Freedom of Expression Network)',
        url: 'https://safenet.or.id',
      },
    ],
  },
  {
    id: 'istilah-jejak-digital',
    category: 'Privacy & Reputation',
    readMinutes: 4,
    term: 'Digital Footprint',
    definition:
      'The trail of data, interactions, and activity left behind whenever someone uses the internet—both intentionally shared and automatically recorded by systems.',
    overview: [
      'Nearly everything left online can become permanent or extremely hard to erase because content can be copied, indexed by search engines, or screenshotted by others.',
      'For university students, curating a healthy digital footprint protects personal safety and builds a credible professional reputation when applying for scholarships, internships, or jobs.',
    ],
    variantsTitle: 'Two Main Categories of Digital Footprints',
    variants: [
      {
        name: 'Active Digital Footprint',
        description:
          'Information you intentionally share, including social media posts, photos, public comments, emails, reviews, and online form submissions.',
      },
      {
        name: 'Passive Digital Footprint',
        description:
          'Information collected automatically in the background—such as IP addresses, browser cookies, search logs, GPS locations, and watch-time analytics.',
      },
    ],
    sampleExample:
      'Harsh comments posted on a public forum years earlier still surface in search results when a student applies for an internship or job.',
    realCasesTitle: 'Real-World Impacts of Digital Footprints',
    realCases: [
      'Recruiters and scholarship committees routinely search applicants’ names online; unprofessional or offensive past posts can cost candidates offers.',
      'Real-time public location check-ins on social media have been exploited by burglars to tell when a home is unoccupied.',
      'Boarding pass photos shared on stories expose barcodes containing booking codes that strangers can use to view passenger data.',
    ],
    preventionTips: [
      'Pause before posting: ensure photos, statuses, and comments are appropriate for lecturers or future employers to see.',
      'Search your own name periodically and archive or delete outdated unprofessional posts.',
      'Review mobile app permissions (location, camera, microphone) and revoke unnecessary access.',
      'Build a positive digital footprint through academic articles, coding portfolios, and helpful content.',
    ],
    sources: [
      {
        title: 'Digital Safety Module — Digital Footprints & Privacy',
        publisher: 'Ministry of Communication and Digital Affairs & Siberkreasi',
        url: 'https://literasidigital.id/buku/modul-aman-bermedia-digital',
      },
      {
        title: 'Law No. 27 of 2022 on Personal Data Protection (UU PDP)',
        publisher: 'Republic of Indonesia Legislation Database (Peraturan.go.id)',
        url: 'https://peraturan.go.id/id/uu-no-27-tahun-2022',
      },
    ],
  },
  {
    id: 'istilah-2fa',
    category: 'Account Security',
    readMinutes: 4,
    term: '2FA (Two-Factor Authentication)',
    definition:
      'A dual-layer security check requiring two distinct proofs of identity to sign in—typically your password (something you know) plus a verification code from your device (something you have).',
    overview: [
      'Relying on passwords alone is no longer enough because third-party data breaches and phishing attacks frequently expose user passwords.',
      'With Two-Factor Authentication (2FA) enabled, an account remains locked even if someone steals your password, because attackers do not hold the second verification factor on your personal device.',
    ],
    variantsTitle: 'Types of 2FA Methods (From Basic to Strongest)',
    variants: [
      {
        name: 'SMS OTP Codes',
        description:
          'A 6-digit code texted to your phone number. Better than password-only login, yet still vulnerable to SIM-swap hijacking and SMS-stealing .apk malware.',
      },
      {
        name: 'Authenticator Apps (TOTP)',
        description:
          'Apps like Google Authenticator or Microsoft Authenticator generate local 6-digit codes every 30 seconds. Far safer than SMS and work even without cellular signal.',
      },
      {
        name: 'Trusted-Device Push Prompts',
        description:
          'Instant notifications sent to your registered phone letting you tap "Approve" or "Deny" whenever a login occurs.',
      },
      {
        name: 'Hardware Security Keys & Passkeys (FIDO2)',
        description:
          'The highest phishing-resistant tier using physical USB/NFC keys or device biometrics (fingerprint/Face ID) cryptographically bound to the legitimate domain.',
      },
    ],
    sampleExample:
      'When someone tries signing into a student email from a new device, access is blocked without the 6-digit code from the owner’s authenticator app.',
    realCasesTitle: 'Real-World Proof of Why 2FA Matters',
    realCases: [
      'Google and CISA security studies confirm that enabling 2FA blocks the vast majority of automated credential-stuffing account takeovers.',
      'Student WhatsApp and Instagram hijackings frequently succeed because Two-Step Verification PINs were never turned on.',
      'SIM-swap fraud—where attackers port a victim’s number onto a new SIM card—demonstrates why BSSN recommends authenticator apps over plain SMS OTPs.',
    ],
    preventionTips: [
      'Turn on 2FA for every critical account: primary email, campus portal, WhatsApp, social media, and banking.',
      'Prefer authenticator apps (Google/Microsoft Authenticator) or Passkeys over SMS OTP codes.',
      'Store offline backup recovery codes safely in case your phone is lost or damaged.',
      'Never approve unexpected 2FA login prompts if you did not initiate the sign-in.',
    ],
    sources: [
      {
        title: 'Require Phishing-Resistant MFA / Two-Factor Authentication',
        publisher: 'CISA (Cybersecurity and Infrastructure Security Agency)',
        url: 'https://www.cisa.gov/secure-our-world/turn-mfa',
      },
      {
        title: 'Account Protection & Cyber Authentication Guidelines',
        publisher: 'National Cyber and Crypto Agency (BSSN)',
        url: 'https://www.bssn.go.id',
      },
    ],
  },
  {
    id: 'istilah-misinformasi-disinformasi',
    category: 'Information Literacy',
    readMinutes: 4,
    term: 'Misinformation vs Disinformation',
    definition:
      'UNESCO’s classification of information disorder based on factual accuracy and intent: Misinformation is false content shared without intent to deceive, whereas Disinformation is deliberately fabricated to mislead.',
    overview: [
      'In UNESCO’s media literacy handbook ("Journalism, Fake News & Disinformation"), the catch-all phrase "fake news" is considered too vague. Researchers separate information disorder into three types so citizens can evaluate both accuracy and motive.',
      'Understanding this distinction helps students respond patiently to honest mistakes (misinformation) while staying alert to coordinated deception campaigns (disinformation) and malicious leaks of real facts (malinformation).',
    ],
    variantsTitle: 'UNESCO’s Three Categories of Information Disorder',
    variants: [
      {
        name: 'Misinformation (False, No Malicious Intent)',
        description:
          'Inaccurate claims shared by someone who genuinely believes them—such as forwarding an outdated exam schedule or old disaster clip without checking first.',
      },
      {
        name: 'Disinformation (False, Deliberately Misleading)',
        description:
          'Fabricated or manipulated falsehoods intentionally created and spread for financial fraud, political propaganda, or stirring hatred.',
      },
      {
        name: 'Malinformation (Real Facts, Used to Harm)',
        description:
          'Factually true information intentionally leaked without consent or stripped of context to damage someone’s reputation (such as doxing or hate campaigns).',
      },
    ],
    sampleExample:
      'Forwarding an outdated exam schedule without checking first is misinformation, while creating a fake scholarship notice to harvest student data is disinformation.',
    realCasesTitle: 'Real-World Examples of Information Disorder',
    realCases: [
      'Misinformation: Family chat members forwarding unproven emergency medical tips with good intentions to help, even though doctors have debunked them.',
      'Disinformation: Fake government aid or national scholarship websites built by scammers with forms designed to harvest ID numbers and bank accounts.',
      'Malinformation: Leaking private chat screenshots or medical records online without permission specifically to ruin someone’s standing.',
    ],
    preventionTips: [
      'Verify viral claims on CekFakta.com or TurnBackHoax.id before forwarding so you never spread misinformation by mistake.',
      'Inspect the motive behind provocative posts: are they luring clicks to shady links or inflaming anger?',
      'If you accidentally share inaccurate news, post a polite, transparent correction promptly.',
      'Refuse to share private details about others even if true (preventing malinformation).',
    ],
    sources: [
      {
        title: 'Journalism, Fake News & Disinformation: Handbook for Journalism Education',
        publisher: 'UNESCO',
        url: 'https://www.unesco.org',
      },
      {
        title: 'Indonesian Collaborative Fact-Checking & Hoax Classifications',
        publisher: 'CekFakta.com',
        url: 'https://cekfakta.com',
      },
      {
        title: 'Public Disinformation Fact-Check Archive',
        publisher: 'TurnBackHoax.id (MAFINDO)',
        url: 'https://turnbackhoax.id',
      },
    ],
  },
  {
    id: 'istilah-social-engineering',
    category: 'Cybersecurity',
    readMinutes: 4,
    term: 'Social Engineering',
    definition:
      'Psychological manipulation tactics used to deceive people into willingly revealing confidential information, transferring funds, or taking actions that compromise security.',
    overview: [
      'Rather than hacking software vulnerabilities, social engineering hacks human psychology—exploiting fear, urgency, empathy, deference to authority, or excitement over instant rewards.',
      'BSSN highlights that most bank fraud cases, WhatsApp account hijackings, and student credential thefts start with social engineering tactics designed to stop victims from thinking calmly.',
    ],
    variantsTitle: 'Core Social Engineering Techniques',
    variants: [
      {
        name: 'Pretexting (Fabricated Scenario)',
        description:
          'Building a believable backstory—such as posing as an academic officer, courier, or law-enforcement agent—to request sensitive data to "fix an urgent issue".',
      },
      {
        name: 'Baiting (Enticing Lure)',
        description:
          'Offering attractive lures like pirated software downloads, dropped USB drives on campus, or free shopping vouchers to trick victims into running malware.',
      },
      {
        name: 'Quid Pro Quo (Fake Assistance)',
        description:
          'Posing as IT support offering free Wi-Fi fixes or account recovery in exchange for temporary passwords or remote access.',
      },
      {
        name: 'Impersonation & Artificial Urgency',
        description:
          'Pretending to be a supervisor, lecturer, or relative in crisis while telling the victim not to tell anyone so they rush a money transfer.',
      },
    ],
    sampleExample:
      'A scammer calls a student posing as a panicked academic officer demanding an immediate OTP code so their course registration is not deleted.',
    realCasesTitle: 'Real-World Social Engineering Scenarios',
    realCases: [
      'Scammers hijacking one student’s WhatsApp account and messaging all contacts with an urgent plea ("borrow money briefly, my ATM is blocked") exploiting peer trust.',
      'Callers pretending to be "central bank officers" claiming fraudulent charges occurred and asking victims to read an OTP code to "cancel" the transaction—which actually drains the account.',
      'Free pirated design/coursework software websites (baiting) bundled with infostealer malware that silently extracts every saved browser password.',
    ],
    preventionTips: [
      'Spot emotional triggers: whenever a call or message pushes you to rush, treat that urgency as a red flag and pause.',
      'Verify across another channel—hang up and call the organization’s official number or ring your friend back directly.',
      'Never share passwords, PINs, or OTP codes with anyone under any pretext.',
      'Avoid downloading pirated software or plugging unknown USB drives into your laptop.',
    ],
    sources: [
      {
        title: 'Social Engineering Awareness & Cybersecurity Advisories',
        publisher: 'National Cyber and Crypto Agency (BSSN)',
        url: 'https://www.bssn.go.id',
      },
      {
        title: 'Avoiding Social Engineering and Phishing Attacks',
        publisher: 'CISA (Cybersecurity and Infrastructure Security Agency)',
        url: 'https://www.cisa.gov/news-events/news/avoiding-social-engineering-and-phishing-attacks',
      },
      {
        title: 'Official Indonesia Digital Literacy Portal',
        publisher: 'Ministry of Communication and Digital Affairs & Siberkreasi',
        url: 'https://literasidigital.id',
      },
    ],
  },
];
