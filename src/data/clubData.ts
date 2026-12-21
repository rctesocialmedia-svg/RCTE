// src/data/clubData.ts
// Centralized configuration for the Rotaract Club of Thane East (RCTE) website.
// Replace clearly marked placeholder entries with verified club records and assets in public/images/.

export type ThemeInfo = {
  name: string;
  tagline: string;
  rotaryYear: string;
  artwork: string;
};

export type SocialLinks = {
  instagram: string;
  instagramHandle: string;
  linkedin: string;
  whatsapp: string;
};

export type Metric = {
  label: string;
  value: string;
  note: string;
  isPlaceholder?: boolean;
};

export type Project = {
  title: string;
  category: string;
  month: string;
  description: string;
  image?: string;
  images?: string[];
  isPlaceholder?: boolean;
};

export type TeamMember = {
  name: string;
  role: string;
  group?: 'CORE' | 'BOD';
  bio?: string;
  avatar?: string;
  initials?: string;
  isPlaceholder?: boolean;
};

export type Event = {
  title: string;
  date: string; // ISO date string when confirmed, or "TBD"
  description: string;
  image?: string;
  isPlaceholder?: boolean;
};

export type GalleryItem = {
  src?: string;
  alt: string;
  caption?: string;
  isPlaceholder?: boolean;
};

export type ContactInfo = {
  email: string;
  phone: string;
  address: string;
  isEmailPlaceholder?: boolean;
  isPhonePlaceholder?: boolean;
};

export const clubData = {
  clubName: "Rotaract Club of Thane East",
  shortName: "RCTE",
  district: "Rotary District 3142",
  parentClub: "Rotary Club of Thane East",

  theme: {
    name: "YOLO",
    tagline: "Don't Just Live, Make It Count",
    rotaryYear: "RY 2026–27",
    artwork: "/images/theme-yolo.png",
  } as ThemeInfo,

  social: {
    instagram: "https://www.instagram.com/rc_thaneeast",
    instagramHandle: "@rc_thaneeast",
    linkedin: "https://www.linkedin.com/company/rcthaneeast/",
    whatsapp: "https://whatsapp.com/channel/0029Vb9CwbwISTkJMwllt31s", 
  } as SocialLinks,

  metrics: [
    {
      label: "Active Members",
      value: "33",
      note: "Awaiting verified RY 2026–27 roster count",
      isPlaceholder: true,
    },
    {
      label: "Projects Completed",
      value: "350+",
      note: "Awaiting verified club archive total",
      isPlaceholder: true,
    },
    {
      label: "Service Hours",
      value: "2K+",
      note: "Awaiting verified service log",
      isPlaceholder: true,
    },
  ] as Metric[],

  projects: [
    {
      title: "Beast Cup 5.0",
      category: "SPORTS",
      month: "RY 2026–27",
      description:
        "RCTE's flagship sporting tournament encouraging sportsmanship, teamwork, and fellowship.",
      image: "/images/Projects/Sports/Beast_cup_5.0/IMG_9404.JPG",
      images: ["/images/Projects/Sports/Beast_cup_5.0/IMG_9404.JPG"],
      isPlaceholder: false,
    },
    {
      title: "Project Hope on Streets",
      category: "COMMUNITY SERVICE",
      month: "RY 2026–27",
      description:
        "Street dog welfare initiative, including neon collaring and community care.",
      image: "/images/Projects/community service/Hope_on_Streets/IMG_2808.JPG",
      images: [
        "/images/Projects/community service/Hope_on_Streets/IMG_2808.JPG",
        "/images/Projects/community service/Hope_on_Streets/IMG_2816.JPG",
        "/images/Projects/community service/Hope_on_Streets/IMG_2818.JPG",
      ],
      isPlaceholder: false,
    },
    {
      title: "Mahotsav 5.0",
      category: "PRM",
      month: "RY 2026–27",
      description:
        "A club celebration organised by RCTE in collaboration with Magical Vibes.",
      image: "/images/Projects/PRM/Mahotsav5.0/IMG_1139.JPG",
      images: [
        "/images/Projects/PRM/Mahotsav5.0/IMG_1139.JPG",
        "/images/Projects/PRM/Mahotsav5.0/IMG_9014.JPG",
      ],
      isPlaceholder: false,
    },
    {
      title: "Tree Plantation Drive",
      category: "COMMUNITY SERVICE",
      month: "Jul 2026",
      description:
        "Environmental sustainability drive planting saplings across local community spaces.",
      image: "/images/Projects/community service/tree_plantation/IMG-20260718-WA0140.jpg",
      images: [
        "/images/Projects/community service/tree_plantation/IMG-20260718-WA0140.jpg",
        "/images/Projects/community service/tree_plantation/IMG-20260718-WA0143.jpg",
        "/images/Projects/community service/tree_plantation/IMG-20260718-WA0145.jpg",
        "/images/Projects/community service/tree_plantation/IMG-20260718-WA0147.jpg",
      ],
      isPlaceholder: false,
    },
    {
      title: "Mayechi",
      category: "COMMUNITY SERVICE",
      month: "RY 2026–27",
      description:
        "Community care and outreach initiative spreading warmth and support.",
      image: "/images/Projects/community service/Mayechi/IMG_3521.JPG",
      images: [
        "/images/Projects/community service/Mayechi/IMG_3521.JPG",
        "/images/Projects/community service/Mayechi/IMG_3558.JPG",
        "/images/Projects/community service/Mayechi/IMG_3566.JPG",
      ],
      isPlaceholder: false,
    },
    {
      title: "Aapli Pahat",
      category: "CLUB SERVICE",
      month: "Nov 2026",
      description:
        "Community outreach and festive morning initiative bringing members and citizens together.",
      image: "/images/Projects/club service/aapli_pahat/IMG-20261108-WA0021.jpg",
      images: [
        "/images/Projects/club service/aapli_pahat/IMG-20261108-WA0021.jpg",
        "/images/Projects/club service/aapli_pahat/IMG-20261108-WA0142.jpg",
        "/images/Projects/club service/aapli_pahat/IMG-20261108-WA0261.jpg",
      ],
      isPlaceholder: false,
    },
    {
      title: "Garba Scene On",
      category: "CLUB SERVICE",
      month: "Oct 2026",
      description:
        "Navratri cultural fellowship evening celebrating music, dance, and club bonding.",
      image: "/images/Projects/club service/Garba_scene_on/IMG-20261016-WA0085.jpg",
      images: [
        "/images/Projects/club service/Garba_scene_on/IMG-20261016-WA0085.jpg",
        "/images/Projects/club service/Garba_scene_on/IMG-20261016-WA0094.jpg",
        "/images/Projects/club service/Garba_scene_on/IMG-20261016-WA0097.jpg",
      ],
      isPlaceholder: false,
    },
    {
      title: "The Nights of Fright",
      category: "CLUB SERVICE",
      month: "Dec 2026",
      description:
        "Themed fellowship night filled with games, costumes, and team spirit.",
      image: "/images/Projects/club service/the_nights_of_fright/Img_2026_12_10_22_21_29.jpg",
      images: ["/images/Projects/club service/the_nights_of_fright/Img_2026_12_10_22_21_29.jpg"],
      isPlaceholder: false,
    },
    {
      title: "Avenue Alley",
      category: "SPORTS",
      month: "Jul 2026",
      description:
        "Interactive sports and avenue showcase introducing members to RCTE's areas of service.",
      image: "/images/Projects/Sports/Avenue_alley/IMG-20260711-WA0028.jpg",
      images: [
        "/images/Projects/Sports/Avenue_alley/IMG-20260711-WA0028.jpg",
        "/images/Projects/Sports/Avenue_alley/IMG-20260711-WA0031.jpg",
        "/images/Projects/Sports/Avenue_alley/IMG-20260711-WA0040.jpg",
        "/images/Projects/Sports/Avenue_alley/IMG-20260711-WA0062.jpg",
      ],
      isPlaceholder: false,
    },
    {
      title: "Lights of Game On",
      category: "SPORTS",
      month: "Oct 2026",
      description:
        "Night sports and fellowship event uniting members through friendly competition.",
      image: "/images/Projects/lights of game on/IMG-20261004-WA0003.jpg",
      images: ["/images/Projects/lights of game on/IMG-20261004-WA0003.jpg"],
      isPlaceholder: false,
    },
    {
      title: "Paws Memory",
      category: "INTERNATIONAL SERVICE",
      month: "RY 2026–27",
      description:
        "International service and animal welfare initiative captured with club members.",
      image: "/images/Projects/International service/Paws_memory/Photo from Swastik Thanekar.jpg",
      images: [
        "/images/Projects/International service/Paws_memory/Photo from Swastik Thanekar.jpg",
        "/images/Projects/International service/Paws_memory/Photo from Swastik Thanekar (1).jpg",
        "/images/Projects/International service/Paws_memory/Photo from Swastik Thanekar (2).jpg",
        "/images/Projects/International service/Paws_memory/Photo from Swastik Thanekar (3).jpg",
      ],
      isPlaceholder: false,
    },
    {
      title: "Khao Khain",
      category: "INTERNATIONAL SERVICE",
      month: "RY 2026–27",
      description:
        "International cultural food and fellowship gathering bringing Rotaractors together.",
      image: "/images/Projects/International service/khao_khain/IMG_0057.JPG",
      images: ["/images/Projects/International service/khao_khain/IMG_0057.JPG"],
      isPlaceholder: false,
    },
    {
      title: "Lost Files",
      category: "SOCIAL MEDIA",
      month: "RY 2026–27",
      description:
        "Candid moments and behind-the-scenes club memories curated by Social Media.",
      image: "/images/Projects/social media/Lost_files/IMG_1296.JPG",
      images: [
        "/images/Projects/social media/Lost_files/IMG_1296.JPG",
        "/images/Projects/social media/Lost_files/IMG_1319.JPG",
        "/images/Projects/social media/Lost_files/IMG_1332.JPG",
      ],
      isPlaceholder: false,
    },
  ] as Project[],

  team: [
    {
      name: "Maulik Zambad",
      role: "President",
      group: "CORE",
      avatar: "/images/core/Maulik.jpg",
      initials: "MZ",
    },
    {
      name: "Omkar Dhanawde",
      role: "Immediate Past President",
      group: "CORE",
      avatar: "/images/core/Omkar.jpg",
      initials: "OD",
    },
    {
      name: "Swastik Thanekar",
      role: "Secretary",
      group: "CORE",
      avatar: "/images/core/Swatik.jpg",
      initials: "ST",
    },
    {
      name: "Krish Ganagar",
      role: "Vice President",
      group: "CORE",
      avatar: "/images/core/Krish.jpg",
      initials: "KG",
    },
  ] as TeamMember[],

  coreTeam: [
    {
      name: "Maulik Zambad",
      role: "President",
      group: "CORE",
      avatar: "/images/core/Maulik.jpg",
      initials: "MZ",
    },
    {
      name: "Omkar Dhanawde",
      role: "Immediate Past President",
      group: "CORE",
      avatar: "/images/core/Omkar.jpg",
      initials: "OD",
    },
    {
      name: "Swastik Thanekar",
      role: "Secretary",
      group: "CORE",
      avatar: "/images/core/Swatik.jpg",
      initials: "ST",
    },
    {
      name: "Parigha Patil",
      role: "Joint Secretary",
      group: "CORE",
      avatar: "/images/core/Parigha.jpg",
      initials: "PP",
    },
    {
      name: "Krish Ganagar",
      role: "Vice President",
      group: "CORE",
      avatar: "/images/core/Krish.jpg",
      initials: "KG",
    },
    {
      name: "Siddhant Pawar",
      role: "Vice President",
      group: "CORE",
      avatar: "/images/core/Siddhant.jpg",
      initials: "SP",
    },
    {
      name: "Himanshu Patil",
      role: "Finance Chair",
      group: "CORE",
      avatar: "/images/core/Himanshu.jpg",
      initials: "HP",
    },
    {
      name: "Tanishk Pote",
      role: "Sergeant at Arms",
      group: "CORE",
      avatar: "/images/core/Tanishk.jpg",
      initials: "TP",
    },
    {
      name: "Om Raul",
      role: "Training and Sustainance Chair",
      group: "CORE",
      avatar: "/images/core/OM.jpg",
      initials: "OR",
    },
    {
      name: "Shivang Varma",
      role: "Digital Communication Chair",
      group: "CORE",
      avatar: "/images/core/Shivang.png",
      initials: "SV",
    },
  ] as TeamMember[],

  bodTeam: [
    {
      name: "Tirthesh Zambad",
      role: "Community Service",
      group: "BOD",
      avatar: "/images/BOD/Tirtesh.jpg",
      initials: "TZ",
    },
    {
      name: "Bhagyashree Waghmare",
      role: "Community Service",
      group: "BOD",
      avatar: "/images/BOD/bhagyashre.jpg",
      initials: "BW",
    },
    {
      name: "Jai Kanawde",
      role: "Sports",
      group: "BOD",
      avatar: "/images/BOD/jai.jpg",
      initials: "JK",
    },
    {
      name: "Vishwak Yellamali",
      role: "Sports",
      group: "BOD",
      avatar: "/images/BOD/Vihwak.jpg",
      initials: "VY",
    },
    {
      name: "Taruj Lothe",
      role: "Club Service",
      group: "BOD",
      avatar: "/images/BOD/taruj.jpg",
      initials: "TL",
    },
    {
      name: "Tanisha Yadav",
      role: "Club Service",
      group: "BOD",
      avatar: "/images/BOD/tanisha.jpg",
      initials: "TY",
    },
    {
      name: "Sairaj Walawalkar",
      role: "International Service Director",
      group: "BOD",
      avatar: "/images/BOD/sairaj.jpg",
      initials: "SW",
    },
    {
      name: "Khushi Giri",
      role: "Social Media",
      group: "BOD",
      avatar: "/images/BOD/khushi.jpg",
      initials: "KG",
    },
    {
      name: "Swaved Walimbe",
      role: "Career Development and Editorial",
      group: "BOD",
      avatar: "/images/BOD/swavde.jpeg",
      initials: "SW",
    },
    {
      name: "Himanshu Patil",
      role: "PIS",
      group: "BOD",
      initials: "HP",
      avatar: "/images/BOD/Himanshu.jpg",
      
    },
    {
      name: "Nachiket Joshi",
      role: "Public Relations & Marketing",
      group: "BOD",
      avatar: "/images/BOD/nachiket.JPG",
      initials: "NJ",
    },
    {
      name: "Arundhati Mistry",
      role: "Digital Communications Director",
      group: "BOD",
      avatar: "/images/BOD/arundhati.png",
      initials: "AM",
    },
  ] as TeamMember[],

  events: [
    {
      title: "[Upcoming Event 01 — Details TBD]",
      date: "TBD",
      description:
        "Placeholder for an upcoming RY 2026–27 club event. Add confirmed event title, ISO date, and description in clubData.ts.",
      isPlaceholder: true,
    },
    {
      title: "[Upcoming Event 02 — Details TBD]",
      date: "TBD",
      description:
        "Placeholder for a second upcoming RY 2026–27 club event or fellowship meet. Add confirmed details in clubData.ts.",
      isPlaceholder: true,
    },
  ] as Event[],

  gallery: [
    {
      src: "/images/Projects/PRM/Mahotsav5.0/IMG_1139.JPG",
      alt: "Mahotsav 5.0 — Club Celebration",
      caption: "Mahotsav 5.0 with RCTE",
      isPlaceholder: false,
    },
    {
      src: "/images/Projects/community service/Hope_on_Streets/IMG_2808.JPG",
      alt: "Project Hope on Streets — Animal Welfare",
      caption: "Hope on Streets community drive",
      isPlaceholder: false,
    },
    {
      src: "/images/Projects/community service/tree_plantation/IMG-20260718-WA0140.jpg",
      alt: "Tree Plantation Drive",
      caption: "Tree Plantation initiative in Thane",
      isPlaceholder: false,
    },
    {
      src: "/images/Projects/club service/Garba_scene_on/IMG-20261016-WA0085.jpg",
      alt: "Garba Scene On — Cultural Fellowship",
      caption: "Navratri fellowship night",
      isPlaceholder: false,
    },
    {
      src: "/images/Projects/club service/aapli_pahat/IMG-20261108-WA0021.jpg",
      alt: "Aapli Pahat — Community Outreach",
      caption: "Aapli Pahat morning drive",
      isPlaceholder: false,
    },
    {
      src: "/images/Projects/Sports/Beast_cup_5.0/IMG_9404.JPG",
      alt: "Beast Cup 5.0 — Sports & Fellowship",
      caption: "Beast Cup 5.0 tournament",
      isPlaceholder: false,
    },
  ] as GalleryItem[],

  contact: {
    email: "rcthanaeast@gmail.com",
    phone: "+91 850047367",
    address: "Thane, Maharashtra, India",
    isEmailPlaceholder: true,
    isPhonePlaceholder: true,
  } as ContactInfo,
};
