import type { QuizQuestion } from '../../types/literacy';

/**
 * 30 additional English quiz questions mirroring quizDataExtra.ts,
 * expanding the total English question bank to 70 questions.
 */
export const EXTRA_QUIZ_QUESTIONS_EN: QuizQuestion[] = [
  // EXTRA ARTICLES 01–10 (+1 per article)
  {
    id: 'q-art01-4',
    type: 'multiple-choice',
    sourceKind: 'artikel',
    sourceId: 'artikel-pesan-berantai',
    sourceLabel: 'Article 01 · 4 Pillars & Anti-Hoax',
    topic: 'Signs of Chain-Message Hoaxes',
    question:
      'According to patterns documented by TurnBackHoax.id, what is the most common hallmark of a chain-message hoax impersonating an official institution?',
    options: [
      {
        id: 'a',
        label:
          'No clear event date, no verifiable official link, and excessive exclamation marks',
      },
      {
        id: 'b',
        label: 'Includes a direct link to an official .go.id or .ac.id domain',
      },
      {
        id: 'c',
        label: 'Uses calm, formal language with no pressure to forward',
      },
      {
        id: 'd',
        label: 'Lists an official public relations contact for verification',
      },
    ],
    correctOptionId: 'a',
    explanation:
      'Chain-message hoaxes routinely strip out dates and verifiable official links so claims are harder to check, while adding exclamation marks to spark emotional forwarding.',
  },
  {
    id: 'q-art02-4',
    type: 'multiple-choice',
    sourceKind: 'artikel',
    sourceId: 'artikel-sumber-tanggal',
    sourceLabel: 'Article 02 · Fact-Checking & Verification',
    topic: 'False Context',
    question:
      'A 2018 flood video is re-uploaded with the caption "Massive Flood Hits Today!". In fact-checking terminology, this hoax format is called...',
    options: [
      { id: 'a', label: 'False Context' },
      { id: 'b', label: 'Lateral Reading' },
      { id: 'c', label: 'Password Hygiene' },
      { id: 'd', label: 'Moral Rights' },
    ],
    correctOptionId: 'a',
    explanation:
      'False context occurs when genuine footage or photos from the past are reposted with fabricated dates or locations as if they just happened.',
  },
  {
    id: 'q-art03-4',
    type: 'multiple-choice',
    sourceKind: 'artikel',
    sourceId: 'artikel-saring-sharing',
    sourceLabel: 'Article 03 · Algorithms & Social Media',
    topic: 'Staying Objective Online',
    question:
      'What is the most effective habit for students to break out of Filter Bubbles and Echo Chambers while researching online?',
    options: [
      {
        id: 'a',
        label:
          'Follow verified sources representing diverse perspectives and occasionally use private browsing when searching',
      },
      {
        id: 'b',
        label: 'Follow only accounts that always agree with your personal views',
      },
      {
        id: 'c',
        label: 'Block all mainstream news portals and rely solely on group-chat screenshots',
      },
      {
        id: 'd',
        label: 'Forward every viral post to keep your algorithm active',
      },
    ],
    correctOptionId: 'a',
    explanation:
      'Deliberately consulting diverse credible sources and occasionally clearing history or browsing privately breaks narrow algorithmic curation.',
  },
  {
    id: 'q-art04-4',
    type: 'multiple-choice',
    sourceKind: 'artikel',
    sourceId: 'artikel-phishing-keamanan',
    sourceLabel: 'Article 04 · Cybersecurity',
    topic: 'Handling Suspicious Messages',
    question:
      'If you receive an urgent threat claiming your bank or campus account will be suspended today unless you click a link, what is the safest response?',
    options: [
      {
        id: 'a',
        label:
          'Do not click the link; close the message and verify independently via the official website or call center',
      },
      {
        id: 'b',
        label: 'Click the link immediately and type your email and password',
      },
      {
        id: 'c',
        label: 'Reply with a photo of your student ID and your OTP code',
      },
      {
        id: 'd',
        label: 'Forward the link to your class chat so classmates can test it',
      },
    ],
    correctOptionId: 'a',
    explanation:
      'Sudden suspension threats are classic social engineering designed to trigger panic. Closing the message and verifying independently through official channels keeps you safe.',
  },
  {
    id: 'q-art05-4',
    type: 'multiple-choice',
    sourceKind: 'artikel',
    sourceId: 'artikel-jejak-privasi',
    sourceLabel: 'Article 05 · Privacy & Data Law',
    topic: 'Data Subject Rights under UU PDP',
    question:
      'Under Indonesia’s Personal Data Protection Law (UU PDP No. 27 of 2022), which rights are guaranteed to citizens as data subjects?',
    options: [
      {
        id: 'a',
        label:
          'The right to know how data is processed, correct errors, withdraw consent, and request data deletion',
      },
      {
        id: 'b',
        label: 'The right to publish someone else’s ID card online during an argument',
      },
      {
        id: 'c',
        label: 'An obligation to grant camera and location access to every free app',
      },
      {
        id: 'd',
        label: 'A ban on searching your own name on search engines',
      },
    ],
    correctOptionId: 'a',
    explanation:
      'UU PDP explicitly guarantees data subjects the right to transparency, rectification of inaccurate data, withdrawal of consent, and erasure of personal data.',
  },
  {
    id: 'q-art06-4',
    type: 'multiple-choice',
    sourceKind: 'artikel',
    sourceId: 'artikel-cyberbullying-kampus',
    sourceLabel: 'Article 06 · Anti-Bullying',
    topic: 'Preserving Digital Evidence',
    question:
      'Why is saving complete screenshots with the perpetrator’s profile URL and timestamps so important when facing cyberbullying or doxing?',
    options: [
      {
        id: 'a',
        label:
          'It serves as documented proof if the incident must be escalated to platforms, campus authorities, or support agencies like SAFEnet',
      },
      {
        id: 'b',
        label: 'So you can repost it to humiliate the perpetrator’s family',
      },
      {
        id: 'c',
        label: 'So you can turn it into retaliatory memes in class chats',
      },
      {
        id: 'd',
        label: 'It is unnecessary because perpetrators always delete their accounts',
      },
    ],
    correctOptionId: 'a',
    explanation:
      'Proper evidence preservation (screenshots, account links, timestamps) before blocking is vital because perpetrators often erase posts once reported.',
  },
  {
    id: 'q-art07-4',
    type: 'multiple-choice',
    sourceKind: 'artikel',
    sourceId: 'artikel-deepfake-ai',
    sourceLabel: 'Article 07 · AI & Media Manipulation',
    topic: 'Cross-Channel Verification',
    question:
      'You see a short video clip of a university official announcing cash giveaways via a suspicious link. What is the best verification step?',
    options: [
      {
        id: 'a',
        label:
          'Check the university’s official website, verified social accounts, or CekFakta.com',
      },
      {
        id: 'b',
        label: 'Enter your bank account number in the link posted in the comments',
      },
      {
        id: 'c',
        label: 'Share the clip with classmates first before verifying',
      },
      {
        id: 'd',
        label: 'Trust it immediately because the face and voice look realistic',
      },
    ],
    correctOptionId: 'a',
    explanation:
      'Deepfake scams routinely impersonate authority figures to bait clicks. Cross-checking through official institutional channels and fact-checkers is always essential.',
  },
  {
    id: 'q-art08-4',
    type: 'multiple-choice',
    sourceKind: 'artikel',
    sourceId: 'artikel-password-2fa',
    sourceLabel: 'Article 08 · Account Security',
    topic: 'Backup Recovery Codes',
    question:
      'What is the main purpose of saving backup codes when setting up an authenticator-app 2FA?',
    options: [
      {
        id: 'a',
        label:
          'To provide emergency account recovery access if your phone is lost or broken',
      },
      {
        id: 'b',
        label: 'To share with friends so they can open your email when you are busy',
      },
      {
        id: 'c',
        label: 'To permanently replace your password so you never need one',
      },
      {
        id: 'd',
        label: 'To speed up file downloads on the campus portal',
      },
    ],
    correctOptionId: 'a',
    explanation:
      'Keeping backup recovery codes stored safely offline ensures you are never permanently locked out if your authenticator phone is lost or reset.',
  },
  {
    id: 'q-art09-4',
    type: 'true-false',
    sourceKind: 'artikel',
    sourceId: 'artikel-misinformasi-clickbait',
    sourceLabel: 'Article 09 · Information Literacy',
    topic: 'Understanding Malinformation',
    question:
      'True or False: Malinformation is still harmful even though it is based on real facts, because it is leaked without consent or out of context to damage someone.',
    options: [
      { id: 'benar', label: 'True' },
      { id: 'salah', label: 'False' },
    ],
    correctOptionId: 'benar',
    explanation:
      'True. Under UNESCO’s framework, malinformation weaponizes real facts—such as leaking private records without consent—with malicious intent to harm.',
  },
  {
    id: 'q-art10-4',
    type: 'multiple-choice',
    sourceKind: 'artikel',
    sourceId: 'artikel-hak-cipta-sitasi',
    sourceLabel: 'Article 10 · Academic Ethics & Copyright',
    topic: 'Creative Commons Attribution',
    question:
      'When a student uses a Creative Commons (CC-BY) open-licensed photo or illustration in a class presentation, what core requirement must still be met?',
    options: [
      {
        id: 'a',
        label: 'Credit the original creator and cite the license source (attribution)',
      },
      {
        id: 'b',
        label: 'Claim the artwork as your own creation on the cover slide',
      },
      {
        id: 'c',
        label: 'Crop out watermarks and delete the creator’s name',
      },
      {
        id: 'd',
        label: 'No credit is needed because the license is free of charge',
      },
    ],
    correctOptionId: 'a',
    explanation:
      'Creative Commons CC-BY permits lawful reuse while still requiring proper attribution to respect the creator’s moral rights.',
  },

  // EXTRA GLOSSARY (+2 per term -> total 3 per term)
  // 1. Phishing
  {
    id: 'q-term-phishing-2',
    type: 'multiple-choice',
    sourceKind: 'istilah',
    sourceId: 'istilah-phishing',
    sourceLabel: 'Glossary · Phishing',
    topic: 'Phishing Types (Smishing & Vishing)',
    question:
      'Among phishing variants, scams sent via SMS or WhatsApp texts are called Smishing, whereas phishing carried out over phone calls is called...',
    options: [
      { id: 'a', label: 'Vishing (Voice Phishing)' },
      { id: 'b', label: 'Clickbait' },
      { id: 'c', label: 'Filter Bubble' },
      { id: 'd', label: 'Doxing' },
    ],
    correctOptionId: 'a',
    explanation:
      'Vishing (Voice Phishing) uses phone calls in which scammers pose as bank staff, telecom agents, or campus admins to pressure victims into sharing OTP codes.',
  },
  {
    id: 'q-term-phishing-3',
    type: 'multiple-choice',
    sourceKind: 'istilah',
    sourceId: 'istilah-phishing',
    sourceLabel: 'Glossary · Phishing',
    topic: 'Spear Phishing',
    question:
      'Unlike mass email phishing sent randomly, a targeted phishing attack customized with one victim’s real name, role, or campus details is called...',
    options: [
      { id: 'a', label: 'Spear Phishing' },
      { id: 'b', label: 'Echo Chamber' },
      { id: 'c', label: 'Passphrase' },
      { id: 'd', label: 'Lateral Reading' },
    ],
    correctOptionId: 'a',
    explanation:
      'Spear Phishing uses researched personal details (such as real names, roles, or university info) to make a fraudulent message appear highly authentic.',
  },

  // 2. Doxing
  {
    id: 'q-term-doxing-2',
    type: 'multiple-choice',
    sourceKind: 'istilah',
    sourceId: 'istilah-doxing',
    sourceLabel: 'Glossary · Doxing',
    topic: 'Forms of Doxing',
    question:
      'Exposing the real name and university of an anonymous social media account owner without consent during a disagreement is a form of doxing called...',
    options: [
      { id: 'a', label: 'Deanonymization' },
      { id: 'b', label: 'Two-Factor Authentication' },
      { id: 'c', label: 'Reverse Image Search' },
      { id: 'd', label: 'Curiosity Gap' },
    ],
    correctOptionId: 'a',
    explanation:
      'Deanonymization strips away someone’s anonymity without permission, violating privacy and exposing the target to harassment.',
  },
  {
    id: 'q-term-doxing-3',
    type: 'true-false',
    sourceKind: 'istilah',
    sourceId: 'istilah-doxing',
    sourceLabel: 'Glossary · Doxing',
    topic: 'Anti-Doxing Ethics',
    question:
      'True or False: Resharing a social media thread that leaks someone’s home address and phone number still violates privacy ethics and worsens the harm of doxing.',
    options: [
      { id: 'benar', label: 'True' },
      { id: 'salah', label: 'False' },
    ],
    correctOptionId: 'benar',
    explanation:
      'True. Amplifying doxing posts widens harassment against the victim and contradicts personal data protection principles under UU PDP.',
  },

  // 3. Echo Chamber
  {
    id: 'q-term-echo-chamber-2',
    type: 'multiple-choice',
    sourceKind: 'istilah',
    sourceId: 'istilah-echo-chamber',
    sourceLabel: 'Glossary · Echo Chamber',
    topic: 'Drivers of Echo Chambers',
    question:
      'Which two forces reinforce Echo Chambers and make it harder for users to accept corrective facts?',
    options: [
      {
        id: 'a',
        label: 'Algorithmic filter bubbles and confirmation bias',
      },
      {
        id: 'b',
        label: 'Two-factor authentication (2FA) and long passphrases',
      },
      {
        id: 'c',
        label: 'Academic citations and Creative Commons licenses',
      },
      {
        id: 'd',
        label: 'Reverse image search and private browsing mode',
      },
    ],
    correctOptionId: 'a',
    explanation:
      'Recommendation algorithms (filter bubbles) keep serving matching posts, while confirmation bias nudges users to accept only claims matching prior beliefs.',
  },
  {
    id: 'q-term-echo-chamber-3',
    type: 'true-false',
    sourceKind: 'istilah',
    sourceId: 'istilah-echo-chamber',
    sourceLabel: 'Glossary · Echo Chamber',
    topic: 'Closed Groups',
    question:
      'True or False: A closed chat group made up exclusively of like-minded members can turn into an echo chamber if no one fact-checks one-sided claims.',
    options: [
      { id: 'benar', label: 'True' },
      { id: 'salah', label: 'False' },
    ],
    correctOptionId: 'benar',
    explanation:
      'True. Polarization inside homogeneous chats lets inaccurate claims circulate unchallenged, hardening false certainty among members.',
  },

  // 4. Clickbait
  {
    id: 'q-term-clickbait-2',
    type: 'multiple-choice',
    sourceKind: 'istilah',
    sourceId: 'istilah-clickbait',
    sourceLabel: 'Glossary · Clickbait',
    topic: 'Curiosity Gap',
    question:
      'What psychological trigger do clickbait headlines exploit when they withhold the punchline ("Here Is the Real Reason—Number 4 Will Shock You!")?',
    options: [
      { id: 'a', label: 'Curiosity Gap' },
      { id: 'b', label: 'Credential Stuffing' },
      { id: 'c', label: 'SIM Swap' },
      { id: 'd', label: 'Moral Rights' },
    ],
    correctOptionId: 'a',
    explanation:
      'The curiosity gap deliberately hides the core fact in a headline so readers feel compelled to click the link to satisfy their curiosity.',
  },
  {
    id: 'q-term-clickbait-3',
    type: 'true-false',
    sourceKind: 'istilah',
    sourceId: 'istilah-clickbait',
    sourceLabel: 'Glossary · Clickbait',
    topic: 'Headline-Only Sharing',
    question:
      'True or False: Sharing a clickbait article in a class chat based solely on its headline without reading the body can spark widespread misunderstandings.',
    options: [
      { id: 'benar', label: 'True' },
      { id: 'salah', label: 'False' },
    ],
    correctOptionId: 'benar',
    explanation:
      'True. Clickbait headlines often exaggerate or distort what the actual paragraphs say, so resharing without reading spreads confusion.',
  },

  // 5. Deepfake
  {
    id: 'q-term-deepfake-2',
    type: 'multiple-choice',
    sourceKind: 'istilah',
    sourceId: 'istilah-deepfake',
    sourceLabel: 'Glossary · Deepfake',
    topic: 'Deepfake Variants',
    question:
      'Altering a speaker’s mouth movements in real interview footage to match fabricated audio endorsing an illegal investment is which deepfake variant?',
    options: [
      { id: 'a', label: 'Lip-Sync Manipulation' },
      { id: 'b', label: 'Smishing' },
      { id: 'c', label: 'Baiting' },
      { id: 'd', label: 'Passive Digital Footprint' },
    ],
    correctOptionId: 'a',
    explanation:
      'Lip-Sync Manipulation modifies the mouth region of an authentic video so the speaker appears to say AI-generated statements they never uttered.',
  },
  {
    id: 'q-term-deepfake-3',
    type: 'multiple-choice',
    sourceKind: 'istilah',
    sourceId: 'istilah-deepfake',
    sourceLabel: 'Glossary · Deepfake',
    topic: 'AI Voice Cloning',
    question:
      'Why do modern scammers need only a brief audio clip of someone from social media to launch phone-call fraud?',
    options: [
      {
        id: 'a',
        label:
          'Because AI Voice Cloning can imitate a person’s voice tone and cadence to deceive their relatives',
      },
      {
        id: 'b',
        label: 'Because an audio clip automatically unlocks banking app passwords',
      },
      {
        id: 'c',
        label: 'Because social media audio always contains ATM PIN numbers',
      },
      {
        id: 'd',
        label: 'Because phone apps automatically wire money when hearing a familiar voice',
      },
    ],
    correctOptionId: 'a',
    explanation:
      'Voice cloning models synthesize a convincing replica of someone’s voice from brief recordings to impersonate relatives asking for urgent transfers.',
  },

  // 6. Cyberbullying
  {
    id: 'q-term-cyberbullying-2',
    type: 'multiple-choice',
    sourceKind: 'istilah',
    sourceId: 'istilah-cyberbullying',
    sourceLabel: 'Glossary · Cyberbullying',
    topic: 'Forms of Cyberbullying',
    question:
      'Creating a fake social media account using a student’s photo to post humiliating content under their name is a form of cyberbullying called...',
    options: [
      { id: 'a', label: 'Impersonation' },
      { id: 'b', label: 'Lateral Reading' },
      { id: 'c', label: 'Passphrase' },
      { id: 'd', label: 'Filter Bubble' },
    ],
    correctOptionId: 'a',
    explanation:
      'Impersonation hijacks a victim’s identity and photos on fake profiles to damage their reputation and humiliate them among peers.',
  },
  {
    id: 'q-term-cyberbullying-3',
    type: 'true-false',
    sourceKind: 'istilah',
    sourceId: 'istilah-cyberbullying',
    sourceLabel: 'Glossary · Cyberbullying',
    topic: 'Responding to Insults',
    question:
      'True or False: Replying to cyberbullies with harsher insults is the most effective way to make them stop immediately.',
    options: [
      { id: 'benar', label: 'True' },
      { id: 'salah', label: 'False' },
    ],
    correctOptionId: 'salah',
    explanation:
      'False. Angry retaliation prolongs the conflict and feeds the perpetrator’s desire for attention. Preserve screenshots, block, report, and seek support instead.',
  },

  // 7. Digital Footprint
  {
    id: 'q-term-jejak-digital-2',
    type: 'multiple-choice',
    sourceKind: 'istilah',
    sourceId: 'istilah-jejak-digital',
    sourceLabel: 'Glossary · Digital Footprint',
    topic: 'Boarding Pass Privacy Risk',
    question:
      'Why is posting a photo of your flight boarding pass on public social media stories a privacy risk?',
    options: [
      {
        id: 'a',
        label:
          'The ticket barcode contains booking codes and passenger details that strangers can scan and exploit',
      },
      {
        id: 'b',
        label: 'Airlines automatically cancel all flights for that day',
      },
      {
        id: 'c',
        label: 'Ticket photos consume too much smartphone storage',
      },
      {
        id: 'd',
        label: 'There is no risk as long as the photo was taken at the airport',
      },
    ],
    correctOptionId: 'a',
    explanation:
      'Boarding pass barcodes encode booking references and personal itinerary data that strangers can read to access or tamper with travel records.',
  },
  {
    id: 'q-term-jejak-digital-3',
    type: 'multiple-choice',
    sourceKind: 'istilah',
    sourceId: 'istilah-jejak-digital',
    sourceLabel: 'Glossary · Digital Footprint',
    topic: 'Positive Digital Footprint',
    question:
      'What is the smartest way for students to build a digital footprint that strengthens internship and career prospects?',
    options: [
      {
        id: 'a',
        label:
          'Audit your name on search engines regularly, maintain respectful comments, and showcase project portfolios or educational articles',
      },
      {
        id: 'b',
        label: 'Share your live home location in every public post',
      },
      {
        id: 'c',
        label: 'Post rude remarks on open forums as long as you use an anime avatar',
      },
      {
        id: 'd',
        label: 'Approve every location and microphone permission for all installed apps',
      },
    ],
    correctOptionId: 'a',
    explanation:
      'Recruiters and scholarship reviewers routinely search applicants online. Project portfolios, thoughtful writing, and respectful interactions create a strong impression.',
  },

  // 8. 2FA
  {
    id: 'q-term-2fa-2',
    type: 'multiple-choice',
    sourceKind: 'istilah',
    sourceId: 'istilah-2fa',
    sourceLabel: 'Glossary · 2FA',
    topic: 'Comparing 2FA Strength',
    question:
      'Among the following 2FA methods, which provides the strongest resistance against look-alike phishing websites?',
    options: [
      { id: 'a', label: 'Hardware security keys (USB/NFC) or FIDO2 Passkeys' },
      { id: 'b', label: 'Plain SMS OTP codes alone' },
      { id: 'c', label: 'Security questions asking for your pet’s name' },
      { id: 'd', label: 'Writing verification codes in your social bio' },
    ],
    correctOptionId: 'a',
    explanation:
      'Hardware keys and FIDO2 Passkeys are cryptographically bound to the genuine domain, making them immune to credential harvesting on phishing sites.',
  },
  {
    id: 'q-term-2fa-3',
    type: 'true-false',
    sourceKind: 'istilah',
    sourceId: 'istilah-2fa',
    sourceLabel: 'Glossary · 2FA',
    topic: 'Unexpected 2FA Prompts',
    question:
      'True or False: If an unexpected 2FA login approval prompt appears on your phone while you are not signing in, you should deny it immediately and change your password.',
    options: [
      { id: 'benar', label: 'True' },
      { id: 'salah', label: 'False' },
    ],
    correctOptionId: 'benar',
    explanation:
      'True. Unexpected 2FA prompts indicate someone already holds your password and is trying to break in. Deny the request and update your password right away.',
  },

  // 9. Misinformation vs Disinformation
  {
    id: 'q-term-misinfo-disinfo-2',
    type: 'multiple-choice',
    sourceKind: 'istilah',
    sourceId: 'istilah-misinformasi-disinformasi',
    sourceLabel: 'Glossary · Misinformation vs Disinformation',
    topic: 'Example of Misinformation',
    question:
      'A family chat member forwards an inaccurate emergency medical tip with sincere intentions to help because they did not realize it was false. This is an example of...',
    options: [
      { id: 'a', label: 'Misinformation' },
      { id: 'b', label: 'Planned Disinformation' },
      { id: 'c', label: 'Vishing' },
      { id: 'd', label: 'Doxing' },
    ],
    correctOptionId: 'a',
    explanation:
      'Because the claim is false yet shared without malicious intent to deceive, it is classified as Misinformation—and should still be politely corrected.',
  },
  {
    id: 'q-term-misinfo-disinfo-3',
    type: 'true-false',
    sourceKind: 'istilah',
    sourceId: 'istilah-misinformasi-disinformasi',
    sourceLabel: 'Glossary · Misinformation vs Disinformation',
    topic: 'Correcting Mistakes',
    question:
      'True or False: If you accidentally share a claim in a group chat that later turns out to be inaccurate, the most responsible step is to post a polite correction promptly.',
    options: [
      { id: 'benar', label: 'True' },
      { id: 'salah', label: 'False' },
    ],
    correctOptionId: 'benar',
    explanation:
      'True. Posting an honest, respectful correction stops peers from continuing to believe or forward inaccurate information.',
  },

  // 10. Social Engineering
  {
    id: 'q-term-social-engineering-2',
    type: 'multiple-choice',
    sourceKind: 'istilah',
    sourceId: 'istilah-social-engineering',
    sourceLabel: 'Glossary · Social Engineering',
    topic: 'Baiting Technique',
    question:
      'A website offers free pirated design software bundled with malware that steals saved browser passwords. In Social Engineering, this tempting lure is called...',
    options: [
      { id: 'a', label: 'Baiting' },
      { id: 'b', label: 'Echo Chamber' },
      { id: 'c', label: 'Lateral Reading' },
      { id: 'd', label: 'Deanonymization' },
    ],
    correctOptionId: 'a',
    explanation:
      'Baiting exploits curiosity or the desire for freebies (such as pirated software or dropped USB sticks) to trick victims into running malware.',
  },
  {
    id: 'q-term-social-engineering-3',
    type: 'multiple-choice',
    sourceKind: 'istilah',
    sourceId: 'istilah-social-engineering',
    sourceLabel: 'Glossary · Social Engineering',
    topic: 'Quid Pro Quo',
    question:
      'A scammer posing as campus IT support offers free Wi-Fi repairs or account recovery in exchange for a student’s password. This Social Engineering technique is called...',
    options: [
      { id: 'a', label: 'Quid Pro Quo' },
      { id: 'b', label: 'Clickbait' },
      { id: 'c', label: 'Deepfake Face-Swap' },
      { id: 'd', label: 'Filter Bubble' },
    ],
    correctOptionId: 'a',
    explanation:
      'Quid Pro Quo promises helpful technical support or a free service in exchange for surrendering account credentials or device access.',
  },
];
