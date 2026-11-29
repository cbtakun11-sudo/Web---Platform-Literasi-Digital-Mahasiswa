import type { QuizQuestion } from '../../types/literacy';
import { EXTRA_QUIZ_QUESTIONS_EN } from './kuisTambahanEn';
import { ETHICS_QUIZ_QUESTIONS_EN } from './kuisEtika';

/**
 * English mirror of all 90 digital literacy quiz questions.
 * Preserves exact IDs, source references, option IDs, and correctOptionId
 * so live language switching mid-quiz or on results works seamlessly.
 */
const BASE_QUIZ_QUESTIONS_EN: QuizQuestion[] = [
  // ARTICLE 01
  {
    id: 'q-art01-1',
    type: 'multiple-choice',
    sourceKind: 'artikel',
    sourceId: 'artikel-pesan-berantai',
    sourceLabel: 'Article 01 · 4 Pillars & Anti-Hoax',
    topic: '4 Pillars of Digital Literacy',
    question:
      'In the Kemkomdigi and Siberkreasi curriculum, what do the 4 pillars of digital literacy (known as CABE) stand for?',
    options: [
      { id: 'a', label: 'Digital Skills, Digital Safety, Digital Culture, and Digital Ethics' },
      { id: 'b', label: 'Fast, Active, Free, and Efficient digital browsing' },
      { id: 'c', label: 'Smart, Accessible, Business, and Digital Economy' },
      { id: 'd', label: 'Careful, Accurate, Bold, and Expressive online posting' },
    ],
    correctOptionId: 'a',
    explanation:
      'Indonesia’s four national digital literacy pillars (CABE) consist of Digital Skills (Cakap), Digital Safety (Aman), Digital Culture (Budaya), and Digital Ethics (Etis).',
  },
  {
    id: 'q-art01-2',
    type: 'multiple-choice',
    sourceKind: 'artikel',
    sourceId: 'artikel-pesan-berantai',
    sourceLabel: 'Article 01 · 4 Pillars & Anti-Hoax',
    topic: 'Chain-Message Hoaxes',
    question:
      'A WhatsApp message in a class group reads: "VERIFIED INSIDER INFO! Forward to 10 groups before it gets deleted!" with no date or official source. What is the best action?',
    options: [
      {
        id: 'a',
        label:
          'Hold off on forwarding and verify the claim first via official channels or TurnBackHoax.id',
      },
      {
        id: 'b',
        label:
          'Forward it immediately to other cohort groups with a note saying "not sure if true"',
      },
      {
        id: 'c',
        label: 'Assume it is accurate because it says "VERIFIED INSIDER INFO"',
      },
      {
        id: 'd',
        label: 'Click every link inside the message to see what happens',
      },
    ],
    correctOptionId: 'a',
    explanation:
      'Urgent demands to forward immediately without dates or verifiable sources are classic hallmarks of chain-message hoaxes. Pausing and checking TurnBackHoax.id or official channels breaks the hoax chain.',
  },
  {
    id: 'q-art01-3',
    type: 'true-false',
    sourceKind: 'artikel',
    sourceId: 'artikel-pesan-berantai',
    sourceLabel: 'Article 01 · 4 Pillars & Anti-Hoax',
    topic: 'Chain Messages',
    question:
      'True or False: A chain message that has been forwarded many times by classmates in campus groups is guaranteed to be verified and true.',
    options: [
      { id: 'benar', label: 'True' },
      { id: 'salah', label: 'False' },
    ],
    correctOptionId: 'salah',
    explanation:
      'False. Forward counts never prove accuracy. Hoaxes actually spread fastest in group chats because many people pass them along without checking first.',
  },

  // ARTICLE 02
  {
    id: 'q-art02-1',
    type: 'multiple-choice',
    sourceKind: 'artikel',
    sourceId: 'artikel-sumber-tanggal',
    sourceLabel: 'Article 02 · Fact-Checking & Verification',
    topic: 'Visual Verification',
    question:
      'You see a viral disaster photo claimed to have happened today, but something feels off. What is the most effective way to trace its origin and original publish date?',
    options: [
      {
        id: 'a',
        label: 'Use reverse image search tools such as Google Lens or Yandex Images',
      },
      {
        id: 'b',
        label: 'Check how many likes and comments the post has received',
      },
      {
        id: 'c',
        label: 'Zoom into the photo and immediately repost it on your story to ask friends',
      },
      {
        id: 'd',
        label: 'Trust it immediately as long as the image looks sharp and clear',
      },
    ],
    correctOptionId: 'a',
    explanation:
      'Reverse image search helps pinpoint when and where a photo first appeared online, allowing you to catch old images reused out of context (false context).',
  },
  {
    id: 'q-art02-2',
    type: 'multiple-choice',
    sourceKind: 'artikel',
    sourceId: 'artikel-sumber-tanggal',
    sourceLabel: 'Article 02 · Fact-Checking & Verification',
    topic: 'Lateral Reading',
    question:
      'In professional journalistic fact-checking, what does "lateral reading" mean?',
    options: [
      {
        id: 'a',
        label:
          'Opening new browser tabs to cross-check a claim across credible media outlets and fact-checking portals',
      },
      {
        id: 'b',
        label: 'Rotating your phone sideways (landscape) so the font looks larger',
      },
      {
        id: 'c',
        label: 'Reading only the headline and first paragraph on the exact same site',
      },
      {
        id: 'd',
        label: 'Reading user comments before reading the actual news article',
      },
    ],
    correctOptionId: 'a',
    explanation:
      'Lateral reading means stepping off the original page and opening new tabs to investigate the site’s credibility and compare the claim across at least two reputable outlets or CekFakta.com.',
  },
  {
    id: 'q-art02-3',
    type: 'true-false',
    sourceKind: 'artikel',
    sourceId: 'artikel-sumber-tanggal',
    sourceLabel: 'Article 02 · Fact-Checking & Verification',
    topic: 'Media Credibility',
    question:
      'True or False: Checking a website’s "Editorial Board" and "About Us" pages helps verify whether it is an accountable news organization.',
    options: [
      { id: 'benar', label: 'True' },
      { id: 'salah', label: 'False' },
    ],
    correctOptionId: 'benar',
    explanation:
      'True. Credible press outlets transparently list their office address, editorial leadership, and accountable contacts.',
  },

  // ARTICLE 03
  {
    id: 'q-art03-1',
    type: 'multiple-choice',
    sourceKind: 'artikel',
    sourceId: 'artikel-saring-sharing',
    sourceLabel: 'Article 03 · Algorithms & Social Media',
    topic: 'Filter Bubble',
    question:
      'What is the main cause of a "Filter Bubble" when students browse social media or search engines?',
    options: [
      {
        id: 'a',
        label:
          'Platform algorithms automatically curate content based on a user’s click history, searches, and interactions',
      },
      {
        id: 'b',
        label: 'Campus Wi-Fi blocks every national news portal',
      },
      {
        id: 'c',
        label: 'Users apply an anti-scratch screen protector to their phones',
      },
      {
        id: 'd',
        label: 'The social media app has not been updated to its latest version',
      },
    ],
    correctOptionId: 'a',
    explanation:
      'Filter bubbles occur because recommendation algorithms study your clicks, watch time, and likes, continuously serving similar content while narrowing exposure to other perspectives.',
  },
  {
    id: 'q-art03-2',
    type: 'multiple-choice',
    sourceKind: 'artikel',
    sourceId: 'artikel-saring-sharing',
    sourceLabel: 'Article 03 · Algorithms & Social Media',
    topic: 'Filter Before Sharing',
    question:
      'What are the three core questions in the "Filter Before Sharing" principle before pressing share?',
    options: [
      { id: 'a', label: 'Is it True, Useful, and Safe for recipients?' },
      { id: 'b', label: 'Is it Viral, Funny, and Heavily Commented?' },
      { id: 'c', label: 'Is it Short, Colorful, and Quick to Send?' },
      { id: 'd', label: 'Is it Free, Popular, and Likely to Gain Followers?' },
    ],
    correctOptionId: 'a',
    explanation:
      'Filter Before Sharing encourages checking three criteria before sharing: accuracy (True), value (Useful), and ensuring it neither violates privacy nor causes harm (Safe).',
  },
  {
    id: 'q-art03-3',
    type: 'true-false',
    sourceKind: 'artikel',
    sourceId: 'artikel-saring-sharing',
    sourceLabel: 'Article 03 · Algorithms & Social Media',
    topic: 'Confirmation Bias',
    question:
      'True or False: Even when a piece of news fits our personal opinion perfectly, we still need to verify its evidence because of confirmation bias.',
    options: [
      { id: 'benar', label: 'True' },
      { id: 'salah', label: 'False' },
    ],
    correctOptionId: 'benar',
    explanation:
      'True. Confirmation bias nudges us to accept claims that match what we already believe. Precisely when a claim feels "spot on", we should double-check the facts.',
  },

  // ARTICLE 04
  {
    id: 'q-art04-1',
    type: 'multiple-choice',
    sourceKind: 'artikel',
    sourceId: 'artikel-phishing-keamanan',
    sourceLabel: 'Article 04 · Cybersecurity',
    topic: 'Malicious APK Traps',
    question:
      'An unknown number sends a file named "Official_Invitation.apk" on WhatsApp urging you to open it. What is the biggest danger if you install that .apk file?',
    options: [
      {
        id: 'a',
        label:
          'Malware can intercept SMS messages including banking OTP codes and hijack your accounts',
      },
      {
        id: 'b',
        label: 'Your phone wallpaper automatically changes to an invitation picture',
      },
      {
        id: 'c',
        label: 'The file simply enlarges font sizes inside WhatsApp',
      },
      {
        id: 'd',
        label: 'It is completely safe as long as the filename includes "Official"',
      },
    ],
    correctOptionId: 'a',
    explanation:
      'BSSN and Kemkomdigi warn against fake .apk phishing traps (disguised as invitations or parcel receipts) carrying malware that steals SMS OTP codes to compromise financial and social accounts.',
  },
  {
    id: 'q-art04-2',
    type: 'multiple-choice',
    sourceKind: 'artikel',
    sourceId: 'artikel-phishing-keamanan',
    sourceLabel: 'Article 04 · Cybersecurity',
    topic: 'URL Typosquatting',
    question:
      'When you receive an urgent email asking you to sign back into your campus account, what must you check first before typing your password?',
    options: [
      {
        id: 'a',
        label: 'The exact spelling of the website domain (URL) and official campus channels',
      },
      {
        id: 'b',
        label: 'Whether the email displays a neat blue logo',
      },
      {
        id: 'c',
        label: 'How long the warning paragraph inside the email is',
      },
      {
        id: 'd',
        label: 'Whether there is a large login button in the center',
      },
    ],
    correctOptionId: 'a',
    explanation:
      'Phishing scammers use typosquatting (look-alike domains) paired with copied logos. Always inspect the URL closely or open the official portal manually in your browser.',
  },
  {
    id: 'q-art04-3',
    type: 'true-false',
    sourceKind: 'artikel',
    sourceId: 'artikel-phishing-keamanan',
    sourceLabel: 'Article 04 · Cybersecurity',
    topic: 'OTP Security',
    question:
      'True or False: Legitimate bank officers or campus IT admins are allowed to ask for your OTP code over the phone to speed up account recovery.',
    options: [
      { id: 'benar', label: 'True' },
      { id: 'salah', label: 'False' },
    ],
    correctOptionId: 'salah',
    explanation:
      'False. Legitimate banks, government offices, and campus admins never request passwords, PINs, or OTP codes. Any such request is a strong indicator of phishing or social engineering.',
  },

  // ARTICLE 05
  {
    id: 'q-art05-1',
    type: 'multiple-choice',
    sourceKind: 'artikel',
    sourceId: 'artikel-jejak-privasi',
    sourceLabel: 'Article 05 · Privacy & Data Law',
    topic: 'UU PDP Law No. 27 of 2022',
    question:
      'Under Indonesia’s Personal Data Protection Law (UU PDP No. 27 of 2022), which category counts as "Specific Personal Data"?',
    options: [
      {
        id: 'a',
        label: 'Health records, biometric data, and personal financial data',
      },
      {
        id: 'b',
        label: 'Favorite color, sports hobbies, and favorite movie titles',
      },
      {
        id: 'c',
        label: 'Faculty name, national holiday schedules, and course titles',
      },
      {
        id: 'd',
        label: 'Social media follower count and public music playlists',
      },
    ],
    correctOptionId: 'a',
    explanation:
      'UU PDP separates general personal data (such as full name) from higher-risk specific personal data, including health records, biometrics, genetics, criminal records, and personal financial data.',
  },
  {
    id: 'q-art05-2',
    type: 'multiple-choice',
    sourceKind: 'artikel',
    sourceId: 'artikel-jejak-privasi',
    sourceLabel: 'Article 05 · Privacy & Data Law',
    topic: 'Active vs Passive Digital Footprint',
    question:
      'Which of the following is an example of a "passive digital footprint" recorded automatically while browsing the internet?',
    options: [
      { id: 'a', label: 'IP address, browser cookies, and automated search logs' },
      { id: 'b', label: 'A graduation photo you intentionally post on Instagram' },
      { id: 'c', label: 'An opinion comment you type under a news article' },
      { id: 'd', label: 'An essay assignment emailed to your lecturer' },
    ],
    correctOptionId: 'a',
    explanation:
      'Active footprints come from content you deliberately post or send, whereas passive footprints are automatically logged by systems and sites—such as IP addresses, cookies, and location logs.',
  },
  {
    id: 'q-art05-3',
    type: 'true-false',
    sourceKind: 'artikel',
    sourceId: 'artikel-jejak-privasi',
    sourceLabel: 'Article 05 · Privacy & Data Law',
    topic: 'Oversharing',
    question:
      'True or False: Posting photos of your national ID, student ID, or flight boarding pass on public social media is safe as long as you delete them 10 minutes later.',
    options: [
      { id: 'benar', label: 'True' },
      { id: 'salah', label: 'False' },
    ],
    correctOptionId: 'salah',
    explanation:
      'False. Anything posted publicly can be screenshotted or downloaded by malicious actors within seconds and abused for identity theft.',
  },

  // ARTICLE 06
  {
    id: 'q-art06-1',
    type: 'multiple-choice',
    sourceKind: 'artikel',
    sourceId: 'artikel-cyberbullying-kampus',
    sourceLabel: 'Article 06 · Anti-Bullying',
    topic: 'Handling Cyberbullying',
    question:
      'If a student faces repeated cyberbullying from an anonymous social media account, what is the wisest sequence of steps according to UNICEF and SAFEnet?',
    options: [
      {
        id: 'a',
        label:
          'Save screenshot evidence with profile URLs, avoid trading insults, then block and report the account',
      },
      {
        id: 'b',
        label:
          'Reply with harsher insults and publish the perpetrator’s home address',
      },
      {
        id: 'c',
        label: 'Immediately delete every message without keeping any proof first',
      },
      {
        id: 'd',
        label: 'Create multiple fake accounts to counter-attack every day',
      },
    ],
    correctOptionId: 'a',
    explanation:
      'Preserving complete evidence (screenshots, profile URLs, timestamps) before blocking and reporting is vital if the case needs escalation to campus authorities or support agencies.',
  },
  {
    id: 'q-art06-2',
    type: 'multiple-choice',
    sourceKind: 'artikel',
    sourceId: 'artikel-cyberbullying-kampus',
    sourceLabel: 'Article 06 · Anti-Bullying',
    topic: 'Bystander Responsibility',
    question:
      'When you see a meme or post humiliating a fellow student in a group chat, what is the right digital citizen response?',
    options: [
      {
        id: 'a',
        label:
          'Refuse to laugh at or forward it, and reach out to support the targeted peer',
      },
      {
        id: 'b',
        label: 'Send laughing stickers so you do not seem awkward in the group',
      },
      {
        id: 'c',
        label: 'Forward the post to other chats so more people see it',
      },
      {
        id: 'd',
        label: 'Blame the target for not immediately deactivating their social account',
      },
    ],
    correctOptionId: 'a',
    explanation:
      'Cyberbullying escalates through bystander amplification. Refusing to forward humiliating posts and standing beside the target helps break the harassment cycle.',
  },
  {
    id: 'q-art06-3',
    type: 'true-false',
    sourceKind: 'artikel',
    sourceId: 'artikel-cyberbullying-kampus',
    sourceLabel: 'Article 06 · Anti-Bullying',
    topic: 'Nature of Cyberbullying',
    question:
      'True or False: Unlike face-to-face bullying, cyberbullying can persist 24 hours a day because online posts remain accessible and can be reshared repeatedly.',
    options: [
      { id: 'benar', label: 'True' },
      { id: 'salah', label: 'False' },
    ],
    correctOptionId: 'benar',
    explanation:
      'True. UNICEF Indonesia emphasizes that the always-on nature of digital spaces makes cyberbullying hard to escape and deeply harmful to mental health if left unchecked.',
  },

  // ARTICLE 07
  {
    id: 'q-art07-1',
    type: 'multiple-choice',
    sourceKind: 'artikel',
    sourceId: 'artikel-deepfake-ai',
    sourceLabel: 'Article 07 · AI & Media Manipulation',
    topic: 'Visual Deepfake Detection',
    question:
      'Which visual or audio clue often indicates that a clip of a public figure may be an AI-generated deepfake?',
    options: [
      {
        id: 'a',
        label:
          'Lips out of sync with speech, stiff blinking, and blurred face edges when turning the head',
      },
      {
        id: 'b',
        label: 'The video lasts longer than five minutes and includes subtitles',
      },
      {
        id: 'c',
        label: 'The speaker wears formal attire inside a bright room',
      },
      {
        id: 'd',
        label: 'The video is uploaded by a verified television news channel',
      },
    ],
    correctOptionId: 'a',
    explanation:
      'Deepfakes frequently exhibit artifacts such as lip-sync mismatches, unnatural blinking, inconsistent face lighting, and flat vocal tone lacking natural breaths.',
  },
  {
    id: 'q-art07-2',
    type: 'multiple-choice',
    sourceKind: 'artikel',
    sourceId: 'artikel-deepfake-ai',
    sourceLabel: 'Article 07 · AI & Media Manipulation',
    topic: 'AI Voice-Cloning Scams',
    question:
      'You receive a call from an unknown number with a voice sounding just like your parent urgently asking for an emergency money transfer. What is the safest step?',
    options: [
      {
        id: 'a',
        label:
          'Hang up first, then call your parent’s real number back or ask a personal question only you two know',
      },
      {
        id: 'b',
        label: 'Transfer money immediately to the new bank account the caller mentions',
      },
      {
        id: 'c',
        label: 'Ask the caller to text an ID photo in the same chat without calling back',
      },
      {
        id: 'd',
        label: 'Trust them completely because the voice sounds identical',
      },
    ],
    correctOptionId: 'a',
    explanation:
      'AI voice cloning can mimic a relative’s voice from brief audio clips. Cross-channel verification—calling their known number or asking a family-only question—is the best defense.',
  },
  {
    id: 'q-art07-3',
    type: 'true-false',
    sourceKind: 'artikel',
    sourceId: 'artikel-deepfake-ai',
    sourceLabel: 'Article 07 · AI & Media Manipulation',
    topic: 'Verifying AI Videos',
    question:
      'True or False: If a social media video shows a famous public figure’s face and voice promoting a get-rich-quick investment, that endorsement is guaranteed to be genuine.',
    options: [
      { id: 'benar', label: 'True' },
      { id: 'salah', label: 'False' },
    ],
    correctOptionId: 'salah',
    explanation:
      'False. Fake videos impersonating public figures to promote illegal investments or gambling are among the most common deepfake scams debunked by CekFakta.com and TurnBackHoax.id.',
  },

  // ARTICLE 08
  {
    id: 'q-art08-1',
    type: 'multiple-choice',
    sourceKind: 'artikel',
    sourceId: 'artikel-password-2fa',
    sourceLabel: 'Article 08 · Account Security',
    topic: 'Credential Stuffing',
    question:
      'Why is reusing the exact same password across your campus email, social media, and shopping accounts so dangerous?',
    options: [
      {
        id: 'a',
        label:
          'If one site is breached, attackers can immediately try the same email and password on your other accounts (credential stuffing)',
      },
      {
        id: 'b',
        label: 'Your browser automatically deletes all accounts sharing a password',
      },
      {
        id: 'c',
        label: 'Internet connection speeds slow down whenever you sign in',
      },
      {
        id: 'd',
        label: 'Reusing passwords drains your smartphone battery faster',
      },
    ],
    correctOptionId: 'a',
    explanation:
      'Credential stuffing exploits password reuse. Once a single service leaks credentials, every other account sharing that password is at immediate risk of takeover.',
  },
  {
    id: 'q-art08-2',
    type: 'multiple-choice',
    sourceKind: 'artikel',
    sourceId: 'artikel-password-2fa',
    sourceLabel: 'Article 08 · Account Security',
    topic: 'Best 2FA Methods',
    question:
      'Why is an authenticator app (like Google Authenticator) generally safer for 2FA than standard SMS OTP codes?',
    options: [
      {
        id: 'a',
        label:
          'Codes are generated locally on your device, protecting against SMS interception and SIM-swap attacks',
      },
      {
        id: 'b',
        label: 'Authenticator apps eliminate the need for passwords altogether',
      },
      {
        id: 'c',
        label: 'Authenticator codes stay the same all day so they are easy to memorize',
      },
      {
        id: 'd',
        label: 'Authenticator codes are automatically shared with your emergency contacts',
      },
    ],
    correctOptionId: 'a',
    explanation:
      'Authenticator apps generate local time-based codes (TOTP) refreshing every 30 seconds, resisting SIM-swap hijacking and SMS-stealing .apk malware.',
  },
  {
    id: 'q-art08-3',
    type: 'true-false',
    sourceKind: 'artikel',
    sourceId: 'artikel-password-2fa',
    sourceLabel: 'Article 08 · Account Security',
    topic: 'Passphrases',
    question:
      'True or False: Using a passphrase of at least 12 characters combining random words, numbers, and symbols is stronger than a short password based on your birth date.',
    options: [
      { id: 'benar', label: 'True' },
      { id: 'salah', label: 'False' },
    ],
    correctOptionId: 'benar',
    explanation:
      'True. Length and unpredictability make passphrases vastly harder to crack via brute force while remaining easier for the account owner to remember.',
  },

  // ARTICLE 09
  {
    id: 'q-art09-1',
    type: 'multiple-choice',
    sourceKind: 'artikel',
    sourceId: 'artikel-misinformasi-clickbait',
    sourceLabel: 'Article 09 · Information Literacy',
    topic: 'UNESCO Categories',
    question:
      'Someone deliberately leaks real private photos and medical records of another person online to ruin their reputation. Under UNESCO’s classification, this is called...',
    options: [
      { id: 'a', label: 'Malinformation' },
      { id: 'b', label: 'Misinformation' },
      { id: 'c', label: 'Clickbait' },
      { id: 'd', label: 'Filter Bubble' },
    ],
    correctOptionId: 'a',
    explanation:
      'Malinformation is grounded in genuine facts, but deliberately leaked or shared out of context with malicious intent to harm someone’s reputation.',
  },
  {
    id: 'q-art09-2',
    type: 'multiple-choice',
    sourceKind: 'artikel',
    sourceId: 'artikel-misinformasi-clickbait',
    sourceLabel: 'Article 09 · Information Literacy',
    topic: 'Misinformation vs Disinformation',
    question:
      'What is the core difference between Misinformation and Disinformation in UNESCO’s information literacy guide?',
    options: [
      {
        id: 'a',
        label:
          'Misinformation is shared without intent to deceive (by mistake), whereas disinformation is deliberately fabricated to mislead',
      },
      {
        id: 'b',
        label:
          'Misinformation only comes as images, whereas disinformation only comes as text',
      },
      {
        id: 'c',
        label:
          'Misinformation is always factually true, whereas disinformation always comes from abroad',
      },
      {
        id: 'd',
        label: 'Both mean the exact same thing with no difference in intent',
      },
    ],
    correctOptionId: 'a',
    explanation:
      'Both involve inaccurate claims, but intent separates them: misinformation is spread unintentionally, while disinformation is crafted and distributed on purpose to deceive.',
  },
  {
    id: 'q-art09-3',
    type: 'true-false',
    sourceKind: 'artikel',
    sourceId: 'artikel-misinformasi-clickbait',
    sourceLabel: 'Article 09 · Information Literacy',
    topic: 'Clickbait Traps',
    question:
      'True or False: Exaggerated cliffhanger headlines like "STUDENTS MUST KNOW! Number 4 Will Shock You!" are classic clickbait designed to bait clicks.',
    options: [
      { id: 'benar', label: 'True' },
      { id: 'salah', label: 'False' },
    ],
    correctOptionId: 'benar',
    explanation:
      'True. Clickbait relies on excessive capitalization, sensationalism, and curiosity gaps to drive ad clicks even when the actual content is ordinary.',
  },

  // ARTICLE 10
  {
    id: 'q-art10-1',
    type: 'multiple-choice',
    sourceKind: 'artikel',
    sourceId: 'artikel-hak-cipta-sitasi',
    sourceLabel: 'Article 10 · Academic Ethics & Copyright',
    topic: 'Copyright Law No. 28 of 2014',
    question:
      'Under Law No. 28 of 2014 on Copyright, what is the permanent right attached to a creator ensuring their name stays credited on their work?',
    options: [
      { id: 'a', label: 'Moral Rights' },
      { id: 'b', label: 'Economic Rights' },
      { id: 'c', label: 'Commercial Broadcast Rights' },
      { id: 'd', label: 'Open Distribution Rights' },
    ],
    correctOptionId: 'a',
    explanation:
      'Copyright Law protects two core pillars: Moral Rights (eternal attribution and integrity of the creator’s work) and Economic Rights (earning economic benefits from the work).',
  },
  {
    id: 'q-art10-2',
    type: 'multiple-choice',
    sourceKind: 'artikel',
    sourceId: 'artikel-hak-cipta-sitasi',
    sourceLabel: 'Article 10 · Academic Ethics & Copyright',
    topic: 'Preventing Plagiarism',
    question:
      'When writing a university paper, what is the proper plagiarism-free way to incorporate ideas from an online journal?',
    options: [
      {
        id: 'a',
        label:
          'Understand the content, paraphrase thoroughly in your own words, and include full citations and references',
      },
      {
        id: 'b',
        label:
          'Copy the paragraph and swap only 2–3 words with synonyms without citing the source',
      },
      {
        id: 'c',
        label:
          'Copy entire sections from a free blog because it is publicly accessible online',
      },
      {
        id: 'd',
        label: 'Remove the original author’s name so the paper looks cleaner',
      },
    ],
    correctOptionId: 'a',
    explanation:
      'Under academic integrity standards, swapping a few synonyms without citing still counts as plagiarism. Genuine paraphrasing paired with complete citations is the proper practice.',
  },
  {
    id: 'q-art10-3',
    type: 'true-false',
    sourceKind: 'artikel',
    sourceId: 'artikel-hak-cipta-sitasi',
    sourceLabel: 'Article 10 · Academic Ethics & Copyright',
    topic: 'Automatic Copyright',
    question:
      'True or False: Photos, articles, or source code found via search engines automatically belong to the public domain and can be reused without checking licenses.',
    options: [
      { id: 'benar', label: 'True' },
      { id: 'salah', label: 'False' },
    ],
    correctOptionId: 'salah',
    explanation:
      'False. Under Law No. 28 of 2014, copyright arises automatically once a work is created. Always inspect licenses (such as Creative Commons) and attribute the creator.',
  },

  // GLOSSARY (10 questions)
  {
    id: 'q-term-phishing',
    type: 'multiple-choice',
    sourceKind: 'istilah',
    sourceId: 'istilah-phishing',
    sourceLabel: 'Glossary · Phishing',
    topic: 'Term: Phishing',
    question:
      'A scam impersonating a trusted party via look-alike websites to steal passwords, PINs, or OTP codes is known as...',
    options: [
      { id: 'a', label: 'Phishing' },
      { id: 'b', label: 'Echo Chamber' },
      { id: 'c', label: 'Clickbait' },
      { id: 'd', label: 'Doxing' },
    ],
    correctOptionId: 'a',
    explanation:
      'Phishing is a digital deception technique where attackers pose as trusted organizations (like campuses or banks) to trick victims into submitting sensitive data on fake sites.',
  },
  {
    id: 'q-term-doxing',
    type: 'multiple-choice',
    sourceKind: 'istilah',
    sourceId: 'istilah-doxing',
    sourceLabel: 'Glossary · Doxing',
    topic: 'Term: Doxing',
    question:
      'During a social media dispute, an account posts another student’s private phone number and home address without consent to intimidate them. This act is called...',
    options: [
      { id: 'a', label: 'Doxing' },
      { id: 'b', label: 'Clickbait' },
      { id: 'c', label: '2FA (Two-Factor Authentication)' },
      { id: 'd', label: 'Deepfake' },
    ],
    correctOptionId: 'a',
    explanation:
      'Doxing is the unauthorized public release of someone’s private personal information with the goal of intimidating, attacking, or humiliating the target.',
  },
  {
    id: 'q-term-echo-chamber',
    type: 'multiple-choice',
    sourceKind: 'istilah',
    sourceId: 'istilah-echo-chamber',
    sourceLabel: 'Glossary · Echo Chamber',
    topic: 'Term: Echo Chamber',
    question:
      'An online information environment that repeatedly reinforces your own beliefs so contrasting viewpoints or corrective facts are rarely heard is called...',
    options: [
      { id: 'a', label: 'Echo Chamber' },
      { id: 'b', label: 'Social Engineering' },
      { id: 'c', label: 'Phishing' },
      { id: 'd', label: 'Digital Footprint' },
    ],
    correctOptionId: 'a',
    explanation:
      'An Echo Chamber happens when users interact exclusively with matching viewpoints, bouncing existing opinions back while blocking corrective facts.',
  },
  {
    id: 'q-term-clickbait',
    type: 'multiple-choice',
    sourceKind: 'istilah',
    sourceId: 'istilah-clickbait',
    sourceLabel: 'Glossary · Clickbait',
    topic: 'Term: Clickbait',
    question:
      'A link uses the sensational headline "Class Rules Change Tomorrow!" even though the page is merely a routine holiday schedule or ad. This headline tactic is called...',
    options: [
      { id: 'a', label: 'Clickbait' },
      { id: 'b', label: 'Deepfake' },
      { id: 'c', label: 'Doxing' },
      { id: 'd', label: '2FA' },
    ],
    correctOptionId: 'a',
    explanation:
      'Clickbait uses exaggerated, cliffhanger headlines or thumbnails strictly to lure clicks even when the content does not match the hype.',
  },
  {
    id: 'q-term-deepfake',
    type: 'multiple-choice',
    sourceKind: 'istilah',
    sourceId: 'istilah-deepfake',
    sourceLabel: 'Glossary · Deepfake',
    topic: 'Term: Deepfake',
    question:
      'Synthetic video, photo, or audio content manipulated with artificial intelligence (AI) so a real person appears to say or do something they never did is called...',
    options: [
      { id: 'a', label: 'Deepfake' },
      { id: 'b', label: 'Digital Footprint' },
      { id: 'c', label: 'Echo Chamber' },
      { id: 'd', label: 'Cyberbullying' },
    ],
    correctOptionId: 'a',
    explanation:
      'Deepfakes use AI models to synthesize realistic faces or voices resembling real people, often misused in scams and disinformation.',
  },
  {
    id: 'q-term-cyberbullying',
    type: 'multiple-choice',
    sourceKind: 'istilah',
    sourceId: 'istilah-cyberbullying',
    sourceLabel: 'Glossary · Cyberbullying',
    topic: 'Term: Cyberbullying',
    question:
      'Repeated harassment over social media, body-shaming remarks, or humiliating memes targeting someone in online group chats is known as...',
    options: [
      { id: 'a', label: 'Cyberbullying' },
      { id: 'b', label: 'Phishing' },
      { id: 'c', label: 'Clickbait' },
      { id: 'd', label: 'Misinformation' },
    ],
    correctOptionId: 'a',
    explanation:
      'Cyberbullying refers to repeated digital harassment intended to scare, humiliate, or emotionally harm targets through online platforms.',
  },
  {
    id: 'q-term-jejak-digital',
    type: 'multiple-choice',
    sourceKind: 'istilah',
    sourceId: 'istilah-jejak-digital',
    sourceLabel: 'Glossary · Digital Footprint',
    topic: 'Term: Digital Footprint',
    question:
      'Harsh comments written on a public forum years ago still show up when a company searches an internship applicant’s name. This demonstrates the impact of a...',
    options: [
      { id: 'a', label: 'Digital Footprint' },
      { id: 'b', label: '2FA (Two-Factor Authentication)' },
      { id: 'c', label: 'Social Engineering' },
      { id: 'd', label: 'Deepfake' },
    ],
    correctOptionId: 'a',
    explanation:
      'A Digital Footprint is the lasting trail of online data and actions left behind whenever you use the internet, affecting academic and career reputation.',
  },
  {
    id: 'q-term-2fa',
    type: 'multiple-choice',
    sourceKind: 'istilah',
    sourceId: 'istilah-2fa',
    sourceLabel: 'Glossary · 2FA',
    topic: 'Term: 2FA',
    question:
      'An extra security layer requiring two proofs of identity to sign in—such as a password plus a 6-digit code from an authenticator app—is called...',
    options: [
      { id: 'a', label: '2FA (Two-Factor Authentication)' },
      { id: 'b', label: 'Echo Chamber' },
      { id: 'c', label: 'Doxing' },
      { id: 'd', label: 'Clickbait' },
    ],
    correctOptionId: 'a',
    explanation:
      '2FA (Two-Factor Authentication) protects accounts even if a password leaks, because attackers lack the second verification code on the owner’s device.',
  },
  {
    id: 'q-term-misinfo-disinfo',
    type: 'multiple-choice',
    sourceKind: 'istilah',
    sourceId: 'istilah-misinformasi-disinformasi',
    sourceLabel: 'Glossary · Misinformation vs Disinformation',
    topic: 'Misinformation vs Disinformation',
    question:
      'A scammer deliberately crafts a fake campus scholarship announcement to harvest students’ personal data. This act is best classified as...',
    options: [
      { id: 'a', label: 'Disinformation' },
      { id: 'b', label: 'Accidental Misinformation' },
      { id: 'c', label: 'Passive Digital Footprint' },
      { id: 'd', label: 'Echo Chamber' },
    ],
    correctOptionId: 'a',
    explanation:
      'Disinformation is falsehood deliberately created and distributed to deceive or harm victims, unlike misinformation which is shared unknowingly.',
  },
  {
    id: 'q-term-social-engineering',
    type: 'multiple-choice',
    sourceKind: 'istilah',
    sourceId: 'istilah-social-engineering',
    sourceLabel: 'Glossary · Social Engineering',
    topic: 'Term: Social Engineering',
    question:
      'Psychological manipulation—such as posing as a panicked academic officer so a victim hastily hands over a verification code—is known as...',
    options: [
      { id: 'a', label: 'Social Engineering' },
      { id: 'b', label: 'Echo Chamber' },
      { id: 'c', label: 'Clickbait' },
      { id: 'd', label: 'Deepfake' },
    ],
    correctOptionId: 'a',
    explanation:
      'Social Engineering exploits human emotions like panic, fear, or urgency to persuade victims into surrendering confidential information voluntarily.',
  },
];

export const QUIZ_QUESTIONS_EN: QuizQuestion[] = [
  ...BASE_QUIZ_QUESTIONS_EN,
  ...EXTRA_QUIZ_QUESTIONS_EN,
  ...ETHICS_QUIZ_QUESTIONS_EN,
];
