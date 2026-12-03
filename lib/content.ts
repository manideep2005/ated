/**
 * ATED 2027 — single source of truth for conference content.
 *
 * VERIFIED SOURCES
 * - Official ATED site (ATED 2026, hosted by Saigon Technology University):
 *   https://ated.stu.edu.vn/en/ — conference name, theme, tracks, keynote
 *   faculty, committees, partners, publication policy, fees, contact.
 * - 2027 host and edition: confirmed by the organising team (VIT-AP
 *   University). Items marked `placeholder: true` are not yet published for
 *   2027 and are labelled as such in the interface.
 *
 * Anything not verified for 2027 stays a labelled placeholder. Never fill a
 * gap with an invented date, fee, name or acceptance claim.
 */

export type NavLink = { label: string; href: string };
export type NavEntry = NavLink & { children?: NavLink[] };

export const site = {
  acronym: "ATED 2027",
  edition: "2027",
  officialName:
    "International Conference on Artificial Intelligence, Technology, Engineering and Design",
  host: "VIT-AP University",
  hostLong: "Vellore Institute of Technology – Andhra Pradesh",
  hostShort: "VIT-AP",
  hostCountry: "India",
  theme: "Shaping the Future with AI: Innovation, Integration and Impact",
  themeNote: "2027 theme to be confirmed by the organising committee",
  dates: {
    display: "October 2027",
    detail: "Exact dates to be announced",
    placeholder: true,
  },
  venue: {
    name: "VIT-AP University",
    address: "Inavolu, Amaravati, Andhra Pradesh 522237, India",
    display: "Amaravati, Andhra Pradesh, India",
    placeholder: true,
  },
  previousEdition: "29–31 October 2026 · Saigon Technology University, Vietnam",
  contact: {
    /** Conference-series address published by the ATED secretariat. */
    email: "ATED@stu.edu.vn",
    internationalOffice: "htqt@stu.edu.vn",
    phone: "+84 (0) 367 857 557",
    note: "The ATED conference-series secretariat address. The 2027 host secretariat contact will be published when confirmed.",
  },
  /**
   * 2027 submission and registration portals are not open yet. These point to
   * the official ATED portal; replace them when the 2027 forms are published.
   */
  links: {
    official: "https://ated.stu.edu.vn/en/",
    submit: "https://ated.stu.edu.vn/en/",
    register: "https://ated.stu.edu.vn/en/",
    programmePdf: "https://ated.stu.edu.vn/docs/Conference-Program.pdf",
    templates:
      "https://ated.stu.edu.vn/docs/Abstract_and_FullPaper-Templates.docx",
    paymentGuide: "https://ated.stu.edu.vn/docs/Payment_guide.pdf",
  },
  stats: [
    { label: "Research tracks", value: "05" },
    { label: "Keynote faculty", value: "26" },
    { label: "Partner institutions", value: "09" },
    { label: "Edition", value: "2027" },
  ],
} as const;

export const nav: NavEntry[] = [
  { label: "Home", href: "/" },
  { label: "At a Glance", href: "/at-a-glance" },
  {
    label: "About",
    href: "/about",
    children: [
      { label: "About ATED 2027", href: "/about" },
      { label: "Previous editions", href: "/previous-editions" },
      { label: "Publication & partners", href: "/about#publication" },
    ],
  },
  {
    label: "Call for Papers",
    href: "/call-for-papers",
    children: [
      { label: "Call for papers", href: "/call-for-papers" },
      { label: "Submission guidelines", href: "/submission" },
      { label: "Research tracks", href: "/tracks" },
    ],
  },
  {
    label: "Programme",
    href: "/programme",
    children: [
      { label: "Programme", href: "/programme" },
      { label: "Important dates", href: "/important-dates" },
      { label: "Keynote speakers", href: "/speakers" },
      { label: "Committees", href: "/committees" },
    ],
  },
  {
    label: "Attend",
    href: "/registration",
    children: [
      { label: "Registration", href: "/registration" },
      { label: "Venue & travel", href: "/venue" },
      { label: "Announcements", href: "/announcements" },
      { label: "FAQ", href: "/faq" },
      { label: "Previous editions", href: "/previous-editions" },
    ],
  },
  { label: "Contact", href: "/contact" },
];

/** Footer + directory links used across interior pages. */
export const secondaryNav: NavLink[] = [
  { label: "Registration", href: "/registration" },
  { label: "Venue & travel", href: "/venue" },
  { label: "Announcements", href: "/announcements" },
  { label: "FAQ", href: "/faq" },
  { label: "Contact", href: "/contact" },
];

export const highlights = [
  {
    label: "Edition",
    value: "2027",
    note: "International conference",
    icon: "calendar" as const,
  },
  {
    label: "Dates",
    value: "October 2027",
    note: "Exact dates to be announced",
    icon: "clock" as const,
  },
  {
    label: "Host",
    value: "VIT-AP University",
    note: "Amaravati, Andhra Pradesh, India",
    icon: "pin" as const,
  },
  {
    label: "Disciplines",
    value: "Five tracks",
    note: "AI · Engineering · Design",
    icon: "layers" as const,
  },
];

export type Track = {
  id: string;
  index: string;
  title: string;
  short: string;
  description: string;
  topics: string[];
  image: string;
  imageAlt: string;
  theme: string;
};

export const tracks: Track[] = [
  {
    id: "artificial-intelligence",
    index: "01",
    title: "Artificial Intelligence",
    short: "Intelligent systems",
    description:
      "Foundations and applications of intelligent systems, from neural networks and computer vision to natural language processing and applied machine learning.",
    theme: "Models, perception and language",
    topics: [
      "Neural network applications",
      "Machine learning",
      "Computer vision",
      "Chatbots and conversational AI",
      "AI applications",
      "Natural language processing",
    ],
    image: "/images/research-lab.jpg",
    imageAlt:
      "Researcher training a model beside an AI computing workstation in a university laboratory",
  },
  {
    id: "mechanical-engineering",
    index: "02",
    title: "Mechanical Engineering",
    short: "Advanced manufacturing",
    description:
      "Advanced manufacturing, additive engineering and mechatronics, with a focus on AI-assisted design and precision production.",
    theme: "Manufacturing, materials and machines",
    topics: [
      "Mechanical manufacturing",
      "AI, 3D printing and additive engineering",
      "Mechatronics and cybernetics in mechanical engineering",
      "Applications of AI in the manufacture of cycloid gears",
      "ISF technology in forming SUS304",
    ],
    image: "/images/mechanical.jpg",
    imageAlt: "Precision-machined component and calipers on an engineering workbench",
  },
  {
    id: "electrical-electronics",
    index: "03",
    title: "Electrical & Electronics Engineering",
    short: "Power, signals and systems",
    description:
      "Intelligent power, embedded systems and robotics — the infrastructure behind connected, automated and sustainable societies.",
    theme: "Energy, communication and control",
    topics: [
      "Smart grid",
      "IoT and communication",
      "Robotics",
      "Chatbots",
      "IC design and embedded systems",
      "Power systems",
      "Signal, voice and image processing",
    ],
    image: "/images/electrical.jpg",
    imageAlt: "Electronics laboratory with circuit boards and an embedded systems test rig",
  },
  {
    id: "civil-engineering",
    index: "04",
    title: "Civil Engineering",
    short: "Structures and cities",
    description:
      "Resilient structures, sustainable urbanism and digital construction, applying computational methods to the built environment.",
    theme: "Structures, materials and urban systems",
    topics: [
      "Numerical methods and applications in civil engineering",
      "Mechanics of structures and materials",
      "Structural reliability and stability",
      "Structural health monitoring",
      "Sustainable trends in architecture and urban planning",
      "BIM in engineering and construction management",
      "Applications of AI and machine learning in civil engineering",
    ],
    image: "/images/civil.jpg",
    imageAlt: "Cable-stayed bridge structure photographed against a pale sky",
  },
  {
    id: "ai-design",
    index: "05",
    title: "AI Design",
    short: "Creative practice",
    description:
      "Creative practice and design education in the age of generative systems, connecting heritage, ethics and human-centred interaction.",
    theme: "Practice, heritage and human interaction",
    topics: [
      "AI in design practice and creative innovation: generative AI, AI-assisted ideation, human–AI collaboration",
      "Design education and future creative competencies: AI-integrated curricula, studio learning, future designer skills",
      "Cultural heritage, identity and digital design: heritage preservation, VR/AR applications, local identity in design",
      "Human-centred, ethical and inclusive design: human–AI interaction, ethical AI, socially responsible design",
      "Smart, sustainable and future living design: smart architecture and interiors, sustainable materials, energy-efficient environments",
      "Digital experience and interactive media design: UX/UI, AR/VR/XR, immersive and interactive storytelling",
    ],
    image: "/images/design.jpg",
    imageAlt: "Design studio desk with architectural sketches and material samples",
  },
];

export type Milestone = {
  key: string;
  label: string;
  value: string;
  note: string;
  date: string | null;
  emphasis?: boolean;
};

/** All 2027 dates are pending approval. `date: null` keeps them out of the countdown. */
export const milestones: Milestone[] = [
  {
    key: "announcement",
    label: "Call for papers announced",
    value: "To be announced",
    note: "Official call and submission portal",
    date: null,
  },
  {
    key: "opening",
    label: "Paper submission opens",
    value: "To be announced",
    note: "Abstract and full-paper intake",
    date: null,
  },
  {
    key: "deadline",
    label: "Submission deadline",
    value: "To be announced",
    note: "Abstract submission closes",
    date: null,
  },
  {
    key: "acceptance",
    label: "Notification of acceptance",
    value: "To be announced",
    note: "Peer-review decisions released",
    date: null,
  },
  {
    key: "camera-ready",
    label: "Camera-ready deadline",
    value: "To be announced",
    note: "Final papers for proceedings",
    date: null,
  },
  {
    key: "early-registration",
    label: "Early registration closes",
    value: "To be announced",
    note: "Early-bird delegate rate",
    date: null,
  },
  {
    key: "registration",
    label: "Final registration deadline",
    value: "To be announced",
    note: "Presenting authors must register",
    date: null,
  },
  {
    key: "conference",
    label: "Conference dates",
    value: "October 2027",
    note: "Exact dates to be confirmed",
    date: null,
    emphasis: true,
  },
];

export type Speaker = {
  slug: string;
  name: string;
  role: string;
  affiliation: string;
  country: string;
  image: string;
  /** Published research interests. Absent until released by the speaker. */
  interests?: string[];
  /** Official biography. Absent until released by the speaker. */
  bio?: string;
};

/**
 * Keynote faculty published by the official ATED conference. Names, roles,
 * affiliations and portraits are taken from https://ated.stu.edu.vn/en/ ;
 * profile biographies are not published there and remain placeholders.
 */
export const speakers: Speaker[] = [
  {
    slug: "p-arulmozhivarman",
    name: "Prof. Dr. P. Arulmozhivarman",
    role: "Vice Chancellor",
    affiliation: "VIT-AP University",
    country: "India",
    image: "/images/speakers/p-arulmozhivarman.jpg",
  },
  {
    slug: "m-b-srinivas",
    name: "Prof. M.B. Srinivas",
    role: "Professor, Electronics & Communication Engineering; Vice Chancellor",
    affiliation: "Aditya University",
    country: "India",
    image: "/images/speakers/m-b-srinivas.jpg",
  },
  {
    slug: "frederick-lawrence-coolidge",
    name: "Prof. Dr. Frederick Lawrence Coolidge",
    role: "Co-Director, UCCS Center for Cognitive Archaeology",
    affiliation: "University of Colorado, Colorado Springs",
    country: "USA",
    image: "/images/speakers/frederick-lawrence-coolidge.jpg",
  },
  {
    slug: "daniel-koh-kian-wei",
    name: "Dr. Daniel Koh Kian Wei",
    role: "AI Scientist; Managing Director",
    affiliation: "Data Chord",
    country: "Singapore",
    image: "/images/speakers/daniel-koh-kian-wei.jpg",
  },
  {
    slug: "zulkifli-jalil",
    name: "Dr. Zulkifli Jalil",
    role: "Cybersecurity educator and industry practitioner",
    affiliation: "Industry",
    country: "Singapore",
    image: "/images/speakers/zulkifli-jalil.jpg",
  },
  {
    slug: "s-ranjit-p",
    name: "Prof. Dr. S. Ranjit P.",
    role: "Professor, Mechanical Engineering; Dean of International Relations",
    affiliation: "Aditya University",
    country: "India",
    image: "/images/speakers/s-ranjit-p.jpg",
  },
  {
    slug: "venkata-rajanikanth-machavaram",
    name: "Prof. Dr. Venkata Rajanikanth Machavaram",
    role: "Dean, Academic Research",
    affiliation: "VIT-AP University",
    country: "India",
    image: "/images/speakers/venkata-rajanikanth-machavaram.jpg",
  },
  {
    slug: "sudhakar-illango",
    name: "Prof. Dr. Sudhakar Illango",
    role: "Dean, School of Computer Science and Engineering",
    affiliation: "VIT-AP University",
    country: "India",
    image: "/images/speakers/sudhakar-illango.jpg",
  },
  {
    slug: "sibi-chakkaravarthy",
    name: "Prof. Dr. Sibi Chakkaravarthy",
    role: "Director, Centre of Excellence",
    affiliation: "VIT-AP University",
    country: "India",
    image: "/images/speakers/sibi-chakkaravarthy.jpg",
  },
  {
    slug: "sili-dario",
    name: "Prof. Dr. Silić Dario",
    role: "Vice President, French-Croatian Chamber of Commerce & Industry; Vice President",
    affiliation: "Swiss School of Business & Management, Geneva",
    country: "Switzerland",
    image: "/images/speakers/sili-dario.jpg",
  },
  {
    slug: "duong-van-thinh",
    name: "Dr. Duong Van Thinh",
    role: "President",
    affiliation: "AI & DATA Center",
    country: "Vietnam",
    image: "/images/speakers/duong-van-thinh.jpg",
  },
  {
    slug: "yoshikazu-kobayashi",
    name: "Prof. Dr. Yoshikazu Kobayashi",
    role: "Department of Civil Engineering, College of Science and Technology",
    affiliation: "Nihon University",
    country: "Japan",
    image: "/images/speakers/yoshikazu-kobayashi.jpg",
  },
  {
    slug: "nguyen-thi-bich-van",
    name: "Dr. Nguyen Thi Bich Van",
    role: "Regional Representative, Asia-Pacific, IKSAD",
    affiliation: "University of Architecture Ho Chi Minh City",
    country: "Vietnam",
    image: "/images/speakers/nguyen-thi-bich-van.jpg",
  },
  {
    slug: "sammiti-sukbunjhong",
    name: "Asst. Prof. Dr. Sammiti Sukbunjhong",
    role: "MFA Director, College of Design",
    affiliation: "Rangsit University",
    country: "Thailand",
    image: "/images/speakers/sammiti-sukbunjhong.jpg",
  },
  {
    slug: "le-duc-tuan",
    name: "Dr. Le Duc Tuan",
    role: "Dean, Faculty of Civil Engineering",
    affiliation: "Saigon Technology University",
    country: "Vietnam",
    image: "/images/speakers/le-duc-tuan.jpg",
  },
  {
    slug: "pradip-kumar-das",
    name: "Prof. Pradip Kumar Das",
    role: "Professor, Department of Computer Science & Engineering",
    affiliation: "IIT Guwahati",
    country: "India",
    image: "/images/speakers/pradip-kumar-das.jpg",
  },
  {
    slug: "prabha-selvaraj",
    name: "Prof. Dr. Prabha Selvaraj",
    role: "Professor, School of Computer Science & Engineering",
    affiliation: "VIT-AP University",
    country: "India",
    image: "/images/speakers/prabha-selvaraj.jpg",
  },
  {
    slug: "vijay-kumar-burugari",
    name: "Prof. Dr. Vijay Kumar Burugari",
    role: "Professor, Department of Computer Science and Engineering",
    affiliation: "KLEF, KL University",
    country: "India",
    image: "/images/speakers/vijay-kumar-burugari.jpg",
  },
  {
    slug: "shinta-estri-wahyuningrum",
    name: "Asst. Prof. Dr. Shinta Estri Wahyuningrum",
    role: "Department of Informatics",
    affiliation: "Soegijapranata Catholic University",
    country: "Indonesia",
    image: "/images/speakers/shinta-estri-wahyuningrum.jpg",
  },
  {
    slug: "yulianto-tejo-putranto",
    name: "Asst. Prof. Dr. Yulianto Tejo Putranto",
    role: "Department of Informatics",
    affiliation: "Soegijapranata Catholic University",
    country: "Indonesia",
    image: "/images/speakers/yulianto-tejo-putranto.jpg",
  },
  {
    slug: "agus-cahyo-nugroho",
    name: "Dr. Agus Cahyo Nugroho",
    role: "Information Systems Department",
    affiliation: "Soegijapranata Catholic University",
    country: "Indonesia",
    image: "/images/speakers/agus-cahyo-nugroho.jpg",
  },
  {
    slug: "erdhi-widyarto-nugroho",
    name: "Dr. Erdhi Widyarto Nugroho",
    role: "Information Systems Department",
    affiliation: "Soegijapranata Catholic University",
    country: "Indonesia",
    image: "/images/speakers/erdhi-widyarto-nugroho.jpg",
  },
  {
    slug: "ar-hoang-anh-tu",
    name: "Dr. Ar. Hoang Anh Tu",
    role: "Faculty of Architecture",
    affiliation: "University of Architecture Ho Chi Minh City",
    country: "Vietnam",
    image: "/images/speakers/ar-hoang-anh-tu.jpg",
  },
  {
    slug: "long-ma",
    name: "Assoc. Prof. Dr. Long Ma",
    role: "Department of Computer Science",
    affiliation: "Troy University",
    country: "USA",
    image: "/images/speakers/long-ma.jpg",
  },
  {
    slug: "quan-nguyen",
    name: "Asst. Prof. Dr. Quan Nguyen",
    role: "Assistant Professor of Computer Science",
    affiliation: "Thompson Rivers University",
    country: "Canada",
    image: "/images/speakers/quan-nguyen.jpg",
  },
  {
    slug: "nguyen-le-thai-hoa",
    name: "Dr. Nguyen Le Thai Hoa",
    role: "Lecturer, Faculty of Economics and Management",
    affiliation: "Saigon Technology University",
    country: "Vietnam",
    image: "/images/speakers/nguyen-le-thai-hoa.jpg",
  },
];

export const speakerCountries = Array.from(
  new Set(speakers.map((speaker) => speaker.country)),
).sort();

const featuredSlugs = [
  "p-arulmozhivarman",
  "m-b-srinivas",
  "frederick-lawrence-coolidge",
  "daniel-koh-kian-wei",
  "sili-dario",
  "yoshikazu-kobayashi",
  "sammiti-sukbunjhong",
  "quan-nguyen",
];

/** Homepage selection — a factual subset of the published keynote faculty. */
export const featuredSpeakers = featuredSlugs
  .map((slug) => speakers.find((speaker) => speaker.slug === slug))
  .filter((speaker): speaker is Speaker => Boolean(speaker));

export function getSpeaker(slug: string): Speaker | undefined {
  return speakers.find((speaker) => speaker.slug === slug);
}

export type CommitteeGroup = {
  title: string;
  note: string;
  members: { name: string; affiliation: string }[];
};

export const committeeGroups: CommitteeGroup[] = [
  {
    title: "Conference chairs",
    note: "Leadership of the conference across the host and partner institutions.",
    members: [
      {
        name: "Assoc. Prof. Dr. Cao Hao Thi",
        affiliation: "President, Saigon Technology University, Vietnam",
      },
      {
        name: "Prof. M.B. Srinivas",
        affiliation: "Vice Chancellor, Aditya University, India",
      },
      {
        name: "Prof. Dr. P. Arulmozhivarman",
        affiliation: "Vice Chancellor, VIT-AP University, India",
      },
    ],
  },
  {
    title: "Organising committee",
    note: "Chaired by the host institution, with representatives of each partner university.",
    members: [
      {
        name: "Assoc. Prof. Dr. Hoang Kim Anh",
        affiliation: "Vice President, STU — Chair of the Organising Committee",
      },
      {
        name: "Dr. Hoang Trung Tien",
        affiliation: "Head, Scientific Management and Postgraduate Affairs, STU",
      },
      {
        name: "Prof. Dr. Dilip Mohanty",
        affiliation: "Dean, School of Mechanical Engineering, VIT-AP",
      },
      {
        name: "Prof. Dr. Sibi Chakkaravarthy",
        affiliation: "Director, Centre of Excellence, VIT-AP",
      },
      {
        name: "Prof. Dr. Prabha Selvaraj",
        affiliation: "School of Computer Science and Engineering, VIT-AP",
      },
      {
        name: "Dr. S. Ranjit P.",
        affiliation: "Dean of International Relations, Aditya University",
      },
      {
        name: "Dr. Taj Mohammad",
        affiliation: "Electronics & Communication Engineering, Aditya University",
      },
      {
        name: "Dr. M. Vamsikrishna",
        affiliation: "Artificial Intelligence & Machine Learning, Aditya University",
      },
      {
        name: "Dr. Mahesh Kumar Singh",
        affiliation: "Electronics & Communication Engineering, Aditya University",
      },
      {
        name: "Dr. P. Sri Ram Chandra",
        affiliation: "Computer Science & Engineering, Aditya University",
      },
      {
        name: "Dr. Hari Jyothula",
        affiliation: "Computer Science & Engineering, Aditya University",
      },
      {
        name: "Dr. Samuel Mores Geddam",
        affiliation: "School of Business, Aditya University",
      },
      {
        name: "Dr. M.V. Rajesh",
        affiliation: "Associate Dean, School of Computing, Aditya University",
      },
      {
        name: "Dr. K.K. Pavan Kumar",
        affiliation: "Electrical and Electronics Engineering, Aditya University",
      },
      {
        name: "Dr. Marzim Rahula Bharathi B.",
        affiliation: "Mechanical Engineering, Aditya University",
      },
      {
        name: "MA. Phung Ba Dong",
        affiliation: "Vice Dean, Faculty of Design, STU",
      },
      {
        name: "MA. Nguyen Kieu Oanh",
        affiliation: "Vice Dean, Faculty of Information Technology, STU",
      },
      {
        name: "MA. Vu Dinh Hai",
        affiliation: "Vice Dean, Faculty of Mechanical Engineering, STU",
      },
      {
        name: "MA. Le Phuoc Lam",
        affiliation: "Vice Dean, Faculty of Electrical & Electronics Engineering, STU",
      },
      {
        name: "MA. Ngo Thanh Duc",
        affiliation: "Vice Dean, Faculty of Civil Engineering, STU",
      },
    ],
  },
  {
    title: "Scientific committee",
    note: "Chaired by the conference chair, responsible for peer review and the scientific programme.",
    members: [
      {
        name: "Assoc. Prof. Dr. Cao Hao Thi",
        affiliation: "President, STU — Chair of the Scientific Committee",
      },
      {
        name: "Prof. M.B. Srinivas",
        affiliation: "Vice Chancellor, Aditya University, India",
      },
      {
        name: "Prof. Dr. P. Arulmozhivarman",
        affiliation: "Vice Chancellor, VIT-AP, India",
      },
      {
        name: "Prof. Dr. Frederick Lawrence Coolidge",
        affiliation: "UCCS Center for Cognitive Archaeology, USA",
      },
      {
        name: "Prof. Dr. Venkata Rajanikanth Machavaram",
        affiliation: "Dean, Academic Research, VIT-AP, India",
      },
      {
        name: "Prof. Dr. Sudhakar Illango",
        affiliation: "Dean, School of Computer Science and Engineering, VIT-AP",
      },
      {
        name: "Prof. Dr. Sibi Chakkaravarthy",
        affiliation: "Director, Centre of Excellence, VIT-AP",
      },
      {
        name: "Prof. Dr. Yoshikazu Kobayashi",
        affiliation: "College of Science and Technology, Nihon University, Japan",
      },
      {
        name: "Dr. Duong Van Thinh",
        affiliation: "President, AI & DATA Center, Vietnam",
      },
      {
        name: "Dr. Daniel Koh Kian Wei",
        affiliation: "AI Scientist, Managing Director, Data Chord, Singapore",
      },
      {
        name: "Dr. Zulhilmi Ismail",
        affiliation: "Cybersecurity Lecturer and Industry Practitioner, Singapore",
      },
      {
        name: "Dr. S. Ranjit P.",
        affiliation: "Dean of International Relations, Aditya University",
      },
      {
        name: "Assoc. Prof. Dr. Le Khanh Dien",
        affiliation: "Dean, Faculty of Mechanical Engineering, STU",
      },
      {
        name: "Dr. Nguyen Tung Lam",
        affiliation: "Director, International Training Program Center, STU",
      },
      {
        name: "Dr. Luong An Vinh",
        affiliation: "Dean, Faculty of Information Technology, STU",
      },
      {
        name: "Dr. Tang Van To",
        affiliation: "Dean, Faculty of Electrical & Electronics Engineering, STU",
      },
      {
        name: "Dr. Le Duc Tuan",
        affiliation: "Dean, Faculty of Civil Engineering, STU",
      },
      {
        name: "Assoc. Prof. Dr. Do Lenh Hung Tu",
        affiliation: "Dean, Faculty of Design, STU",
      },
      {
        name: "Assoc. Prof. Dr. Sirada Eartz Vaiyvjm",
        affiliation: "Dean, Faculty of Design, Rangsit University, Thailand",
      },
      {
        name: "Asst. Prof. Dr. Sammiti Sukbunjhong",
        affiliation: "MFA Director, College of Design, Rangsit University",
      },
      {
        name: "Dr. Nguyen Thi Bich Van",
        affiliation: "University of Architecture Ho Chi Minh City, Vietnam",
      },
    ],
  },
];

export const partners = [
  { name: "VIT-AP University", detail: "India", logo: "/images/partners/vit-ap.png" },
  {
    name: "Aditya University",
    detail: "India",
    logo: "/images/partners/aditya-university.png",
  },
  {
    name: "Soegijapranata Catholic University",
    detail: "Indonesia",
    logo: "/images/partners/unika-soegijapranata.png",
  },
  { name: "Data Chord", detail: "Singapore", logo: "/images/partners/datachord.png" },
  {
    name: "Saigon Technology University",
    detail: "Vietnam",
    logo: "/images/partners/stu.png",
  },
  { name: "IPP Technologies", detail: "Industry partner", logo: "/images/partners/ipp-tech.png" },
];

export type ProgrammeSession = {
  time: string;
  title: string;
  type: "Keynote" | "Technical" | "Workshop" | "Networking" | "Ceremony";
  /** Track label for technical sessions; omitted for plenaries. */
  track?: string;
  detail?: string;
};

export const programmeDays: {
  id: string;
  day: string;
  title: string;
  summary: string;
  sessions: ProgrammeSession[];
}[] = [
  {
    id: "day-1",
    day: "Day 01",
    title: "Opening & keynotes",
    summary: "Registration, opening ceremony and the first invited keynotes.",
    sessions: [
      {
        time: "Morning",
        title: "Registration and welcome coffee",
        type: "Networking",
        detail: "Delegate check-in and collection of conference materials.",
      },
      {
        time: "Morning",
        title: "Opening ceremony and conference address",
        type: "Ceremony",
        detail: "Welcome from the host institution and conference chairs.",
      },
      {
        time: "Morning",
        title: "Keynote session I",
        type: "Keynote",
        detail: "Invited keynote address.",
      },
      {
        time: "Afternoon",
        title: "Keynote session II",
        type: "Keynote",
        detail: "Invited keynote address.",
      },
      {
        time: "Afternoon",
        title: "Panel discussion: AI across disciplines",
        type: "Keynote",
        detail: "Keynote faculty in conversation with the programme chairs.",
      },
      {
        time: "Evening",
        title: "Welcome reception",
        type: "Networking",
        detail: "Informal reception for delegates and speakers.",
      },
    ],
  },
  {
    id: "day-2",
    day: "Day 02",
    title: "Technical programme",
    summary: "Parallel technical sessions across the five research tracks.",
    sessions: [
      {
        time: "Morning",
        title: "Parallel technical sessions",
        type: "Technical",
        track: "Artificial Intelligence",
        detail: "Accepted papers in the Artificial Intelligence track.",
      },
      {
        time: "Morning",
        title: "Parallel technical sessions",
        type: "Technical",
        track: "Mechanical Engineering",
        detail: "Accepted papers in the Mechanical Engineering track.",
      },
      {
        time: "Morning",
        title: "Parallel technical sessions",
        type: "Technical",
        track: "Electrical & Electronics Engineering",
        detail: "Accepted papers in the Electrical & Electronics track.",
      },
      {
        time: "Afternoon",
        title: "Parallel technical sessions",
        type: "Technical",
        track: "Civil Engineering",
        detail: "Accepted papers in the Civil Engineering track.",
      },
      {
        time: "Afternoon",
        title: "Parallel technical sessions",
        type: "Technical",
        track: "AI Design",
        detail: "Accepted papers in the AI Design track.",
      },
      {
        time: "Afternoon",
        title: "Poster and demonstration exhibition",
        type: "Technical",
        track: "All tracks",
        detail: "Posters and applied demonstrations from all five tracks.",
      },
      {
        time: "Evening",
        title: "Conference gala dinner",
        type: "Networking",
        detail: "Conference dinner for delegates and invited guests.",
      },
    ],
  },
  {
    id: "day-3",
    day: "Day 03",
    title: "Workshops & tour",
    summary: "Special sessions, industry workshops and the technical tour.",
    sessions: [
      {
        time: "Morning",
        title: "Special sessions and workshops",
        type: "Workshop",
        track: "All tracks",
        detail: "Applied workshops led by partner institutions.",
      },
      {
        time: "Morning",
        title: "Industry and partner sessions",
        type: "Workshop",
        detail: "Sessions from industry partners on applied research problems.",
      },
      {
        time: "Afternoon",
        title: "Technical and social tour",
        type: "Networking",
        detail: "Optional tour, booked with registration.",
      },
      {
        time: "Afternoon",
        title: "Closing remarks",
        type: "Ceremony",
        detail: "Closing address and announcement of the next edition.",
      },
    ],
  },
];

export const registration = {
  status:
    "2027 registration is not open. The rates below are the published 2026 conference rates, shown for reference only.",
  international: {
    currency: "USD",
    columns: ["Category", "Early bird", "Full rate"],
    rows: [
      ["Academic / Researcher", "150", "200"],
      ["Industry professional", "200", "250"],
      ["Student*", "50", "75"],
      ["Company / group registration**", "10% discount", "10% discount"],
      ["Technical and social tour", "50", "50"],
    ],
  },
  local: {
    currency: "VND",
    columns: ["Category", "Early bird", "Full rate"],
    rows: [
      ["Academic / Researcher", "1,000,000", "1,500,000"],
      ["Industry professional", "1,500,000", "2,000,000"],
      ["Student*", "500,000", "750,000"],
      ["Company / group registration**", "10% discount", "10% discount"],
      ["Technical and social tour", "500,000", "500,000"],
    ],
  },
  notes: [
    "Rates shown are the published 2026 conference rates. 2027 rates will be set by the host institution and published before registration opens.",
    "Registrations from the host and co-organising universities may be waived under the conference policy; the 2027 policy is to be confirmed.",
    "*Students must provide a certificate issued by their institution.",
    "**Company / group registration applies to groups of three or more participants.",
    "Where payment in US dollars is difficult, local currency is accepted under the published 2026 arrangements.",
  ],
  benefits: [
    "Participation in the technical programme",
    "Conference lunches and coffee breaks",
    "Gala dinner",
    "Conference bag and delegate materials",
    "Access to keynote and workshop sessions",
    "Technical and social tour options (booked separately)",
  ],
};

export type Faq = { category: string; question: string; answer: string; placeholder?: boolean };

export const faqs: Faq[] = [
  {
    category: "General",
    question: "When and where is ATED 2027?",
    answer:
      "ATED 2027 will be hosted by VIT-AP University in Amaravati, Andhra Pradesh, India, in October 2027. The exact dates and venue arrangements are being finalised by the organising committee and will be published on this site.",
    placeholder: true,
  },
  {
    category: "General",
    question: "Who organises the conference?",
    answer:
      "The conference is convened by VIT-AP University with international partner institutions. The ATED series was established with Saigon Technology University and partner universities across Asia, Europe and North America.",
  },
  {
    category: "General",
    question: "What is the official conference name?",
    answer:
      "International Conference on Artificial Intelligence, Technology, Engineering and Design (ATED).",
  },
  {
    category: "Submission",
    question: "How do I submit a paper?",
    answer:
      "Submission is a two-step process: first submit an abstract, then submit the full paper using the submission ID issued after the abstract is received. The 2027 portal and forms will be published with the call for papers.",
    placeholder: true,
  },
  {
    category: "Submission",
    question: "Is there a page limit for papers?",
    answer:
      "Formatting and length requirements are set out in the official abstract and full-paper templates. The 2027 templates will be published with the call for papers.",
    placeholder: true,
  },
  {
    category: "Submission",
    question: "Can I submit the same paper to another conference?",
    answer:
      "Submissions must be original and unpublished work that is not under review elsewhere. The full originality and authorship conditions will be stated in the 2027 call for papers.",
    placeholder: true,
  },
  {
    category: "Tracks",
    question: "Which research areas are covered?",
    answer:
      "The conference covers five tracks: Artificial Intelligence; Mechanical Engineering; Electrical & Electronics Engineering; Civil Engineering; and AI Design. Topics for each track are listed on the Research Tracks page.",
  },
  {
    category: "Tracks",
    question: "My topic does not fit a track exactly. What should I do?",
    answer:
      "Choose the track closest to your primary contribution and state the relationship in your submission. Interdisciplinary work spanning more than one track is welcome.",
    placeholder: true,
  },
  {
    category: "Review",
    question: "Is ATED peer reviewed?",
    answer:
      "Yes. Submissions are reviewed for relevance and quality under the conference's peer-review process. The 2027 review timeline and reviewer criteria will be published with the call for papers.",
  },
  {
    category: "Publication",
    question: "Will accepted papers be published?",
    answer:
      "Full papers presented at ATED are published in peer-reviewed conference proceedings with an ISBN, subject to the relevance of the topic and the quality of the paper. Publisher and indexing details for 2027 are pending confirmation and are not guaranteed on this site.",
  },
  {
    category: "Publication",
    question: "Does acceptance guarantee indexing?",
    answer:
      "No. This site makes no claim about indexing, publisher partnerships or acceptance guarantees. Only the officially confirmed 2027 publication arrangements will be published.",
  },
  {
    category: "Registration",
    question: "How much is registration?",
    answer:
      "Registration for 2027 is not open and 2027 rates are not yet set. The published 2026 rates are shown on the Registration page for reference only.",
    placeholder: true,
  },
  {
    category: "Registration",
    question: "Do presenting authors have to register?",
    answer:
      "At least one author of each accepted paper is expected to present at the conference and register as a delegate. The 2027 registration policy will be confirmed with the acceptance notifications.",
  },
  {
    category: "Attendance",
    question: "Can I attend without presenting a paper?",
    answer:
      "Yes, subject to registration categories and availability. Delegate registration includes access to the technical programme, keynotes and networking sessions.",
  },
  {
    category: "Accommodation",
    question: "Is accommodation included in registration?",
    answer:
      "Accommodation is not included. Recommended hotels near the venue will be published on the Venue & Travel page once the 2027 arrangements are confirmed.",
    placeholder: true,
  },
  {
    category: "Accommodation",
    question: "Do I need a visa to travel to India?",
    answer:
      "Most international delegates require a visa for India. Visa invitation letters are normally issued to registered authors on request; the 2027 process will be published with registration.",
    placeholder: true,
  },
];

export const announcements = [
  {
    slug: "ated-2027-host",
    category: "Conference",
    date: null as string | null,
    title: "VIT-AP University to host ATED 2027",
    excerpt:
      "The ATED series moves to Amaravati, Andhra Pradesh, with VIT-AP University as host institution for the 2027 edition.",
    body: [
      "VIT-AP University will host the 2027 edition of the International Conference on Artificial Intelligence, Technology, Engineering and Design, continuing the conference series established with Saigon Technology University and international partners.",
      "The host institution is finalising the academic programme, venue arrangements and submission schedule with the conference chairs. Confirmed details will be published on this site.",
    ],
  },
  {
    slug: "call-for-papers-2027",
    category: "Submission",
    date: null,
    title: "Call for papers in preparation",
    excerpt:
      "The 2027 call for papers is being prepared across the five ATED research tracks. Submission windows and templates will follow.",
    body: [
      "The scientific committee is preparing the 2027 call for papers, covering Artificial Intelligence, Mechanical Engineering, Electrical & Electronics Engineering, Civil Engineering and AI Design.",
      "Abstract and full-paper templates, submission windows and review timelines will be published here and on the official conference portal.",
    ],
  },
  {
    slug: "keynote-faculty",
    category: "Programme",
    date: null,
    title: "Keynote faculty directory published",
    excerpt:
      "Profiles of 26 keynote faculty from partner institutions across nine countries are now listed in the speaker directory.",
    body: [
      "The speaker directory now lists the keynote faculty published by the ATED conference, including researchers and industry practitioners from India, Singapore, the USA, Japan, Vietnam, Thailand, Indonesia, Canada and Switzerland.",
      "Individual biographies will be added as they are approved by the speakers and the scientific committee.",
    ],
  },
  {
    slug: "publication-policy",
    category: "Publication",
    date: null,
    title: "Publication arrangements being confirmed",
    excerpt:
      "Proceedings continue to be peer reviewed and published with an ISBN. Publisher and indexing details for 2027 remain to be confirmed.",
    body: [
      "Full papers presented at ATED are published in peer-reviewed conference proceedings with an ISBN, subject to relevance and quality.",
      "The 2027 publisher, production schedule and any indexing arrangements will be announced only once they are formally confirmed. No indexing guarantee is implied.",
    ],
  },
  {
    slug: "registration-2027",
    category: "Registration",
    date: null,
    title: "Registration to open with the programme",
    excerpt:
      "Delegate registration for 2027 will open once the conference dates and programme are confirmed.",
    body: [
      "Registration categories and rates for 2027 are being set by the host institution. Published 2026 rates are available on the registration page for reference only.",
      "The registration portal, payment instructions and cancellation policy will be published before registration opens.",
    ],
  },
];

export const previousEditions = [
  {
    year: "2026",
    title: "ATED 2026",
    theme: "Shaping the Future with AI: Innovation, Integration and Impact",
    dates: "29–31 October 2026",
    host: "Saigon Technology University, Ho Chi Minh City, Vietnam",
    summary:
      "The inaugural ATED conference brought together keynote faculty, authors and partners across artificial intelligence, mechanical, electrical and civil engineering, and AI design.",
    facts: [
      { label: "Research tracks", value: "5" },
      { label: "Keynote faculty", value: "26" },
      { label: "Partner institutions", value: "9" },
      { label: "Proceedings", value: "Peer reviewed · ISBN" },
    ],
    programme: [
      "29 October — Welcome reception",
      "29–30 October — ATED 2026 conference sessions",
      "30 October — Gala dinner",
      "31 October — Technical and social tour",
    ],
  },
];

/**
 * Chairs of the ATED conference series, published by the conference
 * secretariat. Shown on the homepage and the committees page. 2027
 * appointments at VIT-AP University are confirmed separately.
 */
export const committeeChairs = [
  {
    name: "Assoc. Prof. Dr. Cao Hao Thi",
    role: "Conference chair",
    affiliation: "President, Saigon Technology University, Vietnam",
  },
  {
    name: "Prof. M.B. Srinivas",
    role: "Conference chair",
    affiliation: "Vice Chancellor, Aditya University, India",
  },
  {
    name: "Prof. Dr. P. Arulmozhivarman",
    role: "Conference chair",
    affiliation: "Vice Chancellor, VIT-AP University, India",
  },
];

/** Author journey for the two-step ATED submission process. */
export const submissionGuide = {
  steps: [
    {
      index: "01",
      title: "Prepare your abstract",
      text: "Write an abstract of your original, unpublished research using the official abstract template. State the research problem, method, principal results and contribution.",
    },
    {
      index: "02",
      title: "Submit the abstract",
      text: "Submit the abstract through the official conference submission form within the published submission window.",
    },
    {
      index: "03",
      title: "Receive your submission ID",
      text: "The secretariat acknowledges each abstract and issues a submission ID. Keep this ID for all correspondence and for the full-paper upload.",
    },
    {
      index: "04",
      title: "Submit the full paper",
      text: "Prepare the full paper in the official template and upload it with your submission ID before the full-paper deadline.",
    },
    {
      index: "05",
      title: "Peer review and notification",
      text: "Submissions are reviewed by the scientific committee for relevance and quality. Authors are notified of the decision and any required revisions.",
    },
    {
      index: "06",
      title: "Camera-ready and registration",
      text: "Accepted authors submit the camera-ready paper, complete the copyright and originality declarations, and register at least one presenting author.",
    },
  ],
  manuscript: [
    "Submissions must report original work that has not been published and is not under review elsewhere.",
    "Every listed author must have contributed materially to the work and approved the submission.",
    "All sources, datasets and prior work must be cited. Figures, tables and images must be the authors' own or used with permission.",
    "The presenting author must be identified at submission and must register for the conference.",
  ],
  formatting: [
    "Use the official ATED abstract and full-paper templates; do not change margins, fonts or heading styles.",
    "Write in English, in a formal academic register, with SI units and consistent terminology.",
    "Number figures, tables and equations consecutively and refer to each in the text.",
    "Include a structured abstract, keywords, and a reference list in the template's citation style.",
    "Page limits, if any, are stated in the template and the call for papers. The 2027 limits will be confirmed with the call.",
  ],
  files: [
    "Submit an editable document (DOCX) for review; a PDF may be requested for the camera-ready stage.",
    "Name files using your submission ID, for example ATED2027-###-paper.docx.",
    "Remove author-identifying metadata only where double-blind review is stated in the call.",
    "Keep individual uploads within the size limit shown on the submission portal.",
  ],
  review: [
    "Each submission is assigned to reviewers from the technical programme and scientific committees.",
    "Review criteria cover originality, methodological rigour, relevance to the track and clarity of presentation.",
    "Reviewer identities are not disclosed to authors. Authors receive the decision with reviewer comments.",
    "Revisions requested by the reviewers must be returned within the deadline stated in the notification.",
    "Final acceptance is decided by the scientific committee and confirmed by the conference chairs.",
  ],
  cameraReady: [
    "Address every reviewer comment and return the final paper in the official template.",
    "Complete the copyright, originality and author-contribution declarations supplied with the notification.",
    "At least one author per accepted paper must register and present the work in the programme.",
    "Papers not presented at the conference are not included in the proceedings.",
  ],
};

/** Venue, access and destination information for the 2027 host. */
export const venueGuide = {
  intro:
    "ATED 2027 is hosted by VIT-AP University on its campus at Inavolu, in the Amaravati region of Andhra Pradesh, India. The campus sits in the new capital region on the banks of the Krishna river, connected to Vijayawada by road.",
  campus: [
    "VIT-AP University is part of the Vellore Institute of Technology group and was established in Andhra Pradesh as a residential, research-intensive university.",
    "The campus provides lecture theatres, seminar halls, laboratories and residential facilities within a single walkable site, which allows the conference to run its technical sessions, keynotes and workshops in close proximity.",
    "The conference venue, registration desk, session rooms and catering points will be published in the final programme and on the venue map.",
  ],
  access: [
    {
      mode: "By air",
      detail:
        "Vijayawada International Airport (Gannavaram) is the nearest airport to the campus. International delegates normally connect through Hyderabad, Bengaluru or Chennai.",
    },
    {
      mode: "By rail",
      detail:
        "Vijayawada Junction is the principal railway station for the region, with direct services from major Indian cities. Local transfer to the campus is by road.",
    },
    {
      mode: "By road",
      detail:
        "The campus is reached from Vijayawada by road. Airport pick-up and conference shuttle arrangements will be published with the final programme.",
    },
    {
      mode: "Local transport",
      detail:
        "App-based taxis and pre-booked cars are the usual way to reach the campus. Delegates are advised to arrange return transfers in advance.",
    },
  ],
  accommodation: [
    "A list of recommended hotels in Vijayawada and near the campus will be published once rates and shuttle arrangements are agreed with the host institution.",
    "On-campus guest accommodation may be available for a limited number of delegates; booking details will be announced with registration.",
    "Accommodation is not included in the registration fee unless explicitly stated in the registration terms.",
  ],
  attractions: [
    {
      name: "Amaravati Stupa",
      detail: "Remains of a major Buddhist stupa and sculpture site beside the Krishna river.",
    },
    {
      name: "Undavalli Caves",
      detail: "Rock-cut cave monuments near the river, a short drive from the capital region.",
    },
    {
      name: "Kanaka Durga Temple",
      detail: "Landmark temple on Indrakeeladri hill overlooking Vijayawada.",
    },
    {
      name: "Prakasam Barrage",
      detail: "Barrage across the Krishna river, a well-known viewpoint in Vijayawada.",
    },
    {
      name: "Kondapalli Fort",
      detail: "Hill fort and heritage site west of Vijayawada, known for its toy-making tradition.",
    },
    {
      name: "Bhavani Island",
      detail: "River island in the Krishna, used for recreation and boat trips.",
    },
  ],
};
