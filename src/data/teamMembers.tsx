// src/data/teamMembers.tsx
import MeghaImg from "@/assets/team_members/megha.png";
import HarshImg from "@/assets/team_members/harsh.png";
import AnkitImg from "@/assets/team_members/ankit.png";
import PawanImg from "@/assets/team_members/pawan.png";
import VaishaliImg from "@/assets/team_members/vaishali.png";
import AyushImg from "@/assets/team_members/ayush.png";

export interface TeamMember {
  id: number;
  name: string;
  role: string;
  image: string;
  description: string;
}

export const teamMembers: TeamMember[] = [
  {
    id: 1,
    name: "Pankaj Sharma",
    role: "GLOBAL DELIVERY MANAGER",
    image: "https://codoxysolutions.com/wp-content/uploads/2024/06/Pankaj.png",
    description:
      "Experienced IT Consultant with 15 years of expertise in project management, agile implementation, and QA automation. Passionate about technology and fostering inclusive work environments.",
  },
  {
    id: 2,
    name: "Tarun Thakur",
    role: "TECHNOLOGY LEAD",
    image: "https://codoxysolutions.com/wp-content/uploads/2020/11/Tarun.png",
    description:
      "Experienced Software Engineer with 8+ years in ReactJS and front-end technologies. Skilled in Agile methodology, developing scalable components, and managing deliverables in tight deadlines.",
  },
  {
    id: 3,
    name: "Niraj Yadav",
    role: "Sr.ASSOCIATE TECHNOLOGY",
    image: "https://codoxysolutions.com/wp-content/uploads/2024/06/Nitesh.png",
    description:
      "Software Engineer with 8+ years of experience in ReactJS, React Native, and NodeJS. Skilled in Agile methodology, API development, and third-party integrations.",
  },
  {
    id: 4,
    name: "Rajiv Shrivastava",
    role: "SR. ASSOCIATE TECHNOLOGY",
    image: "https://codoxysolutions.com/wp-content/uploads/2025/08/Tarun.webp",
    description:
      "I love application programming and web development. I'm passionate about travel, a food lover, and a yoga enthusiast.",
  },
  {
    id: 5,
    name: "Saloni Chhaperwal",
    role: "ASSOCIATE TECHNOLOGY",
    image: "https://codoxysolutions.com/wp-content/uploads/2025/08/Tarun-1.webp",
    description:
      "Software developer with 3.5 years of experience in building scalable and efficient web applications. Specialized in ReactJS, JavaScript, Redux, and NodeJS.",
  },
  {
    id: 6,
    name: "Raghvendra Roy",
    role: "ASSOCIATE SOFTWARE DEVELOPER",
    image: "https://codoxysolutions.com/wp-content/uploads/2020/11/Rahgvendra.png",
    description:
      "Experienced Software Engineer with 8+ years in ReactJS development. Skilled in Agile methodology, frontend performance, and cloud solutions.",
  },
  {
    id: 7,
    name: "Ishita Verma",
    role: "ASSOCIATE SOFTWARE DEVELOPER",
    image: "https://codoxysolutions.com/wp-content/uploads/2020/11/Ishita.png",
    description:
      "Experienced Software Engineer with 3+ years in ReactJS & NodeJS. Skilled in cloud solutions, API integration, and UI/UX design.",
  },
  {
    id: 8,
    name: "Yash Verma",
    role: "ASSOCIATE SOFTWARE DEVELOPER",
    image: "https://codoxysolutions.com/wp-content/uploads/2020/11/Yash-1.png",
    description:
      "Experienced Software Engineer with 3+ years in ReactJS & NodeJS. Expert in Agile methodology, API development, and AWS cloud solutions.",
  },
  {
    id: 9,
    name: "Megha Goyal",
    role: "Sr. Quality Analyst",
    image: MeghaImg,
    description:
      "I am a Senior Quality Analyst with 5.7 years of experience in Manual Testing. My expertise includes ensuring software quality through well-designed test cases, execution, and effective defect reporting.",
  },
  {
    id: 10,
    name: "Harsh Malviya",
    role: "ASSOCIATE SOFTWARE DEVELOPER",
    image: HarshImg,
    description:
      "Dedicated and zeal driven Software Developer with 4+ years of experience in Full Stack development with ReactJS, TypeScript, NextJS, NodeJS, and Express.",
  },
  {
    id: 11,
    name: "Ankit Thakur",
    role: "ASSOCIATE SOFTWARE DEVELOPER",
    image: AnkitImg,
    description:
      "Software Engineer with 4+ years in ReactJS and NodeJS. Proficient in Agile methodology, API development, and AWS cloud solutions.",
  },
  {
    id: 12,
    name: "Pawan Singh",
    role: "ASSOCIATE SOFTWARE DEVELOPER",
    image: PawanImg,
    description:
      "I’m a software developer who codes, travels, and loves a good chess match. Always up for an adventure, whether it’s a new project or a new place!",
  },
  {
    id: 13,
    name: "Vaishali Lalwani",
    role: "ASSOCIATE SOFTWARE DEVELOPER",
    image: VaishaliImg,
    description:
      ".NET Developer with 3 years of experience in ASP.NET Core, REST APIs, EF Core, MVC, and SQL Server. I also have hands-on expertise in React.js and Microsoft Azure for building scalable applications.",
  },
  {
    id: 14,
    name: "Ayush Singh Jadon",
    role: "ASSOCIATE SOFTWARE DEVELOPER",
    image: AyushImg,
    description:
      "I am an Associate Software Developer with 1 year of professional experience building web applications using .NET Core and React.js. I’ve also worked on cloud-based infrastructure leveraging AWS.",
  },
];
