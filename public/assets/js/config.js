/**
 * CLIENT CONFIGURATION
 * --------------------
 * Change client-specific content here. Keep quotation marks and commas intact.
 * File paths are relative so this template works from any folder.
 * Parent names, event times and venues below are dummy values.
 */

window.INVITATION_CONFIG = {
  site: {
    title: "Ishani & Kabir — Wedding Invitation",
    description:
      "You are warmly invited to celebrate the wedding of Ishani and Kabir.",
  },

  // Studio branding (footer credit).
  brand: {
    name: "Velora",
    // Country code + number, digits only (used for the wa.me link).
    whatsappNumber: "917025423395",
    whatsappDisplay: "+91 70254 23395",
    whatsappMessage:
      "Hi Velora! I saw your wedding invitation templates and I'm interested. I'd like to get a wedding e-invitation made for us. Could you please share the details?",
  },

  couple: {
    brideInitial: "I",
    groomInitial: "K",
    bride: {
      name: "Ishani",
      relation: "Daughter of",
      parents: "Mr. Alok & Mrs. Sunanda Mishra",
    },
    groom: {
      name: "Kabir",
      relation: "Son of",
      parents: "Mr. Naresh & Mrs. Pooja Saxena",
    },
  },

  copy: {
    bismillah: "॥ श्री गणेशाय नमः ॥",
    bismillahTranslation:
      "",
    welcomeLine: "With joyful hearts, we invite you\nto the wedding celebration of",
    invitation:
      "",
    heroClosing: "",
    welcomeTitle: "Beautiful Beginning",
    welcomeBody:
      "With hearts full of joy, our families warmly invite you to celebrate the wedding of Ishani and Kabir — a celebration of love, blessings, and togetherness.",
    gifts: "",
    closing: "We can’t wait to celebrate this special beginning with you.",
    joiner: "&",
    closingDetails: "",
  },

  // Every small heading and button text of the card.
  labels: {
    openLabel: "",
    scroll: "Scroll",
    scratchEyebrow: "A date to hold close",
    scratchHeading: "Scratch to Reveal",
    scratchNote: "Use your finger or cursor to uncover the moment.",
    inviteKicker: "You’re Invited!",
    revealedHeading: "Our forever begins",
    revealedNote: "Save the date — we would be honoured to have you with us.",
    galleryEyebrow: "Our story",
    galleryTitle: "Moments, softly held",
    countdownEyebrow: "Until the wedding",
    countdownTitle: "Counting every heartbeat",
    days: "days",
    hours: "hours",
    minutes: "minutes",
    seconds: "seconds",
    programEyebrow: "The celebration",
    programTitle: "Our Wedding Day",
    venueEyebrow: "The venue",
    mapButton: "View on Google Maps",
    dressEyebrow: "Dress code",
    eventsEyebrow: "The Festivities",
    eventsTitle: "Days filled with joy",
    eventMapButton: "View on Google Maps",
    giftsEyebrow: "With all our hearts",
    giftsTitle: "Your presence is our present",
    musicLabel: "Music",
  },

  wedding: {
    // Use a valid ISO date with the local UTC offset for an accurate countdown.
    isoDate: "2027-05-12T19:30:00+05:30",
    date: "May 12, 2027",
    day: "Wednesday",
    time: "07:30 PM",
    timezone: "IST",
  },

  media: {
    // Replace these files inside the /media folder.
    introVideo: "./media/intro.mp4",
    introPoster: "./media/intro-poster.webp",
    music: "./media/music.mp3",

    // Gallery stays hidden while this list is empty.
    gallery: [],
  },

  program: [
    {
      time: "7:00 PM",
      title: "Guest Arrival",
      note: "Welcome refreshments",
    },
    {
      time: "08:00 PM",
      title: "Jaimala",
      note: "Exchange of garlands",
    },
    {
      time: "09:00 PM",
      title: "Dinner",
      note: "A feast shared with love",
    },
    {
      time: "10:30 PM",
      title: "Pheras",
      note: "Seven sacred vows",
    },
  ],

  venue: {
    name: "The Royal Lotus Banquet",
    address:
      "Vipin Khand, Gomti Nagar, Lucknow",
    mapUrl: "https://www.google.com/maps/search/?api=1&query=Vipin+Khand+Gomti+Nagar+Lucknow",
  },

dressCode: {
  title: "Festive Formal",
  description:
    "Traditional or formal attire is encouraged. Sarees, lehengas, anarkalis, sherwanis, kurtas, suits, and formal dresses are all welcome. We kindly ask guests to avoid overly casual attire and white or ivory.",
  swatches: [
    "#5D4C3E",
    "#8F917D",
    "#AE845E",
    "#8C6254",
    "#D8C7B5",
  ],
},

  // Shown in "The Festivities" section.
  preWeddingEvents: [
    {
      name: "Haldi",
      date: "Monday, May 10, 2027",
      time: "11:00 AM",
      location: "Mishra Residence, Indira Nagar, Lucknow",
      mapLink: "https://www.google.com/maps/search/?api=1&query=Indira+Nagar+Lucknow",
    },
    {
      name: "Baraat",
      date: "Wednesday, May 12, 2027",
      time: "05:30 PM",
      location: "The Royal Lotus Banquet, Vipin Khand, Gomti Nagar, Lucknow",
      mapLink: "https://www.google.com/maps/search/?api=1&query=Vipin+Khand+Gomti+Nagar+Lucknow",
    },
  ],

  rsvp: {
    deadline: "Kindly respond by April 20, 2027",
    contact: "For assistance, call +91 70254 23395",
    fields: {
      name: "Your full name",
      email: "Email address",
      attendance: ["Joyfully accepts", "Regretfully declines"],
      guests: ["1 guest", "2 guests", "3 guests", "4 guests"],
      note: "Dietary notes or a message for the couple",
    },
  },

theme: {
  ivory: "#F3F0E9",       /* pearl bridal ivory */
  plum: "#5D4C3E",        /* deep warm cocoa */
  lavender: "#D8C7B5",    /* champagne blush */
  mauve: "#8C6254",       /* readable dusty rose */
  lilac: "#8F917D",       /* muted sage */
  champagne: "#AE845E",   /* antique gold */
},
};
