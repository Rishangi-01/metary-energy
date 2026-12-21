import StatsSection from "@/components/about/StatsSection";
import WhyChooseUsBanner from "@/components/why-choose-us/WhyChooseUsBanner";
import WhyChooseUsSec from "@/components/why-choose-us/WhyChooseUsSec";

export default function WhyChooseUs() {
  return (
    <div className="flex flex-col flex-1 items-center justify-center bg-zinc-50 font-sans dark:bg-black">
      <WhyChooseUsBanner />
      <WhyChooseUsSec />
      <StatsSection />
    </div>
  );
}
