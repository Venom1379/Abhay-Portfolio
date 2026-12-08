import AtmosphericBackground from "@/components/AtmosphericBackground";
import CurtainPortfolio from "@/components/CurtainPortfolio";

export default function HomePage() {
  return (
    <div className="relative min-h-screen bg-[#09090c]">
      <AtmosphericBackground />
      <CurtainPortfolio />
    </div>
  );
}
