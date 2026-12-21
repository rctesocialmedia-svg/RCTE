// src/data/projectsData.ts
// Central reusable project data source for /projects and /projects/[slug].
// Only verified project metadata and actual uploaded photographs are included.

export type ProjectCategory =
  | 'Sports'
  | 'Community Service'
  | 'PRM'
  | 'Club Service'
  | 'International Service'
  | 'Social Media';

export type ProjectItem = {
  id: string;
  slug: string;
  title: string;
  category: ProjectCategory;
  date: string;
  year: string;
  location?: string;
  shortDescription: string;
  fullDescription: string;
  objective?: string;
  coverImage: string;
  galleryImages: string[];
  participants?: string;
  beneficiaries?: string;
  impact?: string;
  team?: string;
  featured?: boolean;
};

export const PROJECT_CATEGORIES: Array<'All' | ProjectCategory> = [
  'All',
  'Sports',
  'Community Service',
  'PRM',
  'Club Service',
  'International Service',
  'Social Media',
];

export const projectsData: ProjectItem[] = [
  {
    id: 'aapli-pahat',
    slug: 'aapli-pahat',
    title: 'Aapli Pahat',
    category: 'Club Service',
    date: 'Nov 2026',
    year: 'RY 2026–27',
    location: 'Thane, India',
    shortDescription:
      'Community outreach and festive morning initiative bringing members and citizens together.',
    fullDescription:
      'Aapli Pahat brought Rotaractors and local residents together for a festive morning celebration rooted in community warmth, shared culture, and fellowship.',
    coverImage: '/images/Projects/club service/aapli_pahat/IMG-20261108-WA0021.jpg',
    galleryImages: [
      '/images/Projects/club service/aapli_pahat/IMG-20261108-WA0021.jpg',
      '/images/Projects/club service/aapli_pahat/IMG-20261108-WA0142.jpg',
      '/images/Projects/club service/aapli_pahat/IMG-20261108-WA0261.jpg',
      '/images/Projects/club service/aapli_pahat/IMG_1637.jpg',
      '/images/Projects/club service/aapli_pahat/IMG_1640.jpg',
    ],
    featured: true,
  },
  {
    id: 'beast-cup-5',
    slug: 'beast-cup-5',
    title: 'Beast Cup 5.0',
    category: 'Sports',
    date: 'RY 2026–27',
    year: 'RY 2026–27',
    shortDescription:
      "RCTE's flagship sporting tournament encouraging sportsmanship, teamwork, and fellowship.",
    fullDescription:
      "Beast Cup 5.0 is Rotaract Club of Thane East's flagship sporting tournament, uniting young athletes and fellow Rotaractors through healthy competition, teamwork, and camaraderie.",
    coverImage: '/images/Projects/Sports/Beast_cup_5.0/IMG_9404.JPG',
    galleryImages: [
      '/images/Projects/Sports/Beast_cup_5.0/IMG_9404.JPG',
      '/images/Projects/Sports/Beast_cup_5.0/IMG_0082.jpg',
      '/images/Projects/Sports/Beast_cup_5.0/IMG_2313.jpg',
      '/images/Projects/Sports/Beast_cup_5.0/IMG_2462.jpg',
      '/images/Projects/Sports/Beast_cup_5.0/IMG_7786.jpg',
    ],
  },
  {
    id: 'project-hope-on-streets',
    slug: 'project-hope-on-streets',
    title: 'Project Hope on Streets',
    category: 'Community Service',
    date: 'RY 2026–27',
    year: 'RY 2026–27',
    shortDescription:
      'Street dog welfare initiative, including neon collaring and community care.',
    fullDescription:
      'Project Hope on Streets is a street dog welfare initiative focused on improving visibility and safety for community dogs through neon collaring and on-ground care.',
    coverImage: '/images/Projects/community service/Hope_on_Streets/IMG_2808.JPG',
    galleryImages: [
      '/images/Projects/community service/Hope_on_Streets/IMG_2808.JPG',
      '/images/Projects/community service/Hope_on_Streets/IMG_2816.JPG',
      '/images/Projects/community service/Hope_on_Streets/IMG_2818.JPG',
      '/images/Projects/community service/Hope_on_Streets/IMG_2832.jpg',
    ],
  },
  {
    id: 'mahotsav-5',
    slug: 'mahotsav-5',
    title: 'Mahotsav 5.0',
    category: 'PRM',
    date: 'RY 2026–27',
    year: 'RY 2026–27',
    shortDescription:
      'A club celebration organised by RCTE in collaboration with Magical Vibes.',
    fullDescription:
      'Mahotsav 5.0 was organised by Rotaract Club of Thane East in collaboration with Magical Vibes, creating a vibrant cultural celebration and shared fellowship experience.',
    coverImage: '/images/Projects/PRM/Mahotsav5.0/IMG_1139.JPG',
    galleryImages: [
      '/images/Projects/PRM/Mahotsav5.0/IMG_1139.JPG',
      '/images/Projects/PRM/Mahotsav5.0/IMG_9014.JPG',
      '/images/Projects/PRM/Mahotsav5.0/IMG_1200.jpg',
      '/images/Projects/PRM/Mahotsav5.0/IMG_2401.jpg',
      '/images/Projects/PRM/Mahotsav5.0/IMG_2423.jpg',
      '/images/Projects/PRM/Mahotsav5.0/IMG_9030.jpg',
    ],
  },
  {
    id: 'shaam-shaandar-5',
    slug: 'shaam-shaandar-5',
    title: 'Shaam Shaandar 5.0',
    category: 'Community Service',
    date: 'RY 2026–27',
    year: 'RY 2026–27',
    shortDescription:
      'Diwali pharal donation drive focused on sharing festive happiness.',
    fullDescription:
      'Shaam Shaandar 5.0 is RCTE’s Diwali pharal donation drive dedicated to sharing festive joy and warmth with the wider community.',
    coverImage: '/images/Projects/community service/Shyam_shandar_5.0/IMG_3476.jpg',
    galleryImages: [
      '/images/Projects/community service/Shyam_shandar_5.0/IMG_3476.jpg',
      '/images/Projects/community service/Shyam_shandar_5.0/IMG_3506.jpg',
    ],
  },
  {
    id: 'tree-plantation-drive',
    slug: 'tree-plantation-drive',
    title: 'Tree Plantation Drive',
    category: 'Community Service',
    date: 'Jul 2026',
    year: 'RY 2026–27',
    location: 'Thane, India',
    shortDescription:
      'Environmental sustainability drive planting saplings across local community spaces.',
    fullDescription:
      'Members gathered in July 2026 for a hands-on environmental sustainability initiative, planting saplings across local spaces to contribute to greener urban surroundings.',
    coverImage: '/images/Projects/community service/tree_plantation/IMG-20260718-WA0140.jpg',
    galleryImages: [
      '/images/Projects/community service/tree_plantation/IMG-20260718-WA0140.jpg',
      '/images/Projects/community service/tree_plantation/IMG-20260718-WA0143.jpg',
      '/images/Projects/community service/tree_plantation/IMG-20260718-WA0145.jpg',
      '/images/Projects/community service/tree_plantation/IMG-20260718-WA0147.jpg',
    ],
  },
  {
    id: 'mayechi',
    slug: 'mayechi',
    title: 'Mayechi',
    category: 'Community Service',
    date: 'RY 2026–27',
    year: 'RY 2026–27',
    shortDescription:
      'Community care and outreach initiative spreading warmth and support.',
    fullDescription:
      'Mayechi reflects RCTE’s ongoing commitment to compassionate community outreach, bringing members together to offer care and meaningful support.',
    coverImage: '/images/Projects/community service/Mayechi/IMG_3521.JPG',
    galleryImages: [
      '/images/Projects/community service/Mayechi/IMG_3521.JPG',
      '/images/Projects/community service/Mayechi/IMG_3558.JPG',
      '/images/Projects/community service/Mayechi/IMG_3566.JPG',
      '/images/Projects/community service/Mayechi/IMG_2044.jpg',
      '/images/Projects/community service/Mayechi/IMG_3531.jpg',
      '/images/Projects/community service/Mayechi/IMG_3582.jpg',
    ],
  },
  {
    id: 'garba-scene-on',
    slug: 'garba-scene-on',
    title: 'Garba Scene On',
    category: 'Club Service',
    date: 'Oct 2026',
    year: 'RY 2026–27',
    shortDescription:
      'Navratri cultural fellowship evening celebrating music, dance, and club bonding.',
    fullDescription:
      'Garba Scene On brought members together during Navratri for an energetic evening of traditional dance, music, and fellowship.',
    coverImage: '/images/Projects/club service/Garba_scene_on/IMG-20261016-WA0085.jpg',
    galleryImages: [
      '/images/Projects/club service/Garba_scene_on/IMG-20261016-WA0085.jpg',
      '/images/Projects/club service/Garba_scene_on/IMG-20261016-WA0094.jpg',
      '/images/Projects/club service/Garba_scene_on/IMG-20261016-WA0097.jpg',
    ],
  },
  {
    id: 'the-nights-of-fright',
    slug: 'the-nights-of-fright',
    title: 'The Nights of Fright',
    category: 'Club Service',
    date: 'Dec 2026',
    year: 'RY 2026–27',
    shortDescription:
      'Themed fellowship night filled with games, costumes, and team spirit.',
    fullDescription:
      'The Nights of Fright was a themed club fellowship evening designed around creative costumes, interactive games, and shared laughter.',
    coverImage:
      '/images/Projects/club service/the_nights_of_fright/Img_2026_12_10_22_21_29.jpg',
    galleryImages: [
      '/images/Projects/club service/the_nights_of_fright/Img_2026_12_10_22_21_29.jpg',
      '/images/Projects/club service/the_nights_of_fright/IMG_2215.jpg',
    ],
  },
  {
    id: 'playground-2',
    slug: 'playground-2',
    title: 'Playground 2.0',
    category: 'Club Service',
    date: 'RY 2026–27',
    year: 'RY 2026–27',
    shortDescription:
      'Club service games and fellowship evening bringing members together.',
    fullDescription:
      'Playground 2.0 created a relaxed, playful space for members to connect, team up, and strengthen camaraderie through interactive games.',
    coverImage: '/images/Projects/club service/playground_2.0/IMG_2935.jpg',
    galleryImages: [
      '/images/Projects/club service/playground_2.0/IMG_2935.jpg',
      '/images/Projects/club service/playground_2.0/IMG_2956.jpg',
    ],
  },
  {
    id: 'potluck',
    slug: 'potluck',
    title: 'Potluck',
    category: 'Club Service',
    date: 'RY 2026–27',
    year: 'RY 2026–27',
    shortDescription:
      'Community potluck and fellowship gathering sharing food and stories.',
    fullDescription:
      'Potluck gathered members around home-cooked dishes and candid conversations, celebrating fellowship in its simplest and warmest form.',
    coverImage: '/images/Projects/club service/Potluck/IMG_0975.jpg',
    galleryImages: [
      '/images/Projects/club service/Potluck/IMG_0975.jpg',
      '/images/Projects/club service/Potluck/IMG_0980.jpg',
      '/images/Projects/club service/Potluck/IMG_7036.jpg',
    ],
  },
  {
    id: 'pet-parade',
    slug: 'pet-parade',
    title: 'Pet Parade',
    category: 'PRM',
    date: 'RY 2026–27',
    year: 'RY 2026–27',
    shortDescription:
      'Public relations and community pet-friendly celebration.',
    fullDescription:
      'Pet Parade invited pet owners and animal lovers for a cheerful community showcase celebrating companionship and responsible pet care.',
    coverImage: '/images/Projects/PRM/Pet_Parade/IMG_0843.jpg',
    galleryImages: [
      '/images/Projects/PRM/Pet_Parade/IMG_0843.jpg',
      '/images/Projects/PRM/Pet_Parade/IMG_1695.jpg',
      '/images/Projects/PRM/Pet_Parade/IMG_1709.jpg',
      '/images/Projects/PRM/Pet_Parade/IMG_1714.jpg',
      '/images/Projects/PRM/Pet_Parade/IMG_1756.jpg',
    ],
  },
  {
    id: 'avenue-alley',
    slug: 'avenue-alley',
    title: 'Avenue Alley',
    category: 'Sports',
    date: 'Jul 2026',
    year: 'RY 2026–27',
    shortDescription:
      "Interactive sports and avenue showcase introducing members to RCTE's areas of service.",
    fullDescription:
      "Avenue Alley combined active games and an interactive showcase in July 2026 to introduce members to RCTE's avenues of service.",
    coverImage: '/images/Projects/Sports/Avenue_alley/IMG-20260711-WA0028.jpg',
    galleryImages: [
      '/images/Projects/Sports/Avenue_alley/IMG-20260711-WA0028.jpg',
      '/images/Projects/Sports/Avenue_alley/IMG-20260711-WA0031.jpg',
      '/images/Projects/Sports/Avenue_alley/IMG-20260711-WA0040.jpg',
      '/images/Projects/Sports/Avenue_alley/IMG-20260711-WA0062.jpg',
      '/images/Projects/Sports/Avenue_alley/IMG_0993.jpg',
    ],
  },
  {
    id: 'lights-of-game-on',
    slug: 'lights-of-game-on',
    title: 'Lights of Game On',
    category: 'Club Service',
    date: 'Oct 2026',
    year: 'RY 2026–27',
    shortDescription:
      'Night sports and fellowship event uniting members through friendly competition.',
    fullDescription:
      'Lights of Game On brought members onto the turf after hours for spirited matches, teamwork, and fellowship.',
    coverImage: '/images/Projects/club service/lights of game on/IMG-20261004-WA0003.jpg',
    galleryImages: [
      '/images/Projects/club service/lights of game on/IMG-20261004-WA0003.jpg',
      '/images/Projects/club service/lights of game on/20261004_010823.jpg',
    ],
  },
  {
    id: 'pitch-please',
    slug: 'pitch-please',
    title: 'Pitch Please',
    category: 'Sports',
    date: 'RY 2026–27',
    year: 'RY 2026–27',
    shortDescription:
      'Sports initiative encouraging teamwork and friendly competition.',
    fullDescription:
      'Pitch Please rallied club members for an energetic sports session focused on teamwork, fair play, and fellowship.',
    coverImage: '/images/Projects/Sports/pitch_please/IMG_2354.jpg',
    galleryImages: ['/images/Projects/Sports/pitch_please/IMG_2354.jpg'],
  },
  {
    id: 'paws-memory',
    slug: 'paws-memory',
    title: 'Paws Memory',
    category: 'International Service',
    date: 'RY 2026–27',
    year: 'RY 2026–27',
    shortDescription:
      'International service and animal welfare initiative captured with club members.',
    fullDescription:
      'Paws Memory paired international service collaboration with compassion for animals, bringing members together around shared care.',
    coverImage: '/images/Projects/International service/Paws_memory/Photo from Swastik Thanekar.jpg',
    galleryImages: [
      '/images/Projects/International service/Paws_memory/Photo from Swastik Thanekar.jpg',
      '/images/Projects/International service/Paws_memory/Photo from Swastik Thanekar (1).jpg',
      '/images/Projects/International service/Paws_memory/Photo from Swastik Thanekar (2).jpg',
      '/images/Projects/International service/Paws_memory/Photo from Swastik Thanekar (3).jpg',
    ],
  },
  {
    id: 'khao-khain',
    slug: 'khao-khain',
    title: 'Khao Khain',
    category: 'International Service',
    date: 'RY 2026–27',
    year: 'RY 2026–27',
    shortDescription:
      'International cultural food and fellowship gathering bringing Rotaractors together.',
    fullDescription:
      'Khao Khain celebrated culinary exchange and cross-cultural fellowship, connecting Rotaractors through shared food and conversation.',
    coverImage: '/images/Projects/International service/khao_khain/IMG_0057.JPG',
    galleryImages: ['/images/Projects/International service/khao_khain/IMG_0057.JPG'],
  },
  {
    id: 'lost-files',
    slug: 'lost-files',
    title: 'Lost Files',
    category: 'Social Media',
    date: 'RY 2026–27',
    year: 'RY 2026–27',
    shortDescription:
      'Candid moments and behind-the-scenes club memories curated by Social Media.',
    fullDescription:
      'Lost Files is a curated visual collection of candid moments, laughter, and behind-the-scenes memories captured across RCTE initiatives.',
    coverImage: '/images/Projects/social media/Lost_files/IMG_1296.JPG',
    galleryImages: [
      '/images/Projects/social media/Lost_files/IMG_1296.JPG',
      '/images/Projects/social media/Lost_files/IMG_1319.JPG',
      '/images/Projects/social media/Lost_files/IMG_1332.JPG',
    ],
  },
];

export function getProjectBySlug(slug: string): ProjectItem | undefined {
  return projectsData.find((p) => p.slug === slug);
}

export function getRelatedProjects(current: ProjectItem, count = 3): ProjectItem[] {
  const sameCategory = projectsData.filter(
    (p) => p.slug !== current.slug && p.category === current.category
  );
  const others = projectsData.filter(
    (p) => p.slug !== current.slug && p.category !== current.category
  );
  return [...sameCategory, ...others].slice(0, count);
}
