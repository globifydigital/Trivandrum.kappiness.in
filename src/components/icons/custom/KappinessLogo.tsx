import Image from "next/image";

type KappinessLogoProps = {
  className?: string;
};

export default function KappinessLogo({
  className,
}: KappinessLogoProps) {
  return (
    <div 
      className={className} 
      style={{ 
        position: "relative", 
        display: "flex", 
        alignItems: "center",
        aspectRatio: "963/911" 
      }}
    >
      <Image
        src="/images/logos/kappiness-logo.png"
        alt="Kappiness Logo"
        fill
        className="object-contain"
        priority
      />
    </div>
  );
}
