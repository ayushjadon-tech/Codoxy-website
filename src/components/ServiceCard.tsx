import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { LucideIcon } from "lucide-react";
import { Link } from "react-router-dom"; // 👈 import Link

interface ServiceCardProps {
  icon: LucideIcon;
  title: string;
  description: string;
  link?: string; // 👈 this will be something like "/services/product-development"
}

export const ServiceCard = ({ icon: Icon, title, description, link }: ServiceCardProps) => {
  return (
    <Card className="group transition-smooth hover:shadow-elegant border-border/50 h-full">
      <CardHeader className="text-center">
        <div className="mx-auto w-16 h-16 bg-primary/10 rounded-lg flex items-center justify-center mb-4 group-hover:bg-primary/20 transition-smooth">
          <Icon className="w-8 h-8 text-primary" />
        </div>
        <CardTitle className="text-xl font-semibold">{title}</CardTitle>
      </CardHeader>
      <CardContent className="text-center">
        <CardDescription className="text-muted-foreground mb-6">
          {description}
        </CardDescription>
        {link && (
          <Link to={link}>
            <Button variant="professional" size="sm">
              View More
            </Button>
          </Link>
        )}
      </CardContent>
    </Card>
  );
};
