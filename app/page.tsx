import GNB from "@/components/GNB";
import HeroSection from "@/components/HeroSection";
import ProblemSolution from "@/components/ProblemSolution";
import SocialProof from "@/components/SocialProof";
import FinalCTA from "@/components/FinalCTA";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <>
      <GNB />
      <main>
        <HeroSection />
        <ProblemSolution />
        <SocialProof />
        <FinalCTA />
      </main>
      <Footer />
    </>
  );
}
