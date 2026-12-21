import TestimonialsBanner from "@/components/testimonials/TestimonialsBanner";
import TestimonialsCard from "@/components/testimonials/TestimonialsCard";

export default function Testimonials() {
  return (
    <div className="flex flex-col flex-1 items-center justify-center bg-zinc-50 font-sans dark:bg-black">
      <TestimonialsBanner />
      <TestimonialsCard />
    </div>
  );
}
