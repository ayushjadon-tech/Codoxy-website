import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Linkedin } from "lucide-react";
import teamMeetingImage from "@/assets/team-meeting.png";
import { useNavigate } from "react-router-dom";

// ✅ Import local images for members 9–14
import MeghaImg from "@/assets/team_members/megha.png";
import HarshImg from "@/assets/team_members/harsh.png";
import AnkitImg from "@/assets/team_members/ankit.png";
import PawanImg from "@/assets/team_members/pawan.png";
import VaishaliImg from "@/assets/team_members/vaishali.png";
import AyushImg from "@/assets/team_members/ayush.png";

const teamMembers = [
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
      "Software developer with 3.5 years of experience in building scalable and efficient web applications. Specialized in ReactJS, JavaScript, Redux, and NodeJS, with hands-on experience developing dynamic front-end interfaces and integrating back-end services to deliver seamless user experiences.",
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
      "Dedicated and zeal driven Software Developer with 4+ years of experience in Full Stack development with ReactJS, typescript, NextJS, NodeJS, Express. Having analytical skills and problem solving abilities.",
  },
  {
    id: 11,
    name: "Ankit Thakur",
    role: "ASSOCIATE SOFTWARE DEVELOPER",
    image: AnkitImg,
    description:
      "Software Engineer with 4+ years in ReactJS and NodeJS. Proficient in Agile methodology, API development, and AWS cloud solutions. Strong communication and problem-solving skills.",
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
      "I am an Associate Software Developer with 1 year of professional experience building web applications using .NET Core and React.js. I’ve also worked on cloud-based infrastructure leveraging AWS. I enjoy writing clean, maintainable code and learning new technologies to solve challenging problems.",
  },
];

const Team = () => {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main className="py-12">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          {/* Team Members Grid */}
          <div className="mb-20">
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
              {teamMembers.map((member) => (
                <Card
                  key={member.id}
                  className="bg-gradient-to-br from-yellow-300 via-yellow-400 to-yellow-500 border-none shadow-lg text-center overflow-hidden relative"
                >
                  <div className="absolute inset-0 bg-gradient-to-br from-yellow-300/80 via-yellow-400/80 to-yellow-500/80 backdrop-blur-sm"></div>
                  <CardContent className="p-6 relative z-10">
                    <div className="relative mb-6">
                      <img
                        src={member.image}
                        alt={member.name}
                        className="w-32 h-32 mx-auto object-cover rounded-lg shadow-md"
                      />
                    </div>
                    <h3 className="text-xl font-bold text-gray-800 mb-2">
                      {member.name}
                    </h3>
                    <p className="text-sm text-gray-700 mb-4 font-medium tracking-wide">
                      {member.role}
                    </p>
                    {/* ✅ dynamic description */}
                    <div className="text-xs text-gray-600 mb-4 leading-relaxed">
                      {member.description}
                    </div>
                    <div className="flex justify-center">
                      <div className="w-8 h-8 bg-white/20 rounded-sm flex items-center justify-center hover:bg-white/30 transition-colors cursor-pointer">
                        <Linkedin className="w-4 h-4 text-gray-800" />
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>

          {/* Join Us Section */}
          <div className="bg-gradient-to-r from-orange-50 to-red-50 rounded-lg p-8 md:p-12">
            <div className="flex flex-col lg:flex-row items-center gap-8">
              <div className="flex-1">
                <div className="border-l-4 border-orange-500 pl-6">
                  <h2 className="text-3xl font-bold text-gray-800 mb-6">
                    Join Us
                  </h2>
                </div>
                <p className="text-gray-700 leading-relaxed mb-8">
                  At Codoxy Solutions, we are committed to excellence,
                  innovation, and client satisfaction. Our team stays ahead of
                  industry trends to deliver solutions that exceed client needs.
                  We seek passionate, talented individuals to join our dynamic
                  team. We are proud of our work and its impact, and we invite
                  you to discover how our expertise can benefit your business.
                </p>
                <Button
                  onClick={() => navigate("/career")}
                  className="bg-orange-500 hover:bg-orange-600 text-white px-8 py-3 text-base font-semibold rounded-full"
                >
                  APPLY NOW
                </Button>
              </div>

              <div className="flex-shrink-0">
                <div className="relative">
                  <div className="w-64 h-64 rounded-full overflow-hidden border-8 border-orange-200 shadow-lg">
                    <img
                      src={teamMeetingImage}
                      alt="Team collaboration"
                      className="w-full h-full object-cover"
                    />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
};

export default Team;
