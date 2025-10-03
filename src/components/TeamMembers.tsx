import { Card, CardContent } from "@/components/ui/card";
import { Linkedin } from "lucide-react";
import { teamMembers } from "@/data/teamMembers";

const TeamMembers = () => {
  return (
    <div className="py-12">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {teamMembers.map((member) => (
            <Card
              key={member.id}
              className="bg-gradient-to-br from-yellow-300 via-yellow-400 to-yellow-500 border-none shadow-lg text-center overflow-hidden relative"
            >
              <div className="absolute inset-0 bg-gradient-to-br from-yellow-300/80 via-yellow-400/80 to-yellow-500/80 backdrop-blur-sm"></div>
              <CardContent className="p-6 relative z-10">
                <img
                  src={member.image}
                  alt={member.name}
                  className="w-32 h-32 mx-auto object-cover rounded-lg shadow-md mb-6"
                />
                <h3 className="text-xl font-bold text-gray-800 mb-2">
                  {member.name}
                </h3>
                <p className="text-sm text-gray-700 mb-4">{member.role}</p>
                <p className="text-xs text-gray-600 mb-4">{member.description}</p>
                <div className="flex justify-center">
                  <Linkedin className="w-4 h-4 text-gray-800" />
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </div>
  );
};

export default TeamMembers;
