// src/data/clubData.ts
// Centralized configuration for the Rotaract Club of Thane East (RCTE) website.
// Replace clearly marked placeholder entries with verified club records and assets in public/images/.

import { projectsData } from './projectsData';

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
  slug: string;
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

  projects: projectsData.map((p) => ({
    slug: p.slug,
    title: p.title,
    category: p.category.toUpperCase(),
    month: p.date,
    description: p.shortDescription,
    image: p.coverImage,
    images: p.galleryImages,
    isPlaceholder: false,
  })) as Project[],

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
