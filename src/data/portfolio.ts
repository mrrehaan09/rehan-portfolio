export type ProjectCategory =
  | "featured"
  | "reel"
  | "documentary"
  | "brand"
  | "motion"
  | "youtube"
  | "other";

export type ProjectOrientation =
  | "portrait"
  | "landscape";

export interface Project {
  id: string;
  title: string;
  category: ProjectCategory;
  description: string;
  orientation: ProjectOrientation;
  client: string;
  role: string;
}

export interface ServiceGroup {
  title: string;
  items: string[];
}

export interface PortfolioData {
  identity: {
    displayName: string;
    fullName: string;
    role: string;
    location: string;
    experience: string;
    availability: string;
    languages: string[];
    specialities: string[];
  };
  contact: {
    email: string;
    phone: string;
    instagram: string;
    youtube: string;
    linkedin: string;
    vimeo: string;
    github: string;
    resumeUrl: string; // Centralized resume URL field
  };
  tools: string[];
  services: {
    content: string[];
    story: string[];
    craft: string[];
    additional: string[];
  };
  projects: Project[];
}

export const portfolioData: PortfolioData = {
  identity: {
    displayName: "REHAN",
    fullName: "REHAN AHMAD",
    role: "CREATIVE VIDEO EDITOR",
    location: "DELHI, INDIA",
    experience: "01+ YEAR",
    availability: "AVAILABLE FOR FREELANCE",
    languages: ["HINDI", "ENGLISH"],
    specialities: [
      "VISUAL STORYTELLING",
      "CINEMATIC EDITING",
      "COLOR GRADING"
    ]
  },
  contact: {
    email: "rehanahmad251@gmail.com",
    phone: "+91 7519274263",
    instagram: "https://www.instagram.com/edby_moments/",
    youtube: "https://www.youtube.com/@Edby_moments",
    linkedin: "",
    vimeo: "",
    github: "",
    resumeUrl: "" // Left empty so button stays hidden as requested
  },
  tools: [
    "Adobe Premiere Pro",
    "Adobe After Effects",
    "CapCut",
    "Adobe Photoshop"
  ],
  services: {
    content: [
      "SHORT-FORM REELS",
      "YOUTUBE VIDEOS",
      "SOCIAL MEDIA CONTENT"
    ],
    story: [
      "DOCUMENTARY EDITING",
      "BRAND VIDEOS",
      "NARRATIVE EDITING"
    ],
    craft: [
      "MOTION GRAPHICS",
      "COLOR GRADING",
      "SOUND DESIGN",
      "SUBTITLES & CAPTIONS"
    ],
    additional: [
      "WEDDING EDITING",
      "GAMING VIDEOS"
    ]
  },
  projects: [
    {
      id: "project-01",
      title: "SELECTED EDIT // 01",
      category: "featured",
      description: "LANDSCAPE EDIT ARCHIVE. FOCUS ON NARRATIVE FLOW, INTENTIONAL PACING, AND PACING CORRECTIONS.",
      orientation: "landscape",
      client: "CLIENT WORK",
      role: "CREATIVE EDITOR"
    },
    {
      id: "project-02",
      title: "SELECTED EDIT // 02",
      category: "reel",
      description: "PORTRAIT 9:16 VERTICAL FORMAT STUDY. SHAPING VISUAL RHYTHM, ENGAGEMENT METRICS, AND CADENCE.",
      orientation: "portrait",
      client: "FREELANCE WORK",
      role: "CREATIVE EDITOR"
    },
    {
      id: "project-03",
      title: "DOCUMENTARY EDIT // 01",
      category: "documentary",
      description: "LANDSCAPE 16:9 STORY-DRIVEN SEGMENT. FOCUS ON NARRATIVE PACING, SOUND DESIGN, AND EMOTIONAL CADENCE.",
      orientation: "landscape",
      client: "CLIENT WORK",
      role: "LEAD EDITOR"
    },
    {
      id: "project-04",
      title: "MOTION STUDY // 01",
      category: "motion",
      description: "RAPID CUT FRAME SYNCHRONIZATION AND GRAPHICS DETAILED FLOW SEQUENCE EXPERIMENTATION.",
      orientation: "portrait",
      client: "FREELANCE WORK",
      role: "MOTION & EDIT"
    }
  ]
};
