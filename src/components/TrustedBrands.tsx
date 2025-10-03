import { Card } from "@/components/ui/card";

// ✅ Import all brand logos directly from src/assets/images
import clubPet from "@/assets/images/club-pet.png";
import delixus from "@/assets/images/delixus.png";
import otcInfotech from "@/assets/images/otc-infotech.jpg";
import twoobz from "@/assets/images/2coolzz.png";
import redintegra from "@/assets/images/redintegra.png";
import tarento from "@/assets/images/tarento.png";
import scikraft from "@/assets/images/scikraft.png";
import mcconnells from "@/assets/images/mcconnells.png";
import clydeMays from "@/assets/images/clyde-mays.png";
import zenozilla from "@/assets/images/zenozilla.png";
import mcs from "@/assets/images/mcs.jpg";
import xpertMentor from "@/assets/images/xpertmentor.jpg";
import fabhr from "@/assets/images/fabhr.png";
import mindcrew from "@/assets/images/mindcrew.png";

const brands = [
  { name: "Club PET", logo: clubPet },
  { name: "DELIXUS", logo: delixus },
  { name: "OTC Infotech", logo: otcInfotech },
  { name: "2coolzz", logo: twoobz },
  { name: "RedIntegra", logo: redintegra },
  { name: "TARENTO", logo: tarento },
  { name: "Scikraft", logo: scikraft },
  { name: "McConnells", logo: mcconnells },
  { name: "CLYDE MAY'S", logo: clydeMays },
  { name: "zenOzilla", logo: zenozilla },
  { name: "MCS", logo: mcs },
  { name: "XpertMentor", logo: xpertMentor },
  { name: "FabHr", logo: fabhr },
  { name: "MindCrew", logo: mindcrew },
];

export const TrustedBrands = () => {
  return (
    <section className="py-20 bg-background">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Heading */}
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-4">
            Brands That <span className="text-primary">Trust Us</span>
          </h2>
        </div>

        {/* Logos Grid */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-8">
          {brands.map((brand, index) => (
            <Card
              key={index}
              className="p-6 border border-border/50 bg-card hover:shadow-elegant transition-smooth flex items-center justify-center min-h-[120px]"
            >
              <img
                src={brand.logo}
                alt={brand.name}
                className="max-h-24 object-contain"
              />
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};
