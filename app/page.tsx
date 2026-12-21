import AboutSection from "@/components/home/AboutSection";
import BlogSection from "@/components/home/BlogSection";
import BrandPartners from "@/components/home/BrandPartners";
import FAQSection from "@/components/home/FAQSection";
import HeroSection from "@/components/home/HeroSection";
import ProjectsSection from "@/components/home/ProjectsSection";
import ServicesSection from "@/components/home/ServicesSection";
import TestimonialsSection from "@/components/home/TestimonialsSection";
import WhyChooseUs from "@/components/home/WhyChooseUs";

export default function Home() {
  return (
    <div className="flex flex-col flex-1 items-center justify-center bg-zinc-50 font-sans dark:bg-black">
      <HeroSection />
      <ServicesSection />
      <AboutSection />
      <WhyChooseUs />
      <TestimonialsSection />
      <FAQSection />
      <BrandPartners />
      <ProjectsSection />
      <BlogSection />
    </div>
  );
}
