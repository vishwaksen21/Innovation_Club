/**
 * Default site content. When Firebase is configured, admins edit the live copy at /admin
 * (stored in Firestore) and these values are only the fallback.
 */

export const site = {
  name: "Innovation Club",
  shortName: "Innovation Club CMRIT",
  college: "CMR Institute of Technology",
  city: "Bengaluru",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "https://innovation-club-cmrit.vercel.app",
  description:
    "The Innovation Club of CMR Institute of Technology, Bengaluru. We turn bright ideas into working solutions, and host The Social Hackathon, a national-level 24-hour hackathon for social impact.",
};


export const nav = [
  { label: "Home", href: "/" },
  { label: "About Us", href: "/about" },
  { label: "Events", href: "/events" },
  { label: "Our Flagship Event", href: "/hackathon" },
  { label: "Team", href: "/team" },
  { label: "Sponsors", href: "/sponsors" },
  { label: "Contact", href: "/contact" },
];

/** Club events. The `featured` one (The Social Hackathon) leads the Events page; the rest are newest first.
 *  Posters live in /public/events. Date, time and venue are optional because not every poster gives them. */
/** An event or edition photo, uploaded from the admin panel. */
export type Photo = { src: string; width: number; height: number; caption?: string };

export type ClubEvent = {
  slug: string;
  kind: string;
  title: string;
  subtitle?: string;
  date?: string;
  time?: string;
  venue?: string;
  facts?: { label: string; value: string }[];
  summary: string;
  poster: { src: string; width: number; height: number };
  featured?: boolean;
  photos?: Photo[];
  href?: string;
  /** Short vertical label for the home page panels; events without one are left out there. */
  short?: string;
};

export const events: ClubEvent[] = [
  {
    slug: "social-hackathon",
    short: "Hackathon",
    kind: "National-level hackathon",
    title: "The Social Hackathon",
    summary: "Our main event: a national-level 24-hour hackathon where teams from across India build technology for social impact.",
    poster: { src: "/events/social-hackathon.jpg", width: 905, height: 1280 },
    featured: true,
    href: "/hackathon",
  },
  {
    slug: "faculty-debate",
    short: "Debate",
    kind: "Debate",
    title: "Faculty Debate",
    date: "2 December 2026",
    time: "2 PM – 4 PM",
    venue: "AV Hall, Ground Floor, A Block, CMRIT",
    summary: "A lively faculty debate that promises sharp insights, fresh viewpoints and something for everyone.",
    poster: { src: "/events/faculty-debate.jpg", width: 1132, height: 1601 },
  },
  {
    slug: "samosa-party",
    short: "Networking",
    kind: "Networking",
    title: "Networking at Samosa Party",
    date: "13 November 2026",
    time: "2 PM – 4 PM",
    venue: "Samosa Party, near CMRIT",
    summary: "Good vibes, great food and even better connections. A networking meet-up at Samosa Party, with snacks on us.",
    poster: { src: "/events/samosa-party.jpg", width: 1024, height: 1280 },
  },
  {
    slug: "innovite-2026",
    short: "Innovite",
    kind: "Murder Mystery Treasure Hunt",
    title: "Innovite 2026",
    subtitle: "The First Transition",
    date: "15 October 2026",
    time: "2 PM – 4 PM",
    venue: "AV Hall, 2nd Floor, D Block, CMRIT",
    summary: "Solve the case. Find the treasure. A murder mystery treasure hunt by Innovation Club.",
    poster: { src: "/events/innovite.jpg", width: 1080, height: 1350 },
  },
  {
    slug: "shark-tank",
    short: "Shark Tank",
    kind: "Pitch competition · Cultura '26",
    title: "Shark Tank",
    facts: [
      { label: "Entry", value: "₹350 registration" },
      { label: "Prizes", value: "1st ₹4,000 · 2nd ₹2,000" },
    ],
    summary: "A Shark Tank-style pitch competition at Cultura '26, CMRIT's cultural fest.",
    poster: { src: "/events/shark-tank.jpg", width: 1080, height: 1348 },
  },
  {
    slug: "innovite-2025",
    kind: "Treasure Hunt",
    title: "Innovite 2025",
    subtitle: "Unleash the Explorer Within",
    date: "23 October 2025",
    time: "2 PM – 4 PM",
    venue: "AV Hall, 2nd Floor, D Block, CMRIT",
    summary: "Search. Solve. Succeed. The first Innovite: a campus treasure hunt where your treasure awaits.",
    poster: { src: "/events/innovite-2025.jpg", width: 899, height: 1599 },
  },
];

export const hackathon = { name: "The Social Hackathon" };

export type Stat = { value: number; prefix?: string; suffix?: string; label: string };

/** Site text and links editable from the admin panel. */
export type Settings = {
  heroText: string;
  whatIsText: string;
  whatWeDoIntro: string;
  /** Four stats on the home page band (icons are fixed by position). */
  stats: Stat[];
  /** Three "What We Do" cards (icons are fixed by position). */
  pillars: { title: string; text: string }[];
  facultyCoordinator: string;
  aboutParagraphs: string[];
  mission: string;
  vision: string;
  hackathonTagline: string;
  hackathonAbout: string[];
  email: string;
  phone: string;
  address: string;
  mapsUrl: string;
  instagram: string;
  linkedin: string;
  hackathonSite: string;
};

export const settings: Settings = {
  heroText:
    "The Innovation Club of CMR Institute of Technology, Bengaluru, turns bright ideas into working solutions, and hosts The Social Hackathon, a national-level 24-hour hackathon where 1000+ teams compete to build technology for social impact.",
  whatIsText:
    "“Innovation Club CMRIT brings together students who want to build, not just learn. Through hands-on sessions, team projects and The Social Hackathon, a national-level 24-hour hackathon, we help students turn everyday problems into working prototypes, with mentors, peers and a stage to show what they've built.”",
  whatWeDoIntro: "A student platform for innovators from every department, building creativity and a better society through technology.",
  stats: [
    { value: 1000, suffix: "+", label: "Teams Registered" },
    { value: 50, prefix: "₹", suffix: "K", label: "Prize Pool" },
    { value: 24, suffix: "H", label: "Non-stop Hacking" },
    { value: 6, label: "Impact Themes" },
  ],
  pillars: [
    { title: "The Social Hackathon", text: "Our flagship: a national-level 24-hour hackathon where teams from across India build technology for social impact." },
    { title: "Campus Events", text: "Innovite treasure hunts, Shark Tank pitches at Cultura, faculty debates and networking meet-ups through the year." },
    { title: "Innovation Ecosystem", text: "Part of CMRIT's Institution's Innovation Council (IIC), alongside the Idea Club and Start-up Club, growing a culture of building on campus." },
  ],
  facultyCoordinator: "Dr. Sharmila K P",
  aboutParagraphs: [
    "The Innovation Club is a student-led club at CMR Institute of Technology, Bengaluru. We bring together creators, developers and thinkers who want to solve meaningful real-world problems using technology.",
    "Our flagship event, The Social Hackathon, is a national-level 24-hour hackathon. In 2026 it drew 1000+ registered teams, with 90 finalist teams from five states building on our campus.",
  ],
  mission: "To give every student the space, team and confidence to turn an idea into a working prototype, and to point that energy at problems that matter to society.",
  vision: "A campus where building is the default: students graduate having shipped real solutions, not just written about them.",
  hackathonTagline: "Technology for social impact.",
  hackathonAbout: [
    "The Social Hackathon (SH) is a national-level innovation event hosted by CMR Institute of Technology, Bangalore.",
    "It brings together creators, developers, and thinkers to solve meaningful real-world problems using technology.",
    "From sustainability to healthcare, SH encourages participants to go beyond code and build impactful solutions.",
  ],
  email: "innovationclub@cmrit.ac.in",
  phone: "+91 7019151370",
  address: "CMR Institute of Technology, AECS Layout, ITPL Main Road, Kundalahalli, Bengaluru 560037",
  mapsUrl: "https://maps.google.com/?q=CMR+Institute+of+Technology+Bengaluru",
  instagram: "https://www.instagram.com/innovation_cmrit",
  linkedin: "https://www.linkedin.com/in/innovation-club-4847a2333/",
  hackathonSite: "https://social-hackathon.vercel.app/",
};


/** Social Hackathon editions, newest first. Sources: the official site, The Hindu (2025), The Hans India (2023), EduAdvice (2026). */
export type Sponsor = { name: string; note: string; logo?: { src: string; width: number; height: number }; /** Logo panel colour when the logo is made for a coloured background (default white). */ plate?: string };

export const sponsors: Sponsor[] = [
  { name: "Health & Glow", note: "Sponsor", logo: { src: "/sponsors/health-and-glow.png", width: 248, height: 50 } },
  { name: "Finlatics", note: "Sponsor", logo: { src: "/sponsors/finlatics.png", width: 519, height: 481 } },
  { name: "Red Bull", note: "Energy Partner · The Social Hackathon", logo: { src: "/sponsors/red-bull.svg", width: 607, height: 147 } },
  { name: "Robocraze", note: "Hackathon Partner · 2025", logo: { src: "/sponsors/robocraze.png", width: 315, height: 56 } },
  { name: "Atos India", note: "Hackathon Partner · 2023", logo: { src: "/sponsors/atos.png", width: 674, height: 230 } },
  { name: "Banjo's", note: "Sponsor", logo: { src: "/sponsors/banjos.png", width: 382, height: 167 }, plate: "#000000" },
  { name: "Aladdin Shawarma", note: "Sponsor", logo: { src: "/sponsors/aladdin-shawarma.png", width: 321, height: 138 }, plate: "#360571" },
  { name: "The Belgian Waffle Co.", note: "Sponsor", logo: { src: "/sponsors/belgian-waffle-co.png", width: 699, height: 669 } },
];

export type Edition = { year: string; date: string; venue: string; title: string; summary: string; facts: string[]; winners?: string[]; photos?: Photo[] };

export const editions: Edition[] = [
  {
    year: "2026",
    date: "13 – 14 May 2026",
    venue: "CMRIT, Bengaluru",
    title: "The Social Hackathon 2026",
    summary:
      "1000+ teams registered for the national-level round. 90 finalist teams (61 software, 29 hardware) from across India built for 24 hours on campus, judged on innovation, technical execution and social value.",
    facts: ["1000+ teams", "90 finalists", "₹50K pool"],
    winners: [
      "Hardware: Team VelocityX, “The Future Wheel”, an EEG-based smart wheelchair (1st)",
      "Hardware: Team IronEpoch, “SoilSense”, soil bioacoustics for precision farming (2nd)",
      "Software: Team Phoenix, “CogniClear”, an accessible web for neurodivergent users",
      "Software: Team Lexical Coders (CMRIT), “LexiTrack”, early dyslexia detection",
    ],
  },
  {
    year: "2025",
    date: "15 – 16 May 2025",
    venue: "CMRIT, Bengaluru",
    title: "The Social Hackathon 2025",
    summary:
      "A two-day, national-level 24-hour event championing technological solutions for societal impact. Over 480 entries, with 95 teams shortlisted for the finale.",
    facts: ["480+ entries", "95 shortlisted", "Covered by The Hindu"],
    winners: ["Software: Team Null Pointers", "Hardware: Team Bugs"],
  },
  {
    year: "2024",
    date: "2024",
    venue: "CMRIT, Bengaluru",
    title: "The Social Hackathon 2024",
    summary:
      "About 400+ participants from across India, with 32 teams qualifying for the 24-hour finale on campus.",
    facts: ["400+ participants", "32 finalist teams"],
  },
  {
    year: "2023",
    date: "June 2023",
    venue: "CMRIT, Bengaluru",
    title: "National Social Hackathon 2023",
    summary:
      "Organised with Atos India: 108 entries, 25 teams selected for a 24-hour build across software and hardware categories, assessed by experts from IISc.",
    facts: ["108 entries", "25 teams", "With Atos India"],
    winners: [
      "Joint 1st: Team Planeteers, spotting and removing high-pollution vehicles",
      "Joint 1st: Team Bock Automotive, cutting vehicle pollutants",
      "Runner-up: Team Cybiorg, an alternative for monoplegia physiotherapy",
    ],
  },
];

export type Member = { name: string; role: string; image: string; linkedin?: string };

export const team: Member[] = [
  { name: "Daniya", role: "President", image: "/team/daniya.jpeg", linkedin: "https://www.linkedin.com/in/daniya-john-6b657a304/" },
  { name: "Alina Paul", role: "Core Member", image: "/team/alina.jpeg", linkedin: "https://www.linkedin.com/in/alina-paul-340a2026t6974pp/" },
  { name: "Vishwak Sen", role: "Event Management Head", image: "/team/vishwak.jpg", linkedin: "https://www.linkedin.com/in/vishwaksen21/" },
  { name: "Nirbhik", role: "PR Head", image: "/team/nirbhik.jpeg", linkedin: "https://www.linkedin.com/in/nirbhik-chaki" },
  { name: "Deeksha Pandu", role: "Design Team Head", image: "/team/deeksha1.jpeg", linkedin: "https://www.linkedin.com/in/deeksha-pandu-29b09732a" },
  { name: "Vaibhav", role: "Design Team Head", image: "/team/vaibhav.jpg", linkedin: "https://www.linkedin.com/in/vaibhav-khanna-52785632a" },
  { name: "Harris", role: "Coordinator", image: "/team/harris.jpeg" },
  { name: "Ujjayani", role: "Coordinator", image: "/team/ujjayani.jpeg" },
  { name: "Deeksha", role: "Coordinator", image: "/team/deeksha.jpeg", linkedin: "https://www.linkedin.com/in/deeksha-ganiga-681260356" },
  { name: "Priscilla", role: "Coordinator", image: "/team/pri.jpeg", linkedin: "https://www.linkedin.com/in/priscilla-shiny-145102398/" },
];

export type Content = { team: Member[]; events: ClubEvent[]; sponsors: Sponsor[]; editions: Edition[]; settings: Settings };
export const contentKeys = ["team", "events", "sponsors", "editions", "settings"] as const;
export type ContentKey = (typeof contentKeys)[number];
export const defaultContent: Content = { team, events, sponsors, editions, settings };
