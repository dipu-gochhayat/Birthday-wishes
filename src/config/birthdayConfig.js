// ============================================================================
// BIRTHDAY WEBSITE CONFIGURATION
// Customize the name, passcode, ages, photos, butterfly quotes,
// scrapbook pages, and iMessage texts right here!
// ============================================================================

export const birthdayConfig = {
  // 6-digit password on the opening lock screen (DDMMYY of your first meet date)
  firstMeetPasscode: '230624',

  // Person's name & birthday ages (shown in Curtain Stage & Hero Section)
  recipientName: 'Sweety',
  previousAge: 19,
  newAge: 20,

  // Hero Ribbon Section copy
  heroDescription:
    'Wishing you a day filled with warmth, laughter, and unforgettable memories, Sweety. Every single moment with you is a treasure I hold close to my heart. Hover over the memories to bring them to color.',

  // Music Player pill (plays public/music.mp3 in a continuous loop)
  music: {
    title: 'Hey Shona',
    artist: 'For My Sweety ♥',
    audioUrl: '/music.mp3',
    coverPhoto: '/photos/photo-1.jpg',
  },

  // Random replacement images in public/photos/
  photos: [
    { src: '/photos/photo-1.jpg', caption: 'Cute ❤️', tag: 'Sweetheart' },
    { src: '/photos/photo-2.jpg', caption: 'Cutie 🌷', tag: 'Gorgeous' },
    { src: '/photos/photo-3.jpg', caption: 'My Love 💕', tag: 'Forever' },
    { src: '/photos/photo-4.jpg', caption: 'Dream Girl ✨', tag: 'Radiant' },
    { src: '/photos/photo-5.jpg', caption: 'Sunshine 😊', tag: 'Golden Glow' },
    { src: '/photos/photo-6.jpg', caption: 'Beautiful 🌸', tag: 'My World' },
    { src: '/photos/photo-7.jpg', caption: 'Precious 💖', tag: 'Pure Magic' },
    { src: '/photos/photo-8.jpg', caption: 'Angel 🦋', tag: 'Adored' },
    { src: '/photos/photo-9.jpg', caption: 'My Heart 💘', tag: 'Always' },
    { src: '/photos/photo-10.jpg', caption: 'Princess 👑', tag: 'Lovely' },
    { src: '/photos/photo-11.jpg', caption: 'Starlight 🌟', tag: 'Dreamy' },
    { src: '/photos/photo-12.jpg', caption: 'Sweetest 🍓', tag: 'Joyful' },
    { src: '/photos/photo-13.jpg', caption: 'Soulmate 💫', tag: 'Beloved' },
    { src: '/photos/photo-14.jpg', caption: 'Best Smile 😊', tag: 'Happiness' },
    { src: '/photos/photo-15.jpg', caption: 'Moonlight 🌙', tag: 'Serene' },
    { src: '/photos/photo-16.jpg', caption: 'Special ✨', tag: 'Cherished' },
    { src: '/photos/photo-17.jpg', caption: 'Mine ❤️', tag: 'Sweety' },
  ],

  // Polaroid Pinboard items (draggable cards with red heart pins)
  polaroids: [
    { id: 1, photoIndex: 0, caption: 'Cute ❤️', x: 7, y: 10, rotate: -7 },
    { id: 2, photoIndex: 1, caption: 'Cutie 🌷', x: 32, y: 6, rotate: 5 },
    { id: 3, photoIndex: 2, caption: 'My Love 💕', x: 57, y: 9, rotate: -4 },
    { id: 4, photoIndex: 3, caption: 'Dream Girl ✨', x: 78, y: 12, rotate: 6 },
    { id: 5, photoIndex: 4, caption: 'Sunshine 😊', x: 14, y: 52, rotate: 5 },
    { id: 6, photoIndex: 5, caption: 'Beautiful 🌸', x: 39, y: 50, rotate: -6 },
    { id: 7, photoIndex: 6, caption: 'Forever 💫', x: 63, y: 54, rotate: 4 },
    { id: 8, photoIndex: 7, caption: 'Soulmate 💖', x: 80, y: 50, rotate: -5 },
  ],

  // Interactive Butterfly Secret Messages (shown on click)
  butterflies: [
    {
      id: 1,
      x: 24,
      y: 28,
      color: '#f472b6',
      accent: '#fbcfe8',
      message:
        "Looks like you're really good at catching butterflies, Sweety... no wonder you caught my heart so easily. ❤️",
    },
    {
      id: 2,
      x: 50,
      y: 36,
      color: '#a78bfa',
      accent: '#ddd6fe',
      message:
        'Every time you smile, the whole world feels softer, brighter, and infinitely happier. ✨',
    },
    {
      id: 3,
      x: 74,
      y: 38,
      color: '#fb7185',
      accent: '#fecdd3',
      message:
        'You deserve every bit of love, magic, and joy on your 20th birthday and every day after. 🌸',
    },
    {
      id: 4,
      x: 28,
      y: 74,
      color: '#60a5fa',
      accent: '#bfdbfe',
      message:
        'No matter how many birthdays pass, you will always be my favorite person in every room. 💕',
    },
    {
      id: 5,
      x: 55,
      y: 78,
      color: '#fbbf24',
      accent: '#fde68a',
      message:
        'Here is to another year of laughing together, dreaming big, and making memories. 🥂',
    },
  ],

  // iPhone iMessage Finale Configuration
  chat: {
    contactName: 'My Love ❤️',
    statusText: 'iMessage • online now',
    avatar: '/photos/photo-1.jpg',
    timestamp: 'TODAY 8:04 PM',
    incomingNote: "Today's my day ✨",
    messages: [
      'Happpyyyyyy birthday Sweetyyy 💛',
      'To meri love aaj tmhara bday hai, so ye wala toh bilkul special banana chahta hu ❤️',
      'Thank you for bringing endless warmth, smiles, and magic into my life every single day ✨',
      'I love you forever and always! Happy 20th Birthday my Sweety 🎂💖',
    ],
  },
};
