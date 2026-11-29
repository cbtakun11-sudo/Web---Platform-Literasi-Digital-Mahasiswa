import type { CivicItem, PancasilaPrinciple } from '../../types/literacy';

export const HERO_IMAGE_EN = {
  src: '/src/assets/images/hero_literasi_digital_1795886916239.jpg',
  darkSrc: '/src/assets/images/hero_literasi_digital_dark.png',
  alt: 'Minimalist illustration of two university students reading and verifying digital information with a magnifying glass and shield',
};

export const ETHICS_IMAGE_EN = {
  src: '/src/assets/images/etika_pancasila_digital_1795886919805.jpg',
  alt: 'Minimalist illustration of five interconnected Pancasila value nodes surrounding an open book and digital shield',
};

export const PANCASILA_PRINCIPLES_EN: PancasilaPrinciple[] = [
  {
    number: 1,
    silaTitle: 'Belief in the One and Only God',
    shortLabel: 'Principle 1',
    digitalValue: 'Respecting beliefs and upholding honest communication',
    explanation:
      'Digital spaces are shared by people of diverse faiths. Maintaining honesty when sharing information and refraining from insulting anyone’s beliefs directly reflects the First Principle.',
    applicationLabel: 'Student Application',
    applicationText:
      'Avoid disparaging comments about others’ worship or beliefs on social media, and honestly cite all sources when completing university assignments.',
  },
  {
    number: 2,
    silaTitle: 'Just and Civilized Humanity',
    shortLabel: 'Principle 2',
    digitalValue: 'Practicing empathy, rejecting cyberbullying, and respecting privacy',
    explanation:
      'Behind every social media account is a real human being with feelings and dignity. Digital ethics calls on us to communicate politely and reject every form of online harassment.',
    applicationLabel: 'Student Application',
    applicationText:
      'Never share a friend’s photos, phone number, or home address without permission, and refuse to mock people going viral online.',
  },
  {
    number: 3,
    silaTitle: 'The Unity of Indonesia',
    shortLabel: 'Principle 3',
    digitalValue: 'Rejecting divisive hoaxes and nurturing social harmony',
    explanation:
      'Fabricated rumors frequently exploit ethnic, regional, or background differences to spark conflict. Students play an active role in keeping digital spaces calm and unifying.',
    applicationLabel: 'Student Application',
    applicationText:
      'Stop forwarding provocative chain messages that attack specific regions or groups, and invite peers to discuss issues calmly.',
  },
  {
    number: 4,
    silaTitle: 'Democracy Guided by Wisdom in Deliberation and Representation',
    shortLabel: 'Principle 4',
    digitalValue: 'Debating respectfully and valuing differing viewpoints',
    explanation:
      'Disagreements in online forums or campus organization chats are completely normal. The spirit of deliberation means presenting evidence-based arguments without personal attacks.',
    applicationLabel: 'Student Application',
    applicationText:
      'When viewpoints differ during an online student organization meeting, present proposals clearly, listen to feedback, and honor the collective decision.',
  },
  {
    number: 5,
    silaTitle: 'Social Justice for All the People of Indonesia',
    shortLabel: 'Principle 5',
    digitalValue: 'Sharing inclusive knowledge access and crediting creators',
    explanation:
      'A fair digital space gives everyone a welcoming chance to learn while honoring creators’ hard work without plagiarizing or harming others.',
    applicationLabel: 'Student Application',
    applicationText:
      'Create educational materials in clear, accessible language for diverse readers, and always credit the original authors or illustrators whose work you use.',
  },
];

export const CITIZEN_RIGHTS_EN: CivicItem[] = [
  {
    id: 'hak-1',
    number: '01.',
    title: 'Right to Accurate and Clear Information',
    description:
      'Every citizen has the right to access truthful information to learn, make informed decisions, and follow current events safely.',
    scenarioLabel: 'Real Application',
    scenarioText:
      'Students check academic notices through official campus channels so they are not misled by unverified rumors.',
  },
  {
    id: 'hak-2',
    number: '02.',
    title: 'Right to Express Opinions Responsibly',
    description:
      'Every citizen has the right to express ideas, write opinions, and participate peacefully in public digital discussions.',
    scenarioLabel: 'Real Application',
    scenarioText:
      'Writing a campus opinion piece or offering public-service feedback with polite language and data-backed reasoning.',
  },
  {
    id: 'hak-3',
    number: '03.',
    title: 'Right to Personal Data Protection and Digital Safety',
    description:
      'Citizens deserve protection from identity misuse, account hijacking, and unauthorized disclosure of personal information.',
    scenarioLabel: 'Real Application',
    scenarioText:
      'Refusing requests to send secret OTP codes or photos of ID cards to unverified parties.',
  },
];

export const CITIZEN_DUTIES_EN: CivicItem[] = [
  {
    id: 'kewajiban-1',
    number: '01.',
    title: 'Duty to Verify Truth Before Sharing',
    description:
      'Citizens have a duty to refrain from spreading hoaxes, slander, or misleading claims that create public anxiety.',
    scenarioLabel: 'Concrete Action',
    scenarioText:
      'Not forwarding prize chain messages or fake emergency alerts before verifying their authenticity.',
  },
  {
    id: 'kewajiban-2',
    number: '02.',
    title: 'Duty to Respect Other Users’ Rights and Dignity',
    description:
      'Online freedom of expression is always balanced by the responsibility to respect others’ privacy, reputation, and well-being.',
    scenarioLabel: 'Concrete Action',
    scenarioText:
      'Asking permission before posting group photos with friends and avoiding harsh or demeaning remarks.',
  },
  {
    id: 'kewajiban-3',
    number: '03.',
    title: 'Duty to Uphold Law, Decency, and Copyright',
    description:
      'Online activities remain bound by legal regulations and academic ethics, including prohibitions against plagiarism and cyber fraud.',
    scenarioLabel: 'Concrete Action',
    scenarioText:
      'Writing honest citations in coursework papers and never claiming someone else’s work as your own.',
  },
];
