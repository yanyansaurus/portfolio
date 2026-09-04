export interface Experience {
  id: number;
  title: string;
  organization: string;
  date: string;
  description: string;
  techStack?: string[];
}

export const experienceData: Experience[] = [
  {
    id: 1,
    title: "Freelance Software Developer",
    organization: "Independent",
    date: "2026",
    description:
      "Developing and architecting SaaS platforms and AI automation systems. Utilizing modern tools like Claude Code and Docker to streamline development, deployment, and operational efficiency.",
    techStack: ["AI Systems", "Claude Code", "Docker", "SaaS"],
  },
  {
    id: 2,
    title: "Hackathon Participant",
    organization: "ACM TECHSPRINT & Devkada",
    date: "2026",
    description:
      "Competed in the ACM TECHSPRINT and Devkada hackathons. Prototyped and built innovative software solutions under strict time constraints while collaborating effectively in a fast-paced team environment.",
    techStack: ["React", "Next.js", "Prototyping", "Teamwork"],
  },
  {
    id: 3,
    title: "Community Member & Volunteer",
    organization: "Google Developer Group (GDG) Davao",
    date: "2025",
    description:
      "Active participant in the local Google Developer Group community. Engaged in tech talks and workshops to explore modern web technologies, AI, and developer tools alongside local professionals.",
    techStack: ["Community", "Networking", "Web Technologies"],
  },
  {
    id: 4,
    title: "Community Member",
    organization: "AWS Davao Group",
    date: "2025",
    description:
      "Joined the local AWS user group to deepen knowledge in cloud infrastructure, serverless architectures, and deployment pipelines. Networked with cloud engineers and tech enthusiasts.",
    techStack: ["AWS", "Cloud Computing", "Infrastructure"],
  },
  {
    id: 5,
    title: "B.S. Computer Science",
    organization: "University of the Philippines (UP) Mindanao",
    date: "2024 – 2028",
    description:
      "Pursuing a degree in Computer Science, focusing on software engineering, data structures, and algorithms. Actively engaging in collaborative projects and expanding my knowledge of scalable web architectures.",
    techStack: ["Computer Science", "Algorithms", "Software Engineering"],
  }
];
