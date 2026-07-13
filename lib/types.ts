export interface Project {
  id: number;
  title: string;
  description: string;
  image: string;        // path relative to /public
  techStack: string[];
  githubLink: string;
  liveLink: string;
  featured?: boolean;
}
