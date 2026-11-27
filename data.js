// Fictional sample content for the Me-Hairs prototype. No real people or
// contact details are used here.

const STARTUP = {
  name: "Me-Hairs",
  tagline: "Good hair days start with the right hands.",
  pitch: "Discover hairstylists who understand your texture, your style, and what makes you feel like you."
};

const LISTINGS = [
  {
    id: 1,
    name: "Nia Brooks",
    location: "Downtown Halifax",
    city: "Halifax",
    bio: "Protective styles with a gentle touch and plenty of patience. Come as you are; leave feeling like yourself.",
    specialties: ["Knotless braids", "Cornrows", "Protective styling"],
    hairTypes: ["3C", "4A", "4B", "4C"],
    services: [
      { name: "Medium knotless braids", price: 180 },
      { name: "Cornrow style", price: 85 },
      { name: "Wash and braid prep", price: 45 }
    ],
    rating: 4.9,
    reviews: 38,
    initials: "NB",
    portrait: "portrait-rose",
    verified: true
  },
  {
    id: 2,
    name: "Jules Carter",
    location: "North End Halifax",
    city: "Halifax",
    bio: "Curl specialist creating soft, wearable shapes and helping you build a routine that works between visits.",
    specialties: ["Curl cuts", "Twist-outs", "Wash and go"],
    hairTypes: ["3A", "3B", "3C", "4A"],
    services: [
      { name: "Curl shaping session", price: 95 },
      { name: "Wash and go", price: 75 },
      { name: "Twist-out styling", price: 80 }
    ],
    rating: 4.8,
    reviews: 27,
    initials: "JC",
    portrait: "portrait-gold",
    verified: true
  },
  {
    id: 3,
    name: "Amara King",
    location: "South End Halifax",
    city: "Halifax",
    bio: "Healthy-hair-first silk presses and blowouts, with a focus on heat care and keeping your natural texture thriving.",
    specialties: ["Silk press", "Blowouts", "Trim and care"],
    hairTypes: ["3B", "3C", "4A", "4B", "4C"],
    services: [
      { name: "Silk press", price: 110 },
      { name: "Silk press and trim", price: 135 },
      { name: "Deep conditioning", price: 55 }
    ],
    rating: 5.0,
    reviews: 19,
    initials: "AK",
    portrait: "portrait-lilac",
    verified: true
  },
  {
    id: 4,
    name: "Deja Williams",
    location: "Dartmouth",
    city: "Dartmouth",
    bio: "Loc care rooted in healthy foundations: thoughtful retwists, beautiful styling, and no-rush appointments.",
    specialties: ["Loc retwists", "Loc styling", "Starter locs"],
    hairTypes: ["3C", "4A", "4B", "4C"],
    services: [
      { name: "Loc retwist", price: 90 },
      { name: "Retwist and style", price: 125 },
      { name: "Starter loc consultation", price: 35 }
    ],
    rating: 4.9,
    reviews: 31,
    initials: "DW",
    portrait: "portrait-sage",
    verified: false
  },
  {
    id: 5,
    name: "Imani Rose",
    location: "Central Toronto",
    city: "Toronto",
    bio: "From feed-ins to statement braids, Imani makes protective styling feel personal, comfortable, and easy to maintain.",
    specialties: ["Feed-in braids", "Knotless braids", "Stitch braids"],
    hairTypes: ["3C", "4A", "4B", "4C"],
    services: [
      { name: "Feed-in cornrows", price: 100 },
      { name: "Small knotless braids", price: 240 },
      { name: "Stitch braid set", price: 150 }
    ],
    rating: 4.8,
    reviews: 46,
    initials: "IR",
    portrait: "portrait-peach",
    verified: true
  },
  {
    id: 6,
    name: "Toni Baptiste",
    location: "West End Toronto",
    city: "Toronto",
    bio: "A calm chair, a good conversation, and custom cuts that let your natural curls take up space.",
    specialties: ["Natural cuts", "Tapered cuts", "Coil care"],
    hairTypes: ["3B", "3C", "4A", "4B"],
    services: [
      { name: "Natural shape-up", price: 90 },
      { name: "Tapered cut", price: 100 },
      { name: "Coil care and style", price: 80 }
    ],
    rating: 4.9,
    reviews: 22,
    initials: "TB",
    portrait: "portrait-blue",
    verified: true
  },
  {
    id: 7,
    name: "Zuri James",
    location: "Old Ottawa South",
    city: "Ottawa",
    bio: "Specializing in natural-hair care, scalp comfort, and protective styles that put the health of your hair first.",
    specialties: ["Flat twists", "Two-strand twists", "Natural styling"],
    hairTypes: ["4A", "4B", "4C"],
    services: [
      { name: "Two-strand twists", price: 95 },
      { name: "Flat twist style", price: 75 },
      { name: "Scalp and deep-care session", price: 65 }
    ],
    rating: 4.7,
    reviews: 16,
    initials: "ZJ",
    portrait: "portrait-coral",
    verified: false
  },
  {
    id: 8,
    name: "Milan Clarke",
    location: "Downtown Montréal",
    city: "Montréal",
    bio: "Creative colour and curl styling for clients ready to try something new while keeping their texture healthy.",
    specialties: ["Curly colour", "Balayage", "Curl styling"],
    hairTypes: ["3A", "3B", "3C", "4A"],
    services: [
      { name: "Curl refresh and style", price: 80 },
      { name: "Colour consultation", price: 40 },
      { name: "Curly colour session", price: 195 }
    ],
    rating: 4.8,
    reviews: 24,
    initials: "MC",
    portrait: "portrait-plum",
    verified: true
  }
];
