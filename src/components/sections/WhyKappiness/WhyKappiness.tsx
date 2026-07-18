import { HeartHandshake } from "lucide-react";
import { SectionHeading } from "@/components/shared/SectionHeading/SectionHeading";
import { FeatureCard } from "@/components/shared/Cards/FeatureCard";
import { whyKappinessData } from "@/data/why-kappiness";

export function WhyKappiness() {
  return (
    <section className="py-20 lg:py-28 px-6 lg:px-12 relative overflow-hidden reveal-on-scroll" id="why-kappiness">
      <div className="mx-auto max-w-[1280px]">
        <SectionHeading
          variant="centered"
          label="Why Choose Kappiness?"
          labelVariant="chip"
          labelIcon={<HeartHandshake />}
          headline={<>Why Thousands Choose <br className="hidden md:block"/> <span className="text-clay-600">Kappiness</span></>}
          subheading="We combine clinical expertise with genuine care and cutting-edge technology to deliver the best online counselling experience."
        />

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 lg:gap-6 mt-16">
          {whyKappinessData.map((feature, index) => {
            const Icon = feature.icon;
            return (
              <FeatureCard
                key={index}
                icon={<Icon />}
                title={feature.title}
                description={feature.description}
              />
            );
          })}
        </div>

      </div>
    </section>
  );
}
