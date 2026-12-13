// Edit this file to update Bharat Digital Studio details, links, galleries, and services.
export const STUDIO_CONFIG = {
  brandName: "Bharat Digital Studio",
  established: "Established Since 2003",
  tagline: "Weddings, Pre-Wedding Films, Studio Services, Modeling & Baby Photography",
  whatsappNumber: "919672574505",
  phoneRaw: "+919672574505",
  phoneDisplay: "+91 9672574505",
  email: "bharatdigitalstudio.sojat@gmail.com",
  city: "Sojat, Rajasthan 306104",
  address: "Rajpol gate, inside main bazar, Sojat, Rajasthan 306104",
  plusCode: "WMF7+8M Sojat, Rajasthan",
  mapQueryUrl:
    "https://www.google.com/maps/search/?api=1&query=" +
    encodeURIComponent(
      "Bharat Digital Studio, Rajpol gate, inside main bazar, Sojat City, Rajasthan 306104"
    ),
  mapEmbedUrl:
    "https://maps.google.com/maps?q=" +
    encodeURIComponent("Rajpol gate, inside main bazar, Sojat, Rajasthan 306104") +
    "&z=17&output=embed",
  socialLinks: {
    instagram: "https://www.instagram.com/bharat_studio505?fqnt=M3o1a2phM3J5dmN0",
    facebook: "https://www.facebook.com/KhokharStudio",
    youtube: "https://youtube.com/@bharatsojat746?si=41piC-2Dh8XNElOx",
  },
};

export const MODULES = [
  {
    id: "wedding",
    path: "/wedding",
    navLabel: "Weddings",
    title: "Wedding Photography & Videography",
    shortDesc:
      "Wedding Photography, Traditional Photography, Candid Photography, Cinematic Wedding Films and Wedding Highlights.",
    filters: [
      "All",
      "Wedding Photography",
      "Traditional Photography",
      "Candid Photography",
      "Cinematic Wedding Films",
      "Wedding Highlights",
    ],
    packages: [
      {
        name: "Classic Royal Wedding",
        price: "Starting ₹55,000",
        highlights: [
          "Traditional + Candid Coverage",
          "Wedding Highlights & Cinematic Film",
          "Custom Designer Photo Album",
        ],
      },
      {
        name: "Grand Multi-Day Celebration",
        price: "Starting ₹1,15,000",
        highlights: [
          "Multi-Day Ceremonies & Portraits",
          "Cinematic Wedding Films + Highlights",
          "Premium Heirloom Album & Pendrive",
        ],
      },
    ],
  },
  {
    id: "pre-wedding",
    path: "/pre-wedding",
    navLabel: "Pre-Wedding",
    title: "Pre-Wedding Photography & Films",
    shortDesc:
      "Pre-Wedding Photoshoot, Cinematic Pre-Wedding Films and Couple Shoots across heritage and desert locations.",
    filters: [
      "All",
      "Pre-Wedding Photoshoot",
      "Cinematic Pre-Wedding Films",
      "Couple Shoots",
    ],
    packages: [
      {
        name: "Heritage & Couple Shoot",
        price: "Starting ₹18,000",
        highlights: [
          "Half-Day Location Shoot",
          "Edited Couple Stills",
          "Styling & Pose Direction",
        ],
      },
      {
        name: "Pre-Wedding Film & Stills",
        price: "Starting ₹34,000",
        highlights: [
          "Full-Day Scenic Shoot",
          "Cinematic Pre-Wedding Film",
          "Retouched High-Res Gallery",
        ],
      },
    ],
  },
  {
    id: "studio-services",
    path: "/studio-services",
    navLabel: "Studio Services",
    title: "Studio Services",
    shortDesc:
      "Passport Size Photos, Photo Printing, Photo Frames, Photo Albums, Photo Enlargement, Scanning and complete studio counter services.",
    filters: [
      "All",
      "Passport Size Photos",
      "Photo Printing",
      "Photo Frames",
      "Photo Albums",
      "Photo Enlargement",
      "Scanning",
    ],
    packages: [
      {
        name: "Instant Studio & Print Pack",
        price: "Starting ₹150",
        highlights: [
          "Passport Size Photos & Quick Prints",
          "Document & Old Photo Scanning",
          "Same-Day Counter Pickup in Sojat",
        ],
      },
      {
        name: "Framing, Enlargement & Album Pack",
        price: "Starting ₹2,500",
        highlights: [
          "Wall Framing & Photo Enlargement",
          "Custom Event & Family Photo Albums",
          "Color-Balanced Studio Finishing",
        ],
      },
    ],
  },
  {
    id: "modeling",
    path: "/modeling",
    navLabel: "Modeling",
    title: "Modeling Photography",
    shortDesc:
      "Model Portfolio, Fashion Photography, Personal Photoshoots and Professional Portfolio Shoots.",
    filters: [
      "All",
      "Model Portfolio",
      "Fashion Photography",
      "Personal Photoshoots",
      "Professional Portfolio Shoots",
    ],
    packages: [
      {
        name: "Personal & Portfolio Starter",
        price: "Starting ₹10,000",
        highlights: [
          "3 Look Setups",
          "Retouched Portfolio Stills",
          "Studio & Outdoor Lighting",
        ],
      },
      {
        name: "Editorial & Fashion Book",
        price: "Starting ₹22,000",
        highlights: [
          "6 Looks + Styling Guidance",
          "High-Res Retouched Book",
          "Commercial & Agency Ready",
        ],
      },
    ],
  },
  {
    id: "baby",
    path: "/baby",
    navLabel: "Baby & Kids",
    title: "Baby Photography & Videography",
    shortDesc:
      "Newborn Photography, Baby Photoshoots, Birthday Photography, Baby Films and Kids Videography.",
    filters: [
      "All",
      "Newborn Photography",
      "Baby Photoshoots",
      "Birthday Photography",
      "Baby Films",
      "Kids Videography",
    ],
    packages: [
      {
        name: "Newborn & Birthday Shoot",
        price: "Starting ₹11,000",
        highlights: [
          "Gentle Newborn or Birthday Coverage",
          "Curated Family & Baby Stills",
          "Soft Warm Tone Retouching",
        ],
      },
      {
        name: "Baby Film & Milestone Pack",
        price: "Starting ₹19,500",
        highlights: [
          "Baby Films & Kids Videography",
          "Edited Photo Collection",
          "Mini Keepsake Prints",
        ],
      },
    ],
  },
];

export const GALLERY_ITEMS = [
  // 1. Wedding Photography & Videography
  {
    id: "wed-1",
    moduleId: "wedding",
    category: "Wedding Photography",
    title: "Royal Rajasthani Wedding Portrait",
    location: "Heritage Haveli Courtyard, Sojat & Jodhpur",
    image:
      "https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&w=1200&q=85",
  },
  {
    id: "wed-2",
    moduleId: "wedding",
    category: "Traditional Photography",
    title: "Sacred Mandap & Marwar Wedding Rituals",
    location: "Royal Palace Mandap, Rajasthan",
    image:
      "https://images.unsplash.com/photo-1606216794074-735e91aa2c92?auto=format&fit=crop&w=1200&q=85",
  },
  {
    id: "wed-3",
    moduleId: "wedding",
    category: "Candid Photography",
    title: "Bridal Laughter & Candid Celebration",
    location: "Heritage Palace Veranda, Rajasthan",
    image:
      "https://images.unsplash.com/photo-1583939003579-730e3918a45a?auto=format&fit=crop&w=1200&q=85",
  },
  {
    id: "wed-4",
    moduleId: "wedding",
    category: "Cinematic Wedding Films",
    title: "Twilight Baraat & Royal Courtyard Film Frame",
    location: "Udaipur & Jodhpur Heritage Venue",
    image:
      "https://images.unsplash.com/photo-1519225421980-715cb0215aed?auto=format&fit=crop&w=1200&q=85",
  },
  {
    id: "wed-5",
    moduleId: "wedding",
    category: "Wedding Highlights",
    title: "Golden Diyas & Evening Celebration Highlights",
    location: "Sandstone Fort Courtyard, Rajasthan",
    image:
      "https://images.unsplash.com/photo-1511285560929-80b456fea0bc?auto=format&fit=crop&w=1200&q=85",
  },

  // 2. Pre-Wedding Photography & Films
  {
    id: "pre-1",
    moduleId: "pre-wedding",
    category: "Pre-Wedding Photoshoot",
    title: "Golden Hour Thar Desert Couple Shoot",
    location: "Sam Sand Dunes, Jaisalmer",
    image:
      "https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&w=800&q=72&fm=webp",
  },
  {
    id: "pre-2",
    moduleId: "pre-wedding",
    category: "Cinematic Pre-Wedding Films",
    title: "Jharokha & Sandstone Fort Love Story",
    location: "Mehrangarh & Haveli Archway, Rajasthan",
    image:
      "https://images.unsplash.com/photo-1522673607200-164d1b6ce486?auto=format&fit=crop&w=800&q=72&fm=webp",
  },
  {
    id: "pre-3",
    moduleId: "pre-wedding",
    category: "Couple Shoots",
    title: "Sunset Horizon Walk in Traditional Attire",
    location: "Desert Dunes & Lake Pichola, Rajasthan",
    image:
      "https://images.unsplash.com/photo-1529634806980-85c3dd6d34ac?auto=format&fit=crop&w=800&q=72&fm=webp",
  },

  // 3. Studio Services
  {
    id: "srv-1",
    moduleId: "studio-services",
    category: "Passport Size Photos",
    title: "Studio Prints, Framing & Official Portraits",
    location: "Bharat Digital Studio, Rajpol Gate, Sojat",
    image:
      "https://images.unsplash.com/photo-1513519245088-0e12902e5a38?auto=format&fit=crop&w=800&q=72&fm=webp",
  },
  {
    id: "srv-2",
    moduleId: "studio-services",
    category: "Photo Printing",
    title: "High-Resolution Gloss & Matte Lab Prints",
    location: "Sojat Studio Printing Lab",
    image:
      "https://images.unsplash.com/photo-1516035069371-29a1b244cc32?auto=format&fit=crop&w=800&q=72&fm=webp",
  },
  {
    id: "srv-3",
    moduleId: "studio-services",
    category: "Photo Frames",
    title: "Royal Wooden & Decorative Wall Photo Frames",
    location: "Main Bazar Studio, Sojat",
    image:
      "https://images.unsplash.com/photo-1513519245088-0e12902e5a38?auto=format&fit=crop&w=800&q=72&fm=webp",
  },
  {
    id: "srv-4",
    moduleId: "studio-services",
    category: "Photo Albums",
    title: "Custom Karizma & Royal Wedding Photo Albums",
    location: "Bharat Digital Studio, Sojat",
    image:
      "https://images.unsplash.com/photo-1544716278-ca5e3f4abd8c?auto=format&fit=crop&w=800&q=72&fm=webp",
  },
  {
    id: "srv-5",
    moduleId: "studio-services",
    category: "Photo Enlargement",
    title: "Large Family Portrait & Canvas Enlargements",
    location: "Rajpol Gate Studio, Sojat",
    image:
      "https://images.unsplash.com/photo-1452587925148-ce544e77e70d?auto=format&fit=crop&w=800&q=72&fm=webp",
  },
  {
    id: "srv-6",
    moduleId: "studio-services",
    category: "Scanning",
    title: "Old Photo Restoration & Document Scanning",
    location: "Bharat Digital Studio, Sojat",
    image:
      "https://images.unsplash.com/photo-1502920917128-1aa500764cbd?auto=format&fit=crop&w=800&q=72&fm=webp",
  },

  // 4. Modeling Photography
  {
    id: "mod-1",
    moduleId: "modeling",
    category: "Model Portfolio",
    title: "Rajasthani Couture & Ethnic Model Portfolio",
    location: "Heritage Courtyard, Jaipur & Jodhpur",
    image:
      "https://images.unsplash.com/photo-1610030469983-98e550d6193c?auto=format&fit=crop&w=1200&q=85",
  },
  {
    id: "mod-2",
    moduleId: "modeling",
    category: "Fashion Photography",
    title: "Editorial Fashion & Lookbook Frame",
    location: "Heritage Terrace, Rajasthan",
    image:
      "https://images.unsplash.com/photo-1524504388940-b1c1722653e1?auto=format&fit=crop&w=1200&q=85",
  },
  {
    id: "mod-3",
    moduleId: "modeling",
    category: "Personal Photoshoots",
    title: "Golden Hour Personal Outdoor Portrait",
    location: "Sojat & Jodhpur Heritage Steps",
    image:
      "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=1200&q=85",
  },
  {
    id: "mod-4",
    moduleId: "modeling",
    category: "Professional Portfolio Shoots",
    title: "Studio Lighting Actor & Talent Headshot",
    location: "Bharat Digital Studio Set, Sojat",
    image:
      "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&w=1200&q=85",
  },

  // 5. Baby Photography & Videography
  {
    id: "bab-1",
    moduleId: "baby",
    category: "Newborn Photography",
    title: "Cozy Traditional Wrap Newborn Portrait",
    location: "Warm Daylight Studio, Sojat",
    image:
      "https://images.unsplash.com/photo-1519689680058-324335c77eba?auto=format&fit=crop&w=800&q=72&fm=webp",
  },
  {
    id: "bab-2",
    moduleId: "baby",
    category: "Baby Photoshoots",
    title: "Little Prince & Princess Milestone Shoot",
    location: "Bharat Digital Studio, Sojat",
    image:
      "https://images.unsplash.com/photo-1555252333-9f8e92e65df9?auto=format&fit=crop&w=800&q=72&fm=webp",
  },
  {
    id: "bab-3",
    moduleId: "baby",
    category: "Birthday Photography",
    title: "First Birthday Celebration & Cake Smash",
    location: "Banquet & Garden Venue, Sojat",
    image:
      "https://images.unsplash.com/photo-1530103862676-de8c9debad1d?auto=format&fit=crop&w=800&q=72&fm=webp",
  },
  {
    id: "bab-4",
    moduleId: "baby",
    category: "Baby Films",
    title: "Keepsake Family & Baby Story Film",
    location: "Home & Courtyard, Rajasthan",
    image:
      "https://images.unsplash.com/photo-1503454537195-1dcabb73ffb9?auto=format&fit=crop&w=800&q=72&fm=webp",
  },
  {
    id: "bab-5",
    moduleId: "baby",
    category: "Kids Videography",
    title: "Joyful Kids Outdoor Motion & Highlights",
    location: "Heritage Garden, Rajasthan",
    image:
      "https://images.unsplash.com/photo-1476703993599-0035a21b17a9?auto=format&fit=crop&w=800&q=72&fm=webp",
  },
];
