/**
 * Optional conversation screenshots & structured chapter content.
 *
 * To add real screenshots:
 * 1. Save image files in `public/assets/screenshots/`
 * 2. Add entries below like:
 *    { src: '/assets/screenshots/instagram-1.png', alt: 'Our funny Instagram chat' }
 *
 * Missing or empty lists remain gracefully hidden.
 */
export const OPTIONAL_ASSETS = {
  instagramScreenshots: [
    // { src: '/assets/screenshots/instagram-1.png', alt: 'Funny Instagram chat memory' },
  ],
  careScreenshots: [
    // { src: '/assets/screenshots/care-1.png', alt: 'Comforting message from Putta Kanda' },
  ],
};

export const DEFAULT_MUSIC_VOLUME = 0.22;
export const TOTAL_CHAPTERS = 12;

export const CHAPTER_LIST = [
  { id: 1, title: 'Welcome, Putta Kanda.' },
  { id: 2, title: 'Why I Created This.' },
  { id: 3, title: 'Our Mysuru Memories.' },
  { id: 4, title: 'Instagram and Playful Flirting.' },
  { id: 5, title: 'A Beautiful Day Together.' },
  { id: 6, title: 'Leaving Mysuru.' },
  { id: 7, title: 'Your Care and Messages.' },
  { id: 8, title: 'How I Changed and My January 2nd Hope.' },
  { id: 9, title: 'My Sincere Apology.' },
  { id: 10, title: 'My Promises.' },
  { id: 11, title: 'Our Pure Friendship.' },
  { id: 12, title: 'One Last Thing.' },
];

export const MYSURU_MEMORIES = [
  {
    id: 'coffee',
    title: 'Our Coffee Time ☕',
    description: 'A simple cup of coffee and beautiful company.',
  },
  {
    id: 'pav-bhaji',
    title: 'The Pav Bhaji Moment',
    description: 'Do you remember how I held it?',
  },
  {
    id: 'badam-milk',
    title: 'Our Badam Milk',
    description: 'Little moments worth remembering.',
  },
  {
    id: 'roaming',
    title: 'Roaming Around Mysuru',
    description: 'Exploring the city together.',
  },
];

export const VIBE_CARDS = [
  { emoji: '😂', title: 'Endless Laughter 😂' },
  { emoji: '😜', title: 'Playful Teasing 😜' },
  { emoji: '🤭', title: 'Funny Flirting 🤭' },
  { emoji: '🫂', title: 'Pure Friendship 🫂' },
];

/** Exact verbatim original messages from Shambhavi — do not alter spelling, punctuation, or emojis. */
export const ORIGINAL_MESSAGES = [
  "Kote ra stop thinking negative okay something good will definitely happen and also stop frustrating for everything ra 🫂 everything will be alright if you feel sad you can share with me but don't get frustrated for everything",
  "You have me please don't overthink don't get frustrated you were soo chilling and you are taking things so lightly before but what happen now you are getting soo serious about everything and also you are not so active like before",
];

export const APPRECIATION_ITEMS = [
  { icon: '👀', text: 'You Notice Me.' },
  { icon: '🫂', text: 'You Comfort Me.' },
  { icon: '💛', text: 'You Understand Me.' },
  { icon: '🌟', text: 'You Believe in Me.' },
  { icon: '✨', text: 'You Remind Me Who I Am.' },
  { icon: '🌻', text: 'You Make Me Feel Appreciated.' },
];

export const OLD_KOTE_TRAITS = [
  { icon: '✨', text: 'Cheerful and active.' },
  { icon: '💬', text: 'Funny conversations.' },
  { icon: '🤭', text: 'Playful flirting.' },
  { icon: '🍃', text: 'Taking things lightly.' },
  { icon: '💛', text: 'Enjoying little moments.' },
];

export const RECENT_KOTE_TRAITS = [
  'Overthinking.',
  'Negative thoughts.',
  'Getting frustrated.',
  'Unnecessary expectations.',
  'Less active and cheerful.',
];

export const PROMISES = [
  {
    id: 1,
    icon: '💬',
    title: 'Promise 1 — I Will Always Stay Connected With You 💬',
    body: 'I will make time to talk to you, share my feelings and continue our beautiful conversations.',
  },
  {
    id: 2,
    icon: '🫂',
    title: 'Promise 2 — I Will Take Care of You 🫂',
    body: "Just like you take care of me when I'm feeling low, I want to be there for you whenever you need someone to listen, understand or comfort you.",
  },
  {
    id: 3,
    icon: '⭐',
    title: 'Promise 3 — I Will Give You More Priority ⭐',
    body: 'I will make more time for you, appreciate your presence and give our friendship the importance it deserves.',
  },
  {
    id: 4,
    icon: '🌱',
    title: 'Promise 4 — I Will Change Myself 🌱',
    body: 'I will work on my negative thoughts, overthinking, frustration and unnecessary expectations. I genuinely want to become a better version of myself.',
  },
  {
    id: 5,
    icon: '😜',
    title: 'Promise 5 — I Will Bring Back the Old Kote 😜',
    body: 'The funny Kote, the cheerful Kote, the mischievous Kote who used to tease you, flirt playfully and make you laugh.',
  },
  {
    id: 6,
    icon: '🤝',
    title: 'Promise 6 — I Will Understand You Better 🤝',
    body: 'I will respect your feelings, your responsibilities, your time and your personal space.',
  },
  {
    id: 7,
    icon: '🌈',
    title: 'Promise 7 — I Will Not Repeat My Mistakes 🌈',
    body: 'I will learn from what happened and make a genuine effort not to hurt you again through my words or actions.',
  },
  {
    id: 8,
    icon: '💛',
    title: 'Promise 8 — I Will Cherish Our Friendship 💛',
    body: 'I will appreciate your care, your kindness, our funny conversations and every beautiful memory we create together.',
  },
];

export const FRIENDSHIP_INGREDIENTS = [
  { emoji: '😂', label: 'Endless Laughter 😂' },
  { emoji: '😜', label: 'Playful Flirting 😜' },
  { emoji: '🤭', label: 'Funny Teasing 🤭' },
  { emoji: '🫂', label: 'Genuine Care 🫂' },
  { emoji: '🤝', label: 'Mutual Understanding 🤝' },
  { emoji: '☕', label: 'Beautiful Memories ☕' },
  { emoji: '🌻', label: 'Comfort and Happiness 🌻' },
  { emoji: '💛', label: 'Pure Friendship 💛' },
];
