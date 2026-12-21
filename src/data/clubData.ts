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
    whatsapp: "", // Placeholder — add verified https://wa.me/... link when available
  } as SocialLinks,

  metrics: [
    {
      label: "Active Members",
      value: "35",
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
      title: "BEAST CUP",
      category: "SPORTS",
      month: "Month TBD",
      description:
        "RCTE's sporting tournament bringing youth together through teamwork, sportsmanship, and community spirit. Full project write-up and photos pending.",
      isPlaceholder: false,
    },
    {
      title: "[Community Service Project — Details Pending]",
      category: "COMMUNITY SERVICE",
      month: "Month TBD",
      description:
        "Placeholder slot for an upcoming or archived RCTE community service initiative. Update title, summary, and photo in clubData.ts.",
      isPlaceholder: true,
    },
    {
      title: "[Professional & Youth Initiative — Details Pending]",
      category: "YOUTH EMPOWERMENT",
      month: "Month TBD",
      description:
        "Placeholder slot for an RCTE leadership or professional development project. Update title, summary, and photo in clubData.ts.",
      isPlaceholder: true,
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
      alt: "Club Moment 01 — Photograph Pending Upload",
      caption: "Placeholder slot for club service photography",
      isPlaceholder: true,
    },
    {
      alt: "Club Moment 02 — Photograph Pending Upload",
      caption: "Placeholder slot for fellowship & event photography",
      isPlaceholder: true,
    },
    {
      alt: "Club Moment 03 — Photograph Pending Upload",
      caption: "Placeholder slot for team & district photography",
      isPlaceholder: true,
    },
  ] as GalleryItem[],

  contact: {
    email: "[Official Club Email TBD]",
    phone: "[Official Contact Number TBD]",
    address: "Thane, Maharashtra, India",
    isEmailPlaceholder: true,
    isPhonePlaceholder: true,
  } as ContactInfo,
};
