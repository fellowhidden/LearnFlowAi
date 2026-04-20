import { Hero } from "@/components/landing/Hero";
import { TopicGrid } from "@/components/landing/TopicGrid";
import { HowItWorks } from "@/components/landing/HowItWorks";
import { SocialProof } from "@/components/landing/SocialProof";
import { Footer } from "@/components/landing/Footer";

export default function HomePage() {
  return (
    <>
      <Hero />
      <TopicGrid />
      <HowItWorks />
      <SocialProof />
      <Footer />
    </>
  );
}
