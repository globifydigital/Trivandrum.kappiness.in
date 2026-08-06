import { HeartHandshake } from "lucide-react";
import { SectionHeading } from "@/components/shared/SectionHeading/SectionHeading";
import { FeatureCard } from "@/components/shared/Cards/FeatureCard";
import { whyKappinessData } from "@/data/why-kappiness";

import { TRIVANDRUM_WHY_KAPPINESS } from "@/data/trivandrum-campaign";

export interface WhyKappinessProps {
  campaign?: "trivandrum";
}

export function WhyKappiness({ campaign }: WhyKappinessProps) {
  const activeFeatures = campaign === "trivandrum" ? TRIVANDRUM_WHY_KAPPINESS : whyKappinessData;
  const isTrivandrum = campaign === "trivandrum";

  return (
    <section className="py-20 lg:py-28 px-6 lg:px-12 relative overflow-hidden reveal-on-scroll" id="why-kappiness">
      <div className="mx-auto max-w-[1280px]">
        <SectionHeading
          variant="centered"
          label="Why Choose Kappiness?"
          labelVariant="chip"
          labelIcon={<HeartHandshake />}
          headline={isTrivandrum ? <>Why People in <span className="text-clay-600">Trivandrum</span> Choose Kappiness</> : <>Why Thousands Choose <br className="hidden md:block"/> <span className="text-clay-600">Kappiness</span></>}
          subheading={isTrivandrum ? "We combine clinical expertise with a unique therapeutic space to provide premium mental health support." : "We combine clinical expertise with genuine care and cutting-edge technology to deliver the best online counselling experience."}
        />

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 lg:gap-6 mt-16">
          {activeFeatures.map((feature, index) => {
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
