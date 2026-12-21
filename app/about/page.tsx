import AboutBanner from "@/components/about/AboutBanner";
import AboutSec from "@/components/about/AboutSec";
import OurJourney from "@/components/about/OurJourney";
import StatsSection from "@/components/about/StatsSection";

export default function About() {
  return (
    <div className="flex flex-col flex-1 items-center justify-center bg-zinc-50 font-sans dark:bg-black">
      <AboutBanner />
      <AboutSec />
      <StatsSection />
      <OurJourney />
    </div>
  );
}
